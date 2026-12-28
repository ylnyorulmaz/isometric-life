import presets from "./profiles.json" with { type: "json" };
import type { Action } from "./catalog.ts";
import type { DecayModifiers } from "./season.ts";

export const choices = {
  leisure: ["variety", "books", "company", "care"],
  bond: ["talk", "joke", "hug"],
  pace: ["slow", "steady", "brisk"],
} as const;
export type Personality = {
  [K in keyof typeof choices]: (typeof choices)[K][number];
};
export const traits = Object.keys(choices) as (keyof Personality)[];
export function validPersonality(raw: unknown): raw is Personality {
  if (!raw || typeof raw !== "object") return false;
  const p = raw as Personality;
  return traits.every((k) => choices[k].some((value) => value === p[k]));
}
for (const p of Object.values(presets))
  if (!validPersonality(p)) throw Error("Invalid personality preset");
export const profiles = presets as Record<keyof typeof presets, Personality>;
export const balanced = (): Personality => ({
  leisure: "variety",
  bond: "talk",
  pace: "steady",
});

export function legacyScores(raw: unknown) {
  if (!raw || typeof raw !== "object") return undefined;
  const { neat, outgoing, active, playful, kind } = raw as Record<
    string,
    number
  >;
  const old = [neat, outgoing, active, playful, kind];
  if (
    !old.every((n) => Number.isInteger(n) && n >= 0 && n <= 10) ||
    old.reduce((a, b) => a + b, 0) !== 25
  )
    return undefined;
  return { neat, outgoing, active, playful, kind };
}
export function normalizePersonality(raw: unknown): Personality {
  if (validPersonality(raw))
    return { leisure: raw.leisure, bond: raw.bond, pace: raw.pace };
  // Import legacy saves once. Prefer the strongest relevant inclination.
  const scores = legacyScores(raw);
  if (!scores) return balanced();
  const { neat, outgoing, active, playful, kind } = scores;
  const care = Math.max(kind, neat),
    reading = 10 - playful;
  const strongest = Math.max(care, reading, outgoing);
  return {
    leisure:
      strongest < 7
        ? "variety"
        : strongest === outgoing
          ? "company"
          : strongest === reading
            ? "books"
            : "care",
    bond: playful >= 6 ? "joke" : kind >= 7 ? "hug" : "talk",
    pace: active <= 4 ? "slow" : active >= 7 ? "brisk" : "steady",
  };
}
export function randomPersonality(random = Math.random): Personality {
  const pick = <T>(values: readonly T[]) =>
    values[Math.floor(random() * values.length)];
  return {
    leisure: pick(choices.leisure),
    bond: pick(choices.bond),
    pace: pick(choices.pace),
  };
}
export function personalDecay(mods: DecayModifiers, p?: Personality) {
  if (!p) return mods;
  return {
    ...mods,
    social:
      mods.social *
      (p.leisure === "company" ? 1.25 : p.leisure === "books" ? 0.82 : 1),
    fun: mods.fun * (p.bond === "joke" ? 1.15 : 1),
  };
}
export const walkPace = (p: Personality) =>
  ({ slow: 0.85, steady: 1, brisk: 1.15 })[p.pace];
// A run order covers ground this many times faster than walking.
export const RUN_PACE = 2.2;
export function preference(a: Action, p: Personality) {
  if (a.animation === "read" && p.leisure === "books") return 1.6;
  if (a.animation === "call")
    return p.leisure === "company" ? 1.6 : p.leisure === "books" ? 0.7 : 1;
  if (a.animation === "water" && p.leisure === "care") return 1.5;
  // Brisk residents like a run, slow ones would rather not.
  if (a.animation === "run")
    return p.pace === "brisk" ? 1.5 : p.pace === "slow" ? 0.6 : 1;
  return 1;
}
export function socialEffects(a: Action, p?: Personality) {
  if (
    p?.leisure !== "company" ||
    a.animation !== "call" ||
    !a.social ||
    a.social <= 0
  )
    return a;
  return { ...a, social: a.social * 1.25 };
}
