import { test } from "node:test";
import assert from "node:assert/strict";
import { Scene } from "three";
import {
  companion,
  meetingPath,
  preferredSocial,
  encounter,
  advanceSocial,
  socials,
} from "../src/social.ts";
import { socialPose } from "../src/socialPose.ts";
import { character } from "../src/actor.ts";
import { resetPose } from "../src/poses.ts";
import { gridFor } from "../src/navigation.ts";
import { structureForLot, canCross, toggleEdge } from "../src/structure.ts";
import { edgeKey } from "../src/edges.ts";
import { sanitizeRecord } from "../src/state.ts";
import { validPersonality } from "../src/personality.ts";

const setup = () => ({
  lotW: 16,
  lotD: 16,
  structure: structureForLot(16, 16),
});
const first = () => sanitizeRecord({ name: "Sude", cell: [0, 0] }, 0);
test("seed one independent housemate, respecting deliberate deletions and older households", () => {
  const ctx = setup(),
    grid = gridFor(16, 16, []),
    a = first();
  const b = companion([a], false, grid, ctx, [3, 0]);
  assert.equal(b.name, "Deniz");
  assert.ok(validPersonality(b.personality));
  assert.notDeepEqual(b.cell, [3, 0]);
  assert.notDeepEqual(a.cell, b.cell);
  assert.notEqual(a.needs, b.needs);
  assert.equal(companion([a, b], false, grid, ctx), undefined);
  assert.equal(companion([a], true, grid, ctx), undefined);
  assert.equal(
    companion([{ ...a, name: "Deniz" }], false, grid, ctx).name,
    "Ege",
  );
});
test("a sealed room never gains an unreachable companion or a conversation through a wall", () => {
  const ctx = setup(),
    grid = gridFor(16, 16, []);
  for (const kind of ["h", "v"])
    toggleEdge(ctx.structure, edgeKey(kind, 0, 0), 16, 16);
  assert.equal(companion([first()], false, grid, ctx), undefined);
  assert.equal(meetingPath(grid, [1, 0], [0, 0], ctx), undefined);
});
test("a meeting path avoids furniture and stops on the accessible side", () => {
  const ctx = setup(),
    grid = gridFor(16, 16, [{ x: 3, z: 2, w: 1, d: 2 }]);
  toggleEdge(ctx.structure, edgeKey("v", 4, 3), 16, 16);
  const path = meetingPath(grid, [1, 3], [5, 3], ctx);
  assert.ok(path.every((c) => grid.isWalkableAt(...c)));
  assert.ok(canCross(path.at(-1), [5, 3], 16, 16, ctx.structure));
  assert.deepEqual(meetingPath(grid, [5, 2], [5, 3], ctx), [[5, 2]]);
  assert.ok(grid.isWalkableAt(5, 3));
});
test("personality drives idle choices but urgent needs come first", () => {
  const a = first(),
    b = first();
  assert.equal(preferredSocial(a, b), "talk");
  a.personality.bond = "joke";
  assert.equal(preferredSocial(a, b), "joke");
  a.personality.bond = "hug";
  assert.equal(preferredSocial(a, b), "talk");
  b.personality.bond = "hug";
  assert.equal(preferredSocial(a, b), "hug");
  b.needs.energy = 2;
  assert.equal(preferredSocial(a, b), undefined);
});
for (const kind of Object.keys(socials)) {
  test(
    kind +
      " is interruptible, applies once to both participants and restores poses",
    () => {
      const a = first(),
        b = first(),
        event = encounter(kind);
      const scene = new Scene(),
        left = character(scene),
        right = character(scene);
      right.actor.position.x += 1;
      const before = structuredClone(a.needs);
      assert.equal(advanceSocial(event, a, b, 0), false);
      assert.equal(advanceSocial(event, a, b, 1), false);
      assert.deepEqual(a.needs, before);
      assert.deepEqual(b.needs, before);
      for (const [rig, other] of [
        [left, right],
        [right, left],
      ]) {
        const anchor = rig.actor.position.clone();
        socialPose(rig, other, event, rig === right);
        assert.ok(rig.arms.some((arm) => arm.rotation.x !== 0));
        assert.deepEqual(rig.actor.position, anchor);
        resetPose(rig);
        assert.equal(rig.body.position.length(), 0);
        assert.equal(rig.arms[0].rotation.x, 0);
      }
      assert.equal(advanceSocial(event, a, b, 10), true);
      for (const p of [a, b])
        assert.equal(p.needs.social > before.social, kind !== "argue");
      const after = structuredClone([a, b]);
      assert.equal(advanceSocial(event, a, b, 10), false);
      assert.deepEqual([a, b], after);
    },
  );
}
