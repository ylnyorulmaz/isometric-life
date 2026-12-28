// The ginger cat now and then climbs onto a sofa where someone sleeps.
import { test } from "node:test";
import assert from "node:assert/strict";
import { household } from "./support/household.mjs";

const frameMs = 50;

test("the ginger cat climbs onto the sofa sleeper and hops down when they wake", async () => {
  const h = await household(11);
  const p = h.people[0],
    cat = h.pets[0];
  const sofa = h.items.find((x) => x.data.id === "sofa");
  const index = sofa.data.interactions.findIndex((a) => a.animation === "sleep");
  p.record.needs.energy = 2;
  h.enqueue(p, { type: "item", item: sofa, index, label: "Uyu" });
  let up = false;
  for (let i = 0; i < 12000 && !up; i++) {
    h.step(frameMs);
    up = cat.animal.nesting === "up";
  }
  assert.ok(up, "the cat climbed up while the resident slept");
  for (let i = 0; i < 40; i++) h.step(frameMs);
  assert.ok(cat.animal.pose.lift > 0.5, "the cat is up on the sofa");
  assert.ok(cat.animal.pose.curl > 0.9, "and curled up");
  assert.ok(h.book.events.some((e) => e.text.includes("uyurken")));
  // Waking the sleeper sends the cat back down beside the sofa.
  h.select(p);
  h.stop(true);
  for (let i = 0; i < 60; i++) h.step(frameMs);
  assert.equal(cat.animal.nesting, undefined);
  assert.equal(cat.animal.pose.lift, 0);
  assert.equal(cat.animal.pose.curl, 0);
  assert.ok(cat.animal.cell);
});
