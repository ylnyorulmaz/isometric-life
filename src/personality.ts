import profiles from "./profiles.json" with { type: "json" };
import type { Action } from "./catalog.ts";
import type { DecayModifiers } from "./season.ts";

export { profiles };
export const traits = [
  "neat",
  "outgoing",
  "active",
  "playful",
  "kind",
] as const;
export type Personality = Record<(typeof traits)[number], number>;
export const budget = 25;
export const total = (p: Personality) =>
  traits.reduce((sum, key) => sum + p[key], 0);
export const balanced = (): Personality => ({
  neat: 5,
  outgoing: 5,
  active: 5,
  playful: 5,
  kind: 5,
});
export function validPersonality(raw: unknown): raw is Personality {
  if (!raw || typeof raw !== "object") return false;
  const p = raw as Personality;
  return (
    traits.every((k) => Number.isInteger(p[k]) && p[k] >= 0 && p[k] <= 10) &&
    total(p) === budget
  );
}
export function normalizePersonality(raw: unknown): Personality {
  if (!validPersonality(raw)) return balanced();
  const result = balanced();
  for (const k of traits) result[k] = raw[k];
  return result;
}

// Count legal completions so every valid allocation has equal probability.
const ways: number[][] = [
  Array.from({ length: budget + 1 }, (_, i) => Number(i === 0)),
];
for (let n = 1; n <= traits.length; n++) {
  const prior = ways[n - 1];
  ways.push(
    prior.map((_, i) =>
      prior.slice(Math.max(0, i - 10), i + 1).reduce((a, b) => a + b, 0),
    ),
  );
}
export function randomPersonality(random = Math.random): Personality {
  let remaining = budget;
  const p = balanced();
  let ticket = Math.floor(random() * ways[traits.length][budget]);
  traits.forEach((key, i) => {
    for (let value = 0; value <= Math.min(10, remaining); value++) {
      const count = ways[traits.length - i - 1][remaining - value];
      if (ticket < count) {
        p[key] = value;
        remaining -= value;
        break;
      }
      ticket -= count;
    }
  });
  return p;
}

export function personalDecay(mods: DecayModifiers, p?: Personality) {
  if (!p) return mods;
  return {
    ...mods,
    social: mods.social * (1 + 0.08 * (p.outgoing - 5)),
    fun: mods.fun * (1 + 0.06 * (p.playful - 5)),
  };
}
export const walkPace = (p: Personality) => 1 + 0.04 * (p.active - 5);
export function preference(action: Action, p: Personality) {
  switch (action.animation) {
    case "read":
      return 1 - 0.08 * (p.playful - 5);
    case "call":
      return 1 + 0.06 * (p.outgoing - 5) + 0.04 * (p.kind - 5);
    case "water":
      return 1 + 0.08 * (p.kind - 5);
    default:
      return 1;
  }
}
// Only completed friendly interactions receive a social bonus.
export function socialEffects(action: Action, p?: Personality) {
  if (!p || action.animation !== "call" || !action.social || action.social <= 0)
    return action;
  return { ...action, social: action.social * (1 + 0.05 * (p.kind - 5)) };
}
