import type { CharacterRecord } from "./state.ts";
import type { Social } from "./social.ts";

// Each resident keeps their own side. Minutes belong to the house where the
// event took place, so retain insertion order even across different clocks.
export type Memory = {
  kind: Social;
  minute: number;
  place: string;
  initiated: boolean;
  activity?: string;
};
export const roles = {
  friend: "Arkadaş",
  roommate: "Ev arkadaşı",
  cousin: "Kuzen",
  sibling: "Kardeş",
  partner: "Partner",
  spouse: "Eş",
  lover: "Sevgili",
  mother: "Anne",
  father: "Baba",
  parent: "Ebeveyn",
  child: "Çocuk",
};
export type Role = keyof typeof roles;
export type Tie = {
  role?: Role;
  wins?: number;
  closeness: number;
  trust: number;
  tension: number;
  memories: Memory[];
};
export type Ties = Record<string, Tie>;
export const memoryLabels = {
  share: "Dertleşme",
  praise: "İltifat",
  talk: "Sohbet",
  joke: "Şakalaşma",
  hug: "Sarılma",
  argue: "Tartışma",
};
const neutral = (): Tie => ({
  closeness: 0,
  trust: 40,
  tension: 0,
  memories: [],
});
const clamp = (n: number) => Math.min(100, Math.max(0, Math.round(n)));
const limit = 6;
export function validKey(k: unknown): k is string {
  return typeof k === "string" && /^person-[a-z0-9-]{1,80}$/i.test(k);
}
let serial = 0;
export function identify(person: CharacterRecord) {
  // IndexedDB ids can be reassigned when a household is loaded.
  if (!validKey(person.personKey))
    person.personKey =
      "person-" +
      (globalThis.crypto?.randomUUID?.() ??
        Date.now() + "-" + ++serial + "-" + person.createdAt);
  return person.personKey;
}
export function readTies(raw: unknown): Ties {
  const result: Ties = {};
  if (!raw || typeof raw !== "object") return result;
  for (const [id, r] of Object.entries(raw)) {
    if (!validKey(id) || !r || typeof r !== "object") continue;
    const t = neutral();
    if (typeof r.role === "string" && Object.hasOwn(roles, r.role))
      t.role = r.role;
    if (Number.isSafeInteger(r.wins) && r.wins > 0) t.wins = r.wins;
    for (const key of ["closeness", "trust", "tension"] as const)
      if (Number.isFinite(r[key])) t[key] = clamp(r[key]);
    if (Array.isArray(r.memories))
      for (const m of r.memories.slice(-limit)) {
        if (
          m &&
          typeof m.kind === "string" &&
          Object.hasOwn(memoryLabels, m.kind) &&
          Number.isSafeInteger(m.minute) &&
          m.minute >= 0 &&
          typeof m.place === "string" &&
          typeof m.initiated === "boolean"
        )
          t.memories.push({
            kind: m.kind,
            minute: m.minute,
            place: m.place.slice(0, 60),
            initiated: m.initiated,
            ...(typeof m.activity === "string" && {
              activity: m.activity.slice(0, 60),
            }),
          });
      }
    result[id] = t;
  }
  return result;
}
export function tieFor(a: CharacterRecord, b: CharacterRecord) {
  return ((a.ties ??= {})[identify(b)] ??= neutral());
}
export function setRole(a: CharacterRecord, b: CharacterRecord, role?: Role) {
  if (a === b || (role && !Object.hasOwn(roles, role))) return;
  const left = tieFor(a, b),
    right = tieFor(b, a);
  if (!role) {
    delete left.role;
    delete right.role;
    return;
  }
  left.role = role;
  right.role =
    role === "child"
      ? right.role === "mother" || right.role === "father"
        ? right.role
        : "parent"
      : ["mother", "father", "parent"].includes(role)
        ? "child"
        : role;
}
export function feelings(a: CharacterRecord, b: CharacterRecord) {
  return (b.personKey && a.ties?.[b.personKey]) || neutral();
}
export function stage(t: Tie) {
  if (t.tension >= 30) return "Gergin";
  if (t.closeness >= 60 && t.trust >= 65) return "Çok yakın";
  if (t.closeness >= 28 && t.trust >= 50) return "Arkadaş";
  return t.memories.length ? "Tanışık" : "Yeni tanışıyor";
}
export function refusesHug(
  recipient: CharacterRecord,
  initiator: CharacterRecord,
) {
  const t = feelings(recipient, initiator);
  return t.tension >= 30 || t.trust < 20;
}
export function affinity(a: CharacterRecord, b: CharacterRecord) {
  const t = feelings(a, b);
  return 1 + (t.closeness + (t.trust - 40) - t.tension * 1.6) / 400;
}

// Called exactly once at completion, never on queueing, cancellation or load.
export function rememberEncounter(
  a: CharacterRecord,
  b: CharacterRecord,
  kind: Social,
  clock: number,
  place: string,
  activity?: string,
) {
  if (a === b) return;
  const old = [stage(feelings(a, b)), stage(feelings(b, a))];
  function update(
    person: CharacterRecord,
    other: CharacterRecord,
    initiated: boolean,
  ) {
    const ties = (person.ties ??= {});
    const t = (ties[identify(other)] ??= neutral());
    const likes = person.personality.bond === kind;
    const [near, trust, tension] = {
      share: [4, 10, -16],
      praise: [6, 3, -4],
      talk: [5, 6, -20],
      joke: [8, 3, -6],
      hug: [10, 8, -10],
      argue: initiated ? [-6, -8, 24] : [-10, -16, 40],
    }[kind];
    t.closeness = clamp(t.closeness + near + (likes ? 3 : 0));
    t.trust = clamp(t.trust + trust);
    t.tension = clamp(t.tension + tension);
    t.memories.push({
      kind,
      minute: Math.floor(clock),
      place,
      initiated,
      ...(activity && { activity }),
    });
    if (t.memories.length > limit) t.memories.shift();
  }
  update(a, b, true);
  update(b, a, false);
  const left = stage(feelings(a, b)),
    right = stage(feelings(b, a));
  const names = a.name + " ve " + b.name;
  if (left === "Gergin" || right === "Gergin") {
    if (!old.includes("Gergin")) return names + " arasında gerilim başladı.";
  } else if (old.includes("Gergin"))
    return names + " arasındaki gerginlik azaldı.";
  else if (left === right && old.some((s) => s !== left)) {
    if (left === "Arkadaş" && !feelings(a, b).role)
      return names + " arkadaş oldu.";
    if (left === "Çok yakın") return names + " artık çok yakın.";
  }
}
