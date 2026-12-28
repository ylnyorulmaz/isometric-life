// The house with rooms that a new game starts in.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { surround } from "../src/garden.ts";
import { rooms } from "../src/homePlan.ts";
import { approachCells, gridFor, pathTo } from "../src/navigation.ts";
import { canCross } from "../src/structure.ts";
import {
  footprint,
  newParcel,
  sanitizeWorld,
  serializeWorld,
} from "../src/world.ts";
import { household } from "./helpers/household.mjs";

const catalog = readdirSync("items")
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync("items/" + f, "utf8")));

function home() {
  const world = newParcel("rooms", catalog);
  surround(world, catalog);
  const items = world.instances.map((i) => {
    const data = catalog.find((d) => d.id === i.defId);
    const [w, d] = footprint(data, i.rot);
    return { x: i.x, z: i.z, w, d, rot: i.rot, data };
  });
  const ctx = {
    lotW: world.lotW,
    lotD: world.lotD,
    structure: world.structure,
  };
  return { world, items, ctx, grid: gridFor(world.lotW, world.lotD, items) };
}
const roomOf = (world, x, z) =>
  rooms.find(
    (r) =>
      x >= world.garden.x + r.x &&
      z >= world.garden.z + r.z &&
      x < world.garden.x + r.x + r.w &&
      z < world.garden.z + r.z + r.d,
  );

test("the new home is a larger house on a larger lot", () => {
  const { world } = home();
  assert.deepEqual([world.garden.w, world.garden.d], [24, 18]);
  assert.deepEqual([world.lotW, world.lotD], [32, 26]);
  assert.equal(world.parcelId, "rooms");
  const ids = world.instances.map((i) => i.defId);
  assert.equal(ids.filter((id) => id === "bed").length, 2);
  for (const id of ["treadmill", "easel", "sofa", "fridge", "toilet"])
    assert.ok(ids.includes(id), id);
});

test("every piece of furniture stands inside one room", () => {
  const { world, items, ctx } = home();
  for (const item of items) {
    if (item.data.outdoor) continue;
    const room = roomOf(world, item.x, item.z);
    assert.ok(room, item.data.id);
    for (let x = item.x; x < item.x + item.w; x++)
      for (let z = item.z; z < item.z + item.d; z++) {
        assert.ok(roomOf(world, x, z) === room, item.data.id + " spans rooms");
        if (x > item.x)
          assert.ok(
            canCross([x - 1, z], [x, z], ctx.lotW, ctx.lotD, ctx.structure),
          );
        if (z > item.z)
          assert.ok(
            canCross([x, z - 1], [x, z], ctx.lotW, ctx.lotD, ctx.structure),
          );
      }
  }
});

test("from the street every room and every object can be reached", () => {
  const { world, items, ctx, grid } = home();
  const street = [Math.floor(world.lotW / 2), world.lotD - 1];
  for (const item of items) {
    const goal = approachCells(item, street, ctx).find(
      (c) => grid.isWalkableAt(...c) && pathTo(grid, street, c, ctx).length,
    );
    assert.ok(goal, item.data.id + " at " + item.x + "," + item.z);
  }
  for (const r of rooms) {
    let reached = false;
    for (let x = r.x; x < r.x + r.w && !reached; x++)
      for (let z = r.z; z < r.z + r.d && !reached; z++) {
        const cell = [world.garden.x + x, world.garden.z + z];
        reached =
          grid.isWalkableAt(...cell) &&
          !!pathTo(grid, street, cell, ctx).length;
      }
    assert.ok(reached, r.name);
  }
});

test("rooms are walled off and joined by doors", () => {
  const { world, ctx } = home();
  const cross = (a, b) => {
    const at = ([x, z]) => [world.garden.x + x, world.garden.z + z];
    return canCross(at(a), at(b), ctx.lotW, ctx.lotD, ctx.structure);
  };
  assert.ok(!cross([10, 3], [12, 3]) || !cross([11, 3], [12, 3]), "bath | bed");
  assert.ok(!cross([13, 6], [13, 7]), "bedroom wall");
  assert.ok(cross([14, 6], [14, 7]), "bedroom door");
  assert.ok(!cross([17, 12], [18, 12]), "study | gym");
  assert.ok(cross([3, 6], [3, 7]), "kitchen opens to the living room");
});

test("the house with rooms survives a save and load", () => {
  const { world } = home();
  const record = serializeWorld(world, { journal: undefined });
  const loaded = sanitizeWorld(JSON.parse(JSON.stringify(record)), catalog);
  assert.deepEqual(loaded.instances, world.instances);
  assert.deepEqual(
    [...loaded.structure.edges].sort(),
    [...world.structure.edges].sort(),
  );
  assert.deepEqual(loaded.structure.openings, world.structure.openings);
  assert.deepEqual(loaded.floors, world.floors);
  assert.deepEqual(loaded.garden, world.garden);
  const before = structuredClone(loaded.instances);
  surround(loaded, catalog);
  assert.deepEqual(loaded.instances, before, "no second yard");
});

test("an older save keeps its 16 by 16 house", () => {
  const old = sanitizeWorld(
    {
      calendarStart: "2026-04-01",
      parcelId: "home",
      instances: [{ uid: "sofa", defId: "sofa", x: 5, z: 4, rot: 0 }],
    },
    catalog,
  );
  assert.equal(old.parcelId, "home");
  assert.deepEqual([old.lotW, old.lotD], [16, 16]);
  assert.deepEqual(
    old.instances.map((i) => i.defId),
    ["sofa"],
  );
});

test("two residents walk in from the yard and each sleeps in a bed", () => {
  const done = [];
  const h = household({
    size: 2,
    parcel: "rooms",
    onDone: (person, key) => done.push({ person, key }),
  });
  h.run(3 * 24 * 60);
  assert.equal(done.filter((d) => d.key === "bed:0").length, 6);
  assert.equal(done.filter((d) => d.key === "sofa:1").length, 0);
  for (const { record } of h.people)
    assert.ok(Math.min(...Object.values(record.needs)) > 10);
});
