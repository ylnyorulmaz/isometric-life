import { test } from "node:test";
import assert from "node:assert/strict";
import { Box3, Scene, Vector3 } from "three";
import { character } from "../src/actor.ts";
import { pose, resetPose } from "../src/poses.ts";
import {
  normalizeLook,
  defaultLook,
  heights,
  frames,
  hairStyles,
} from "../src/look.ts";

test("old looks remain valid and malformed measurements fall back safely", () => {
  assert.deepEqual(
    normalizeLook({ ...defaultLook, frame: "unknown", height: 12 }),
    defaultLook,
  );
  assert.deepEqual(
    normalizeLook({ ...defaultLook, frame: "ince", height: "uzun" }),
    { ...defaultLook, frame: "ince", height: "uzun" },
  );
});

test("all 27 silhouette combinations are grounded, seat consistently and use bounded meshes", () => {
  for (const height of Object.keys(heights))
    for (const frame of Object.keys(frames))
      for (const hair of Object.keys(hairStyles)) {
        const rig = character(new Scene(), {
          ...defaultLook,
          hair,
          height,
          frame,
        });
        rig.actor.rotation.y = 0;
        const bounds = new Box3();
        let count = 0;
        rig.actor.updateMatrixWorld(true);
        rig.actor.traverseVisible((m) => {
          if (!m.isMesh) return;
          count++;
          assert.notEqual(m.geometry.type, "BoxGeometry");
          bounds.expandByObject(m, true);
        });
        // The two independent ankle joints each own one shoe batch.
        assert.equal(rig.ankles.length, 2);
        for (const ankle of rig.ankles) {
          let draws = 0;
          ankle.traverseVisible((child) => {
            if (child.isMesh) draws++;
          });
          assert.equal(draws, 1);
        }
        assert.ok(count <= 14, "static details should stay batched");
        assert.ok(bounds.min.y >= 0 && bounds.min.y < 0.05);
        assert.ok(bounds.max.y > 1.99 && bounds.max.y < 2.66);
        assert.ok(bounds.max.x - bounds.min.x < 1);
        const anchor = rig.actor.position.clone();
        pose(
          rig,
          { x: 0, z: 1, w: 4, d: 2, data: { model: "sofa" } },
          "sit",
          2,
          3,
        );
        const hip = rig.legs[0].getWorldPosition(new Vector3());
        assert.ok(Math.abs(hip.y - 1.23) < 0.001);
        assert.deepEqual(rig.actor.position, anchor);
        resetPose(rig);
        assert.equal(rig.body.position.length(), 0);
        rig.dispose();
      }
});
test("model disposal releases custom buffers without disposing shared resources", () => {
  const rig = character(new Scene()),
    disposed = new Set();
  rig.actor.traverse((m) => {
    if (m.isMesh)
      m.geometry.addEventListener("dispose", () => disposed.add(m.geometry));
  });
  rig.dispose();
  assert.equal(disposed.size, 10);
});
