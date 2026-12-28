// The single bed: part of a new home, bought in build mode elsewhere, and
// slept in lengthwise with the head on the pillow.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { Box3, Group, Scene, Vector3 } from "three";
import { character } from "../src/actor.ts";
import { defaultLook } from "../src/look.ts";
import { builders } from "../src/models.ts";
import { pose, resetPose } from "../src/poses.ts";
import { newParcel, sanitizeWorld } from "../src/world.ts";

const catalog = readdirSync("items")
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync("items/" + f, "utf8")));

test("a new home comes with a bed, an existing save keeps its furniture", () => {
  const home = newParcel("home", catalog);
  assert.ok(home.instances.some((i) => i.defId === "bed"));
  const saved = sanitizeWorld(
    {
      calendarStart: "2026-04-01",
      instances: [{ uid: "sofa", defId: "sofa", x: 5, z: 4, rot: 0 }],
    },
    catalog,
  );
  assert.deepEqual(
    saved.instances.map((i) => i.defId),
    ["sofa"],
  );
  assert.ok(newParcel("starter", catalog).instances.length === 0);
});

test("the bed model fits its two by four footprint", () => {
  const g = new Group();
  builders.bed(g);
  const b = new Box3().setFromObject(g);
  assert.ok(b.min.x >= -1 && b.max.x <= 1, "two cells wide");
  assert.ok(b.min.z >= -2 && b.max.z <= 2 && b.max.z - b.min.z > 3.8);
  assert.ok(b.min.y >= 0 && b.max.y < 1.8);
});

test("sleepers lie along the bed with the head at the headboard", () => {
  const beds = [
    // Headboard at the low z end, then turned: at the low x end.
    { x: 6, z: 4, w: 2, d: 4, rot: 0, data: { model: "bed" } },
    { x: 4, z: 6, w: 4, d: 2, rot: 1, data: { model: "bed" } },
  ];
  for (const height of ["kisa", "orta", "uzun"])
    for (const bed of beds)
      for (const yaw of [0, Math.PI / 4, -Math.PI / 2, Math.PI]) {
        const rig = character(new Scene(), { ...defaultLook, height });
        rig.actor.rotation.y = yaw;
        rig.actor.position.set(5.5, 0.05, 9.5);
        pose(rig, bed, "sleep", 1, 4);
        const head = rig.eyes[0].getWorldPosition(new Vector3());
        const foot = rig.ankles[0].getWorldPosition(new Vector3());
        const along = (v) => (bed.rot ? v.x - bed.x : v.z - bed.z);
        const across = (v) => (bed.rot ? v.z - bed.z : v.x - bed.x);
        assert.ok(along(head) > 0.4 && along(head) < 1.2, "head on pillow");
        assert.ok(along(foot) > 2 && along(foot) < 3.8, "feet toward foot");
        for (const v of [head, foot]) {
          assert.ok(across(v) > 0.3 && across(v) < 1.7, "inside the bed");
          assert.ok(v.y > 0.9 && v.y < 1.6, "on the mattress");
        }
        assert.ok(rig.eyes[0].scale.y < 0.02);
        assert.deepEqual(rig.actor.position.toArray(), [5.5, 0.05, 9.5]);
        resetPose(rig);
        assert.equal(rig.body.position.length(), 0);
      }
});

test("a runner stays on the treadmill belt and faces the console", () => {
  const mills = [
    { x: 6, z: 4, w: 2, d: 3, rot: 0, data: { model: "treadmill" } },
    { x: 4, z: 6, w: 3, d: 2, rot: 1, data: { model: "treadmill" } },
  ];
  for (const mill of mills)
    for (const yaw of [0, Math.PI / 2, Math.PI]) {
      const rig = character(new Scene());
      rig.actor.rotation.y = yaw;
      rig.actor.position.set(5.5, 0.05, 8.5);
      pose(rig, mill, "run", 1.3, 4);
      const head = rig.eyes[0].getWorldPosition(new Vector3());
      const foot = rig.ankles[0].getWorldPosition(new Vector3());
      for (const v of [head, foot]) {
        assert.ok(v.x > mill.x && v.x < mill.x + mill.w, "over the belt");
        assert.ok(v.z > mill.z && v.z < mill.z + mill.d, "over the belt");
      }
      assert.ok(foot.y > 0.2, "standing on the deck");
      // The console end is the low z end, or the low x end when turned.
      const forward = new Vector3(0, 0, 1).applyQuaternion(
        rig.body.getWorldQuaternion(new rig.body.quaternion.constructor()),
      );
      if (mill.rot) assert.ok(forward.x < -0.9);
      else assert.ok(forward.z < -0.9);
      resetPose(rig);
      assert.equal(rig.body.position.length(), 0);
    }
});
