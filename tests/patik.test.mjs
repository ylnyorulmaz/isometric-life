import test from "node:test";
import assert from "node:assert/strict";
import { patik, zone } from "../src/patik.ts";
import { gridFor } from "../src/navigation.ts";
import { household } from "./support/household.mjs";

const ctx = {
  lotW: 6,
  lotD: 4,
  structure: {
    edges: new Set(["v:2,0", "v:2,1", "v:2,2"]),
    openings: [{ edge: "v:2,3", kind: "door" }],
  },
};
function make(data = {}) {
  const r = patik({ cell: [0, 0], dock: [0, 0], ...data });
  r.layout(gridFor(6, 4, []), ctx);
  return r;
}
function run(r, n) {
  for (let i = 0; i < n * 10; i++) r.tick(0.1);
}
test("Door separates rooms but the helper reaches the other side through it", () => {
  const r = make();
  assert.equal(zone([1, 1], ctx).length, 12);
  r.soil([5, 1]);
  r.soil([1, 0]);
  assert.equal(r.order("room", [4, 0]), "");
  let door = false;
  for (let i = 0; i < 200 && r.bot.mode === "room"; i++) {
    r.tick(0.1);
    if (String(r.bot.cell) === "3,3") door = true;
  }
  assert.ok(door);
  assert.equal(r.bot.cleaned, 1);
  assert.ok(r.bot.dirt.has("1,0"));
  r.order("home");
  run(r, 15);
  assert.equal(r.bot.dirt.size, 0);
});
test("Rebuilding discards blocked targets and moves a covered dock", () => {
  const r = make();
  r.order("spot", [2, 0]);
  r.tick(0.1);
  r.layout(gridFor(6, 4, [{ x: 0, z: 0, w: 3, d: 1 }]), ctx);
  assert.notDeepEqual(r.bot.dock, [0, 0]);
  assert.ok(r.order("spot", [2, 0]));
  assert.equal(r.bot.mode, "auto");
});
test("Battery reserve overrides commands and a charging robot resumes after reload", () => {
  const r = make({ battery: 20, cell: [4, 1] });
  assert.ok(r.order("wait"));
  run(r, 10);
  assert.deepEqual(r.bot.cell, [0, 0]);
  assert.ok(r.bot.battery > 20);
  const again = make(r.snapshot());
  assert.equal(again.bot.mode, "dock");
  for (let i = 0; i < 1200 && again.bot.mode === "dock"; i++) again.tick(0.1);
  assert.equal(again.bot.battery, 100);
  const flat = make({ battery: 0, cell: [5, 2] });
  run(flat, 5);
  assert.ok(flat.bot.battery > 0);
});
test("Follow crosses a wall via the door and releases a departing resident", () => {
  const r = make(),
    p = { cell: [3, 0] };
  r.order("follow", undefined, p);
  run(r, 20);
  assert.equal(r.bot.cell[0] >= 3, true);
  assert.notDeepEqual(r.bot.cell, p.cell);
  r.forget(p);
  assert.equal(r.bot.mode, "auto");
});
test("Wait, music, and social cooldown survive ordinary gameplay without farming fun", () => {
  const p = { name: "Deniz", needs: { fun: 35 } };
  const r = make();
  r.tick(0.1, "Caz");
  assert.ok(r.bot.dance > 0);
  r.order("wait");
  r.gesture("joke", p);
  run(r, 6);
  assert.equal(r.bot.dance, 0);
  const next = make(r.snapshot());
  next.gesture("pat", p);
  assert.equal(next.bot.favorite, p.name);
  assert.equal(next.bot.mode, "wait");
  assert.equal(p.needs.fun, 37);
  assert.equal(next.bot.bond, 34);
});
test("Home save, pause and a ginger passenger in the actual game loop", async () => {
  const h = await household(1, null);
  const r = h.robot,
    cat = h.pets[0].animal;
  assert.equal(r.bot.name, "Patik");
  r.bot.name = "Pıtırcık";
  h.pause(true);
  h.step(50);
  assert.equal(r.bot.time, 0);
  h.pause(false);
  assert.equal(r.order("spot", cat.cell), "");
  for (let i = 0; i < 160 && !cat.pose.lift; i++) h.step(50);
  assert.ok(cat.pose.lift > 0);
  r.order("wait");
  h.step(50);
  assert.equal(cat.pose.lift, 0);
  const { world, characters } = h.snapshot();
  const next = await household(1, world, characters);
  assert.equal(next.robot.bot.name, "Pıtırcık");
  assert.equal(next.robot.bot.mode, "wait");
});
