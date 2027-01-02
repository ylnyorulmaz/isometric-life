import { spots } from "./activities.ts";
import type { Turn } from "./rotation.ts";
import { effect, keys, meters } from "./needs.ts";
import { socialWeight } from "./emotions.ts";
import { affinity } from "./relationships.ts";
// Idle residents pick their own activities. Knows nothing about the DOM or
// Three.js. main.ts supplies the household and carries out the choice.
import { decide, urgency, type History, type Option } from "./ai.ts";
import type { Action, Cell, Rect } from "./catalog.ts";
import {
  pathTo,
  type gridFor,
  type PathContext,
} from "./navigation.ts";
import {
  meetingPath,
  preferredSocial,
  socialGains,
  socials,
  type Social,
} from "./social.ts";
import type { CharacterRecord } from "./state.ts";
import { isNight } from "./time.ts";

type Resident = {
  record: CharacterRecord;
  route: Cell[];
  pending?: unknown;
  pair?: unknown;
  care?: unknown;
  hold: number;
  recent: History;
  queue: { list: readonly unknown[] };
};
type Furniture = Rect & {
  rot: Turn;
  data: { id: string; model?: string; wall?: boolean; interactions: Action[] };
};
type Home<P, I> = {
  people: P[];
  items: I[];
  grid: () => ReturnType<typeof gridFor>;
  ctx: () => PathContext;
  clock: () => number;
  // The player is directing this resident or did so a moment ago.
  reserved: (person: P) => boolean;
  taken: (item: I, person: P, index: number) => boolean;
  preferred?: (item: I, person: P) => boolean;
  useItem: (person: P, item: I, index: number, path: Cell[]) => boolean;
  socialize: (a: P, b: P, kind: Social, path: Cell[]) => boolean;
  explain?: (person: P, reason: string) => void;
  routine?: (person: P) => boolean;
  // Nothing was worth doing.
  idle: (person: P, now: number) => void;
};

// Game milliseconds between two decisions in the household.
export const THINK_EVERY = 1500;

export function autonomy<P extends Resident, I extends Furniture>(
  home: Home<P, I>,
) {
  const { people, items, grid, ctx } = home;
  let cursor = 0,
    thoughtAt = 0;

  // Tiles others stand on or walk to are closed while planning.
  function reservedFor(person: P) {
    const reserved = grid().clone();
    for (const other of people) {
      if (other === person) continue;
      for (const cell of [
        other.record.cell,
        other.route[0],
        other.route.at(-1),
      ])
        // A waiting neighbor must not block our own starting tile.
        if (cell && (cell[0] !== person.record.cell[0] || cell[1] !== person.record.cell[1]))
          reserved.setWalkableAt(cell[0], cell[1], false);
    }
    return reserved;
  }
  const occupied = (person: P, [x, z]: Cell) =>
    people.some(
      (other) =>
        other !== person &&
        [other.record.cell, other.route[0], other.route.at(-1)].some(
          (cell) => cell && cell[0] === x && cell[1] === z,
        ),
    );
  function socialRoute(a: P, b: P) {
    const from = a.route[0] ?? a.record.cell,
      to = b.route[0] ?? b.record.cell;
    const space = grid().clone();
    for (const other of people) {
      if (other === a) continue;
      for (const cell of [
        other.record.cell,
        other.route[0],
        other === b ? undefined : other.route.at(-1),
      ])
        if (cell) space.setWalkableAt(...cell, false);
    }
    return meetingPath(space, from, to, ctx());
  }
  const available = (p: P, now: number) =>
    !(
      p.queue.list.length ||
      p.pair ||
      p.care ||
      p.route.length ||
      p.pending ||
      now < p.hold ||
      p.record.agency === "manual" ||
      home.reserved(p)
    );

  function chooseActivity(person: P, now: number) {
    type Target = { item: I; index: number } | { other: P; kind: Social };
    const options: Option<Target>[] = [];
    const night = isNight(home.clock());
    const { needs, personality, cell } = person.record;
    const essential = person.record.agency === "needs";
    if (!night && !essential && needs.social < 35)
      for (const other of people) {
        if (
          other === person ||
          other.record.agency === "needs" ||
          !available(other, now)
        )
          continue;
        const kind = preferredSocial(person.record, other.record);
        if (!kind) continue;
        const base = {
          action: socials[kind].label,
          duration: socials[kind].duration,
        };
        options.push({
          target: { other, kind },
          key: "social:" + kind,
          action: { ...base, ...socialGains(kind, person.record) },
          affinity:
            affinity(person.record, other.record) *
            socialWeight(person.record, other.record),
          partnerBenefit: urgency(
            { ...base, ...socialGains(kind, other.record) },
            other.record.needs,
          ),
          route: () => socialRoute(person, other),
        });
      }
    let free: ReturnType<typeof reservedFor> | undefined;
    for (const item of items) {
      let cached: Cell[] | undefined;
      const route = () => {
        if (cached) return cached;
        free ??= reservedFor(person);
        for (const goal of spots(item, cell, ctx())) {
          if (!free.isWalkableAt(...goal)) continue;
          const path = pathTo(free, cell, goal, ctx());
          if (path.length) return (cached = path);
        }
        return (cached = []);
      };
      item.data.interactions.forEach(
        (action, index) =>
          !action.manual && !action.genre &&
          (!essential ||
            keys.some((k) => needs[k] < 30 && effect(action, k) > 0)) &&
          !home.taken(item, person, index) &&
          options.push({
            preferred: home.preferred?.(item, person),
            target: { item, index },
            key: item.data.id + ":" + index,
            action,
            route,
          }),
      );
    }
    const choice = decide(
      { needs, personality, night, now, history: person.recent },
      options,
    );
    if (!choice) return false;
    const { target, path } = choice;
    if ("other" in target) {
      if (!home.socialize(person, target.other, target.kind, path))
        return false;
      home.explain?.(
        person,
        socials[target.kind].label +
          " · " +
          target.other.record.name +
          " ile vakit geçirmek istedi. Sosyallik " +
          Math.round(needs.social) +
          "/100.",
      );
      return true;
    }
    if (!home.useItem(person, target.item, target.index, path)) return false;
    const action = target.item.data.interactions[target.index];
    const gains = keys.filter((k) => effect(action, k) > 0);
    const low = gains.sort((a, b) => needs[a] - needs[b])[0];
    const reason =
      low && needs[low] < 55
        ? meters[low].label + " " + Math.round(needs[low]) + "/100"
        : "Kişisel ilgi";
    home.explain?.(
      person,
      action.action +
        " · " +
        reason +
        (home.preferred?.(target.item, person) ? " · Kendi yatağı" : ""),
    );
    return true;
  }

  // Staggered. At most one idle resident acts per interval. `now` is game
  // time, so faster speeds decide as often per game minute as 1×.
  function think(now: number) {
    if (now - thoughtAt < THINK_EVERY) return;
    thoughtAt = now;
    for (let n = 0; n < people.length; n++) {
      const person = people[(cursor + n) % people.length];
      if (!available(person, now)) continue;
      cursor = (cursor + n + 1) % people.length;
      const needsOnly = person.record.agency === "needs";
      // Learned routines must not postpone urgent self-care.
      const urgent=keys.some(k=>person.record.needs[k]<25);
      if (
        (needsOnly || urgent || !home.routine?.(person)) &&
        !chooseActivity(person, now)
      ) {
        person.hold = now + THINK_EVERY;
        if (!needsOnly) home.idle(person, now);
      }
      return;
    }
  }
  return { think, reservedFor, occupied, socialRoute };
}
