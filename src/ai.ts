// Küçük otonomi: boşta duran karakter, en acil ihtiyacını gideren eylemi seçer.
import { preference, type Personality } from "./personality.ts";
import type { Action } from "./catalog.ts";
import { effect, keys, type Needs } from "./needs.ts";

// Bir ihtiyaç bu değerin altına düşünce giderilmeye değer sayılır.
export const ACT_BELOW = 55;

// Eylemin puanı: giderdiği ihtiyacın açığı çarpı kazancı. 0 ise acil ihtiyaç yok.
export function urgency(action: Action, needs: Needs, p?: Personality) {
  let best = 0;
  for (const key of keys) {
    const gain = effect(action, key);
    if (gain <= 0) continue;
    const threshold =
      key === "hygiene" && p?.leisure === "care" ? ACT_BELOW + 8 : ACT_BELOW;
    const value = gain * Math.max(0, threshold - needs[key]);
    if (value > best) best = value;
  }
  return best;
}
// A high score is not a guarantee that a player-built room is accessible.
export function tryActions<T extends { data: { interactions: Action[] } }>(
  items: T[],
  score: (item: T, action: Action) => number,
  attempt: (item: T, index: number) => boolean,
) {
  const options = items.flatMap((item) =>
    item.data.interactions.map((action, index) => ({
      item,
      index,
      score: score(item, action),
    })),
  );
  return options
    .filter((o) => o.score > 0)
    .sort((a, b) => b.score - a.score)
    .some((o) => attempt(o.item, o.index));
}
export function priority(
  action: Action,
  needs: Needs,
  night: boolean,
  p?: Personality,
) {
  const score = urgency(action, needs, p) * (p ? preference(action, p) : 1);
  if (action.animation !== "sleep") return score;
  return needs.energy < ACT_BELOW ? score * (night ? 3 : 1) : 0;
}
