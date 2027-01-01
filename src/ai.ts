// Score idle decisions separately from explicit player commands.
import {
  preference,
  socialEffects,
  walkPace,
  type Personality,
} from "./personality.ts";
import type { Action, Cell } from "./catalog.ts";
import { effect, keys, moodScore, type Needs } from "./needs.ts";

// Bir ihtiyaç bu değerin altına düşünce giderilmeye değer sayılır.
export const ACT_BELOW = 55;
// By day only an exhausted resident goes to bed. Sitting covers mild tiredness,
// so the household is tired at the same time in the evening.
export const NAP_BELOW = 30;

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
      score: action.manual || action.genre ? 0 : score(item, action),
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
  return needs.energy < (night ? ACT_BELOW : NAP_BELOW)
    ? score * (night ? 3 : 1)
    : 0;
}

// Short-lived variety, not a permanent change to the resident's personality.
// Only completed actions enter this session-local history.
export type History = { key: string; at: number }[];
export function remember(history: History, key: string, now: number) {
  history.unshift({ key, at: now });
  history.length = Math.min(history.length, 3);
}
export type Decision = {
  needs: Needs;
  personality: Personality;
  night: boolean;
  now: number;
  history: History;
};
export type Option<T> = {
  target: T;
  key: string;
  action: Action;
  // Both people benefit from a conversation. Never count more than the
  // partner's actual unmet needs.
  partnerBenefit?: number;
  affinity?: number;
  preferred?: boolean;
  route: () => Cell[] | undefined;
};

const physical = ["energy", "hunger", "bladder", "hygiene"] as const;

function evaluate<T>(ctx: Decision, option: Option<T>) {
  const { needs, personality, night, history, now } = ctx;
  const a = socialEffects(option.action, personality);
  // Leave a window for player-directed leisure without delaying food or rest.
  if (needs.fun >= 42 && effect(a, "fun") > 0 &&
      !keys.some(k => k !== "fun" && effect(a, k) > 0 && needs[k] < ACT_BELOW) &&
      now - (history[0]?.at ?? 0) < 180_000) return;
  const critical = physical.some((k) => needs[k] < 24 && effect(a, k) > 0);
  const repeats = history.filter(
    (h) => h.key === option.key && now - h.at < 60_000,
  ).length;
  let value = priority(a, needs, night, personality);
  const { lowest, score } = moodScore(needs);
  // A strong preference can occasionally start an activity before its
  // meter is low. Never start optional leisure at night or while in distress.
  if (!value) {
    if (
      night ||
      score < 55 ||
      needs[lowest] < ACT_BELOW ||
      preference(a, personality) <= 1 ||
      now - (history[0]?.at ?? 0) < 180_000 ||
      !keys.some((k) => effect(a, k) > 0 && needs[k] < 95)
    )
      return;
    value = 10;
  }
  if (option.partnerBenefit !== undefined)
    value =
      (value * 1.35 + option.partnerBenefit * 0.65) * (option.affinity ?? 1);
  if (score < 55 && effect(a, lowest) > 0) value *= 1.4;
  // Penalize side effects most when the meter they lower is already low.
  for (const k of keys) {
    const cost = -effect(a, k);
    if (cost > 0) value /= 1 + (cost * Math.max(0, 55 - needs[k] + cost)) / 400;
  }
  if (option.preferred) value *= 1.6;
  if (!critical) value /= 1 + repeats * 1.5;
  return { critical, value };
}

// Rank actual walkable routes, including detours. Skip path searches when
// even a zero-length walk cannot beat the best reachable candidate.
export function decide<T>(ctx: Decision, options: Option<T>[]) {
  const ranked = options
    .flatMap((option) => {
      const result = evaluate(ctx, option);
      return result
        ? [
            {
              option,
              ...result,
              bound: result.value / (1 + option.action.duration / 12),
            },
          ]
        : [];
    })
    .sort(
      (a, b) => Number(b.critical) - Number(a.critical) || b.bound - a.bound,
    );
  let best:
    { target: T; path: Cell[]; score: number; critical: boolean } | undefined;
  for (const { option, value, critical, bound } of ranked) {
    if (best && (best.critical !== critical || best.score >= bound)) break;
    const path = option.route();
    if (!path?.length) continue;
    let distance = 0;
    for (let i = 1; i < path.length; i++)
      distance += Math.hypot(
        path[i][0] - path[i - 1][0],
        path[i][1] - path[i - 1][1],
      );
    const seconds =
      option.action.duration + distance / (4 * walkPace(ctx.personality));
    const score = value / (1 + seconds / 12);
    if (!best || score > best.score)
      best = { target: option.target, path, score, critical };
  }
  return best;
}
