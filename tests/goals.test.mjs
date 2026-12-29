import { test } from "node:test";
import assert from "node:assert/strict";
import {
  DAILY_GOAL,
  dailyProgress,
  emptyDaily,
  emptyOnboarding,
  markRaised,
  onboardingDone,
  onboardingStep,
  readDaily,
  readOnboarding,
  summaryLines,
  summaryTitle,
} from "../src/goals.ts";
import { initialNeeds, CRITICAL_AT, criticalKeys, isWeary } from "../src/needs.ts";
import { stepAction } from "../src/simulation.ts";
import { household } from "./support/household.mjs";

test("onboarding steps follow the tutorial order and skip focus in a one-person home", () => {
  const o = emptyOnboarding();
  assert.equal(onboardingStep(o, 2), "walk");
  o.walk = true;
  assert.equal(onboardingStep(o, 2), "run");
  o.run = true;
  assert.equal(onboardingStep(o, 2), "interact");
  o.interact = true;
  assert.equal(onboardingStep(o, 2), "switch");
  assert.equal(onboardingStep(o, 1), "done");
  assert.equal(onboardingDone(o, 2), false);
  assert.equal(onboardingDone(o, 1), true);
  o.switched = true;
  assert.equal(onboardingDone(o, 2), true);
});

test("damaged onboarding data is repaired and a finished tutorial stays finished", () => {
  assert.deepEqual(readOnboarding(undefined), emptyOnboarding());
  assert.deepEqual(readOnboarding({ walk: "yes", run: 1 }), emptyOnboarding());
  const saved = readOnboarding({ walk: true, run: true, interact: true, switched: true, done: true });
  assert.equal(saved.done, true);
  assert.equal(saved.switched, true);
});

test("daily goals track three distinct needs, one social event and one placed item", () => {
  const day = emptyDaily(2);
  assert.equal(dailyProgress(day).done, false);
  let d = markRaised(day, ["hunger", "hunger", "fun"]);
  d = markRaised(d, ["hygiene"]);
  d = { ...d, social: 1, placed: 1 };
  assert.deepEqual(d.raised, ["hunger", "fun", "hygiene"]);
  const p = dailyProgress(d);
  assert.equal(p.raised, DAILY_GOAL.raised);
  assert.equal(p.done, true);
});

test("daily progress resets on a new day and survives a valid save", () => {
  const saved = { day: 3, raised: ["hunger", "bogus", "hunger"], social: 2, placed: -1 };
  const same = readDaily(saved, 3);
  assert.deepEqual(same.raised, ["hunger"]);
  assert.equal(same.social, 2);
  assert.equal(same.placed, 0);
  assert.deepEqual(readDaily(saved, 4), emptyDaily(4));
  assert.deepEqual(readDaily(null, 0), emptyDaily(0));
});

test("the day summary lists the three goals and critical needs", () => {
  const data = {
    day: 0,
    daily: { ...emptyDaily(0), raised: ["hunger"], social: 1, placed: 0 },
    critical: [{ name: "Deniz", needs: ["hygiene"] }],
  };
  assert.equal(summaryTitle(0), "Gün 1 bitti");
  const lines = summaryLines(data);
  assert.ok(lines.some((l) => l.text.includes("İhtiyaç yükselt · 1/3") && !l.done));
  assert.ok(lines.some((l) => l.text.includes("Sosyal etkileşim · 1/1") && l.done));
  assert.ok(lines.some((l) => l.text.includes("Deniz · Hijyen kritik") && !l.done));
});

test("a critical need slows recovery but never softens side effects", () => {
  const low = initialNeeds();
  low.hunger = CRITICAL_AT;
  assert.deepEqual(criticalKeys(low), ["hunger"]);
  assert.equal(isWeary(low), true);
  const n = { ...low, hunger: 20 };
  const action = { action: "Ye", duration: 1, hunger: 40, bladder: -8 };
  const pending = { remaining: 1 };
  assert.equal(stepAction(n, action, pending, 1, undefined, 0.5), true);
  assert.ok(Math.abs(n.hunger - 40) < 1e-9);
  assert.equal(n.bladder, 76);
  const healthy = { ...initialNeeds(), hunger: 20 };
  stepAction(healthy, action, { remaining: 1 }, 1);
  assert.equal(healthy.hunger, 60);
});

test("player orders finish the tutorial and count toward the daily goal in the real loop", async () => {
  const frameMs = 50;
  const h = await household(
    3,
    { companionSeeded: true, clock: 480 },
    [{ createdAt: 1, name: "Sude" }],
  );
  assert.equal(h.people.length, 1);
  const p = h.people[0];
  const here = [...p.record.cell];
  h.enqueue(p, { type: "walk", goal: here, run: false, label: "Yürü" });
  h.enqueue(p, { type: "walk", goal: here, run: true, label: "Koş" });
  const fridge = h.items.find((x) => x.data.id === "fridge");
  assert.ok(fridge, "the starter house has a fridge");
  h.enqueue(p, { type: "item", item: fridge, index: 0, label: "Yemek ye" });
  for (let i = 0; i < 4000 && (p.queue.list.length || p.pending); i++) h.step(frameMs);
  const saved = h.snapshot();
  assert.equal(saved.world.onboarding.done, true);
  assert.ok(saved.world.daily.raised.includes("hunger"));
  const next = await household(7, saved.world, saved.characters);
  assert.equal(next.snapshot().world.onboarding.done, true);
  assert.ok(next.snapshot().world.daily.raised.includes("hunger"));
});
