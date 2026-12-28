import test from "node:test";
import assert from "node:assert/strict";
import { Scene } from "three";
import { character } from "../src/actor.ts";
import { locomotion, motionState } from "../src/motion.ts";
import {
  reactTogether,
  reactToPet,
  socialWeight,
  fade,
  describe,
  readEmotion,
} from "../src/emotions.ts";
import { rememberEncounter, feelings } from "../src/relationships.ts";
import { preferredSocial } from "../src/social.ts";
import { sanitizeRecord } from "../src/state.ts";
import { stepSimulation } from "../src/simulation.ts";
import { household } from "./support/household.mjs";
const make = (id) =>
  sanitizeRecord(
    { name: "Ece", personKey: "person-" + id, needs: { social: 5 } },
    0,
  );
test("a quarrel gives both people space, without avoiding a namesake", () => {
  const a = make(1),
    b = make(2),
    c = make(3);
  rememberEncounter(a, b, "argue", 510, "Ev");
  reactTogether(a, b, "argue");
  assert.equal(describe(a.emotion).label, "Öfkeli");
  assert.equal(describe(b.emotion).label, "Kırgın");
  assert.equal(preferredSocial(a, b), undefined);
  assert.ok(preferredSocial(a, c));
  assert.ok(socialWeight(b, a) < socialWeight(b, c));
  reactTogether(b, c, "talk");
  assert.equal(b.emotion.trigger, "hurt");
  fade(a, 15);
  fade(b, 15);
  assert.equal(preferredSocial(a, b), "talk");
  reactTogether(b, a, "talk");
  assert.equal(b.emotion.trigger, "relief");
  assert.equal(a.emotion.trigger, "relief");
});
test("pet comfort and play change emotion without rewriting trust", () => {
  const a = make(1),
    b = make(2);
  rememberEncounter(a, b, "argue", 510, "Ev");
  reactTogether(a, b, "argue");
  const before = structuredClone(feelings(a, b));
  reactToPet(a, "Tarçın", false);
  assert.equal(describe(a.emotion).label, "Huzurlu");
  reactToPet(a, "Tarçın", true);
  assert.match(describe(a.emotion).reason, /Tarçın/);
  assert.equal(describe(a.emotion).label, "Neşeli");
  assert.deepEqual(feelings(a, b), before);
});
test("feelings use game time, freeze on pause and fade during accelerated sleep", () => {
  const record = make(1),
    p = { record, route: [] };
  reactTogether(record, make(2), "hug");
  const step = (flags = {}) =>
    stepSimulation(
      {
        seconds: 1,
        clock: 540,
        speed: 3,
        calendarStart: "2026-01-01",
        ...flags,
      },
      [p],
    );
  for (const key of ["paused", "building", "hidden"]) step({ [key]: true });
  assert.equal(record.emotion.remaining, 40);
  step();
  assert.equal(record.emotion.remaining, 37);
  p.pending = {
    index: 0,
    item: {
      data: { interactions: [{ animation: "sleep", energy: 60, duration: 8 }] },
    },
  };
  step();
  assert.equal(record.emotion, undefined);
});
test("invalid save data cannot create permanent or unknown emotions", () => {
  const e = { name: "Ece", trigger: "joy", remaining: 99999 };
  assert.equal(readEmotion(e).remaining, 25);
  for (const field of [
    { trigger: "constructor" },
    { remaining: NaN },
    { remaining: -2 },
    { name: null },
  ])
    assert.equal(readEmotion({ ...e, ...field }), undefined);
  assert.equal(make(1).emotion, undefined);
});
test("motion shows a lowered head after hurt and a smile after a joke", () => {
  const a = make(1),
    b = make(2);
  b.needs.social = 75; // Keep the baseline below the maximum frown.
  const rig = character(new Scene(), a.look);
  function pose() {
    locomotion(
      rig,
      motionState(2),
      b.needs,
      b.personality,
      0,
      0.1,
      false,
      b.emotion,
    );
    return [rig.head.rotation.x, rig.expression[0]];
  }
  const base = pose();
  reactTogether(a, b, "argue");
  const hurt = pose();
  assert.ok(hurt[0] > base[0] && hurt[1] > base[1]);
  fade(a, 60);
  fade(b, 60);
  reactTogether(a, b, "joke");
  assert.ok(pose()[1] < base[1]);
  rig.dispose();
});
test("only completed encounters trigger reactions and a manual conversation works after reload", async () => {
  const h = await household(),
    [a, b] = h.people;
  function run(home, x, y, kind, cancel = false) {
    home.enqueue(x, { type: "social", kind, other: y, label: kind });
    home.step(50);
    if (cancel) {
      home.stop(true);
      return;
    }
    for (let i = 0; i < 800 && x.queue.list.length; i++) home.step(50);
    assert.equal(x.queue.list.length, 0);
  }
  run(h, a, b, "joke", true);
  assert.equal(a.record.emotion, undefined);
  run(h, a, b, "argue");
  const s = h.snapshot();
  const again = await household(2, s.world, s.characters);
  const [x, y] = again.people;
  assert.equal(y.record.emotion.trigger, "hurt");
  assert.equal(y.record.emotion.remaining, b.record.emotion.remaining);
  run(again, x, y, "talk");
  assert.equal(y.record.emotion.trigger, "relief");
  assert.equal(x.record.emotion.trigger, "relief");
});
