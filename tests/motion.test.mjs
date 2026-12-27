import { test } from "node:test";
import assert from "node:assert/strict";
import { Scene, Vector3, Box3 } from "three";
import { character } from "../src/actor.ts";
import { defaultLook, heights } from "../src/look.ts";
import { balanced } from "../src/personality.ts";
import { initialNeeds } from "../src/needs.ts";
import { gait, locomotion, motionState, strideLength } from "../src/motion.ts";
import { socialPose } from "../src/socialPose.ts";
import { socials } from "../src/social.ts";
import { resetPose } from "../src/poses.ts";

test("each supporting sole stays planted over a straight stride at every height", () => {
  for (const height of Object.keys(heights)) {
    const r = character(new Scene(), { ...defaultLook, height });
    r.actor.rotation.y = 0;
    for (let side = 0; side < 2; side++) {
      const foot = r.ankles[side];
      let start, ground;
      for (let i = 0; i <= 24; i++) {
        const cycle = (side + i / 24) / 2;
        r.actor.position.z = cycle * strideLength;
        gait(r, cycle, 1);
        r.actor.updateMatrixWorld(true);
        const p = foot.getWorldPosition(new Vector3());
        start ??= p;
        assert.ok(start.distanceTo(p) < 1e-6);
        const y = new Box3().setFromObject(foot, true).min.y;
        ground ??= y;
        assert.ok(Math.abs(y - ground) < 1e-6);
        const other = new Box3().setFromObject(r.ankles[1 - side], true).min.y;
        assert.ok(other >= ground - 1e-6);
        if (i === 12) assert.ok(other - ground > 0.13);
      }
    }
  }
});
test("distance controls stride phase and pause freezes motion", () => {
  const rig = character(new Scene(), defaultLook),
    s = motionState(1);
  const run = (step, dt) =>
    locomotion(rig, s, initialNeeds(), balanced(), step, dt);
  run(0.4, 0.1);
  assert.equal(s.cycle, 0.25);
  const before = { ...s },
    leg = rig.legs[0].rotation.x;
  run(0.4, 0);
  assert.deepEqual(s, before);
  assert.equal(rig.legs[0].rotation.x, leg);
  run(0, 0.2);
  assert.equal(s.weight, 0);
  assert.ok(Math.abs(rig.knees[0].rotation.x) < 1e-6);
});
test("tired residents slump and yawn, then reset face and joints on interrupt", () => {
  const r = character(new Scene(), defaultLook);
  const n = initialNeeds();
  for (const key of Object.keys(n)) n[key] = 95;
  const run = () =>
    locomotion(r, { time: 6, cycle: 0, weight: 0 }, n, balanced(), 0, 0.01);
  run();
  const upright = r.spine.rotation.x,
    smile = r.expression[0];
  n.energy = 5;
  run();
  assert.ok(r.spine.rotation.x > upright && r.expression[0] > smile);
  assert.ok(r.expression[1] > 0.9 && r.eyes[0].scale.y < 0.01);
  resetPose(r);
  assert.deepEqual(r.expression, [0, 0, 0]);
  assert.equal(r.spine.scale.y, 1);
  assert.equal(r.elbows[1].rotation.x, 0);
});
test("conversation alternates mouth movement and arguing tightens brows", () => {
  const [a, b] = [1, 2].map(() => character(new Scene(), defaultLook));
  for (const t of [0.5, 1.5]) {
    const event = { kind: "talk", remaining: socials.talk.duration - t };
    socialPose(a, b, event, false);
    socialPose(b, a, event, true);
    const [speaker, listener] = t < 1 ? [a, b] : [b, a];
    assert.ok(speaker.expression[1] > 0.1);
    assert.equal(listener.expression[1], 0);
  }
  socialPose(a, b, { kind: "argue", remaining: 1 }, false);
  assert.equal(a.expression[2], 1);
});
