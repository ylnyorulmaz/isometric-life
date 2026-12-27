import { test } from "node:test";
import assert from "node:assert/strict";
import {
  newParcel,
  serializeWorld,
  sanitizeWorld,
  parcels,
} from "../src/world.ts";
import { gridFor, pathTo } from "../src/navigation.ts";
import { structureForLot } from "../src/structure.ts";
import { edgeKey } from "../src/edges.ts";
const catalog = [
  {
    id: "sofa",
    name: "Sofa",
    price: 10,
    size: [4, 2],
    position: [3, 3],
    interactions: [],
  },
];
const saved = [
  { uid: "one", defId: "sofa", x: 4, z: 4, rot: 1 },
  { uid: "two", defId: "sofa", x: 7, z: 7, rot: 0 },
];
for (const { id } of parcels)
  test(id + " roundtrips empty, rotated and repeated furniture", () => {
    const world = newParcel(id, catalog);
    for (const instances of [[], saved, []]) {
      world.instances = instances;
      const record = structuredClone(serializeWorld(world, { paused: true }));
      assert.deepEqual(sanitizeWorld(record, catalog).instances, instances);
    }
  });
test("invalid furniture cannot poison valid neighbors", () => {
  const bad = [
    null,
    {},
    { ...saved[0], x: -1 },
    { ...saved[0], x: 15 },
    saved[0],
    { ...saved[0], uid: "overlap" },
    saved[1],
  ];
  assert.deepEqual(sanitizeWorld({ instances: bad }, catalog).instances, saved);
});
test("wall-aware diagonal steps require clear corners on both sides", () => {
  const structure = structureForLot(16, 16),
    ctx = { lotW: 16, lotD: 16, structure };
  const grid = gridFor(16, 16, []),
    route = () => pathTo(grid, [3, 3], [4, 4], ctx);
  assert.equal(route().length, 2);
  for (const wall of [
    edgeKey("h", 3, 3),
    edgeKey("v", 3, 3),
    edgeKey("h", 4, 3),
    edgeKey("v", 3, 4),
  ]) {
    structure.edges.add(wall);
    assert.equal(route().length, 3);
    structure.edges.delete(wall);
  }
  grid.setWalkableAt(4, 3, false);
  assert.equal(route().length, 3);
  grid.setWalkableAt(3, 4, false);
  assert.ok(route().length > 3);
});

import { Scene, Box3, Vector3 } from "three";
import { loadItems } from "../src/items.ts";
import { approachCells } from "../src/navigation.ts";
import { character } from "../src/actor.ts";
import { pose } from "../src/poses.ts";
import { tryActions, priority } from "../src/ai.ts";
import { initialNeeds } from "../src/needs.ts";
import { activeRate } from "../src/time.ts";
import { expandLot } from "../src/world.ts";
import { setOpeningOnEdge } from "../src/structure.ts";
test("rendering preserves empty lots, rotated sofa dimensions, approach and sleep", async () => {
  const scene = new Scene(),
    defs = [{ ...catalog[0], model: "sofa" }];
  assert.deepEqual(await loadItems(scene, defs, []), []);
  const [item] = await loadItems(scene, defs, saved);
  const size = new Box3().setFromObject(item.model).getSize(new Vector3());
  assert.ok(size.z > 3.8 && size.x < 2);
  const ctx = { lotW: 16, lotD: 16, structure: structureForLot(16, 16) };
  assert.equal(approachCells(item, [0, 0], ctx)[0][0], 6);
  ctx.structure.edges.add(edgeKey("v", 5, 4));
  assert.ok(
    !approachCells(item, [0, 0], ctx).some(([x, z]) => x === 6 && z === 4),
  );
  const rig = character(scene);
  rig.actor.position.set(6.5, 0.05, 5.5);
  pose(rig, item, "sleep", 2, 5);
  const head = rig.eyes[0].getWorldPosition(new Vector3());
  assert.ok(head.z > 6 && head.z < 8 && head.x >= 4 && head.x < 6);
});
test("AI tries reachable alternatives and avoids repeated night sleep", () => {
  const s = initialNeeds(),
    sleep = { animation: "sleep", energy: 65 };
  assert.equal(priority(sleep, s, true), 0);
  s.energy = 12;
  assert.ok(priority(sleep, s, true) > priority(sleep, s, false));
  const actions = [1, 3, 2].map((gain) => ({
    data: { interactions: [{ gain }] },
  }));
  const attempts = [];
  assert.ok(
    tryActions(
      actions,
      (_, a) => a.gain,
      (item) => {
        attempts.push(item.data.interactions[0].gain);
        return item === actions[2];
      },
    ),
  );
  assert.deepEqual(attempts, [3, 2]);
});
test("paused, background and build mode never advance the clock or needs", () => {
  for (const flag of [
    [true, false, false],
    [false, true, false],
    [false, false, true],
  ])
    assert.equal(activeRate(3, ...flag), 0);
  assert.equal(activeRate(3, false, false, false), 3);
});
test("an expanded lot retains doors and windows across save/reload", () => {
  const w = newParcel("home", catalog);
  setOpeningOnEdge(w.structure, edgeKey("v", 15, 3), "door", 16, 16);
  setOpeningOnEdge(w.structure, edgeKey("h", 3, 15), "window", 16, 16);
  expandLot(w);
  const reloaded = sanitizeWorld(serializeWorld(w, {}), catalog);
  assert.deepEqual(reloaded.structure.openings, w.structure.openings);
});
