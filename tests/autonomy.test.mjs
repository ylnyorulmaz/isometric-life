import { test } from "node:test";
import assert from "node:assert/strict";
import { household } from "./helpers/household.mjs";

const DAY = 24 * 60;
function days(options) {
  const done = [];
  const home = household({
    ...options,
    onDone: (person, key, clock) => done.push({ person, key, clock }),
  });
  home.run(3 * DAY);
  return { home, done };
}

test("speed and frame rate do not change how a household lives", () => {
  const runs = [
    { speed: 1, fps: 60 },
    { speed: 3, fps: 60 },
    { speed: 3, fps: 12 },
  ].map((o) => days({ size: 2, ...o }).done.length);
  for (const count of runs)
    assert.ok(Math.abs(count - runs[0]) <= runs[0] * 0.05, runs.join());
});
// Sleeping actions: the sofa's "Uyu" and the bed's.
const slept = (d) => d.key === "sofa:1" || d.key === "bed:0";
test("a household with enough beds sleeps once a night and wakes at six", () => {
  const { home, done } = days({ size: 2, sofas: 2 });
  const nights = done.filter(slept);
  assert.equal(nights.length, 6);
  for (const { clock } of nights)
    assert.ok(Math.abs((clock % DAY) - 360) < 10, String(clock % DAY));
  assert.ok(home.minutesAsleepTogether > 3 * 300);
});
test("six residents can share one bed and one sofa without collapsing", () => {
  const { home, done } = days({ size: 6 });
  const sleepers = new Set(done.filter(slept).map((d) => d.person));
  assert.equal(sleepers.size, 6);
  for (const { record } of home.people)
    assert.ok(Math.min(...Object.values(record.needs)) > 10);
});
test("a lone resident sleeps in the bed rather than on the sofa", () => {
  const { done } = days({ size: 1 });
  assert.equal(done.filter((d) => d.key === "bed:0").length, 3);
  assert.equal(done.filter((d) => d.key === "sofa:1").length, 0);
});
test("when the bed is taken the second sleeper uses the sofa", () => {
  const { done } = days({ size: 2 });
  assert.equal(done.filter((d) => d.key === "bed:0").length, 3);
  assert.equal(done.filter((d) => d.key === "sofa:1").length, 3);
});
