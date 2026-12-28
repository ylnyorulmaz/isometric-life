import { test } from "node:test";
import assert from "node:assert/strict";
import {
  slices,
  stepAction,
  stepMovement,
  stepSimulation,
  wakes,
} from "../src/simulation.ts";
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
const bed = { action: "Uyu", animation: "sleep", duration: 9, energy: 65 };
const resident = () => ({ record: { needs: initialNeeds() }, route: [] });
test("pause, build and background freeze the whole tick", () => {
  for (const mode of ["paused", "building", "hidden"]) {
    const p = resident();
    const state = stepSimulation({ ...tick, [mode]: true }, [p]);
    assert.deepEqual(state, {
      clock: 1439,
      sleeping: false,
      dt: 0,
    });
    assert.deepEqual(p.record.needs, initialNeeds());
  }
});
test("a mixed household crosses midnight normally and only skips when all sleep", () => {
  const a = resident(),
    b = resident();
  a.pending = {
    index: 0,
    item: { data: { interactions: [bed] } },
  };
  assert.equal(stepSimulation(tick, [a, b]).clock, 1443);
  b.pending = a.pending;
  b.route = [[1, 1]];
  assert.equal(stepSimulation(tick, [a, b]).clock, 1443);
  b.route = [];
  const result = stepSimulation(tick, [a, b]);
  assert.equal(result.clock, 1679);
  assert.equal(result.dt, 4);
  assert.ok(a.record.needs.energy > 82);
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

const sleeper = (energy) => {
  const p = resident();
  p.record.needs.energy = energy;
  p.pending = { index: 0, item: { data: { interactions: [bed] } } };
  return p;
};
// Sleeps for the given game minutes and returns the needs.
function sleepFor(minutes, others, speed = 1) {
  const p = sleeper(30);
  let clock = 22 * 60;
  while (clock < 22 * 60 + minutes - 1e-6)
    clock = stepSimulation({ ...tick, clock, speed, seconds: 1 / 60 }, [
      p,
      ...others,
    ]).clock;
  return p.record.needs;
}
test("the same game minutes of sleep restore the same energy alone or together", () => {
  const alone = sleepFor(120, []),
    awake = sleepFor(120, [resident()]),
    fast = sleepFor(120, [resident()], 3),
    together = sleepFor(120, [sleeper(30)]);
  for (const other of [awake, fast, together])
    for (const key of Object.keys(alone))
      assert.ok(Math.abs(alone[key] - other[key]) < 0.5, key);
  assert.ok(alone.energy > 70 && alone.energy < 76);
});
test("a short nap is not a full night and keeps what it earned", () => {
  const { energy } = sleepFor(9, [resident()]);
  assert.ok(energy > 32 && energy < 35, String(energy));
});
test("sleep ends when rested, but a sleeping household stays in bed until morning", () => {
  const rested = { ...initialNeeds(), energy: 100 };
  assert.equal(wakes({ ...rested, energy: 99 }, 12 * 60, false), false);
  assert.equal(wakes(rested, 2 * 60, false), true);
  assert.equal(wakes(rested, 2 * 60, true), false);
  assert.equal(wakes(rested, 6 * 60, true), true);
});
test("long frames are split and a stall never jumps ahead", () => {
  assert.deepEqual(slices(1 / 60, 1), { count: 1, seconds: 1 / 60 });
  assert.equal(slices(0.1, 3).count, 6);
  assert.equal(slices(0, 0).count, 1);
  assert.equal(slices(NaN, 1).seconds, 0);
  const { count, seconds } = slices(60, 1);
  assert.equal(count * seconds, 0.25);
});
