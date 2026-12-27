import { test } from "node:test";
import assert from "node:assert/strict";
import { houseCat } from "../src/cat.ts";
import { gingerCat } from "../src/catModel.ts";
import { Scene, OrthographicCamera } from "three";
import { gridFor } from "../src/navigation.ts";
import { structureForLot, toggleEdge } from "../src/structure.ts";
import { edgeKey } from "../src/edges.ts";
import { sanitizeWorld, serializeWorld } from "../src/world.ts";

const ctx = { lotW: 16, lotD: 16, structure: structureForLot(16, 16) };
const empty = gridFor(16, 16, []);
test("a legacy home gains one pet without changing residents or furniture", () => {
  const cat = houseCat(),
    residents = [{ record: { cell: [0, 0] }, route: [] }];
  cat.reset(undefined, empty, ctx, residents);
  assert.deepEqual(cat.cell, [9, 8]);
  const w = sanitizeWorld(undefined, []);
  const saved = serializeWorld(w, { catCell: cat.cell });
  const restored = houseCat();
  restored.reset(saved.catCell, empty, ctx, residents);
  assert.deepEqual(restored.cell, cat.cell);
  assert.deepEqual(w.instances, []);
  assert.equal(residents.length, 1);
});
test("invalid or obstructed pet positions recover on the new floor plan", () => {
  const cat = houseCat(),
    floor = gridFor(16, 16, [{ x: 9, z: 8, w: 1, d: 1 }]);
  for (const old of [[9, 8], [20, 22], null, [-1, 4], ["2", 2], [7, 7]]) {
    cat.reset(old, floor, ctx, [{ record: { cell: [7, 7] }, route: [] }]);
    assert.ok(floor.isWalkableAt(...cat.cell));
    assert.notDeepEqual(cat.cell, [7, 7]);
  }
  cat.reset([1, 1], gridFor(16, 16, [{ x: 0, z: 0, w: 16, d: 16 }]), ctx, []);
  assert.equal(cat.cell, undefined);
});
test("the cat cannot cut through a solid partition or step onto furniture", () => {
  const structure = structureForLot(16, 16);
  for (let i = 0; i < 16; i++)
    toggleEdge(structure, edgeKey("v", 7, i), 16, 16);
  const floor = gridFor(16, 16, [{ x: 6, z: 5, w: 1, d: 3 }]);
  const cat = houseCat(() => 0.01);
  cat.reset([7, 7], floor, ctx, []);
  let moved = false;
  for (let i = 0; i < 2000; i++) {
    cat.update(0.05, floor, { ...ctx, structure }, []);
    if (cat.pose.z !== 7.5) moved = true;
    assert.ok(cat.pose.x < 8);
    assert.ok(
      floor.isWalkableAt(Math.floor(cat.pose.x), Math.floor(cat.pose.z)),
    );
  }
  assert.ok(moved);
});
test("a resting cat makes way for a resident and freezes on pause", () => {
  const cat = houseCat(() => 0);
  cat.reset([4, 4], empty, ctx, []);
  const people = [
    {
      record: { cell: [3, 4] },
      route: [
        [4, 4],
        [5, 4],
      ],
    },
  ];
  for (let i = 0; i < 6; i++) cat.update(0.05, empty, ctx, people);
  assert.deepEqual(cat.cell, [4, 5]);
  const before = { ...cat.pose };
  cat.update(0, empty, ctx, people);
  assert.deepEqual(cat.pose, before);
});
test("petting produces a temporary heart without changing the cell", () => {
  const cat = houseCat(),
    scene = new Scene(),
    camera = new OrthographicCamera(),
    view = gingerCat(scene);
  cat.reset([5, 5], empty, ctx, []);
  cat.pet();
  view.draw(cat.pose, camera);
  assert.ok(cat.pose.affection > 0);
  for (let i = 0; i < 40; i++) cat.update(0.05, empty, ctx, []);
  view.draw(cat.pose, camera);
  assert.equal(cat.pose.affection, 0);
  assert.deepEqual(cat.cell, [5, 5]);
  assert.equal(scene.children.length, 1);
});
