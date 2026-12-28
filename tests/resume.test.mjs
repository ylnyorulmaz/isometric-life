// A reload in the middle of an action continues it and counts its effects.
import { test } from "node:test";
import assert from "node:assert/strict";
import { household } from "./support/household.mjs";
import { clockText, readActivities } from "../src/resume.ts";
import { careKinds } from "../src/petCare.ts";

const frameMs = 50;
const reload = (h) => {
  const { world, characters } = h.snapshot();
  return household(7, world, characters);
};
function until(h, done, limit = 20000) {
  for (let i = 0; i < limit && !done(); i++) h.step(frameMs);
  assert.ok(done(), "condition not reached");
}

test("a fridge meal continues after a reload and its effect is applied", async () => {
  const h = await household(3);
  const p = h.people[0];
  const item = h.items.find((x) => x.data.id === "fridge");
  h.enqueue(p, { type: "item", item, index: 0, label: "Ye" });
  h.enqueue(p, { type: "walk", goal: [6, 4], label: "Yürü" });
  until(h, () => p.pending && !p.route.length && p.pending.elapsed > 1);
  const { remaining } = p.pending;
  const next = await reload(h);
  const q = next.people[0];
  assert.equal(q.pending?.item.data.id, "fridge");
  assert.ok(Math.abs(q.pending.remaining - remaining) < 1e-9);
  assert.equal(q.queue.list.length, 2);
  assert.ok(q.queue.active, "the meal stays the running order");
  assert.ok(next.owner.get(q.pending.item) === q);
  const hunger = q.record.needs.hunger;
  until(next, () => !q.pending);
  assert.ok(q.record.needs.hunger > hunger, "the meal fed the resident");
  until(next, () => !q.queue.list.length);
  assert.equal(String(q.record.cell), "6,4");
});

test("a long play with the pet continues after a reload and counts", async () => {
  const h = await household(5);
  const p = h.people[0],
    pet = h.pets[0];
  h.enqueue(p, { type: "pet", pet, kind: "play3", label: "Uzun oyna" });
  until(h, () => p.care && p.care.elapsed > 30);
  const elapsed = p.care.elapsed;
  const bond = pet.data.bond ?? 0;
  const next = await reload(h);
  const q = next.people[0],
    cat = next.pets[0];
  assert.equal(q.care?.kind, "play3");
  assert.ok(Math.abs(q.care.elapsed - elapsed) < 1e-9);
  until(next, () => !q.care);
  assert.equal(cat.data.bond, bond + careKinds.play3.bond);
  assert.ok(next.book.events.some((e) => e.text.includes("uzun uzun oynadı")));
  until(next, () => !q.queue.list.length, 5);
});

test("joking around continues after a reload and is remembered by both", async () => {
  const h = await household(9);
  const [a, b] = h.people;
  h.enqueue(a, { type: "social", other: b, kind: "joke", label: "Şakalaş" });
  until(
    h,
    () =>
      a.pair &&
      !a.route.length &&
      !b.route.length &&
      a.pair.event.remaining < 2.5,
  );
  const left = a.pair.event.remaining;
  const next = await reload(h);
  const [c, d] = next.people;
  assert.ok(c.pair && c.pair === d.pair);
  assert.ok(Math.abs(c.pair.event.remaining - left) < 1e-9);
  const social = c.record.needs.social;
  until(next, () => !c.pair);
  assert.ok(c.record.needs.social > social);
  assert.equal(c.recent[0].key, "social:joke");
  assert.equal(d.recent[0].key, "social:joke");
  assert.ok(next.book.events.some((e) => e.text.endsWith("şakalaştı.")));
});

test("saved activities drop damaged entries", () => {
  assert.deepEqual(readActivities("x"), []);
  assert.deepEqual(
    readActivities([
      {
        who: 1,
        doing: { type: "item", uid: "a", index: 0, remaining: -1, elapsed: 0 },
      },
      {
        who: 2,
        doing: { type: "social", with: 3, kind: "dance", remaining: 1 },
      },
      {
        who: 4,
        queued: true,
        plan: [
          { type: "walk", label: "Yürü", goal: [99, 0] },
          { type: "need", label: "Ye", need: "hunger" },
        ],
      },
      {
        who: 5,
        doing: { type: "pet", pet: "Tarçın", kind: "play", elapsed: 500 },
        queued: true,
        plan: [{ type: "pet", label: "Oyna", pet: "Tarçın", kind: "play" }],
      },
    ]),
    [
      {
        who: 4,
        doing: undefined,
        queued: false,
        plan: [
          { type: "need", label: "Ye", need: "hunger", animation: undefined },
        ],
      },
      {
        who: 5,
        doing: { type: "pet", pet: "Tarçın", kind: "play", elapsed: 60 },
        queued: true,
        plan: [{ type: "pet", label: "Oyna", pet: "Tarçın", kind: "play" }],
      },
    ],
  );
});

test("countdown text reads minutes and seconds", () => {
  assert.equal(clockText(180), "3:00");
  assert.equal(clockText(161.2), "2:42");
  assert.equal(clockText(9), "0:09");
  assert.equal(clockText(-1), "0:00");
});

test("a pet that leaves takes its care with it, running and queued", async () => {
  const h = await household(5);
  const [p, q] = h.people,
    pet = h.pets[0];
  h.enqueue(p, { type: "pet", pet, kind: "play3", label: "Uzun oyna" });
  until(h, () => p.care);
  const fridge = h.items.find((x) => x.data.id === "fridge");
  h.enqueue(q, { type: "item", item: fridge, index: 0, label: "Yemek ye" });
  h.enqueue(q, { type: "pet", pet, kind: "play", label: "Oyna" });
  h.removePet(pet);
  assert.equal(p.care, undefined);
  assert.equal(h.pets.length, 0);
  for (const r of [p, q])
    assert.ok(r.queue.list.every((o) => o.command.type !== "pet"));
  const saved = h.snapshot();
  assert.equal(saved.world.pets.length, 0);
  assert.ok(
    !JSON.stringify(saved.world.activities ?? []).includes('"pet"'),
    "no pet orders are saved",
  );
});
