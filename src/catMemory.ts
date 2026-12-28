import { MAX_LOT, type Cell } from "./catalog.ts";
import type { Item } from "./items.ts";
import {
  approachCells,
  neighbors,
  type gridFor,
  type PathContext,
} from "./navigation.ts";
import { isCell } from "./state.ts";

type Grid = ReturnType<typeof gridFor>;
type Seat = Pick<Item, "uid" | "x" | "z" | "w" | "d" | "rot" | "data">;
type Kind = "sofa" | "stool";
export type CatMemory = {
  uid: string;
  kind: Kind;
  // One tile inside the seat and one walkable sleeping spot beside it.
  anchor: Cell;
  spot: Cell;
  naps: number;
  absence: number;
};
const fadeAfter = 100;
const same = (a: Cell, b: Cell) => a[0] === b[0] && a[1] === b[1];
const center = (s: Seat): Cell => [
  s.x + Math.floor(s.w / 2),
  s.z + Math.floor(s.d / 2),
];
const key = ([x, z]: Cell) => x * MAX_LOT + z;
const name = (kind: Kind) => (kind === "sofa" ? "kanepe" : "puf");
function restore(raw: unknown): CatMemory | undefined {
  if (!raw || typeof raw !== "object") return;
  const { uid, kind, anchor, spot, naps, absence } = raw as CatMemory;
  if (
    typeof uid !== "string" ||
    !uid ||
    uid.length > 128 ||
    (kind !== "sofa" && kind !== "stool") ||
    !isCell(anchor) ||
    !isCell(spot) ||
    !Number.isInteger(naps) ||
    naps < 1 ||
    naps > 99 ||
    !Number.isFinite(absence) ||
    absence < 0 ||
    absence >= fadeAfter
  )
    return;
  return { uid, kind, anchor: [...anchor], spot: [...spot], naps, absence };
}

// Search only at decision time. A sealed room must not trap the cat in a retry loop.
function route(
  from: Cell,
  goals: Cell[],
  grid: Grid,
  ctx: PathContext,
  blocked: (c: Cell) => boolean,
) {
  const destinations = new Set(goals.map(key));
  const queue = [from],
    parents = new Map<number, Cell>();
  parents.set(key(from), from);
  for (let i = 0; i < queue.length; i++) {
    const here = queue[i];
    if (destinations.has(key(here))) {
      const path: Cell[] = [];
      for (let c = here; !same(c, from); c = parents.get(key(c))!) path.push(c);
      return { path: path.reverse(), spot: here };
    }
    for (const c of neighbors(here, ctx, grid)) {
      if (blocked(c) || parents.has(key(c))) continue;
      parents.set(key(c), here);
      queue.push(c);
    }
  }
}

export function attachment(saved?: unknown, petName = "Tarçın", dog = false) {
  let memory = restore(saved);
  let seats: Seat[] = [];
  let favorite: Seat | undefined;
  let resting = false,
    rested = 0,
    credited = false;
  let message = "";
  function stop() {
    resting = false;
    rested = 0;
    credited = false;
  }
  function layout(items: Seat[], ctx: PathContext) {
    stop();
    message = "";
    seats = items.filter(
      (i) => i.data.model === "sofa" || i.data.model === "stool",
    );
    const m = memory;
    favorite = undefined;
    if (!m) return;
    if (
      m.anchor[0] >= ctx.lotW ||
      m.anchor[1] >= ctx.lotD ||
      m.spot[0] >= ctx.lotW ||
      m.spot[1] >= ctx.lotD
    ) {
      memory = undefined;
      return;
    }
    favorite =
      seats.find((s) => s.uid === m.uid && s.data.model === m.kind) ??
      seats.find((s) => s.data.model === m.kind && same(center(s), m.anchor));
    if (!favorite && m.naps < 2) memory = undefined;
  }
  function plan(
    from: Cell,
    grid: Grid,
    ctx: PathContext,
    blocked: (c: Cell) => boolean,
  ) {
    const m = memory;
    if (m && !favorite) {
      for (const goal of [m.anchor, m.spot]) {
        if (!grid.isWalkableAt(...goal) || blocked(goal)) continue;
        const result = route(from, [goal], grid, ctx, blocked);
        if (result) return { ...result, seat: undefined };
      }
      return;
    }
    const candidates = favorite ? [favorite] : seats;
    // Prefer a sofa when exploring. Reuse the remembered spot if still accessible.
    const targets = new Map<number, Seat>();
    for (const kind of ["sofa", "stool"]) {
      for (const s of candidates) {
        if (s.data.model !== kind) continue;
        for (const c of approachCells(s, from, ctx)) {
          if (grid.isWalkableAt(...c) && !blocked(c)) targets.set(key(c), s);
        }
      }
      if (!targets.size) continue;
      const goals = Array.from(
        targets.keys(),
        (n) => [Math.floor(n / MAX_LOT), n % MAX_LOT] as Cell,
      );
      const result =
        (m && targets.has(key(m.spot))
          ? route(from, [m.spot], grid, ctx, blocked)
          : undefined) ?? route(from, goals, grid, ctx, blocked);
      if (result) return { ...result, seat: targets.get(key(result.spot)) };
      targets.clear();
    }
  }
  function arrive(spot: Cell, seat?: Seat) {
    stop();
    if (!seat) {
      if (!memory) return;
      resting = true;
      message =
        memory.kind === "sofa"
          ? `${petName} eski kanepenin yerinde bekliyor.`
          : `${petName} eski pufun yerinde bekliyor.`;
      return;
    }
    const anchor = center(seat);
    if (memory && memory.naps >= 2) {
      if (memory.absence > 0 || memory.uid !== seat.uid)
        message = `${petName} sevdiği köşeye kavuştu!`;
      else if (!same(memory.anchor, anchor))
        message =
          memory.kind === "sofa"
            ? `${petName} kanepeyi yeni yerinde buldu.`
            : `${petName} pufu yeni yerinde buldu.`;
    }
    resting = true;
    favorite = seat;
    memory = {
      uid: seat.uid,
      kind: seat.data.model as Kind,
      anchor,
      spot,
      naps: memory?.naps ?? 0,
      absence: 0,
    };
  }
  function tick(dt: number) {
    if (!memory) return;
    if (!favorite) {
      memory.absence += dt;
      if (memory.absence >= fadeAfter) {
        memory = undefined;
        stop();
        message = `${petName} yeni bir köşe arıyor.`;
      }
    } else if (resting && !credited) {
      rested += dt;
      if (rested >= 4) {
        credited = true;
        memory.naps = Math.min(99, memory.naps + 1);
        if (memory.naps === 2)
          message =
            memory.kind === "sofa"
              ? `${petName} kanepeyi benimsedi.`
              : `${petName} pufu benimsedi.`;
      }
    }
  }
  return {
    layout,
    plan,
    arrive,
    stop,
    tick,
    get waiting() {
      return resting && !favorite;
    },
    get sleeping() {
      return resting && !!favorite;
    },
    get missing() {
      return !!memory && !favorite;
    },
    get snapshot() {
      return memory && memory.naps ? { ...memory } : undefined;
    },
    get description() {
      if (!memory || memory.naps < 2)
        return (
          petName + (dog ? " · Kuyruğu sevinçten durmuyor!" : " · Mırıl mırıl")
        );
      if (!favorite)
        return memory.kind === "sofa"
          ? `${petName} eski kanepesini arıyor.`
          : `${petName} eski pufunu arıyor.`;
      return (
        `${petName} · Favorisi ` +
        name(memory.kind) +
        " · " +
        memory.naps +
        " uyku"
      );
    },
    takeMessage() {
      const value = message;
      message = "";
      return value;
    },
  };
}
