import type { Activity, Cell } from "./catalog.ts";
import type { Item } from "./items.ts";
import type { CharacterRecord } from "./state.ts";
import { tieFor } from "./relationships.ts";
import {
  approachCells,
  pathTo,
  type PathContext,
  type gridFor,
} from "./navigation.ts";

export const recipes: Partial<Record<Activity, string>> = {
  eggs: "Menemen",
  soup: "Mercimek çorbası",
  cake: "Portakallı kek",
  skewer: "Sebze şiş",
  grill: "Izgara köfte",
};
export const portions = (k?: Activity) =>
  k === "dine" ? 2 : k === "eat" ? 1 : 0;
export const shared = (k?: Activity) =>
  k === "dance" || k === "chess" || k === "dine" || k === "breakfast" ||
  k === "piano-duet" || k === "scope-duet" || k === "swing-chat" || k === "vinyl-dance" || k === "photo-portrait" || k === "tavla-match" || k === "pong-match" || k === "train-watch" || k === "ice-share";
export const PANTRY_LIMIT = 12;
export function mealBlockReason(kind: Activity, stock: number, cooking: number, reserved: number) {
  if (recipes[kind] && stock + cooking + 2 > PANTRY_LIMIT)
    return "Dolap dolu · Önce sofrada yemek ye.";
  if (stock - reserved < portions(kind))
    return "Yemek yetmiyor · Ocakta veya mangalda iki porsiyon hazırla.";
  return undefined;
}
export function pantry(raw: unknown): string[] {
  return Array.isArray(raw)
    ? raw.filter((s) => Object.values(recipes).includes(s)).slice(0, PANTRY_LIMIT)
    : [];
}
export function finishGame(
  a: CharacterRecord,
  b: CharacterRecord,
  roll: number,
) {
  const chance =
    0.5 +
    Math.min(0.25, ((a.chessPractice ?? 0) - (b.chessPractice ?? 0)) * 0.025);
  const winner = roll < Math.max(0.25, chance) ? a : b;
  const score = tieFor(winner, winner === a ? b : a);
  score.wins = (score.wins ?? 0) + 1;
  return (
    winner.name +
    " satrancı kazandı. " +
    a.name +
    " " +
    (tieFor(a, b).wins ?? 0) +
    " – " +
    (tieFor(b, a).wins ?? 0) +
    " " +
    b.name +
    "."
  );
}
type Grid = ReturnType<typeof gridFor>;
export function spots(item: Item, from: Cell, ctx: PathContext, guest=false) {
  const edges = approachCells(item, from, ctx);
  const model=item.data.model;
  if(model==="tripodcamera"){
    // Photographer behind the camera (+Z), subject in front of its lens (-Z).
    return edges.filter(([x,z]) => item.rot ? x===(guest?item.x-1:item.x+item.w) : z===(guest?item.z-1:item.z+item.d));
  }
  if(model==="tavla"||model==="pingpong")
    return edges.filter(([x,z])=>item.rot ?
      (x===item.x-1||x===item.x+item.w)&&z===item.z+1 :
      (z===item.z-1||z===item.z+item.d)&&x===item.x+1);
  if (model !== "dining" && model !== "chess") return edges;
  return edges.filter(([x, z]) =>
    item.rot ? z === item.z + 1 : x === item.x + 1,
  );
}
// Reserve both destinations together. Test both seat assignments before committing.
export function routesFor(
  item: Item,
  a: Cell,
  b: Cell,
  ga: Grid,
  gb: Grid,
  ctx: PathContext,
) {
  let best: [Cell[], Cell[]] | undefined;
  for (const left of spots(item, a, ctx)) {
    const first = pathTo(ga, a, left, ctx);
    if (!first.length) continue;
    for (const right of spots(item, b, ctx, true)) {
      if (left[0] === right[0] && left[1] === right[1]) continue;
      if ((item.data.model==="tavla"||item.data.model==="pingpong") &&
          (item.rot?left[0]===right[0]:left[1]===right[1])) continue;
      const second = pathTo(gb, b, right, ctx);
      if (!second.length) continue;
      if (
        !best ||
        first.length + second.length < best[0].length + best[1].length
      )
        best = [first, second];
    }
  }
  return best;
}
