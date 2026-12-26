import { test } from "node:test";
import assert from "node:assert/strict";
import { Scene, Vector3 } from "three";
import { character } from "../src/actor.ts";
import { pose, resetPose } from "../src/poses.ts";
import { animations, layout } from "../src/catalog.ts";
const sofa = { x: 5, z: 4, w: 4, d: 2, data: { model: "sofa" } };
test("seating and sleep stay on the sofa regardless of approach angle", () => {
  const rig = character(new Scene());
  for (const yaw of [0, Math.PI / 4, -Math.PI / 2, Math.PI]) {
    rig.actor.rotation.y = yaw;
    rig.actor.position.set(5.5, 0.05, 6.5);
    pose(rig, sofa, "sit", 1, 2);
    const hip = rig.legs[0].getWorldPosition(new Vector3());
    assert.ok(hip.x > 6 && hip.x < 8 && hip.y > 1.08 && hip.z < 6);
    pose(rig, sofa, "sleep", 1, 4);
    const head = rig.eyes[0].getWorldPosition(new Vector3());
    assert.ok(head.x > 5 && head.x < 7 && head.z > 4 && head.z < 6);
    assert.ok(rig.eyes[0].scale.y < 0.02);
    assert.deepEqual(rig.actor.position.toArray(), [5.5, 0.05, 6.5]);
  }
});
test("every pose can be interrupted without residual props or offsets", () => {
  const rig = character(new Scene());
  for (const name of [...animations, undefined]) {
    pose(rig, sofa, name, 1, 2);
    resetPose(rig);
    assert.equal(rig.body.position.length(), 0);
    assert.ok(
      [rig.body, ...rig.knees, ...rig.legs, ...rig.arms, ...rig.elbows].every(
        (j) => j.quaternion.w === 1,
      ),
    );
    assert.ok(Object.values(rig.props).every((p) => !p.visible));
    assert.equal(rig.eyes[0].scale.y, 0.061);
  }
});
test("catalog refuses unknown animations", () => {
  const item = {
    id: "chair",
    name: "Chair",
    price: 10,
    size: [2, 2],
    interactions: [{ action: "Sit", duration: 2, animation: "sitt" }],
  };
  assert.throws(() => layout([item]), /animation/);
});
