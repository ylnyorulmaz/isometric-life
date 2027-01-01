// Süren eylem ve sıradaki emirler kayda yazılır. Sayfa yenilenince eylem
// kaldığı yerden sürer ve etkisi bitince her zamanki gibi uygulanır.
// Oyun saati sayfa kapalıyken ilerlemez, eylem de onunla birlikte bekler.
import { LIMIT } from "./actionQueue.ts";
import { animations, type Animation, type Cell } from "./catalog.ts";
import { keys, type Need } from "./needs.ts";
import { careKinds, type CareKind } from "./petCare.ts";
import { socials, type Social } from "./social.ts";
import { isCell } from "./state.ts";

// People are found by createdAt, items by uid and pets by name.
export type SavedOrder = { label: string } & (
  | { type: "need"; need: Need; animation?: Animation }
  | { type: "item"; uid: string; index: number; guest?: number }
  | { type: "walk"; goal: Cell; run?: boolean }
  | { type: "social"; with: number; kind: Social }
  | { type: "pet"; pet: string; kind: CareKind }
);
export type SavedDoing =
  | {
      type: "item";
      uid: string;
      index: number;
      remaining: number;
      elapsed: number;
      guest?: number;
      overnight?: boolean;
    }
  | { type: "social"; with: number; kind: Social; remaining: number }
  | { type: "pet"; pet: string; kind: CareKind; elapsed: number };
export type SavedActivity = {
  who: number;
  doing?: SavedDoing;
  // The first order of the plan is the one being done right now.
  queued: boolean;
  plan: SavedOrder[];
};

const MAX_LABEL = 80;
const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null;
const time = (v: unknown) =>
  typeof v === "number" && Number.isFinite(v) && v >= 0 && v < 1e7;
const stamp = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v);
const text = (v: unknown, max = 128): v is string =>
  typeof v === "string" && v.length > 0 && v.length <= max;
const index = (v: unknown): v is number =>
  Number.isInteger(v) && (v as number) >= 0 && (v as number) < 64;
const isSocial = (v: unknown): v is Social =>
  typeof v === "string" && Object.hasOwn(socials, v);
const isCare = (v: unknown): v is CareKind =>
  typeof v === "string" && Object.hasOwn(careKinds, v);

function readOrder(v: unknown): SavedOrder | undefined {
  if (!isObject(v) || !text(v.label, MAX_LABEL)) return;
  const label = v.label;
  switch (v.type) {
    case "need":
      if (!keys.includes(v.need as Need)) return;
      return {
        type: "need",
        label,
        need: v.need as Need,
        animation: animations.includes(v.animation as Animation)
          ? (v.animation as Animation)
          : undefined,
      };
    case "item":
      if (!text(v.uid) || !index(v.index)) return;
      return { type: "item", label, uid: v.uid, index: v.index, ...(stamp(v.guest) && {guest:v.guest}) };
    case "walk":
      if (!isCell(v.goal)) return;
      return {
        type: "walk",
        label,
        goal: [v.goal[0], v.goal[1]],
        ...(v.run === true && { run: true }),
      };
    case "social":
      if (!stamp(v.with) || !isSocial(v.kind)) return;
      return { type: "social", label, with: v.with, kind: v.kind };
    case "pet":
      if (!text(v.pet) || !isCare(v.kind)) return;
      return { type: "pet", label, pet: v.pet, kind: v.kind };
  }
}

function readDoing(v: unknown): SavedDoing | undefined {
  if (!isObject(v)) return;
  switch (v.type) {
    case "item":
      if (!text(v.uid) || !index(v.index) || !time(v.remaining) || !time(v.elapsed))
        return;
      return {
        type: "item",
        uid: v.uid,
        index: v.index,
        remaining: v.remaining as number,
        elapsed: v.elapsed as number,
        ...(stamp(v.guest) && {guest:v.guest}),
        ...(typeof v.overnight === "boolean" ? {overnight:v.overnight} : {}),
      };
    case "social":
      if (!stamp(v.with) || !isSocial(v.kind) || !time(v.remaining)) return;
      return {
        type: "social",
        with: v.with,
        kind: v.kind,
        remaining: Math.min(v.remaining as number, socials[v.kind].duration),
      };
    case "pet":
      if (!text(v.pet) || !isCare(v.kind) || !time(v.elapsed)) return;
      return {
        type: "pet",
        pet: v.pet,
        kind: v.kind,
        elapsed: Math.min(v.elapsed as number, careKinds[v.kind].duration),
      };
  }
}

/** Reads saved activities and drops anything damaged or unknown. */
export function readActivities(raw: unknown): SavedActivity[] {
  if (!Array.isArray(raw)) return [];
  const out: SavedActivity[] = [];
  for (const v of raw.slice(0, 32)) {
    if (!isObject(v) || !stamp(v.who)) continue;
    if (out.some((a) => a.who === v.who)) continue;
    const orders = Array.isArray(v.plan) ? v.plan.slice(0, LIMIT) : [];
    const plan: SavedOrder[] = [];
    let queued = v.queued === true && orders.length > 0;
    for (const [i, o] of orders.entries()) {
      const order = readOrder(o);
      if (order) plan.push(order);
      // A damaged running order must not mark the next one as running.
      else if (i === 0) queued = false;
    }
    const doing = readDoing(v.doing);
    if (!doing && !plan.length) continue;
    out.push({ who: v.who, doing, queued: queued && !!doing, plan });
  }
  return out;
}

/** m:ss for the countdown above a resident, e.g. 2:41. */
export function clockText(seconds: number) {
  const total = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(total / 60),
    s = total % 60;
  return m + ":" + String(s).padStart(2, "0");
}
