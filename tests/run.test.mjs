// Double tap runs, and the latest move order replaces walks not yet done.
import { test } from "node:test";
import assert from "node:assert/strict";
import { Scene } from "three";
import { household } from "./support/household.mjs";
import { doubleTap, DOUBLE_TAP_MS } from "../src/doubleTap.ts";
import { actionQueue } from "../src/actionQueue.ts";
import { readActivities } from "../src/resume.ts";
import { character } from "../src/actor.ts";
import { defaultLook } from "../src/look.ts";
import { balanced } from "../src/personality.ts";
import { initialNeeds } from "../src/needs.ts";
import { locomotion, motionState } from "../src/motion.ts";

const frameMs = 50;
const far = [0, 23],
  other = [23, 0];
function until(h, done, limit = 20000, each = () => {}) {
  for (let i = 0; i < limit && !done(); i++) {
    h.step(frameMs);
    each();
  }
  assert.ok(done(), "condition not reached");
}
const walk = (goal, run = false) => ({
  type: "walk",
  goal,
  run,
  label: run ? "Koş" : "Yürü",
});

test("two quick taps on the same spot make a double tap", () => {
  const who = {};
  const first = { at: 1000, cell: [4, 4], who };
  assert.ok(doubleTap(first, { at: 1200, cell: [4, 4], who }));
  assert.ok(doubleTap(first, { at: 1200, cell: [5, 3], who }), "a finger wobble");
  assert.ok(!doubleTap(undefined, first));
  assert.ok(!doubleTap(first, { at: 1001 + DOUBLE_TAP_MS, cell: [4, 4], who }));
  assert.ok(!doubleTap(first, { at: 1200, cell: [7, 4], who }));
  assert.ok(!doubleTap(first, { at: 1200, cell: [4, 4], who: {} }));
});

test("drop removes matching orders and says whether the running one went", () => {
  const q = actionQueue();
  q.append(["walk", "eat", "walk", "sleep"], 1);
  q.tick(0, false, () => "started");
  assert.equal(q.drop((c) => c === "walk"), true);
  assert.deepEqual(q.list.map((e) => e.command), ["eat", "sleep"]);
  assert.equal(q.active, false, "the next order starts afresh");
  assert.equal(q.drop((c) => c === "walk"), false);
});

test("a new walk order replaces the walk underway", async () => {
  const near = [6, 10];
  // How far down a direct walk to the second spot goes anyway.
  const direct = await household(3);
  const d = direct.people[0];
  direct.enqueue(d, walk(near));
  let usual = 0;
  until(direct, () => !d.queue.list.length, 20000, () => {
    usual = Math.max(usual, d.record.cell[1]);
  });
  const h = await household(3);
  const p = h.people[0];
  h.enqueue(p, walk(far));
  h.step(frameMs * 10);
  assert.ok(p.route.length, "already on the way");
  const switched = p.record.cell[1];
  h.enqueue(p, walk(near));
  assert.deepEqual(
    [...p.queue.list.map((e) => String(e.command.goal))],
    [String(near)],
  );
  let deepest = 0;
  until(h, () => !p.queue.list.length, 20000, () => {
    deepest = Math.max(deepest, p.record.cell[1]);
  });
  assert.equal(String(p.record.cell), String(near));
  assert.ok(
    deepest <= Math.max(usual, switched + 1),
    "never went on towards the first spot",
  );
  assert.ok(usual <= 11 && deepest <= 11);
});

test("an object order cancels pending walks and goes straight to it", async () => {
  const h = await household(3);
  const p = h.people[0];
  const fridge = h.items.find((x) => x.data.id === "fridge");
  h.enqueue(p, walk(far), walk(other));
  h.step(frameMs * 10);
  h.enqueue(p, { type: "item", item: fridge, index: 0, label: "Ye" });
  assert.deepEqual(
    [...p.queue.list.map((e) => e.command.type)],
    ["item"],
  );
  let deepest = 0;
  until(h, () => p.pending?.item === fridge, 20000, () => {
    deepest = Math.max(deepest, p.record.cell[1]);
  });
  assert.ok(deepest <= 9, "did not wander off before using the fridge");
});

test("queued actions other than walks keep their place", async () => {
  const h = await household(3);
  const p = h.people[0];
  const fridge = h.items.find((x) => x.data.id === "fridge");
  h.enqueue(p, { type: "item", item: fridge, index: 0, label: "Ye" }, walk(far));
  h.enqueue(p, walk(other, true));
  assert.deepEqual(
    [...p.queue.list.map((e) => e.command.type + ":" + (e.command.goal ?? ""))],
    ["item:", "walk:" + other],
  );
});

test("a run covers the same ground much faster than a walk", async () => {
  const frames = async (run) => {
    const h = await household(3);
    const p = h.people[0];
    h.enqueue(p, walk(other, run));
    let n = 0,
      ran = false;
    until(h, () => !p.queue.list.length, 20000, () => {
      n++;
      ran ||= p.run;
    });
    assert.equal(String(p.record.cell), String(other));
    assert.equal(ran, run);
    assert.equal(p.run, false, "stops running on arrival");
    return n;
  };
  const walking = await frames(false),
    running = await frames(true);
  assert.ok(running < walking * 0.6, running + " vs " + walking);
});

test("a run order survives a reload and keeps running", async () => {
  const h = await household(3);
  h.enqueue(h.people[0], walk(other, true));
  h.step(frameMs * 4);
  const { world, characters } = h.snapshot();
  assert.equal(world.activities[0].plan[0].run, true);
  const next = await household(7, world, characters);
  const q = next.people[0];
  assert.equal(q.queue.list[0].command.run, true);
  until(next, () => q.run);
  until(next, () => !q.queue.list.length);
  assert.equal(String(q.record.cell), String(other));
  const plain = readActivities([
    { who: 1, queued: false, plan: [{ type: "walk", label: "Yürü", goal: [1, 1] }] },
  ]);
  assert.equal(plain[0].plan[0].run, undefined, "old saves still walk");
});

test("the run pose leans in, pumps bent arms and lifts the knees", () => {
  const pose = (running) => {
    const rig = character(new Scene(), defaultLook),
      s = motionState(1);
    let top = -Infinity;
    for (let i = 0; i < 40; i++) {
      locomotion(rig, s, initialNeeds(), balanced(), 0.12, 0.05, running);
      top = Math.max(top, rig.knees[0].rotation.x, rig.knees[1].rotation.x);
    }
    return { s, rig, top };
  };
  const w = pose(false),
    r = pose(true);
  assert.equal(w.s.run, 0);
  assert.equal(r.s.run, 1);
  assert.ok(r.rig.elbows[0].rotation.x < w.rig.elbows[0].rotation.x - 0.8);
  assert.ok(r.rig.spine.rotation.x > w.rig.spine.rotation.x + 0.1);
  assert.ok(r.top > w.top + 0.2, "higher knee lift in the swing");
});
