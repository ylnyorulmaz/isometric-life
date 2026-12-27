// Kaydedilen durumun şekli ve bozuk kayıtları düzelten saf yardımcılar.
import { N, type Cell, type Rect } from "./catalog.ts";
import {
  initialNeeds,
  keys,
  MAX_AWAY_SECONDS,
  type Needs,
} from "./needs.ts";
import { normalizeLook, type Look } from "./look.ts";

export const MAX_CHARACTERS = 6;
export const MAX_NAME = 20;

export type CharacterRecord = {
  id?: number;
  name: string;
  look: Look;
  needs: Needs;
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
  key: "world";
  layout: Record<string, Cell>;
  camera: CameraState;
  selected: number;
  savedAt: number;
  clock: number;
  speed: number;
};

// Son kayıttan bu yana geçen süre. Oyun kapalıyken ihtiyaçlar düşmeye
// devam eder, ancak en fazla 24 saat sayılır.
export function awaySeconds(savedAt: unknown, now = Date.now()): number {
  if (typeof savedAt !== "number" || !Number.isFinite(savedAt) || savedAt <= 0)
    return 0;
  return Math.min(MAX_AWAY_SECONDS, Math.max(0, (now - savedAt) / 1000));
}

export type Placement = Rect & { data: { id: string } };

export const isCell = (value: unknown): value is Cell =>
  Array.isArray(value) &&
  value.length === 2 &&
  value.every((n) => Number.isInteger(n) && n >= 0 && n < N);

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
    id: typeof v.id === "number" && Number.isInteger(v.id) ? v.id : undefined,
    name: sanitizeName(v.name, "Sakin " + (index + 1)),
    look: normalizeLook(v.look),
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
    const fits =
      x + item.w <= N &&
      z + item.d <= N &&
      (x > 0 || z > 0) &&
      !placed.some(
        (o) => x < o.x + o.w && x + item.w > o.x && z < o.z + o.d && z + item.d > o.z,
      );
    if (!fits) return false;
    placed.push({ x, z, w: item.w, d: item.d });
  }
  for (const [index, item] of items.entries()) Object.assign(item, placed[index]);
  return true;
}

export const cellKey = ([x, z]: Cell) => x + "," + z;

// Oda merkezine en yakın, yürünebilir ve boş kare.
export function freeCell(
  walkable: (x: number, z: number) => boolean,
  taken: Cell[] = [],
): Cell | undefined {
  const used = new Set(taken.map(cellKey));
  const mid = N / 2 - 0.5;
  let best: Cell | undefined;
  let bestDistance = Infinity;
  for (let z = 0; z < N; z++)
    for (let x = 0; x < N; x++) {
      if (!walkable(x, z) || used.has(x + "," + z)) continue;
      const distance = Math.hypot(x - mid, z - mid);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = [x, z];
      }
    }
  return best;
}