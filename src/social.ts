import { wantsQuiet } from "./emotions.ts";
import { refusesHug } from "./relationships.ts";
import type { Cell } from "./catalog.ts";
import {
  neighbors,
  pathTo,
  type gridFor,
  type PathContext,
} from "./navigation.ts";
import {
  apply,
  effect,
  initialNeeds,
  isWeary,
  impatience,
  keys,
  CRITICAL_AT,
  WEARY_GAIN,
  type Need,
} from "./needs.ts";
import type { CharacterRecord } from "./state.ts";
import { canCross } from "./structure.ts";

type Grid = ReturnType<typeof gridFor>;
export const socials = {
  share: { label: "Dertleş", duration: 9, verb: "Dertleşiyorlar" },
  praise: { label: "İltifat et", duration: 3, verb: "İltifat ediyor" },
  talk: { label: "Konuş", duration: 4, verb: "Konuşuyorlar" },
  joke: { label: "Şakalaş", duration: 3, verb: "Şakalaşıyorlar" },
  argue: { label: "Tartış", duration: 4, verb: "Tartışıyorlar" },
  hug: { label: "Sarıl", duration: 3, verb: "Sarılıyorlar" },
};
export type Social = keyof typeof socials;
export type Encounter = { kind: Social; remaining: number };
export const encounter = (kind: Social): Encounter => ({
  kind,
  remaining: socials[kind].duration,
});

// Only seed a companion once, on a reachable tile near the first resident.
export function companion(
  records: CharacterRecord[],
  seeded: boolean,
  grid: Grid,
  ctx: PathContext,
  cat?: Cell,
): CharacterRecord | undefined {
  if (seeded || records.length !== 1) return;
  const first = records[0];
  const queue = [first.cell],
    seen = new Set([first.cell.join()]);
  let spot: Cell | undefined;
  for (const here of queue) {
    for (const c of neighbors(here, ctx, grid)) {
      if (seen.has(c.join())) continue;
      seen.add(c.join());
      queue.push(c);
      if (c[0] === cat?.[0] && c[1] === cat[1]) continue;
      spot = c;
      if (Math.hypot(c[0] - first.cell[0], c[1] - first.cell[1]) >= 3) break;
    }
    if (
      spot &&
      Math.hypot(spot[0] - first.cell[0], spot[1] - first.cell[1]) >= 3
    )
      break;
  }
  if (!spot) return;
  return {
    name: first.name.toLocaleLowerCase("tr") === "deniz" ? "Ege" : "Deniz",
    cell: spot,
    look: { hair: "kisa", hairColor: "siyah", skin: "esmer", outfit: "yesil" },
    personality: { leisure: "company", bond: "joke", pace: "steady" },
    needs: initialNeeds(),
    createdAt: Math.max(Date.now(), first.createdAt + 1),
  };
}

// End face to face on an open edge. Never path through the waiting partner.
export function meetingPath(
  grid: Grid,
  from: Cell,
  to: Cell,
  ctx: PathContext,
) {
  const space = grid.clone();
  space.setWalkableAt(...to, false);
  const goals: Cell[] = [
    [to[0] + 1, to[1]],
    [to[0] - 1, to[1]],
    [to[0], to[1] + 1],
    [to[0], to[1] - 1],
  ];
  const cost = (path: Cell[]) =>
    path.reduce(
      (sum, c, i) =>
        i ? sum + Math.hypot(c[0] - path[i - 1][0], c[1] - path[i - 1][1]) : 0,
      0,
    );
  return goals
    .filter(
      (c) =>
        space.isWalkableAt(...c) &&
        canCross(c, to, ctx.lotW, ctx.lotD, ctx.structure),
    )
    .map((c) => pathTo(space, from, c, ctx))
    .filter((path) => path.length)
    .sort((a, b) => cost(a) - cost(b))[0];
}

export function preferredSocial(
  a: CharacterRecord,
  b: CharacterRecord,
): Social | undefined {
  if (
    a.needs.social >=
      (a.personality.leisure === "company"
        ? 56
        : a.personality.leisure === "books"
          ? 36
          : 48) ||
    [a, b].some(
      (p) =>
        Math.min(
          p.needs.energy,
          p.needs.hunger,
          p.needs.bladder,
          p.needs.hygiene,
        ) < 24,
    )
  )
    return;
  if (wantsQuiet(a, b) || wantsQuiet(b, a)) return;
  if (refusesHug(b, a) || refusesHug(a, b)) return "talk";
  if (a.personality.bond === "joke") return "joke";
  if (a.personality.bond === "hug" && b.personality.bond === "hug")
    return "hug";
  return "talk";
}
export function advanceSocial(
  event: Encounter,
  a: CharacterRecord,
  b: CharacterRecord,
  dt: number,
) {
  if (!(dt > 0) || event.remaining <= 0 || a === b) return false;
  event.remaining = Math.max(0, event.remaining - dt);
  if (event.remaining > 0) return false;
  for (const person of [a, b]) {
    const gains = socialGains(event.kind, person);
    if (!isWeary(person.needs)) {
      apply(person.needs, gains);
      continue;
    }
    const scaled: Partial<Record<Need, number>> = {};
    for (const k of keys) {
      const value = effect(gains, k);
      scaled[k] = value > 0 && person.needs[k] > CRITICAL_AT ? value * WEARY_GAIN : value;
    }
    apply(person.needs, scaled);
  }
  return true;
}

export function socialGains(kind: Social, person: CharacterRecord) {
  const { bond } = person.personality;
  const effects = {
    share: { social: 26, fun: 4, energy: -2 },
    praise: { social: 12, fun: 9 },
    talk: { social: bond === "talk" ? 29 : 22, fun: 3 },
    joke: { social: 14, fun: bond === "joke" ? 28 : 16 },
    hug: { social: bond === "hug" ? 30 : 21, fun: bond === "hug" ? 10 : 4 },
    argue: { social: -13, fun: -6, energy: -4 },
  };
  const strain = impatience(person.needs?.hunger ?? 100);
  if(kind==="argue") effects.argue.fun-=4*strain;
  if(kind==="joke") effects.joke.fun*=1-.5*strain;
  return effects[kind];
}
