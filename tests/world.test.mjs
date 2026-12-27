import { test } from "node:test";
import assert from "node:assert/strict";
import { sanitizeWorld, expandLot } from "../src/world.ts";
import { toggleWall } from "../src/structure.ts";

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

test("lot can grow and interior walls toggle", () => {
  const world = sanitizeWorld(undefined, catalog);
  const before = world.lotW;
  assert.ok(expandLot(world));
  assert.equal(world.lotW, before + 2);
  assert.ok(toggleWall(world.structure, [5, 5], world.lotW, world.lotD));
  assert.ok(toggleWall(world.structure, [5, 5], world.lotW, world.lotD));
  assert.ok(!world.structure.walls.has("5,5"));
});