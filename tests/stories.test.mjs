import { test } from "node:test";
import assert from "node:assert/strict";
import { household } from "./support/household.mjs";
import {
  readWish,
  readAgency,
  socialKey,
  candidates,
  planWish,
  fulfill,
} from "../src/stories.ts";
import { profiles } from "../src/personality.ts";
import { rememberEncounter } from "../src/relationships.ts";
import { initialNeeds } from "../src/needs.ts";
import { summaryLines, emptyDaily } from "../src/goals.ts";

const solo = (agency = "manual", personality = profiles["Kitap kurdu"]) =>
  household(3, { clock: 480, companionSeeded: true }, [
    { createdAt: 1, name: "Ada", agency, personality },
  ]);
const reload = (h) => {
  const s = h.snapshot();
  return household(7, s.world, s.characters);
};
function until(h, check, n = 700) {
  for (let i = 0; i < n && !check(); i++) h.step(50);
  assert.ok(check(), check.toString());
}
test("invalid settings and damaged wishes fall back safely", () => {
  assert.equal(readAgency("invalid"), "free");
  assert.equal(readWish({ day: 1, home: 0, done: false, key: 2 }), undefined);
  assert.equal(
    readWish({ day: -1, home: 0, done: true, key: "x", why: "w", label: "l" }),
    undefined,
  );
});
test("a bookworm can cancel, requeue and resume exactly one wish", async () => {
  let h = await solo();
  let p = h.people[0];
  assert.match(p.record.wish.label, /Kitap oku/);
  assert.equal(h.queueWish(p), undefined);
  assert.match(h.queueWish(p), /zaten/);
  h.step(50);
  h.stop(true);
  assert.equal(p.record.wish.done, false);
  h.queueWish(p);
  until(h, () => p.pending?.elapsed > 0);
  h = await reload(h);
  p = h.people[0];
  assert.equal(p.record.agency, "manual");
  until(h, () => p.record.wish.done);
  assert.equal(fulfill(p.record, p.record.wish.key, 0, 0), false);
  assert.equal((await reload(h)).people[0].record.wish.done, true);
});
test("an argument overrides leisure and a directed conversation helps both residents", async () => {
  const h = await household(3, { clock: 1439 });
  const [a, b] = h.people;
  for (const p of [a, b]) p.record.agency = "manual";
  rememberEncounter(a.record, b.record, "argue", 1439, "Ev");
  until(h, () => h.clock >= 1440);
  assert.equal(a.record.wish.key, socialKey(b.record, "talk"));
  assert.match(a.record.wish.why, /tartışma/);
  h.queueWish(a);
  until(h, () => a.record.wish.done);
  assert.ok(b.record.wish.done);
});
test("pet wishes use the individual pet and complete on care", async () => {
  const h = await solo("manual", profiles["Hayvan dostu"]);
  const p = h.people[0];
  assert.match(p.record.wish.label, /Tarçın/);
  h.queueWish(p);
  until(h, () => p.record.wish.done);
});
test("manual residents wait even in distress, but explicit orders still work", async () => {
  const h = await solo();
  const p = h.people[0];
  p.record.needs.hunger = 5;
  for (let i = 0; i < 400; i++) h.step(50);
  assert.equal(p.pending, undefined);
  assert.equal(h.decisions.has(p), false);
  h.enqueue(p, { type: "need", need: "hunger", label: "Ye" });
  until(h, () => p.record.needs.hunger > 30);
});
test("needs-only waits until low and explains its choice without earning a wish", async () => {
  const h = await solo("needs");
  const p = h.people[0];
  p.record.needs = initialNeeds();
  for (let i = 0; i < 300; i++) h.step(50);
  assert.equal(h.decisions.has(p), false);
  p.record.needs.fun = 10;
  until(h, () => p.pending?.item.data.id === "shelf");
  assert.match(h.decisions.get(p), /Eğlence/);
  until(h, () => !p.pending);
  assert.equal(p.record.wish.done, false);
});
test("a missing object can be replaced, but never completes a different wish", async () => {
  const h = await solo();
  const p = h.people[0].record,
    old = p.wish;
  const options = candidates(
    p,
    [p],
    h.items.filter((i) => i.data.id !== "shelf"),
    [],
    0,
    0,
  );
  planWish(p, options, 0, 0);
  assert.notEqual(p.wish.key, old.key);
  assert.equal(fulfill(p, old.key, 0, 0), false);
  assert.equal(fulfill(p, p.wish.key, 1, 0), false);
  assert.equal(fulfill(p, p.wish.key, 0, 1), false);
});
test("personal stories and critical warnings share one recap", () => {
  const lines = summaryLines({
    daily: emptyDaily(0),
    day: 0,
    stories: [{ text: "Ada · Kitap oku", done: true }],
    critical: [{ name: "Deniz", needs: ["energy"] }],
  });
  assert.ok(lines.some((l) => l.text.includes("Ada") && l.done));
  assert.ok(lines.some((l) => l.text.includes("Deniz") && !l.done));
});
