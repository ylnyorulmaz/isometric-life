import { test } from "node:test";
import assert from "node:assert/strict";
import { Group, Scene, Vector3 } from "three";
import { character } from "../src/actor.ts";
import { builders } from "../src/models.ts";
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
test("objects move between the furniture and the character", () => {
  const scene = new Scene();
  const rig = character(scene);
  const world = (object) => object.getWorldPosition(new Vector3());
  const put = (name, x, z, w, d) => {
    const model = new Group();
    model.position.set(x + w / 2, 0, z + d / 2);
    scene.add(model);
    return { x, z, w, d, data: { model: name }, parts: builders[name](model) };
  };

  const fridge = put("fridge", 4, 4, 2, 2);
  rig.actor.position.set(6.5, 0.05, 4.5);
  const food = world(fridge.parts.food);
  pose(rig, fridge, "eat", 0.45, 3);
  assert.ok(fridge.parts.door.rotation.y > 0.5, "door swings open first");
  pose(rig, fridge, "eat", 2, 3);
  assert.ok(Math.abs(fridge.parts.door.rotation.y - 1.08) < 1e-9);
  assert.ok(rig.props.snack.visible);
  assert.ok(
    world(rig.props.snack).distanceTo(food) > 0.5,
    "snack left the fridge",
  );
  assert.ok(fridge.parts.food.visible, "food stays on the shelf");
  resetPose(rig, fridge);
  assert.equal(fridge.parts.door.rotation.y, 0);
  assert.ok(!rig.props.snack.visible);

  const phone = put("phone", 8, 8, 1, 1);
  rig.actor.position.set(9.5, 0.05, 8.5);
  const cradle = world(phone.parts.handset);
  pose(rig, phone, "call", 0.5, 3);
  assert.ok(phone.parts.handset.visible);
  assert.ok(
    world(rig.props.handset).distanceTo(cradle) < 0.5,
    "handset is lifted",
  );
  pose(rig, phone, "call", 2, 3);
  assert.ok(!phone.parts.handset.visible, "handset leaves the phone");
  assert.ok(rig.props.handset.visible);
  assert.ok(world(rig.props.handset).distanceTo(cradle) > 0.5);
  assert.ok(
    rig.props.handset.position.distanceTo(new Vector3(0.348, 1.784, 0.057)) <
      1e-9,
    "handset rests at the ear",
  );
  resetPose(rig, phone);
  assert.ok(phone.parts.handset.visible);
  assert.deepEqual(rig.props.handset.position.toArray(), [0.348, 1.784, 0.057]);
  assert.deepEqual(rig.props.handset.rotation.toArray().slice(0, 3), [0, 0, 0]);

  const shelf = put("shelf", 8, 1, 3, 1);
  rig.actor.position.set(9.5, 0.05, 2.5);
  pose(rig, shelf, "read", 2, 3);
  assert.ok(!shelf.parts.book.visible, "book leaves the shelf");
  assert.ok(rig.props.book.visible);
  resetPose(rig, shelf);
  assert.ok(shelf.parts.book.visible);
  assert.deepEqual(
    rig.props.book.rotation.toArray().slice(0, 3),
    [-0.55, 0, 0],
  );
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
