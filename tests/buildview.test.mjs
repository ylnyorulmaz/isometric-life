import { test } from "node:test";
import assert from "node:assert/strict";
import { Scene } from "three";
import { history, snapshot } from "../src/undo.ts";
import { worldScene } from "../src/worldscene.ts";
import { sanitizeWorld, expandLot } from "../src/world.ts";
import { wallScale } from "../src/visibility.ts";
test("cutaway reverses both axes over four turns", () => {
  for (const [q, v, h] of [
    [0, 1, 1],
    [1, 1, -1],
    [2, -1, -1],
    [3, -1, 1],
  ]) {
    for (const [axis, side] of [
      ["v", v],
      ["h", h],
    ]) {
      assert.equal(wallScale("cut", axis, side, q), 0.12);
      assert.equal(wallScale("cut", axis, -side, q), 1);
      assert.equal(wallScale("up", axis, side, q), 1);
      assert.equal(wallScale("down", axis, -side, q), 0.06);
    }
  }
});
test("roof preview and cutaway only affect geometry", () => {
  const scene = new Scene(),
    world = sanitizeWorld(undefined, []);
  world.roof = "gable";
  const before = structuredClone(world);
  const view = worldScene(scene, world);
  const roof = scene.getObjectByName("roof"),
    walls = scene.getObjectByName("structure");
  assert.equal(roof.visible, false);
  assert.equal(roof.children.length, 4);
  view.setView("cut", 0, true, 8, 8);
  assert.ok(roof.visible && walls.children.every((w) => w.scale.y === 1));
  view.setView("cut", 1, false, 8, 8);
  assert.ok(!roof.visible && walls.children.some((w) => w.scale.y < 1));
  assert.deepEqual(world, before);
});
test("history isolates sets, placement, model identity, lot dimensions and character cells", () => {
  const h = history(),
    world = sanitizeWorld(undefined, []),
    model = new Scene(),
    item = { model, x: 2 };
  const before = structuredClone(world);
  h.begin(snapshot(world, [item], [[1, 1]]));
  expandLot(world);
  world.structure.edges.add("h:3:3");
  world.fence = true;
  world.roof = "flat";
  world.floors["1,1"] = "wood";
  item.x = 5;
  h.commit(snapshot(world, [], [[3, 3]]));
  const back = h.step(-1);
  assert.deepEqual(back.world, before);
  assert.deepEqual(back.cells, [[1, 1]]);
  assert.equal(back.models[0].model, model);
  assert.equal(back.models[0].x, 2);
  back.world.structure.edges.clear();
  assert.deepEqual(h.step(1).world, world);
  assert.deepEqual(h.step(-1).world, before);
  h.commit(snapshot(world, [item], [[2, 2]]));
  assert.equal(h.canRedo, false);
});
test("history bounds memory and ignores no-op edits", () => {
  const h = history(2),
    s = (i) => snapshot({ i }, [], []);
  h.begin(s(0));
  for (const i of [1, 2, 3, 3]) h.commit(s(i));
  assert.equal(h.step(-1).world.i, 2);
  assert.equal(h.step(-1).world.i, 1);
  assert.equal(h.canUndo, false);
});
