import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { surround, extendHome } from "../src/garden.ts";
import { gridFor, pathTo } from "../src/navigation.ts";
import {
  expandLot,
  footprint,
  newParcel,
  sanitizeWorld,
  serializeWorld,
} from "../src/world.ts";
import { setOpeningOnEdge } from "../src/structure.ts";
const catalog = readdirSync("items")
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync("items/" + f)));
function rects(w) {
  return w.instances.map((i) => {
    const [w, d] = footprint(
      catalog.find((a) => a.id === i.defId),
      i.rot,
    );
    return { ...i, w, d };
  });
}
function reload(w) {
  const next = sanitizeWorld(structuredClone(serializeWorld(w, {})), catalog);
  surround(next, catalog);
  return next;
}
test("old home, pet memories and residents move together exactly once", () => {
  const w = newParcel("home", catalog);
  const person = { cell: [0, 0] },
    pet = { cell: [1, 2], memory: { anchor: [4, 5], spot: [4, 6] } };
  w.floors["3,4"] = "kilim";
  w.wallColors["v:-1,3"] = "mavi";
  setOpeningOnEdge(w.structure, "v:-1,3", "window", 16, 16);
  const original = structuredClone(w.instances);
  surround(w, catalog, [person], [pet]);
  assert.deepEqual(person.cell, [4, 4]);
  assert.deepEqual(pet, {
    cell: [5, 6],
    memory: { anchor: [8, 9], spot: [8, 10] },
  });
  assert.equal(w.wallColors["v:3,7"], "mavi");
  assert.equal(w.floors["7,8"], "kilim");
  assert.equal(w.structure.openings[0].edge, "v:3,7");
  assert.deepEqual(
    w.instances.slice(0, original.length),
    original.map((i) => ({ ...i, x: i.x + 4, z: i.z + 4 })),
  );
  const saved = reload(w);
  assert.deepEqual(saved.instances, w.instances);
  assert.equal(saved.lotW, 24);
  assert.deepEqual(saved.garden, w.garden);
});
test("all four sides and the street path are accessible through the door", () => {
  const w = newParcel("home", catalog);
  surround(w, catalog);
  const grid = gridFor(w.lotW, w.lotD, rects(w));
  assert.equal(grid.isWalkableAt(2, 2), false);
  for (const goal of [
    [0, 10],
    [10, 0],
    [23, 10],
    [12, 23],
  ]) {
    const path = pathTo(grid, [4, 4], goal, w);
    assert.deepEqual(path.at(-1), goal);
    assert.ok(path.some(([x, z]) => x === 12 && z === 20));
  }
});
test("front extension respects obstacles, moves the door and survives reload", () => {
  const w = newParcel("home", catalog);
  surround(w, catalog);
  assert.equal(extendHome(w, [{ x: 7, z: 20, w: 1, d: 1 }]), false);
  assert.equal(extendHome(w, rects(w)), true);
  const next = reload(w);
  assert.equal(next.garden.d, 17);
  assert.equal(next.structure.openings.at(-1).edge, "h:12,20");
  assert.ok(
    pathTo(gridFor(24, 24, rects(next)), [4, 4], [12, 23], next).length,
  );
  expandLot(next);
  assert.ok(!next.structure.edges.has("h:12,23"));
});
test("empty plots keep a buildable lawn without a phantom house", () => {
  const w = newParcel("wide", catalog);
  surround(w, catalog);
  assert.equal(reload(w).garden.w, 0);
  assert.equal(w.instances.length, 0);
  assert.equal(extendHome(w, []), false);
});
