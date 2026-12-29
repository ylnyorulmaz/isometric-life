import type { Item } from "./items.ts";
import { seatSide } from "./spots.ts";
import type { Cell } from "./catalog.ts";

// Physical seats outlive the approach walk. Never slide the remaining
// occupant across the sofa when somebody else stands up.
export function reservations<P extends object>() {
  const claims = new WeakMap<Item, Map<P, number | undefined>>();
  const share = (item: Item, index: number) =>
    item.data.model === "sofa" &&
    item.data.interactions[index]?.animation === "sit";
  function free(item: Item, index: number) {
    const seats = claims.get(item);
    if (!seats?.size) return true;
    return (
      share(item, index) &&
      seats.size < 2 &&
      ![...seats.values()].includes(undefined)
    );
  }
  function set(item: Item, p: P, side?: number) {
    const seats = claims.get(item) ?? new Map();
    seats.set(p, side);
    claims.set(item, seats);
  }
  return {
    free,
    set,
    has: (item: Item, p?: P) =>
      p ? !!claims.get(item)?.has(p) : !!claims.get(item)?.size,
    get: (item: Item) => claims.get(item)?.keys().next().value,
    delete: (item: Item, p?: P) =>
      p ? claims.get(item)?.delete(p) : claims.delete(item),
    claim(item: Item, index: number, p: P, [x, z]: Cell) {
      let side: number | undefined;
      if (share(item, index)) {
        const first = claims.get(item)?.values().next().value;
        side =
          first === undefined
            ? seatSide(item, x + 0.5, z + 0.5) < 0
              ? -0.85
              : 0.85
            : -first;
      }
      set(item, p, side);
      return side;
    },
  };
}
