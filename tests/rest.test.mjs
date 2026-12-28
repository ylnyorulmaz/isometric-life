// Lying down, sitting, the fridge door and house doors move naturally.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { Group, Scene, Vector3 } from "three";
import { character } from "../src/actor.ts";
import { builders } from "../src/models.ts";
import { pose } from "../src/poses.ts";
import { newParcel } from "../src/world.ts";
import { worldScene, DOOR_OPEN } from "../src/worldscene.ts";
import { parseEdge } from "../src/edges.ts";

const catalog = readdirSync("items")
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync("items/" + f, "utf8")));
const bed = { x: 6, z: 4, w: 2, d: 4, rot: 0, data: { model: "bed" } };
const sofa = { x: 5, z: 4, w: 4, d: 2, data: { model: "sofa" } };

test("a sleeper first sits on the bed's edge, then lies back", () => {
  const rig = character(new Scene());
  rig.actor.position.set(5.5, 0.05, 5.5);
  pose(rig, bed, "sleep", 0.55, 8);
  assert.ok(rig.body.rotation.x > -0.5, "still upright on the edge");
  assert.ok(rig.legs[0].rotation.x < -1.2, "knees bent over the side");
  assert.ok(rig.eyes[0].scale.y > 0.045, "eyes still open");
  const hip = rig.legs[0].getWorldPosition(new Vector3());
  assert.ok(hip.x > 6 && hip.x < 6.8, "seated on the near edge");
  pose(rig, bed, "sleep", 3, 8);
  assert.ok(Math.abs(rig.body.rotation.x + Math.PI / 2) < 1e-6, "lying flat");
  assert.ok(rig.elbows[0].rotation.x < -1.2, "a hand on the chest");
  assert.ok(rig.head.rotation.z > 0.1, "head turned on the pillow");
  // Getting up goes back through sitting.
  pose(rig, bed, "sleep", 9, 0.4);
  assert.ok(rig.body.rotation.x > -1);
});

test("on the sofa a sleeper curls the legs more than in bed", () => {
  const a = character(new Scene()),
    b = character(new Scene());
  a.actor.position.set(5.5, 0.05, 6.5);
  b.actor.position.set(5.5, 0.05, 5.5);
  pose(a, sofa, "sleep", 3, 8);
  pose(b, bed, "sleep", 3, 8);
  assert.ok(a.knees[0].rotation.x > b.knees[0].rotation.x + 0.5);
});

test("sitting on the sofa leans back with an arm along the backrest", () => {
  const stool = { x: 5, z: 4, w: 1, d: 1, data: { model: "stool" } };
  const a = character(new Scene()),
    b = character(new Scene());
  a.actor.position.set(5.5, 0.05, 6.5);
  b.actor.position.set(5.5, 0.05, 5.5);
  pose(a, sofa, "sit", 2, 3);
  pose(b, stool, "sit", 2, 3);
  assert.ok(a.spine.rotation.x < b.spine.rotation.x - 0.05);
  assert.ok(a.arms[1].rotation.z > 0.4);
  // Sitting down leans the chest forward on the way.
  pose(b, stool, "sit", 0.27, 3);
  assert.ok(b.spine.rotation.x > 0.1);
});

test("the free hand opens the fridge door, which swings past and settles", () => {
  const scene = new Scene();
  const rig = character(scene);
  const model = new Group();
  model.position.set(5, 0, 5);
  scene.add(model);
  const fridge = {
    x: 4,
    z: 4,
    w: 2,
    d: 2,
    data: { model: "fridge" },
    parts: builders.fridge(model),
  };
  rig.actor.position.set(6.5, 0.05, 4.5);
  pose(rig, fridge, "eat", 0.2, 3);
  assert.ok(rig.arms[0].rotation.x < -0.5, "hand on the handle");
  let peak = 0;
  for (let t = 0.2; t < 1; t += 0.02) {
    pose(rig, fridge, "eat", t, 3);
    peak = Math.max(peak, fridge.parts.door.rotation.y);
  }
  assert.ok(peak > 1.1, "swings a little past");
  pose(rig, fridge, "eat", 2, 3);
  assert.ok(Math.abs(fridge.parts.door.rotation.y - 1.08) < 1e-9);
  pose(rig, fridge, "eat", 2.7, 0.3);
  assert.ok(fridge.parts.door.rotation.y < 0.6, "closing");
  assert.ok(rig.arms[0].rotation.x < -0.5, "pushed shut by hand");
});

test("a house door opens away from a Sude and closes behind", () => {
  const world = newParcel("rooms", catalog);
  const scene = new Scene();
  const view = worldScene(scene, world);
  const opening = world.structure.openings.find((o) => o.kind === "door");
  assert.ok(opening, "the house has doors");
  const p = parseEdge(opening.edge);
  const vertical = p.kind === "v";
  const cx = p.x + (vertical ? 1 : 0.5),
    cz = p.z + (vertical ? 0.5 : 1);
  const leaf = () => {
    let found;
    scene.getObjectByName("structure").traverse((o) => {
      const w = o.parent?.position;
      if (o.isGroup && w && Math.abs(w.x - cx) < 1e-9 && Math.abs(w.z - cz) < 1e-9)
        found = o;
    });
    return found;
  };
  assert.ok(leaf(), "door leaf on a hinge");
  const sude = vertical ? { x: cx + 0.7, z: cz } : { x: cx, z: cz + 0.7 };
  for (let i = 0; i < 40; i++) view.swingDoors([sude], 0.05);
  assert.ok(Math.abs(leaf().rotation.y - DOOR_OPEN) < 1e-3, "opened away");
  const far = { x: cx + 5, z: cz + 5 };
  for (let i = 0; i < 60; i++) view.swingDoors([far], 0.05);
  assert.equal(leaf().rotation.y, 0);
  assert.equal(view.swingDoors([far], 0.05), false, "nothing left to move");
  const other = vertical ? { x: cx - 0.7, z: cz } : { x: cx, z: cz - 0.7 };
  for (let i = 0; i < 40; i++) view.swingDoors([other], 0.05);
  assert.ok(Math.abs(leaf().rotation.y + DOOR_OPEN) < 1e-3, "other way");
});
