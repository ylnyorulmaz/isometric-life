import test from "node:test";
import assert from "node:assert/strict";
import { Group, Scene, Box3 } from "three";
import { household, catalog } from "./support/household.mjs";
import { builders } from "../src/models.ts";
import { activityPose } from "../src/activityPose.ts";
import {
  leisureNotes,
  sharedLeisureNotes,
  darkSky,
  swingAngle,
} from "../src/leisure.ts";
import { character } from "../src/actor.ts";
import { carePose } from "../src/petCare.ts";
import { approachCells } from "../src/navigation.ts";
import { structureForLot } from "../src/structure.ts";
import { keys } from "../src/needs.ts";
import { shared } from "../src/activities.ts";
const ids = ["piano", "telescope", "swing", "turntable", "yarnbasket"];
const fixtures = [
  { uid: "piano", defId: "piano", x: 3, z: 3, rot: 0 },
  { uid: "telescope", defId: "telescope", x: 15, z: 2, rot: 1 },
  { uid: "swing", defId: "swing", x: 11, z: 10, rot: 0 },
  { uid: "turntable", defId: "turntable", x: 3, z: 10, rot: 0 },
  { uid: "yarnbasket", defId: "yarnbasket", x: 7, z: 6, rot: 0 },
];
const world = {
  lotW: 20,
  lotD: 17,
  clock: 20 * 60 + 10,
  calendarStart: "2027-01-02",
  garden: { x: 0, z: 0, w: 10, d: 12 },
  companionSeeded: true,
  pets: [
    {
      name: "Tarçın",
      breed: "cat",
      coat: "ginger",
      temper: "playful",
      cell: [9, 8],
      bond: 8,
    },
  ],
  instances: fixtures,
  wallet: { balance: 1200, sandbox: false },
};
const people = ["Ada", "Deniz"].map((name, i) => ({
  name,
  createdAt: i + 1,
  agency: "manual",
  cell: [6 + i, 8],
  needs: Object.fromEntries(keys.map((k) => [k, 50])),
}));
const create = (patch = {}) =>
  household(
    43,
    { ...world, ...patch },
    people,
    undefined,
    undefined,
    Date.UTC(2027, 0, 2, 20, 10),
  );
function until(h, check) {
  for (let n = 0; n < 5000 && !check(); n++) h.step(50);
  assert.ok(check(), "game command stalled");
}
function order(h, item, index) {
  const p = h.people[0],
    action = item.data.interactions[index];
  assert.ok(
    h.enqueue(p, {
      type: "item",
      item,
      index,
      guest: shared(action.activity) ? h.people[1] : undefined,
      label: action.action,
    }),
  );
}
function state(root) {
  const data = [];
  root.traverse((o) =>
    data.push({
      v: o.visible,
      p: o.position.toArray(),
      r: o.rotation.toArray().slice(0, 3),
      s: o.scale.toArray(),
    }),
  );
  return data;
}
test("five models fit footprints; active poses animate and restore all parts", () => {
  for (const id of ids) {
    const def = catalog.find((i) => i.id === id),
      root = new Group(),
      parts = builders[id](root),
      bounds = new Box3().setFromObject(root);
    assert.ok(bounds.max.x - bounds.min.x <= def.size[0] + 0.08, id + " width");
    assert.ok(bounds.max.z - bounds.min.z <= def.size[1] + 0.08, id + " depth");
    const idle = state(root),
      r = character(new Scene()),
      other = character(new Scene());
    r.actor.position.set(def.size[0] / 2 - 0.5, 0, def.size[1] + 0.5);
    other.actor.position.set(def.size[0] / 2 + 0.5, 0, def.size[1] + 0.5);
    const item = {
      x: 0,
      z: 0,
      w: def.size[0],
      d: def.size[1],
      rot: 0,
      data: def,
      model: root,
      parts,
    };
    for (const action of def.interactions) {
      const t = action.duration * 0.37;
      const position = r.actor.position.clone();
      activityPose(r, item, action.activity, t, action.duration);
      if (shared(action.activity))
        activityPose(other, item, action.activity, t, action.duration, r);
      const running = state(root);
      assert.notDeepEqual(running, idle, action.action);
      assert.equal(running.length, idle.length, "no new animation nodes");
      assert.deepEqual(
        r.actor.position.toArray(),
        position.toArray(),
        "path anchor unchanged",
      );
      for (const o of running)
        assert.ok([...o.p, ...o.r, ...o.s].every(Number.isFinite));
      parts.play(0);
      assert.deepEqual(state(root), idle, action.action + " reset");
    }
  }
});
test("swing and piano have two distinct rotated approach seats; movement starts and ends at rest", () => {
  const ctx = { lotW: 18, lotD: 18, structure: structureForLot(18, 18) };
  for (const id of ["swing", "piano"]) {
    const data = catalog.find((i) => i.id === id);
    for (const rot of [0, 1]) {
      const [w, d] = rot ? [data.size[1], data.size[0]] : data.size;
      const item = { x: 5, z: 5, w, d, rot, data };
      const seats = approachCells(item, [1, 1], ctx);
      assert.equal(seats.length, 2, id);
      assert.notEqual(String(seats[0]), String(seats[1]));
      assert.ok(seats.every(([x, z]) => (rot ? x === 5 + w : z === 5 + d)));
    }
  }
  assert.equal(swingAngle(0, false), 0);
  assert.equal(Math.abs(swingAngle(1, false)), 0);
  assert.ok(
    Math.abs(swingAngle(0.25, true)) < Math.abs(swingAngle(0.25, false)),
  );
});
test("all twelve furniture activities execute; four are shared, five objects persist", async () => {
  const h = await create(),
    p = h.people[0],
    guest = h.people[1];
  h.setSpeed(10);
  let count = 0,
    pairs = 0;
  for (const id of ids) {
    const item = h.items.find((i) => i.data.id === id);
    assert.ok(item, id);
    for (const [i, action] of item.data.interactions.entries()) {
      Object.assign(p.record.needs, people[0].needs);
      Object.assign(guest.record.needs, people[1].needs);
      const two = shared(action.activity);
      order(h, item, i);
      if (two) {
        until(h, () => p.pair?.event.remaining < action.duration - 0.1);
        assert.equal(p.pair, guest.pair);
        assert.ok(h.owner.has(item, p) && h.owner.has(item, guest));
        assert.notEqual(String(p.record.cell), String(guest.record.cell));
        pairs++;
      }
      until(h, () => !p.queue.list.length);
      assert.ok(
        !p.pending && !p.pair && !guest.pair && !h.owner.has(item),
        action.action,
      );
      const msg = two
        ? "Ada ve Deniz " + sharedLeisureNotes[action.activity] + "."
        : "Ada " + leisureNotes[action.activity] + ".";
      assert.equal(h.book.events.filter((e) => e.text === msg).length, 1, msg);
      assert.ok(p.record.needs.fun > 50 || p.record.needs.energy > 50);
      count++;
    }
  }
  assert.equal(count, 12);
  assert.equal(pairs, 4);
  const save = h.snapshot(),
    reload = await household(43, save.world, save.characters);
  assert.equal(reload.items.filter((i) => ids.includes(i.data.id)).length, 5);
});
test("daytime blocks stars, night admits them, cancelled duet grants no result", async () => {
  assert.equal(darkSky(20 * 60), true);
  assert.equal(darkSky(6 * 60), false);
  const h = await create({ clock: 480 }),
    p = h.people[0],
    scope = h.items.find((i) => i.data.id === "telescope");
  h.setSpeed(10);
  order(h, scope, 1);
  until(h, () => !p.queue.list.length);
  assert.ok(
    !h.book.events.some((e) => e.text.includes(leisureNotes["scope-stars"])),
  );
  const night = await create(),
    a = night.people[0],
    b = night.people[1],
    swing = night.items.find((i) => i.data.id === "swing");
  night.setSpeed(10);
  order(night, swing, 1);
  until(night, () => a.pair?.event.remaining < 10);
  night.stop(true);
  assert.ok(!a.pair && !b.pair && !night.owner.has(swing));
  assert.ok(
    !night.book.events.some((e) =>
      e.text.includes(sharedLeisureNotes["swing-chat"]),
    ),
  );
});
test("yarn is a real cat care action and resets the held model", async () => {
  const h = await create(),
    p = h.people[0],
    cat = h.pets[0];
  h.setSpeed(10);
  assert.equal(cat.data.bond, 8);
  assert.ok(
    h.enqueue(p, { type: "pet", pet: cat, kind: "yarn", label: "Yün yumağı" }),
  );
  until(h, () => !p.queue.list.length);
  assert.equal(cat.data.bond, 13);
  assert.ok(h.book.events.some((e) => e.text.includes("yün yumağı oynadı")));
  assert.ok(!p.care);
  const rig = character(new Scene());
  rig.ensureYarn();
  carePose(rig, { x: 0, z: 1 }, "yarn", 4, 12);
  assert.equal(rig.yarn.visible, true);
  const missing = await create({
    instances: fixtures.filter((i) => i.defId !== "yarnbasket"),
  });
  assert.ok(
    missing.enqueue(missing.people[0], {
      type: "pet",
      pet: missing.pets[0],
      kind: "yarn",
      label: "Yün",
    }),
  );
  until(missing, () => !missing.people[0].queue.list.length);
  assert.equal(missing.pets[0].data.bond, 8);
});
