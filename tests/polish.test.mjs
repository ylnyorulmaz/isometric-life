import { test } from "node:test";
import assert from "node:assert/strict";
import { household } from "./support/household.mjs";
import { plotLabel } from "../src/neighborhood.ts";
import { bedtime, sanitizeSpeed } from "../src/time.ts";
import { stepAction } from "../src/simulation.ts";
import { initialNeeds } from "../src/needs.ts";

const solo = (clock) =>
  household(3, { companionSeeded: true, clock }, [
    { createdAt: 1, name: "Ece" },
  ]);
function reload(h) {
  const s = h.snapshot();
  return household(7, s.world, s.characters);
}
function until(h, check) {
  for (let i = 0; i < 800 && !check(); i++) h.step(50);
  assert.ok(check(), check.toString());
}
function order(h, p, model, animation) {
  const item = h.items.find((i) => i.data.model === model);
  const index = animation
    ? item.data.interactions.findIndex((a) => a.animation === animation)
    : 0;
  assert.ok(index >= 0);
  h.enqueue(p, { type: "item", item, index, label: model });
  return item;
}
test("a resumed meal credits the player's daily goal", async () => {
  let h = await solo(480);
  order(h, h.people[0], "fridge");
  until(h, () => h.people[0].pending?.elapsed > 0);
  h = await reload(h);
  assert.ok(h.people[0].pending?.ordered);
  until(h, () => !h.people[0].pending);
  assert.ok(h.snapshot().world.daily.raised.includes("hunger"));
});
test("a resumed conversation counts once", async () => {
  let h = await household();
  const [a, b] = h.people;
  h.enqueue(a, { type: "social", other: b, kind: "talk", label: "talk" });
  until(h, () => !!a.pair);
  h = await reload(h);
  assert.ok(h.people[0].pair?.ordered);
  until(h, () => !h.people[0].pair);
  assert.equal(h.snapshot().world.daily.social, 1);
});
test("both seats work together, sleeping requires the whole sofa", async () => {
  const h = await household();
  const [a, b] = h.people;
  const sofa = order(h, a, "sofa", "sit");
  order(h, b, "sofa", "sit");
  until(h, () => a.pending?.elapsed > 0 && b.pending?.elapsed > 0);
  assert.equal(a.pending.item, sofa);
  assert.equal(b.pending.item, sofa);
  assert.equal(Math.abs(a.pending.seat - b.pending.seat), 1.7);
  h.select(a);
  h.stop(true);
  assert.ok(h.owner.has(sofa, b));
  assert.ok(
    !h.owner.free(
      sofa,
      sofa.data.interactions.findIndex((x) => x.animation === "sleep"),
    ),
  );
});
test("a night order and personal bed survive a reload until dawn", async () => {
  let h = await solo(1200);
  const bed = order(h, h.people[0], "bed", "sleep");
  until(h, () => h.clock > 1400);
  h = await reload(h);
  assert.equal(h.people[0].record.bedUid, bed.uid);
  assert.equal(h.people[0].pending?.overnight, true);
  until(h, () => !h.people[0].pending);
  assert.ok(h.clock >= 1800 && h.clock < 1804);
});
test("daytime rest stops at full energy", async () => {
  const h = await solo(480);
  order(h, h.people[0], "bed", "sleep");
  until(h, () => h.people[0].record.needs.energy >= 99.99);
  assert.ok(!h.people[0].pending && h.clock < 700);
});
test("evening chain is gated by time and cannot stack", async () => {
  const h = await solo(1200);
  h.evening();
  h.step(50);
  h.evening();
  assert.equal(h.people[0].queue.list.length, 3);
  const day = await solo(480);
  day.evening();
  assert.equal(day.people[0].queue.list.length, 0);
  assert.deepEqual([359, 360, 1199, 1200].map(bedtime), [
    true,
    false,
    false,
    true,
  ]);
});
test("fast speeds survive reload and advance the simulation", async () => {
  for (const rate of [5, 10]) {
    const h = await solo(480);
    h.setSpeed(rate);
    h.step(100);
    assert.ok(Math.abs(h.clock - 480 - rate / 10) < 1e-6);
    assert.equal((await reload(h)).snapshot().world.speed, rate);
  }
  assert.equal(sanitizeSpeed(9), 1);
});
test("old and new plot names render exactly one number", () => {
  for (const name of ["Ev", "Ev · No. 3"])
    assert.equal(plotLabel(name, 2), "Ev · No. 3");
});
test("fatigue never discounts relief for a critical need", () => {
  const n = { ...initialNeeds(), hunger: 10, fun: 30 };
  stepAction(
    n,
    { duration: 1, hunger: 40, fun: 10 },
    { remaining: 1 },
    1,
    undefined,
    0.9,
  );
  assert.equal(n.hunger, 50);
  assert.equal(n.fun, 39);
});
test("a resident cannot use another resident's bed until reassigned", async () => {
  const h = await household();
  const [a, b] = h.people;
  const bed = h.items.find((x) => x.data.model === "bed");
  h.assignBed(a, bed);
  order(h, b, "bed", "sleep");
  h.step(50);
  assert.ok(!h.owner.has(bed, b));
  h.assignBed(b, bed);
  assert.equal(a.record.bedUid, undefined);
  order(h, b, "bed", "sleep");
  until(h, () => h.owner.has(bed, b));
});
