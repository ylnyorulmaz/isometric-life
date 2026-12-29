import { awaySeconds } from "./state.ts";
import { fade, type Emotion } from "./emotions.ts";
import {
  personalDecay,
  socialEffects,
  type Personality,
} from "./personality.ts";
import {
  CRITICAL_AT,
  apply,
  decay,
  effect,
  keys,
  type Effects,
  type Needs,
} from "./needs.ts";
import {
  activeRate,
  advance,
  isNight,
  MINUTES_PER_DAY,
  SLEEP_BOOST,
  type Speed,
} from "./time.ts";
import {
  calendarOnGameDay,
  seasonDecayModifiers,
  seasonForIsoDate,
} from "./season.ts";
import type { Action, Cell } from "./catalog.ts";

type Tick = {
  clock: number;
  seconds: number;
  speed: Speed;
  paused: boolean;
  building: boolean;
  hidden: boolean;
  calendarStart: string;
};
type Resident = {
  record: { emotion?: Emotion; needs: Needs; personality?: Personality };
  route: Cell[];
  pending?: { index: number; item: { data: { interactions: Action[] } } };
};

// Longest slice simulated at once, in game seconds. Longer frames are split so
// every speed and frame rate walks, decays and decides alike.
export const STEP = 0.05;
// A stalled page slows the whole game down instead of jumping ahead.
export const MAX_FRAME = 0.25;
export function slices(seconds: number, rate: number) {
  const real = Number.isFinite(seconds)
    ? Math.min(MAX_FRAME, Math.max(0, seconds))
    : 0;
  const count = Math.max(1, Math.ceil((real * rate) / STEP - 1e-9));
  return { count, seconds: real / count };
}

// A sleep action restores its listed energy over duration × this many game
// minutes, so nine units on the sofa are a three hour sleep for 65 energy.
export const SLEEP_MINUTES = 20;
// Other needs fall more slowly in bed. Energy does not fall at all.
export const SLEEP_DECAY = 0.35;
export const isSleep = (a?: Action) =>
  !!a && a.animation === "sleep" && effect(a, "energy") > 0;
export const asleep = ({ pending, route }: Resident) =>
  !!pending &&
  !route.length &&
  isSleep(pending.item.data.interactions[pending.index]);
// Everything here depends only on game minutes, never on who else is asleep.
export function stepSleep(
  needs: Needs,
  action: Action,
  minutes: number,
  mods: ReturnType<typeof personalDecay>,
) {
  const slow = Object.fromEntries(
    keys.map((k) => [k, k === "energy" ? 0 : (mods[k] ?? 1) * SLEEP_DECAY]),
  );
  decay(needs, minutes, slow);
  const share = minutes / (action.duration * SLEEP_MINUTES);
  apply(
    needs,
    Object.fromEntries(keys.map((k) => [k, effect(action, k) * share])),
  );
}
export const sleepMinutesLeft = (needs: Needs, action: Action) =>
  ((100 - needs.energy) / effect(action, "energy")) *
  action.duration *
  SLEEP_MINUTES;
// A rested household stays in bed until morning when nobody is up.
export const wakes = (needs: Needs, clock: number, everyone: boolean) =>
  needs.energy >= 100 - 1e-6 && !(everyone && isNight(clock));

// Only satisfaction changes outside the game. No clock, bills, XP or queue ticks.
// One real hour away is one simulated hour, regardless of the last speed.
export function applyAbsence(
  records: Resident["record"][],
  savedAt: unknown,
  now: number,
  calendarStart: string,
  clock: number,
) {
  const seconds = Math.floor(awaySeconds(savedAt, now));
  if (!seconds) return 0;
  const date = calendarOnGameDay(
    calendarStart,
    Math.floor(clock / MINUTES_PER_DAY),
  );
  const mods = seasonDecayModifiers(seasonForIsoDate(date));
  for (const person of records)
    decay(person.needs, seconds / 60, personalDecay(mods, person.personality));
  return seconds;
}

// While everyone sleeps the clock runs faster and sleep keeps pace with it.
export function stepSimulation(t: Tick, people: Resident[]) {
  const rate = activeRate(t.speed, t.paused, t.building, t.hidden);
  const sleeping = rate > 0 && people.length > 0 && people.every(asleep);
  const seconds = Number.isFinite(t.seconds) ? Math.max(0, t.seconds) : 0;
  const dt = seconds * rate;
  if (dt) {
    const date = calendarOnGameDay(
      t.calendarStart,
      Math.floor(t.clock / MINUTES_PER_DAY),
    );
    const mods = seasonDecayModifiers(seasonForIsoDate(date));
    for (const person of people) {
      const { needs, personality } = person.record;
      fade(person.record, dt * (sleeping ? SLEEP_BOOST : 1));
      const own = personalDecay(mods, personality);
      const { pending } = person;
      if (pending && asleep(person))
        stepSleep(
          needs,
          pending.item.data.interactions[pending.index],
          dt * (sleeping ? SLEEP_BOOST : 1),
          own,
        );
      else decay(needs, dt, own);
    }
  }
  return {
    clock: advance(t.clock, seconds, rate, sleeping),
    sleeping,
    dt,
  };
}
// Pozitif kazançlar isteğe bağlı olarak ölçeklenir; yan etkiler aynı kalır.
function scaledEffects(
  action: Action,
  personality: Personality | undefined,
  gain: number,
  needs: Needs,
): Effects {
  const base = socialEffects(action, personality);
  if (gain === 1) return base;
  const scaled: Effects = {};
  for (const k of keys) {
    const value = effect(base, k);
    scaled[k] = value > 0 && needs[k] > CRITICAL_AT ? value * gain : value;
  }
  return scaled;
}
export function stepAction(
  needs: Needs,
  action: Action,
  pending: { remaining: number },
  dt: number,
  personality?: Personality,
  gainScale = 1,
) {
  if (pending.remaining <= 0 || dt <= 0) return false;
  pending.remaining = Math.max(0, pending.remaining - dt);
  if (pending.remaining > 0) return false;
  apply(needs, scaledEffects(action, personality, gainScale, needs));
  return true;
}
// Tiles per game second at a steady pace.
export const WALK_SPEED = 4;
export function stepMovement(
  position: { x: number; z: number },
  heading: number,
  [x, z]: Cell,
  dt: number,
) {
  const dx = x + 0.5 - position.x,
    dz = z + 0.5 - position.z;
  const distance = Math.hypot(dx, dz),
    step = Math.min(distance, dt * WALK_SPEED);
  const angle = Math.atan2(dx, dz) - heading;
  const fraction = distance ? step / distance : 1;
  return {
    x: position.x + fraction * dx,
    z: position.z + fraction * dz,
    heading:
      heading +
      Math.atan2(Math.sin(angle), Math.cos(angle)) * (1 - Math.exp(-19 * dt)),
    step,
    // Unused time carries over to the next tile of the route.
    left: Math.max(0, dt - step / WALK_SPEED),
    arrived: step >= distance,
  };
}
