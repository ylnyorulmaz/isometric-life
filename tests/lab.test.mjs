import test from "node:test";
import assert from "node:assert/strict";
import { modes, run, observeStall, offlineAudit } from "./lab/run.mjs";
import { options, summarize } from "./lab/report.mjs";

test("simulation matrix validates limits, modes and seed progression", () => {
  const o = options(
    ["--days", "365", "--people", "all", "--mode", "all", "--runs", "100"],
    modes,
  );
  assert.equal(o.days, 365);
  assert.equal(o.sizes.length, 6);
  assert.deepEqual(o.modes, modes);
  for (const args of [
    ["--mode", "typo"],
    ["--people", "0"],
    ["--days", "-1"],
    ["--days", "366"],
    ["--runs", "0.5"],
    ["--seed", "4294967295", "--runs", "2"],
  ])
    assert.throws(() => options(args, modes));
});

test("a stalled ticket counts once and advancing sleep is not a stall", () => {
  const state = { minutes: 0, longest: 0, count: 0 };
  const p = {
    record: { cell: [0, 0] },
    route: [],
    queue: { list: [{ ticket: 1 }] },
  };
  for (let i = 0; i < 6; i++) observeStall(state, p, 30);
  assert.equal(state.count, 1);
  for (let i = 0; i < 10; i++) {
    p.pending = { elapsed: i };
    observeStall(state, p, 30);
  }
  assert.equal(state.count, 1);
  assert.equal(state.minutes, 0);
});

test("offline reload stops at 24 hours without billing or clock changes", async () => {
  const rows = await offlineAudit();
  assert.deepEqual(rows[3].needs, rows[5].needs);
  assert.ok(rows[2].needs.hunger > rows[3].needs.hunger);
});

test("CI balance regression: reproducible art shift, ledger, demand and pets", async () => {
  const scenario = { days: 1, people: 2, mode: "art", seed: 17 };
  const a = await run(scenario),
    b = await run(scenario);
  assert.deepEqual(a, b);
  assert.equal(a.stalls, 0);
  assert.equal(a.queue.rejected, 0);
  assert.equal(a.economy.shifts, 1);
  assert.equal(a.economy.sales, 2);
  assert.equal(a.economy.expenses, 40);
  assert.deepEqual(a.economy.dailyBalances, [a.economy.end]);
  assert.ok(a.economy.end > 1200 && a.economy.end < 1300);
  assert.ok(a.robot.cleaned > 0);
  assert.deepEqual(
    a.animals.map((x) => x.breed),
    ["cat", "corgi"],
  );
  assert.equal(summarize([a, b]).balance, a.economy.end);
});

test("one resident, no companion injection, no unearned income", async () => {
  const a = await run({
    mode: "idle",
    days: 1,
    people: 1,
    seed: 1,
    pets: "none",
    profile: "balanced",
  });
  assert.equal(a.residents.length, 1);
  assert.equal(a.animals.length, 0);
  assert.equal(a.economy.end, 1170);
  assert.equal(a.stalls, 0);
});

test("a resident crossing the kitchen exit does not cancel the second day's art orders", async () => {
  const r = await run({days: 2, people: 2, mode: "art", seed: 17});
  assert.equal(r.queue.rejected, 0);
  assert.equal(r.economy.shifts, 2);
  assert.equal(r.economy.sales, 4);
  assert.equal(r.stalls, 0);
});
