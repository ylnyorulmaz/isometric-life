// All meters measure satisfaction. Positive hunger means a fuller stomach.
export const meters = {
  hunger: { label: "Tokluk", initial: 64, perMinute: 12 },
  energy: { label: "Enerji", initial: 82, perMinute: 7 },
  hygiene: { label: "Hijyen", initial: 72, perMinute: 6 },
  fun: { label: "Eğlence", initial: 55, perMinute: 9 },
  social: { label: "Sosyallik", initial: 46, perMinute: 5 },
  bladder: { label: "Tuvalet", initial: 84, perMinute: 11 },
};
export type Need = keyof typeof meters;
export const keys = Object.keys(meters) as Need[];
export type Needs = Record<Need, number>;
export type Effects = Partial<Needs> & { happiness?: number };
export const initialNeeds = () =>
  Object.fromEntries(keys.map((k) => [k, meters[k].initial])) as Needs;
export function decay(state: Needs, seconds: number) {
  if (!Number.isFinite(seconds) || seconds <= 0) return;
  for (const k of keys)
    state[k] = Math.max(0, state[k] - (meters[k].perMinute * seconds) / 60);
}
export function effect(a: Effects, k: Need) {
  return a[k] ?? (k === "fun" ? a.happiness : 0) ?? 0;
}
export function apply(state: Needs, a: Effects) {
  for (const k of keys)
    state[k] = Math.min(100, Math.max(0, state[k] + effect(a, k)));
}
export function mood(state: Needs) {
  const lowest = keys.reduce((a, b) => (state[a] <= state[b] ? a : b));
  const mean = keys.reduce((sum, k) => sum + state[k], 0) / keys.length;
  const score = Math.round(0.65 * mean + 0.35 * state[lowest]);
  const label =
    state[lowest] <= 10
      ? "Çok kötü"
      : state[lowest] <= 25 || score < 40
        ? "Huzursuz"
        : score < 55
          ? "İdare eder"
          : score < 75
            ? "İyi"
            : "Harika";
  return { label, lowest };
}
