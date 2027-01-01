import test from "node:test";
import assert from "node:assert/strict";
import { Group, Scene, Box3 } from "three";
import { household, catalog } from "./support/household.mjs";
import { builders } from "../src/models.ts";
import { activityPose } from "../src/activityPose.ts";
import { hobbyNotes } from "../src/hobbyPose.ts";
import { character } from "../src/actor.ts";
import { approachCells } from "../src/navigation.ts";
import { structureForLot } from "../src/structure.ts";
import { keys } from "../src/needs.ts";
const ids = ["computer", "laundry", "fireplace", "sewing", "vegetablebed"];
const fixtures = ids.map((id, i) => ({
  uid: id,
  defId: id,
  x: 2 + (i % 3) * 4,
  z: i < 3 ? 3 : 10,
  rot: 0,
}));
const world = {
  lotW: 16,
  lotD: 16,
  clock: 480,
  calendarStart: "2027-01-02",
  garden: { x: 0, z: 0, w: 16, d: 8 },
  companionSeeded: true,
  pets: [],
  instances: fixtures,
  wallet: { balance: 1200, sandbox: false },
};
const resident = {
  name: "Ada",
  createdAt: 1,
  agency: "manual",
  cell: [1, 1],
  needs: Object.fromEntries(keys.map((k) => [k, 50])),
};
const create = () =>
  household(
    42,
    world,
    [resident],
    undefined,
    undefined,
    Date.UTC(2027, 0, 2, 8),
  );
function runUntil(h, pred) {
  for (let n = 0; n < 2500 && !pred(); n++) h.step(50);
  assert.ok(pred(), "command did not finish");
}
function enqueue(h, item, index) {
  assert.ok(
    h.enqueue(h.people[0], {
      type: "item",
      item,
      index,
      label: item.data.interactions[index].action,
    }),
  );
}
function modelState(root) {
  const values = [];
  root.traverse((o) =>
    values.push({
      v: o.visible,
      p: o.position.toArray(),
      r: o.rotation.toArray().slice(0, 3),
      s: o.scale.toArray(),
    }),
  );
  return values;
}
test("all hobby objects have compact geometry, distinct animations and clean reset", () => {
  for (const id of ids) {
    const def = catalog.find((i) => i.id === id);
    const root = new Group();
    const parts = builders[id](root);
    const box = new Box3().setFromObject(root);
    assert.ok(box.max.x - box.min.x <= def.size[0] + 0.05, id + " width");
    assert.ok(box.max.z - box.min.z <= def.size[1] + 0.05, id + " depth");
    const idle = modelState(root);
    const rig = character(new Scene());
    rig.actor.position.set(def.size[0] / 2, 0, def.size[1] + 0.5);
    const item = {
      x: 0,
      z: 0,
      w: def.size[0],
      d: def.size[1],
      rot: 0,
      data: def,
      parts,
      model: root,
    };
    for (const action of def.interactions) {
      activityPose(
        rig,
        item,
        action.activity,
        action.duration * 0.37,
        action.duration,
      );
      const running = modelState(root);
      assert.notDeepEqual(running, idle, action.action);
      assert.equal(
        running.length,
        idle.length,
        "no dynamic geometry/node allocations",
      );
      for (const o of running)
        assert.ok([...o.p, ...o.r, ...o.s].every(Number.isFinite));
      parts.play(0);
      assert.deepEqual(modelState(root), idle, action.action + " resets");
    }
  }
});
test("front-only workstations respect rotation and walls", () => {
  const ctx = { lotW: 16, lotD: 16, structure: structureForLot(16, 16) };
  for (const id of ids.slice(0, 4)) {
    const def = catalog.find((i) => i.id === id);
    for (const rot of [0, 1]) {
      const [w, d] = rot ? [def.size[1], def.size[0]] : def.size;
      const item = { x: 4, z: 4, w, d, rot, data: def };
      const edges = approachCells(item, [2, 2], ctx);
      assert.ok(edges.length > 0, id);
      assert.ok(edges.every(([x, z]) => (rot ? x === 4 + w : z === 4 + d)));
    }
  }
});
test("all 13 actions complete through the game queue, apply needs and log once", async () => {
  const h = await create(),
    p = h.people[0];
  h.setSpeed(10);
  for (const id of ids) {
    const item = h.items.find((i) => i.data.id === id);
    assert.ok(item, id);
    for (const [index, action] of item.data.interactions.entries()) {
      Object.assign(p.record.needs, resident.needs);
      const before = p.record.needs.fun;
      enqueue(h, item, index);
      runUntil(h, () => !p.queue.list.length);
      assert.ok(!p.pending && !h.owner.has(item), action.action);
      assert.ok(
        p.record.needs.fun > before ||
          (action.hygiene > 0 && p.record.needs.hygiene > 50),
        action.action,
      );
      assert.equal(
        h.book.events.filter(
          (e) => e.text === "Ada " + hobbyNotes[action.activity] + ".",
        ).length,
        1,
        action.action,
      );
      assert.ok(
        keys.every((k) => p.record.needs[k] >= 0 && p.record.needs[k] <= 100),
      );
    }
  }
  assert.equal(h.wallet.balance, 1200, "no invented earnings");
});
test("cancelled actions do not grant effects; saved running actions resume once", async () => {
  const h = await create(),
    p = h.people[0];
  h.setSpeed(10);
  const item = h.items.find((i) => i.data.id === "computer");
  enqueue(h, item, 0);
  runUntil(h, () => p.pending?.elapsed > 2 && !p.route.length);
  h.stop(true);
  assert.ok(!p.pending && !h.owner.has(item));
  assert.ok(!h.book.events.some((e) => e.text.includes(hobbyNotes["pc-game"])));
  const sewing = h.items.find((i) => i.data.id === "sewing");
  enqueue(h, sewing, 0);
  runUntil(h, () => p.pending?.elapsed > 2 && !p.route.length);
  const saved = h.snapshot(),
    next = await household(
      42,
      saved.world,
      saved.characters,
      undefined,
      undefined,
      saved.world.savedAt,
    );
  assert.ok(next.people[0].pending?.elapsed > 2);
  runUntil(next, () => !next.people[0].queue.list.length);
  assert.equal(
    next.book.events.filter(
      (e) => e.text === "Ada " + hobbyNotes["sew-stitch"] + ".",
    ).length,
    1,
  );
  assert.deepEqual(
    Array.from(
      next.items.filter((i) => ids.includes(i.data.id)),
      (i) => i.data.id,
    ).sort(),
    [...ids].sort(),
  );
});
