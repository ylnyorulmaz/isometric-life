import { test } from "node:test";
import assert from "node:assert/strict";
import {
  balanced,
  profiles,
  randomPersonality,
  validPersonality,
  walkPace,
} from "../src/personality.ts";
import { sanitizeRecord } from "../src/state.ts";
import { initialNeeds } from "../src/needs.ts";
import { priority } from "../src/ai.ts";
import { stepAction, stepSimulation } from "../src/simulation.ts";
import { openStore } from "../src/store.ts";

test("all presets and all 36 independent combinations work", () => {
  for (const p of Object.values(profiles)) assert.ok(validPersonality(p));
  const results = new Set();
  for (let a = 0; a < 4; a++)
    for (let b = 0; b < 3; b++)
      for (let c = 0; c < 3; c++) {
        const values = [a / 4, b / 3, c / 3];
        const p = randomPersonality(() => values.shift());
        assert.ok(validPersonality(p));
        results.add(JSON.stringify(p));
      }
  assert.equal(results.size, 36);
});
test("legacy save migrates without changing the resident or the household", () => {
  const old = { neat: 3, outgoing: 8, active: 4, playful: 6, kind: 4 };
  const record = sanitizeRecord(
    { id: 42, name: "Deniz", personality: old, cell: [3, 0] },
    0,
  );
  assert.deepEqual(record.personality, {
    leisure: "company",
    bond: "joke",
    pace: "slow",
  });
  assert.deepEqual(
    sanitizeRecord({ ...record, personality: balanced() }, 0).originalScores,
    old,
  );
  assert.equal(record.id, 42);
  assert.equal(record.name, "Deniz");
  assert.deepEqual(record.cell, [3, 0]);
  assert.deepEqual(sanitizeRecord(record, 0).personality, record.personality);
});
test("invalid and legacy records recover independent neutral personalities", () => {
  const neutral = balanced();
  for (const raw of [
    null,
    undefined,
    {},
    { ...neutral, pace: "invalid" },
    { ...neutral, active: 11, kind: -1 },
    { ...neutral, kind: 4.5, active: 5.5 },
    { ...neutral, neat: "5" },
  ]) {
    const p = sanitizeRecord({ personality: raw }, 0).personality;
    assert.deepEqual(p, neutral);
    p.pace = "slow";
  }
  assert.deepEqual(sanitizeRecord({}, 0).personality, neutral);
});
test("two profiles survive a save and load independently", async () => {
  const store = await openStore();
  const chars = Object.values(profiles)
    .slice(1, 3)
    .map((personality, i) => sanitizeRecord({ personality }, i));
  await store.save({ key: "world" }, chars);
  const data = await store.load();
  const restored = data.characters.map(sanitizeRecord);
  assert.deepEqual(
    restored.map((p) => p.personality),
    Object.values(profiles).slice(1, 3),
  );
});
const tick = {
  clock: 480,
  seconds: 120,
  speed: 1,
  paused: false,
  building: false,
  hidden: false,
  calendarStart: "2026-07-01",
};
test("seasonal decay composes with personality and neutral preserves previous rates", () => {
  const actors = [
    undefined,
    balanced(),
    profiles["Kitap kurdu"],
    profiles["Parti yıldızı"],
  ].map((personality) => ({
    record: { personality, needs: initialNeeds() },
    route: [],
  }));
  stepSimulation(tick, actors);
  const [legacy, neutral, quiet, bold] = actors.map((a) => a.record.needs);
  assert.deepEqual(legacy, neutral);
  assert.ok(quiet.fun > bold.fun && quiet.social > bold.social);
  assert.equal(quiet.hunger, bold.hunger);
  const before = structuredClone(actors);
  stepSimulation({ ...tick, building: true }, actors);
  assert.deepEqual(actors, before);
});
test("same needs produce different autonomous choices and movement rates", () => {
  const quiet = profiles["Kitap kurdu"],
    bold = profiles["Parti yıldızı"];
  const needs = { ...initialNeeds(), social: 42, fun: 40, hygiene: 60 };
  const read = { animation: "read", fun: 35 },
    call = { animation: "call", social: 40, fun: 8 },
    wash = { animation: "wash", hygiene: 45 };
  const score = (a, p) => priority(a, needs, false, p);
  assert.ok(score(wash, profiles["Hayvan dostu"]) > 0);
  assert.equal(score(wash, bold), 0);
  assert.ok(score(read, quiet) > score(call, quiet));
  assert.ok(score(read, bold) < score(call, bold));
  assert.ok(walkPace(quiet) < walkPace(bold));
  assert.equal(walkPace(balanced()), 1);
  assert.equal(score(read, balanced()), score(read, undefined));
});
test("company preference affects completed calls once, with no mutation of catalog or other needs", () => {
  const action = Object.freeze({ animation: "call", social: 40, fun: 8 });
  const needs = initialNeeds(),
    pending = { remaining: 2 };
  const p = profiles["Parti yıldızı"];
  stepAction(needs, action, pending, 1, p);
  assert.deepEqual(needs, initialNeeds());
  stepAction(needs, action, pending, 1, p);
  stepAction(needs, action, pending, 1, p);
  assert.equal(needs.social, 96);
  assert.equal(needs.fun, 63);
});

test("a read-only summary names each trait in plain words", async () => {
  const { personalitySummary } = await import("../src/personalityEditor.ts");
  assert.equal(
    personalitySummary({ leisure: "books", bond: "joke", pace: "brisk" }),
    "Kitap okur · Şaka yapar · Hızlı hızlı",
  );
  assert.equal(
    personalitySummary({ leisure: "variety", bond: "talk", pace: "steady" }),
    "O an ne isterse · Sohbet eder · Rahat adımlarla",
  );
});
