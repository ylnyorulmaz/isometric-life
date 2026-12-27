// Küçük otonomi: boşta duran karakter, en acil ihtiyacını gideren eylemi seçer.
import type { Action } from "./catalog.ts";
import { effect, keys, type Needs } from "./needs.ts";

// Bir ihtiyaç bu değerin altına düşünce giderilmeye değer sayılır.
export const ACT_BELOW = 55;

// Eylemin puanı: giderdiği ihtiyacın açığı çarpı kazancı. 0 ise acil ihtiyaç yok.
export function urgency(action: Action, needs: Needs) {
  let best = 0;
  for (const key of keys) {
    const gain = effect(action, key);
    if (gain <= 0) continue;
    const value = gain * Math.max(0, ACT_BELOW - needs[key]);
    if (value > best) best = value;
  }
  return best;
}