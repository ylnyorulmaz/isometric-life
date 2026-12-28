import { test } from "node:test";
import assert from "node:assert/strict";
import { houseCat } from "../src/cat.ts";
import { gridFor } from "../src/navigation.ts";
import { structureForLot, toggleEdge } from "../src/structure.ts";
import { edgeKey } from "../src/edges.ts";
import { sanitizeWorld, serializeWorld } from "../src/world.ts";

const context = { lotW: 16, lotD: 16, structure: structureForLot(16, 16) };
const sofa = {
  uid: "old",
  x: 5,
  z: 4,
  w: 4,
  d: 2,
  rot: 0,
  data: { model: "sofa" },
};
const memory = {
  uid: "old",
  kind: "sofa",
  anchor: [7, 5],
  spot: [7, 6],
  naps: 3,
  absence: 0,
};
function run(cat, items, from = [7, 6], ctx = context, people = []) {
  const grid = gridFor(16, 16, items);
  cat.reset(from, grid, ctx, people, items);
  return (seconds) => {
    for (let i = 0; i < seconds * 20; i++) {
      cat.update(0.05, grid, ctx, people);
      assert.ok(grid.isWalkableAt(...cat.cell));
    }
  };
}
const make = (m) => houseCat(() => 0.2, m);

test("two separate naps establish a favorite and only one credit is given per nap", () => {
  const cat = make(),
    tick = run(cat, [sofa]);
  tick(8);
  assert.equal(cat.bond.snapshot, undefined);
  tick(5);
  assert.equal(cat.bond.snapshot.naps, 1);
  assert.ok(cat.pose.sleep > 0.9);
  tick(25);
  assert.ok(cat.bond.snapshot.naps >= 2);
  assert.match(cat.bond.takeMessage(), /benimsedi/);
  assert.equal(cat.bond.takeMessage(), "");
});
test("follows a moved and rotated favorite even with an identical seat at the old address", () => {
  const cat = make(memory);
  const tick = run(cat, [
    { ...sofa, uid: "copy" },
    { ...sofa, x: 11, z: 9, w: 2, d: 4, rot: 1 },
  ]);
  tick(14);
  assert.deepEqual(cat.bond.snapshot.anchor, [12, 11]);
  assert.equal(cat.bond.snapshot.uid, "old");
  assert.match(cat.bond.takeMessage(), /yeni yerinde/);
});
test("waits on the empty footprint, remembers elapsed absence through save, welcomes a replacement", () => {
  const cat = make(memory);
  run(cat, [])(10);
  assert.deepEqual(cat.cell, memory.anchor);
  assert.ok(cat.pose.longing > 0.9);
  assert.match(cat.bond.takeMessage(), /bekliyor/);
  const saved = serializeWorld(sanitizeWorld(undefined, []), {
    catMemory: cat.bond.snapshot,
    catCell: cat.cell,
  });
  const again = make(saved.catMemory);
  const tick = run(again, [], saved.catCell);
  again.update(0, gridFor(16, 16, []), context, []);
  assert.equal(again.bond.snapshot.absence, saved.catMemory.absence);
  tick(3);
  assert.ok(again.bond.snapshot.absence > saved.catMemory.absence);
  run(again, [{ ...sofa, uid: "new" }], again.cell)(8);
  assert.equal(again.bond.snapshot.uid, "new");
  assert.equal(again.bond.snapshot.absence, 0);
  assert.match(again.bond.takeMessage(), /kavuştu/);
});
test("after a finite absence a new resting place can become a favorite", () => {
  const cat = make(memory);
  run(cat, [
    { ...sofa, uid: "puf", data: { model: "stool" }, x: 10, z: 10, w: 2 },
  ])(165);
  assert.equal(cat.bond.snapshot.uid, "puf");
  assert.ok(cat.bond.snapshot.naps >= 2);
});
test("repeated layout resets cannot create naps or lose a favorite on undo", () => {
  const cat = make(memory);
  for (let i = 0; i < 6; i++) run(cat, i % 2 ? [sofa] : []);
  assert.deepEqual(cat.bond.snapshot, memory);
  assert.equal(cat.bond.missing, false);
  assert.equal(cat.bond.takeMessage(), "");
});
test("a wall cannot be crossed to revisit a lost spot and residents take precedence", () => {
  const structure = structureForLot(16, 16);
  for (let i = 0; i < 16; i++)
    toggleEdge(structure, edgeKey("v", 7, i), 16, 16);
  const cat = make(memory),
    tick = run(cat, [], [9, 6], { ...context, structure });
  for (let i = 0; i < 40; i++) {
    tick(1);
    assert.ok(cat.cell[0] > 7);
  }
  assert.equal(cat.bond.waiting, false);
  const other = make(memory);
  run(other, [], [7, 7], context, [
    { record: { cell: memory.anchor }, route: [] },
  ])(9);
  assert.deepEqual(other.cell, memory.spot);
});
test("damaged saves revert to exploration", () => {
  for (const invalid of [
    { naps: Infinity },
    { kind: "fridge" },
    { uid: "" },
    { spot: [NaN, 0] },
    { absence: -1 },
    { anchor: [99, 0] },
    { anchor: [23, 2] },
  ]) {
    const cat = make({ ...memory, ...invalid });
    run(cat, [sofa]);
    assert.equal(cat.bond.snapshot, undefined);
  }
});
