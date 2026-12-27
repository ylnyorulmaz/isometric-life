import type { Cell } from "./catalog.ts";
import {
  neighbors,
  pathTo,
  type gridFor,
  type PathContext,
} from "./navigation.ts";
import { apply, initialNeeds } from "./needs.ts";
import type { CharacterRecord } from "./state.ts";
import { canCross } from "./structure.ts";

type Grid = ReturnType<typeof gridFor>;
export const socials = {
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
    personality: { neat: 3, outgoing: 8, active: 4, playful: 6, kind: 4 },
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
    a.needs.social >= 40 + a.personality.outgoing * 1.5 ||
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
  if (a.personality.playful >= 6 && b.personality.playful >= 4) return "joke";
  if (a.personality.kind >= 7 && b.personality.kind >= 6) return "hug";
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
    const { kind, playful, outgoing } = person.personality;
    const effects = {
      talk: { social: 20 + outgoing, fun: 3 },
      joke: { social: 14, fun: 10 + playful * 2 },
      hug: { social: 20 + kind, fun: kind },
      argue: { social: -8 - kind, fun: -6, energy: -4 },
    };
    apply(person.needs, effects[event.kind]);
  }
  return true;
}
