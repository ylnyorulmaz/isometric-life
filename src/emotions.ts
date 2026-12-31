import { validKey } from "./relationships.ts";
import type { CharacterRecord } from "./state.ts";
import type { Social } from "./social.ts";

// Unlike a relationship, a feeling fades on the resident's simulation clock.
// Remaining minutes travel with the person even when houses have different dates.
const reactions = {
  keepsake: ["Mutlu", "bir hediyeyi hatırladı", 30],
  longing: ["Buruk", "bir anı canlandı", 25],
  anger: ["Öfkeli", "tartışma", 35],
  hurt: ["Kırgın", "tartışma", 55],
  joy: ["Neşeli", "şakalaşma", 25],
  warmth: ["Mutlu", "sarılma", 40],
  calm: ["Huzurlu", "sohbet", 18],
  relief: ["Rahatlamış", "gerginlik azaldı", 28],
  comfort: ["Huzurlu", "birlikte vakit geçirme", 25],
  play: ["Neşeli", "birlikte oyun", 35],
} as const;
type Trigger = keyof typeof reactions;
export type Emotion = {
  trigger: Trigger;
  remaining: number;
  name: string;
  source?: string;
};
type Resident = { emotion?: Emotion };
function feeling(trigger: Trigger, name: string, source?: string): Emotion {
  return { trigger, name, source, remaining: reactions[trigger][2] };
}
export function readEmotion(value: unknown): Emotion | undefined {
  if (!value || typeof value !== "object") return;
  const { trigger, name, remaining, source } = value as Emotion;
  if (
    typeof trigger !== "string" ||
    !Object.hasOwn(reactions, trigger) ||
    typeof name !== "string" ||
    !name.trim() ||
    !Number.isFinite(remaining) ||
    remaining <= 0
  )
    return;
  const result = feeling(
    trigger,
    name.slice(0, 32),
    validKey(source) ? source : undefined,
  );
  result.remaining = Math.min(result.remaining, remaining);
  return result;
}
export function fade(person: Resident, minutes: number) {
  const e = person.emotion;
  if (!e || !(minutes > 0)) return;
  e.remaining -= minutes;
  if (e.remaining <= 1e-8) person.emotion = undefined;
}
export function intensity(e: Emotion) {
  return e.remaining / reactions[e.trigger][2];
}
export function describe(e: Emotion) {
  const [label, reason] = reactions[e.trigger];
  return {
    label,
    reason: e.name + " · " + reason + " · " + Math.ceil(e.remaining) + " dk",
  };
}
function upset(e: Emotion) {
  return e.trigger === "anger" || e.trigger === "hurt";
}
export function reactTogether(
  a: CharacterRecord,
  b: CharacterRecord,
  kind: Social,
) {
  function respond(
    p: CharacterRecord,
    other: CharacterRecord,
    starts: boolean,
  ) {
    const old = p.emotion;
    const conflict = old && upset(old);
    if (kind === "argue")
      p.emotion = feeling(
        starts ? "anger" : "hurt",
        other.name,
        other.personKey,
      );
    else if (conflict && old.source === other.personKey && (kind === "talk" || kind === "share"))
      p.emotion = feeling("relief", other.name, other.personKey);
    else if (conflict && intensity(old) > 0.5) fade(p, 8);
    else
      p.emotion = feeling(
        ({ share: "relief", praise: "warmth", talk: "calm", joke: "joy", hug: "warmth" } as const)[kind],
        other.name,
        other.personKey,
      );
  }
  respond(a, b, true);
  respond(b, a, false);
}
export function reactToPet(p: Resident, name: string, play: boolean) {
  p.emotion = feeling(play ? "play" : "comfort", name);
}
// Only autonomous choices are affected. Never block a player's attempt to talk.
export function socialWeight(a: CharacterRecord, b: CharacterRecord) {
  const e = a.emotion;
  if (!e) return 1;
  const same = e.source === b.personKey;
  if(e.trigger==="longing")return 1-(same?0.35:0.08)*intensity(e);
  const change = upset(e) ? (same ? -0.55 : 0.15) : same ? 0.18 : 0.06;
  return 1 + change * intensity(e);
}
export function wantsQuiet(a: CharacterRecord, b: CharacterRecord) {
  const e = a.emotion;
  return !!e && upset(e) && e.source === b.personKey && intensity(e) > 0.75;
}
