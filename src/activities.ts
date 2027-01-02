import { localCell, localSize } from "./rotation.ts";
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
export type SpotTarget = Pick<Item,"x"|"z"|"w"|"d"|"rot"> & {data:Pick<Item["data"],"model"|"wall"|"interactions">};
export function spots(item: SpotTarget, from: Cell, ctx: PathContext, guest=false, includeBlocked=false) {
  const edges=approachCells(item,from,ctx,includeBlocked);
  const model=item.data.model,[,d]=localSize(item);
  if(model==="tripodcamera")return edges.filter(cell=>localCell(item,cell)[1]===(guest?-1:d));
  if(model==="tavla"||model==="pingpong")return edges.filter(cell=>{
    const [x,z]=localCell(item,cell);return (z===-1||z===d)&&x===1;
  });
  if(model!=="dining"&&model!=="chess")return edges;
  return edges.filter(cell=>localCell(item,cell)[0]===1);
}
export function pairSpotsCompatible(item: SpotTarget,left:Cell,right:Cell) {
  if(left[0]===right[0]&&left[1]===right[1])return false;
  return !["tavla","pingpong"].includes(item.data.model??"") ||
    localCell(item,left)[1]!==localCell(item,right)[1];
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
      if (!pairSpotsCompatible(item,left,right)) continue;
      const second = pathTo(gb, b, right, ctx);
      if (!second.length) continue;
      // Two residents cannot swap a single narrow tile simultaneously.
      if(first.length>1&&second.length>1&&String(first[1])===String(b)&&String(second[1])===String(a))continue;
      if (
        !best ||
        first.length + second.length < best[0].length + best[1].length
      )
        best = [first, second];
    }
  }
  return best;
}
