import type { Turn } from "./rotation.ts";
import { readHistory, type Reading } from "./reading.ts";
import { readWorks, type Work } from "./works.ts";
import { readCareer, type Career, type Wallet } from "./economy.ts";
import { readAgency, readWish, type Wish, type Agency } from "./stories.ts";
import { readHabits, type Habit } from "./habits.ts";
import { readEmotion, type Emotion } from "./emotions.ts";
import { readTies, validKey, type Ties } from "./relationships.ts";
import type { PetRecord } from "./pets.ts";
import type { CatMemory } from "./catMemory.ts";
// Kaydedilen durumun şekli ve bozuk kayıtları düzelten saf yardımcılar.
import {
  legacyScores,
  normalizePersonality,
  type Personality,
} from "./personality.ts";
import { MAX_LOT, N, type Cell, type Rect } from "./catalog.ts";
import { fits } from "./placement.ts";
import { initialNeeds, keys, MAX_AWAY_SECONDS, type Needs } from "./needs.ts";
import { normalizeLook, type Look } from "./look.ts";

export const MAX_CHARACTERS = 6;
export const MAX_NAME = 20;

export type CharacterRecord = {
  id?: number;
  personKey?: string;
  bedUid?: string;
  chessPractice?: number;
  ties?: Ties;
  emotion?: Emotion;
  habits?: Habit[];
  career?: Career;
  works?: Work[];
  reading?: Reading;
  agency?: Agency;
  wish?: Wish;
  name: string;
  look: Look;
  needs: Needs;
  personality: Personality;
  originalScores?: ReturnType<typeof legacyScores>;
  cell: Cell;
  createdAt: number;
};

export type CameraState = {
  zoom: number;
  quarter: number;
  ox: number;
  oy: number;
};

export type WorldRecord = {
  // Missing in saves made before versioning. See saves.ts.
  version?: number;
  meals?: string[];
  wallet?: Wallet;
  robot?: import("./patik.ts").RobotSave;
  journal?: import("./journal.ts").Journal;
  companionSeeded?: boolean;
  pets?: PetRecord[];
  catCell?: Cell;
  catMemory?: CatMemory;
  strayTrust?: number;
  // Running actions and plans, restored after a reload. See resume.ts.
  activities?: import("./resume.ts").SavedActivity[];
  // Etkileşimli ilk adımlar ve günlük hedef ilerlemesi.
  onboarding?: import("./goals.ts").OnboardingState;
  daily?: import("./goals.ts").DailyState;
  key: "world";
  layout: Record<string, Cell>;
  camera: CameraState;
  selected: number;
  savedAt: number;
  clock: number;
  speed: number;
  paused?: boolean;
  garden?: Rect;
  lotW?: number;
  lotD?: number;
  walls?: string[];
  openings?: { edge: string; kind: "window" | "door" }[];
  floors?: Record<string, string>;
  wallColors?: Record<string, string>;
  roof?: "none" | "flat" | "gable";
  fence?: boolean;
  parcelId?: string;
  instances?: {
    uid: string;
    defId: string;
    x: number;
    z: number;
    rot?: Turn;
  }[];
  calendarStart?: string;
  timeZone?: string;
};

// Wall-clock time affects satisfaction only, capped per absence.
export function awaySeconds(savedAt: unknown, now = Date.now()): number {
  if (typeof savedAt !== "number" || !Number.isFinite(savedAt) || savedAt <= 0)
    return 0;
  return Math.min(MAX_AWAY_SECONDS, Math.max(0, (now - savedAt) / 1000));
}

export type Placement = Rect & { data: { id: string } };

export const isCell = (value: unknown): value is Cell =>
  Array.isArray(value) &&
  value.length === 2 &&
  value.every((n) => Number.isInteger(n) && n >= 0 && n < MAX_LOT);

export function sanitizeNeeds(value: unknown): Needs {
  const v = (
    typeof value === "object" && value !== null ? value : {}
  ) as Record<string, unknown>;
  const needs = initialNeeds();
  for (const key of keys) {
    const n = v[key];
    if (typeof n === "number" && Number.isFinite(n))
      needs[key] = Math.min(100, Math.max(0, n));
  }
  return needs;
}

export function sanitizeName(value: unknown, fallback: string): string {
  const text =
    typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
  return text ? [...text].slice(0, MAX_NAME).join("") : fallback;
}

export function sanitizeRecord(value: unknown, index: number): CharacterRecord {
  const v = (
    typeof value === "object" && value !== null ? value : {}
  ) as Record<string, unknown>;
  return {
    bedUid:
      typeof v.bedUid === "string" && v.bedUid.length <= 128
        ? v.bedUid
        : undefined,
    personKey: validKey(v.personKey) ? v.personKey : undefined,
    ...(typeof v.chessPractice==="number" && Number.isInteger(v.chessPractice) && v.chessPractice > 0 && {chessPractice:Math.min(10,v.chessPractice)}),
    ties: readTies(v.ties),
    emotion: readEmotion(v.emotion),
    career: readCareer(v.career as Career),
    works: readWorks(v.works),
    reading: readHistory(v.reading),
    agency: readAgency(v.agency),
    wish: readWish(v.wish),
    habits: readHabits(v.habits),
    id: typeof v.id === "number" && Number.isInteger(v.id) ? v.id : undefined,
    name: sanitizeName(v.name, "Sakin " + (index + 1)),
    look: normalizeLook(v.look),
    personality: normalizePersonality(v.personality),
    originalScores:
      legacyScores(v.originalScores) ?? legacyScores(v.personality),
    needs: sanitizeNeeds(v.needs),
    cell: isCell(v.cell) ? v.cell : [0, 0],
    createdAt:
      typeof v.createdAt === "number" && Number.isFinite(v.createdAt)
        ? v.createdAt
        : Date.now(),
  };
}

// Kayıtlı yerleşimi katalog kurallarıyla doğrular. Her şey geçerliyse
// uygular, değilse varsayılan düzen olduğu gibi kalır.
export function restoreLayout(items: Placement[], saved: unknown): boolean {
  const record = (
    typeof saved === "object" && saved !== null ? saved : {}
  ) as Record<string, unknown>;
  const placed: Rect[] = [];
  for (const item of items) {
    const cell = record[item.data.id];
    if (!isCell(cell)) return false;
    const [x, z] = cell;
    const rect = { x, z, w: item.w, d: item.d };
    if (!fits(rect, placed)) return false;
    placed.push(rect);
  }
  for (const [index, item] of items.entries())
    Object.assign(item, placed[index]);
  return true;
}

export const cellKey = ([x, z]: Cell) => x + "," + z;

// Oda merkezine en yakın, yürünebilir ve boş kare.
export function freeCell(
  walkable: (x: number, z: number) => boolean,
  taken: Cell[] = [],
  lotW = N,
  lotD = N,
): Cell | undefined {
  const used = new Set(taken.map(cellKey));
  const mid = lotW / 2 - 0.5;
  let best: Cell | undefined;
  let bestDistance = Infinity;
  for (let z = 0; z < lotD; z++)
    for (let x = 0; x < lotW; x++) {
      if (!walkable(x, z) || used.has(x + "," + z)) continue;
      const distance = Math.hypot(x - mid, z - mid);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = [x, z];
      }
    }
  return best;
}
