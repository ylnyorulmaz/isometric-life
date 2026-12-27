import { test } from "node:test";
import assert from "node:assert/strict";
import { stepSimulation, stepMovement, stepAction } from "../src/simulation.ts";
import { initialNeeds } from "../src/needs.ts";
const tick = {
  seconds: 2,
  clock: 1439,
  calendarStart: "2026-12-25",
  speed: 2,
  paused: false,
  hidden: false,
  building: false,
};
const resident = () => ({ record: { needs: initialNeeds() }, route: [] });
test("pause, build and background freeze the whole tick", () => {
  for (const mode of ["paused", "building", "hidden"]) {
    const p = resident();
    const state = stepSimulation({ ...tick, [mode]: true }, [p]);
    assert.deepEqual(state, {
      clock: 1439,
      sleeping: false,
      dt: 0,
      movementDt: 0,
    });
    assert.deepEqual(p.record.needs, initialNeeds());
  }
});
test("a mixed household crosses midnight normally and only skips when all sleep", () => {
  const a = resident(),
    b = resident();
  a.pending = {
    index: 0,
    item: { data: { interactions: [{ animation: "sleep" }] } },
  };
  assert.equal(stepSimulation(tick, [a, b]).clock, 1443);
  b.pending = a.pending;
  b.route = [[1, 1]];
  assert.equal(stepSimulation(tick, [a, b]).clock, 1443);
  b.route = [];
  const result = stepSimulation(tick, [a, b]);
  assert.equal(result.clock, 1679);
  assert.equal(result.dt, 4);
  assert.ok(a.record.needs.energy < 82 && a.record.needs.energy > 75);
  assert.deepEqual(a.record.needs, b.record.needs);
});
test("diagonal travel ends at the cell centre without overshooting", () => {
  let pos = { x: 0.5, z: 0.5, heading: 0 };
  for (let i = 0; i < 8; i++)
    pos = stepMovement(pos, pos.heading, [1, 1], 0.05);
  assert.equal(pos.arrived, true);
  assert.deepEqual([pos.x, pos.z], [1.5, 1.5]);
});
test("timed effects apply once and never during an interrupted action", () => {
  const n = initialNeeds(),
    a = { duration: 2, hunger: 10, action: "eat" },
    pending = { remaining: 2 };
  assert.equal(stepAction(n, a, { remaining: 2 }, 1), false);
  assert.deepEqual(n, initialNeeds());
  assert.equal(stepAction(n, a, pending, 3), true);
  assert.equal(stepAction(n, a, pending, 1), false);
  assert.equal(n.hunger, 74);
});
