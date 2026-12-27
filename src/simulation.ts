import {
  personalDecay,
  socialEffects,
  type Personality,
} from "./personality.ts";
import { apply, decay, type Needs } from "./needs.ts";
import { activeRate, advance, MINUTES_PER_DAY, type Speed } from "./time.ts";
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
  record: { needs: Needs; personality?: Personality };
  route: Cell[];
  pending?: { index: number; item: { data: { interactions: Action[] } } };
};

// The clock can skip the night. Needs and actions always use normal game seconds.
export function stepSimulation(t: Tick, people: Resident[]) {
  const rate = activeRate(t.speed, t.paused, t.building, t.hidden);
  const sleeping =
    rate > 0 &&
    people.length > 0 &&
    people.every(
      ({ pending, route }) =>
        !route.length &&
        pending?.item.data.interactions[pending.index]?.animation === "sleep",
    );
  const seconds = Number.isFinite(t.seconds) ? Math.max(0, t.seconds) : 0;
  const dt = seconds * rate;
  if (dt) {
    const date = calendarOnGameDay(
      t.calendarStart,
      Math.floor(t.clock / MINUTES_PER_DAY),
    );
    const mods = seasonDecayModifiers(seasonForIsoDate(date));
    for (const person of people)
      decay(
        person.record.needs,
        dt,
        personalDecay(mods, person.record.personality),
      );
  }
  return {
    clock: advance(t.clock, seconds, rate, sleeping),
    sleeping,
    dt,
    movementDt: Math.min(0.05, seconds) * rate,
  };
}
export function stepAction(
  needs: Needs,
  action: Action,
  pending: { remaining: number },
  dt: number,
  personality?: Personality,
) {
  if (pending.remaining <= 0 || dt <= 0) return false;
  pending.remaining = Math.max(0, pending.remaining - dt);
  if (pending.remaining > 0) return false;
  apply(needs, socialEffects(action, personality));
  return true;
}
export function stepMovement(
  position: { x: number; z: number },
  heading: number,
  [x, z]: Cell,
  dt: number,
) {
  const dx = x + 0.5 - position.x,
    dz = z + 0.5 - position.z;
  const distance = Math.hypot(dx, dz),
    step = Math.min(distance, dt * 4);
  const angle = Math.atan2(dx, dz) - heading;
  const fraction = distance ? step / distance : 1;
  return {
    x: position.x + fraction * dx,
    z: position.z + fraction * dz,
    heading:
      heading +
      Math.atan2(Math.sin(angle), Math.cos(angle)) * (1 - Math.exp(-19 * dt)),
    step,
    arrived: step >= distance,
  };
}
