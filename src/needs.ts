// All meters measure satisfaction. Positive hunger means a fuller stomach.
// At normal speed 60 real seconds = one simulated hour. The loss shrinks in
// proportion to the meter, so needs fall fast when full and slowly when low.
export const meters = {
  hunger: { label: "Tokluk", initial: 64, perMinute: 12 },
  energy: { label: "Enerji", initial: 82, perMinute: 7 },
  hygiene: { label: "Hijyen", initial: 72, perMinute: 6 },
  fun: { label: "Eğlence", initial: 55, perMinute: 9 },
  social: { label: "Sosyallik", initial: 46, perMinute: 5 },
  bladder: { label: "Tuvalet", initial: 84, perMinute: 11 },
};
// Tek seferde en fazla 24 saatlik düşüş uygulanır.
export const MAX_AWAY_SECONDS = 24 * 60 * 60;
export type Need = keyof typeof meters;
export const keys = Object.keys(meters) as Need[];
export type Needs = Record<Need, number>;
export type Effects = Partial<Needs> & { happiness?: number };
export const initialNeeds = () =>
  Object.fromEntries(keys.map((k) => [k, meters[k].initial])) as Needs;
// Bu değerin altına düşen ihtiyaç kritik sayılır: görünür uyarı çıkar,
// karakter yavaşlar ve toparlanma kazancı azalır.
export const CRITICAL_AT = 15;
export const HUNGRY_AT = 45;
// A missed meal affects patience before the critical threshold. No starvation damage.
export const impatience = (hunger: number) =>
  Math.min(1, Math.max(0, (HUNGRY_AT - hunger) / (HUNGRY_AT - CRITICAL_AT)));
export const WEARY_PACE = 0.85;
export const WEARY_GAIN = 0.9;
export function criticalKeys(state: Needs): Need[] {
  return keys.filter((k) => state[k] <= CRITICAL_AT);
}
export function isWeary(state: Needs): boolean {
  return keys.some((k) => state[k] <= CRITICAL_AT);
}
export function decay(
  state: Needs,
  gameMinutes: number,
  modifiers?: Partial<Record<Need, number>>,
) {
  if (!Number.isFinite(gameMinutes) || gameMinutes <= 0) return;
  const elapsed = gameMinutes;
  for (const k of keys) {
    const scale = modifiers?.[k] ?? 1;
    const rate = (meters[k].perMinute * scale) / 6000;
    // Below 25, hunger falls at half rate. Split at the exact crossing so
    // a long absence and minute-by-minute simulation follow the same curve.
    if (k === "hunger" && rate > 0 && state[k] > 0) {
      const normal = Math.min(
        elapsed,
        Math.max(0, Math.log(state[k] / 25) / rate),
      );
      state[k] *= Math.exp(-rate * (normal + (elapsed - normal) / 2));
    } else state[k] *= Math.exp(-rate * elapsed);
  }
}
export function effect(a: Effects, k: Need) {
  return a[k] ?? (k === "fun" ? a.happiness : 0) ?? 0;
}
export function apply(state: Needs, a: Effects) {
  for (const k of keys)
    state[k] = Math.min(100, Math.max(0, state[k] + effect(a, k)));
}
export function moodScore(state: Needs) {
  const lowest = keys.reduce((a, b) => (state[a] <= state[b] ? a : b));
  const mean = keys.reduce((sum, k) => sum + state[k], 0) / keys.length;
  const score = Math.round(0.65 * mean + 0.35 * state[lowest]);
  return { score, lowest };
}
export function mood(state: Needs) {
  const { score, lowest } = moodScore(state);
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
