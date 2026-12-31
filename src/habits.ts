import { MINUTES_PER_DAY } from "./time.ts";
import type { CharacterRecord } from "./state.ts";
import type { Item } from "./items.ts";
import type { PetRecord } from "./pets.ts";
import type { CareKind } from "./petCare.ts";
import { keys } from "./needs.ts";

export const periods = ["Sabah", "Öğleden sonra", "Akşam"] as const;
const limit = 18;
type Activity = { key: string; label: string };
export type Habit = Activity & {
  home: number;
  period: number;
  day: number;
  count: number;
};
const dayOf = (clock: number) => Math.floor(clock / MINUTES_PER_DAY);
function periodOf(clock: number) {
  const hour = (clock % MINUTES_PER_DAY) / 60;
  return hour < 6 || hour >= 22 ? -1 : hour < 12 ? 0 : hour < 18 ? 1 : 2;
}
// Identify a specific piece of furniture, not every item in its category.
export function itemActivity(item: Item, index: number): Activity | undefined {
  const a = item.data.interactions[index];
  if (
    !a || a.manual || a.genre ||
    a.animation === "sleep" ||
    !(
      (a.fun ?? a.happiness ?? 0) > 0 ||
      (a.social ?? 0) > 0 ||
      (a.animation === "sit" && (a.energy ?? 0) > 0)
    )
  )
    return;
  return {
    key: JSON.stringify(["item", item.uid, item.data.id, a.action]),
    label: item.data.name + " · " + a.action,
  };
}
export function petActivity(pet: PetRecord, kind: CareKind): Activity {
  // Long play sessions teach the same routine, but autonomous play stays short.
  const action =
    kind === "brush" ? "Tüylerini tara" : kind === "train" ? "Pati vermeyi öğret" :
    kind === "pet" ? "Sev" : kind === "scratch" ? "Başını okşa" : "Oyna";
  return {
    key: JSON.stringify(["pet", pet.petKey, action]),
    label: pet.name + " · " + action,
  };
}
export function readHabits(raw: unknown): Habit[] {
  const out: Habit[] = [];
  if (!Array.isArray(raw)) return out;
  for (const row of raw.slice(0, limit)) {
    if (!row || typeof row !== "object") continue;
    const { key, label, home, period, day, count } = row;
    if (
      typeof key !== "string" ||
      !key ||
      key.length > 300 ||
      typeof label !== "string" ||
      !label.trim() ||
      ![home, period, day, count].every(Number.isSafeInteger) ||
      home < 0 ||
      period < 0 ||
      period >= periods.length ||
      day < 0 ||
      count < 1 ||
      count > 3
    )
      continue;
    if (
      !out.some((h) => h.key === key && h.home === home && h.period === period)
    )
      out.push({ key, label: label.slice(0, 100), home, period, day, count });
  }
  return out;
}
// A missed day costs one repetition. Other houses have independent clocks.
export function strength(h: Habit, clock: number) {
  const gap = dayOf(clock) - h.day;
  return gap < 0 ? 0 : Math.max(0, h.count - Math.max(0, gap - 1));
}
export function learn(
  p: CharacterRecord,
  home: number,
  clock: number,
  activity?: Activity,
) {
  const period = periodOf(clock);
  if (!activity || period < 0) return;
  const day = dayOf(clock);
  const list = (p.habits ??= []);
  const i = list.findIndex(
    (h) => h.home === home && h.period === period && h.key === activity.key,
  );
  const old = i < 0 ? undefined : list[i];
  if (old?.day === day) return;
  const before = old ? strength(old, clock) : 0;
  if (old) list.splice(i, 1);
  const next = {
    ...activity,
    home,
    period,
    day,
    count: Math.min(3, before + 1),
  };
  list.unshift(next);
  if (list.length > limit) {
    let weak = limit;
    while (weak > 0 && list[weak].count === 3) weak--;
    list.splice(weak || limit, 1);
  }
  if (before === 2) return next;
}
export function due(p: CharacterRecord, home: number, clock: number) {
  const period = periodOf(clock);
  if (period < 0 || !p.habits?.length || keys.some((k) => p.needs[k] < 45))
    return [];
  return p.habits.filter(
    (h) =>
      h.home === home &&
      h.period === period &&
      h.day < dayOf(clock) &&
      strength(h, clock) === 3,
  );
}
