// Pictures and mirrors hang on walls, block no one and can be looked at.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { Group, Scene } from "three";
import { household } from "./support/household.mjs";
import { wallFacing, frontCell } from "../src/wallDecor.ts";
import { newParcel, sanitizeWorld } from "../src/world.ts";
import { builders } from "../src/models.ts";
import { character } from "../src/actor.ts";
import { pose } from "../src/poses.ts";
import { edgeKey } from "../src/edges.ts";

const catalog = readdirSync("items")
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync("items/" + f, "utf8")));
const decor = ["painting", "photos", "mirror"];

test("a decoration faces away from the wall beside its cell", () => {
  const structure = {
    edges: new Set([edgeKey("h", 3, 1), edgeKey("v", 6, 4)]),
    openings: [],
  };
  assert.equal(wallFacing([3, 2], structure), 0, "north wall");
  assert.deepEqual(frontCell([3, 2], 0), [3, 3]);
  assert.equal(wallFacing([7, 4], structure), Math.PI / 2, "west wall");
  assert.deepEqual(frontCell([7, 4], Math.PI / 2), [8, 4]);
  assert.equal(wallFacing([6, 4], structure), -Math.PI / 2, "east wall");
  assert.equal(wallFacing([3, 1], structure), Math.PI, "south wall");
  assert.equal(wallFacing([9, 9], structure), undefined, "no wall");
  const windowed = {
    edges: structure.edges,
    openings: [{ edge: edgeKey("h", 3, 1), kind: "window" }],
  };
  assert.equal(wallFacing([3, 2], windowed), undefined, "not on a window");
});

test("the wall decorations exist and their models stay against the wall", () => {
  for (const id of decor) {
    const def = catalog.find((d) => d.id === id);
    assert.ok(def?.wall, id);
    assert.equal(def.interactions[0].animation, "look");
    const g = new Group();
    builders[def.model](g);
    g.traverse((m) => {
      if (m.isMesh) assert.ok(m.position.z < -0.35 && m.position.y > 1, id);
    });
  }
});

test("a new house comes with decorations on its walls, kept on reload", () => {
  const home = newParcel("rooms", catalog);
  const hung = home.instances.filter((i) => decor.includes(i.defId));
  assert.equal(hung.length, 4);
  for (const i of hung)
    assert.notEqual(wallFacing([i.x, i.z], home.structure), undefined, i.uid);
  // The mirror hangs above the sink and both survive a save round trip.
  const again = sanitizeWorld(structuredClone(home), catalog);
  assert.ok(again.instances.some((i) => i.defId === "mirror"));
  assert.ok(again.instances.some((i) => i.defId === "sink"));
  assert.equal(again.instances.length, home.instances.length);
});

test("a Sude walks up to a painting, looks at it and enjoys it", async () => {
  const h = await household(4, newParcel("rooms", catalog));
  const p = h.people[0];
  const painting = h.items.find((i) => i.data.id === "painting");
  assert.ok(h.grid.isWalkableAt(painting.x, painting.z), "blocks no one");
  h.enqueue(p, { type: "item", item: painting, index: 0, label: "Bak" });
  let i = 0;
  while (!(p.pending && !p.route.length) && i++ < 20000) h.step(50);
  assert.ok(p.pending?.item === painting, "looking at it");
  const turn = wallFacing([painting.x, painting.z], h.worldState.structure);
  const spots = [
    String(frontCell([painting.x, painting.z], turn)),
    String([painting.x, painting.z]),
  ];
  assert.ok(spots.includes(String(p.record.cell)), "stands in front of it");
  const fun = p.record.needs.fun;
  while (p.pending && i++ < 40000) h.step(50);
  assert.ok(p.record.needs.fun > fun);
});

test("the look pose tips the head up with the hands behind", () => {
  const rig = character(new Scene());
  rig.actor.position.set(3.5, 0.05, 3.5);
  const item = { x: 3, z: 2, w: 1, d: 1, data: { model: "painting" } };
  pose(rig, item, "look", 2, 3);
  assert.ok(rig.head.rotation.x < -0.1);
  assert.ok(rig.arms.every((a) => a.rotation.x > 0.3));
  // Facing the picture: the body turns to the north wall.
  const facing = rig.actor.rotation.y + rig.body.rotation.y;
  assert.ok(Math.abs(Math.cos(facing) + 1) < 1e-6);
});
