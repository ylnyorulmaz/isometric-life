import { MINUTES_PER_DAY } from "./time.ts";
import { feelings, refusesHug } from "./relationships.ts";
import { itemActivity, strength } from "./habits.ts";
import type { CharacterRecord } from "./state.ts";
import type { Item } from "./items.ts";
import type { PetRecord } from "./pets.ts";
import type { Social } from "./social.ts";

export type Agency = "free" | "needs" | "manual";
export function readAgency(x: unknown): Agency {
  return x === "needs" || x === "manual" ? x : "free";
}
export type Wish = {
  home: number;
  day: number;
  key: string;
  label: string;
  why: string;
  done: boolean;
};
export function readWish(value: unknown): Wish | undefined {
  if (!value || typeof value !== "object") return;
  const { home, day, key, label, why, done } = value as Wish;
  if (
    !Number.isSafeInteger(home) ||
    home < 0 ||
    !Number.isSafeInteger(day) ||
    day < 0 ||
    [key, label, why].some(
      (v) => typeof v !== "string" || !v.length || v.length > 400,
    ) ||
    typeof done !== "boolean"
  )
    return;
  return { home, day, key, label, why, done };
}
export const socialKey = (other: CharacterRecord, kind: Social) =>
  JSON.stringify(["social", other.personKey, kind]);
export const petKey = (pet: PetRecord) => JSON.stringify(["pet", pet.petKey]);
export type Target =
  | { type: "item"; item: Item; index: number }
  | { type: "pet"; pet: PetRecord }
  | { type: "social"; other: CharacterRecord; kind: Social };
type Candidate = {
  key: string;
  label: string;
  why: string;
  score: number;
  target: Target;
};

// Build candidates from this household only. Keep the chosen key stable through
// reloads and changing needs. Never execute a command deserialized from a save.
export function candidates(
  p: CharacterRecord,
  people: CharacterRecord[],
  items: Item[],
  pets: PetRecord[],
  home: number,
  day: number,
) {
  const options: Candidate[] = [];
  const writing: Candidate[] = [];
  const { leisure, bond, pace } = p.personality;
  for (const other of people) {
    if (other === p) continue;
    const tie = feelings(p, other);
    const last = tie.memories.at(-1);
    const repair = last?.kind === "argue" || tie.tension >= 30;
    const kind =
      repair || (bond === "hug" && refusesHug(other, p)) ? "talk" : bond;
    const verb = { talk: "konuşmak", joke: "şakalaşmak", hug: "sarılmak" }[
      kind
    ];
    options.push({
      key: socialKey(other, kind),
      label: other.name + " ile " + verb,
      why: repair
        ? last?.kind === "argue"
          ? "Son tartışmamız aklımda kaldı."
          : "Aramızdaki gerginliği azaltmak istiyorum."
        : last?.kind === "joke"
          ? "Birlikte çok gülmüştük."
          : tie.closeness >= 28
            ? "Yakın bir dostla vakit geçirmek iyi gelir."
            : "Birbirimizi daha iyi tanımak istiyorum.",
      score: repair
        ? 200
        : leisure === "company"
          ? 100 + tie.closeness / 10
          : 38 + tie.closeness / 5,
      target: { type: "social", other, kind },
    });
  }
  for (const pet of pets) {
    options.push({
      key: petKey(pet),
      label: pet.name + " ile vakit geçirmek",
      why:
        (pet.bond ?? 0) > 10
          ? "Birlikte geçirdiğimiz zaman bizi yakınlaştırdı."
          : "Patili dostuma biraz zaman ayırmak istiyorum.",
      score: (leisure === "care" ? 100 : 34) + (pet.bond ?? 0) / 10,
      target: { type: "pet", pet },
    });
  }
  for (const item of items)
    item.data.interactions.forEach((action, index) => {
      const activity = itemActivity(item, index);
      if (!activity) return;
      const habit = p.habits?.find(
        (h) =>
          h.home === home &&
          h.key === activity.key &&
          strength(h, day * MINUTES_PER_DAY) >= 2,
      );
      const reading = action.animation === "read" && leisure === "books";
      const running = action.animation === "run" && pace === "brisk";
      // Append writing last so existing daily rotations keep their indices.
      (action.animation === "write" ? writing : options).push({
        key: activity.key,
        label: activity.label,
        why: habit
          ? "Bunu birkaç gün üst üste yaptım. Bugün de devam etmek istiyorum."
          : reading
            ? "Kitaplarla baş başa kalmayı seviyorum."
            : running
              ? "Biraz hareket etmek istiyorum."
              : item.data.outdoor
                ? "Biraz bahçeye çıkmak iyi gelecek."
                : "Bugün kendime biraz zaman ayırayım.",
        score: reading
          ? 100
          : running
            ? 85
            : habit
              ? 75
              : action.animation === "sit"
                ? 24
                : 35,
        target: { type: "item", item, index },
      });
    });
  // A small deterministic daily rotation keeps comparable choices varied.
  return options.concat(writing)
    .map((o, i) => ({
      ...o,
      score: o.score + ((day * 7 + i * 11 + p.name.length) % 17),
    }))
    .sort((a, b) => b.score - a.score);
}

export function planWish(
  p: CharacterRecord,
  options: Candidate[],
  home: number,
  day: number,
) {
  const old = p.wish;
  if (
    old &&
    old.home === home &&
    old.day === day &&
    (old.done || options.some((o) => o.key === old.key))
  )
    return;
  const best =
    options.find((o) => o.key !== old?.key || o.score >= 200) ?? options[0];
  p.wish = best && {
    home,
    day,
    key: best.key,
    label: best.label,
    why: best.why,
    done: false,
  };
}
export function fulfill(
  p: CharacterRecord,
  key: string | undefined,
  home: number,
  day: number,
) {
  const wish = p.wish;
  if (
    !wish ||
    wish.done ||
    wish.key !== key ||
    wish.day !== day ||
    wish.home !== home
  )
    return false;
  wish.done = true;
  return true;
}
