import { test } from "node:test";
import assert from "node:assert/strict";
import { gridFor, pathTo, shuffleLayout } from "../src/navigation.ts";
import { canCross, structureForLot, toggleEdge } from "../src/structure.ts";
import { edgeKey } from "../src/edges.ts";
test("no diagonal corner cutting or walking onto occupied cells", () => {
  const grid = gridFor(16, 16, [{ x: 1, z: 0, w: 1, d: 1 }]);
  assert.deepEqual(pathTo(grid, [0, 0], [1, 0]), []);
  assert.deepEqual(pathTo(grid, [0, 0], [1, 1]), [
    [0, 0],
    [0, 1],
    [1, 1],
  ]);
  assert.equal(pathTo(grid, [1, 1], [3, 3]).length, 3);
});
test("interior wall edges block movement", () => {
  const structure = structureForLot(16, 16);
  toggleEdge(structure, edgeKey("v", 5, 5), 16, 16);
  const grid = gridFor(16, 16, []);
  const ctx = { lotW: 16, lotD: 16, structure };
  assert.ok(!canCross([5, 5], [6, 5], 16, 16, structure));
  assert.ok(canCross([5, 5], [5, 6], 16, 16, structure));
  const direct = pathTo(grid, [5, 5], [6, 5]);
  const walled = pathTo(grid, [5, 5], [6, 5], ctx);
  assert.deepEqual(direct, [
    [5, 5],
    [6, 5],
  ]);
  assert.ok(walled.length > direct.length);
});
test("shuffle protects both ends of a step", () => {
  const step = [
    [6, 7],
    [7, 8],
  ];
  let layout = [
    { x: 1, z: 1, w: 4, d: 2 },
    { x: 8, z: 3, w: 2, d: 2 },
  ];
  for (let i = 0; i < 100; i++) {
    layout = shuffleLayout(16, 16, layout, step);
    const grid = gridFor(16, 16, layout);
    assert.equal(pathTo(grid, ...step).length, 2);
  }
});
