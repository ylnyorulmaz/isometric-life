import { test } from "node:test";
import assert from "node:assert/strict";
import { Scene, Vector3, OrthographicCamera } from "three";
import { character } from "../src/actor.ts";
import { resetPose } from "../src/poses.ts";
import { houseCat } from "../src/cat.ts";
import { gingerCat } from "../src/catModel.ts";
import { gridFor } from "../src/navigation.ts";
import { structureForLot } from "../src/structure.ts";
import { readPets } from "../src/pets.ts";
import { stray } from "../src/strayCat.ts";
import {
  addBond,
  bondLabel,
  careKinds,
  careLabel,
  careOrder,
  carePose,
  careSentence,
  careSpot,
  careSummary,
  readBond,
} from "../src/petCare.ts";

const ctx = { lotW: 16, lotD: 16, structure: structureForLot(16, 16) };
const grid = gridFor(16, 16, []);

test("pet care offers petting, head scratches, play and 2 and 3 minute play", () => {
  assert.deepEqual(careOrder.map(careLabel), [
    "Sev · 6 sn",
    "Başını okşa · 10 sn",
    "Oyna · 1 dk",
    "Uzun oyna · 2 dk",
    "Tüylerini tara · 14 sn",
    "Pati vermeyi öğret · 20 sn",
    "Oyun maratonu · 3 dk",
  ]);
  assert.equal(careKinds.play2.duration, 120);
  assert.equal(careKinds.play3.duration, 180);
  // Longer play is more fun and more tiring.
  assert.ok(careKinds.play3.gains.fun > careKinds.play2.gains.fun);
  assert.ok(careKinds.play3.gains.energy < careKinds.play.gains.energy);
  for (const kind of careOrder) {
    assert.ok(careKinds[kind].gains.fun > 0 && careKinds[kind].gains.social > 0);
    // Any time with a pet costs a little energy, but lifts the mood overall.
    const { fun, social, energy } = careKinds[kind].gains;
    assert.ok(energy < 0 && fun + social + energy > 0, kind);
    assert.match(careSummary(kind), /Bağ ↑$/);
  }
  assert.equal(careSummary("play"), "Eğlence ↑ · Sosyallik ↑ · Enerji ↓ · Bağ ↑");
  assert.equal(careSentence("Ada", "Tarçın", "play"), "Ada, Tarçın ile oynadı.");
});

test("the bond grows, is capped and survives a save round trip", () => {
  let bond = 0;
  for (let i = 0; i < 30; i++) bond = addBond(bond, "play3");
  assert.equal(bond, 100);
  assert.equal(bondLabel(bond), "Can dostu");
  assert.equal(bondLabel(undefined), "Yeni tanışıyorlar");
  assert.equal(readBond("12"), 0);
  assert.equal(readBond(-4), 0);
  const world = JSON.parse(
    JSON.stringify({
      pets: [
        { name: "Tarçın", breed: "cat", coat: "ginger", temper: "playful", bond: 37.4 },
        { name: "Kömür", breed: "lab", coat: "black", temper: "calm", bond: "x" },
      ],
    }),
  );
  const pets = readPets(world);
  assert.equal(pets[0].bond, 37);
  assert.equal(pets[1].bond, undefined);
});

test("a resident picks a reachable tile beside the pet, nearest first", () => {
  const open = (c) => c[0] >= 0 && c[1] >= 0 && c[0] < 16 && c[1] < 16;
  assert.deepEqual(careSpot([5, 5], [9, 5], open, () => true), [6, 5]);
  assert.deepEqual(careSpot([5, 5], [1, 5], open, () => true), [4, 5]);
  // A wall between the tiles rules that side out.
  assert.deepEqual(
    careSpot([5, 5], [9, 5], open, (a) => !(a[0] === 6 && a[1] === 5)),
    [5, 6],
  );
  assert.equal(careSpot([0, 0], [3, 3], () => false, () => true), undefined);
});

test("crouching keeps the feet on the floor and every pose resets cleanly", () => {
  const rig = character(new Scene());
  rig.actor.position.set(4.5, 0, 5.5);
  rig.actor.rotation.y = 0;
  const pet = { x: 5.5, z: 5.5 };
  for (const kind of careOrder) {
    carePose(rig, pet, kind, 2, 5);
    rig.actor.updateWorldMatrix(true, true);
    const hip = rig.legs[0].getWorldPosition(new Vector3());
    const ankle = rig.ankles[0].getWorldPosition(new Vector3());
    assert.ok(hip.y < 0.75, kind + " hip " + hip.y);
    assert.ok(Math.abs(ankle.y) < 0.2, kind + " ankle " + ankle.y);
    // The resident turned to face the pet on the right (+X).
    assert.ok(Math.abs(rig.actor.rotation.y - Math.PI / 2) < 0.05);
    resetPose(rig);
    assert.equal(rig.body.position.length(), 0);
  }
});

test("an attended pet stops wandering and faces the resident", () => {
  const cat = houseCat(() => 0.3);
  const residents = [{ record: { cell: [0, 0] }, route: [] }];
  cat.reset([8, 8], grid, ctx, residents);
  for (let i = 0; i < 200; i++) cat.update(0.05, grid, ctx, residents);
  while (cat.next) cat.update(0.05, grid, ctx, residents);
  const at = [...cat.cell];
  for (let i = 0; i < 300; i++) {
    cat.attend(at[0] + 1.5, at[1] + 0.5, true);
    cat.update(0.05, grid, ctx, residents);
  }
  assert.deepEqual(cat.cell, at);
  assert.equal(cat.walking, false);
  assert.ok(cat.pose.play > 0.9);
  assert.ok(Math.abs(Math.sin(cat.pose.heading) - 1) < 0.05);
  // Released, it settles back and may wander again.
  for (let i = 0; i < 100; i++) cat.update(0.05, grid, ctx, residents);
  assert.ok(cat.pose.play < 0.05);
  assert.equal(cat.attended, false);
});

test("the street cat model is muddier and can hiss and play", () => {
  const scene = new Scene();
  const camera = new OrthographicCamera();
  const tidy = gingerCat(scene, stray, false);
  const wild = gingerCat(scene, stray, false, true);
  let a = 0,
    b = 0;
  tidy.root.traverse(() => a++);
  wild.root.traverse(() => b++);
  assert.ok(b > a + 8);
  const pose = {
    x: 1, z: 1, heading: 0, time: 1, stride: 0, sit: 0, affection: 0,
    sleep: 0, longing: 0, spin: 0, bounce: 0, play: 1, crouch: 0.6, hiss: 1,
  };
  wild.draw(pose, camera);
  assert.ok(wild.root.children[0].position.y !== 0);
  pose.hiss = 0;
  pose.play = 0;
  wild.draw(pose, camera);
  assert.ok(wild.root.children[0].position.y < 0);
});

test("a wary street cat hisses on a first greeting but not once it trusts", async () => {
  const { strayCat, FRIEND, SHY } = await import("../src/strayCat.ts");
  assert.ok(SHY > 2.2);
  const shy = strayCat(() => 0.5, 0);
  shy.greet();
  assert.ok(shy.pose.hiss > 0);
  const friend = strayCat(() => 0.5, FRIEND);
  assert.equal(friend.pose.hiss, 0);
});

test("playing with a pet tires a little but lifts fun, social and mood", async () => {
  const { household } = await import("./support/household.mjs");
  const { moodScore } = await import("../src/needs.ts");
  for (const kind of ["play", "play2", "play3"]) {
    const h = await household(5);
    const p = h.people[0],
      pet = h.pets[0];
    h.enqueue(p, { type: "pet", pet, kind, label: "Oyna" });
    let i = 0;
    while (!p.care && i++ < 4000) h.step(50);
    assert.ok(p.care, "play started");
    const { energy, fun, social } = p.record.needs,
      mood = moodScore(p.record.needs).score;
    while (p.care && i++ < 20000) h.step(50);
    assert.ok(!p.care, "play finished");
    assert.ok(p.record.needs.energy < energy, kind + " energy");
    assert.ok(p.record.needs.fun > fun && p.record.needs.social > social);
    // Long play also leaves time to get hungry, which can weigh on mood.
    if (kind === "play")
      assert.ok(moodScore(p.record.needs).score > mood, kind + " mood");
  }
});
