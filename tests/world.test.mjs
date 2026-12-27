import { test } from "node:test";
import assert from "node:assert/strict";
import { sanitizeWorld, expandLot } from "../src/world.ts";
import { toggleEdge, parseStructure } from "../src/structure.ts";
import { edgeKey } from "../src/edges.ts";

const catalog = [
  {
    id: "chair",
    name: "Chair",
    price: 1,
    size: [1, 1],
    position: [2, 2],
    interactions: [{ action: "Sit", duration: 1, fun: 1 }],
  },
];

test("sanitize keeps legacy layout as instances", () => {
  const world = sanitizeWorld({ layout: { chair: [4, 4] } }, catalog);
  assert.equal(world.instances.length, 1);
  assert.deepEqual([world.instances[0].x, world.instances[0].z], [4, 4]);
});

test("lot can grow and interior walls toggle on edges", () => {
  const world = sanitizeWorld(undefined, catalog);
  const before = world.lotW;
  assert.ok(expandLot(world));
  assert.equal(world.lotW, before + 2);
  const edge = edgeKey("h", 5, 5);
  assert.ok(toggleEdge(world.structure, edge, world.lotW, world.lotD));
  assert.ok(toggleEdge(world.structure, edge, world.lotW, world.lotD));
  assert.ok(!world.structure.edges.has(edge));
});

test("legacy cell walls migrate to edges", () => {
  const structure = parseStructure(["8,8"], [], 16, 16);
  assert.ok(structure.edges.has(edgeKey("h", 8, 7)));
  assert.ok(structure.edges.has(edgeKey("h", 8, 8)));
});