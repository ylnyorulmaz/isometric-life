import { readTurn, swapsAxes, type Turn } from "./rotation.ts";
import { layout, type Cell, type Definition, type Rect } from "./catalog.ts";
import { fits } from "./placement.ts";
import { isCell, cellKey, type WorldRecord } from "./state.ts";
import {
  growLot,
  parseStructure,
  structureForLot,
  type StructureState,
} from "./structure.ts";
import type { RoofStyle } from "./materials.ts";

import { perimeterEdges } from "./edges.ts";
import { roomyHome, ROOMY_D, ROOMY_W } from "./homePlan.ts";
import { MAX_LOT } from "./catalog.ts";
import {
  localTodayIso,
  resolvedTimeZone,
  sanitizeCalendarStart,
} from "./season.ts";

export { MAX_LOT };
export const MIN_LOT = 10;
export const DEFAULT_LOT = 16;

export type ParcelPreset = {
  id: string;
  label: string;
  lotW: number;
  lotD: number;
  empty: boolean;
};

export const parcels: ParcelPreset[] = [
  { id: "home", label: "Mevcut ev", lotW: 16, lotD: 16, empty: false },
  {
    id: "rooms",
    label: "Odalı ev",
    lotW: ROOMY_W,
    lotD: ROOMY_D,
    empty: false,
  },
  { id: "starter", label: "Küçük parsel", lotW: 14, lotD: 14, empty: true },
  { id: "wide", label: "Geniş parsel", lotW: 22, lotD: 18, empty: true },
  { id: "estate", label: "Büyük arsa", lotW: 26, lotD: 24, empty: true },
];

export type FurnitureInstance = {
  uid: string;
  defId: string;
  x: number;
  z: number;
  rot: Turn;
};

export type WorldState = {
  garden?: Rect;
  lotW: number;
  lotD: number;
  structure: StructureState;
  floors: Record<string, string>;
  wallColors: Record<string, string>;
  roof: RoofStyle;
  fence: boolean;
  parcelId: string;
  instances: FurnitureInstance[];
  calendarStart: string;
  timeZone: string;
};

function clampLot(n: unknown, fallback: number) {
  if (typeof n !== "number" || !Number.isInteger(n)) return fallback;
  return Math.min(MAX_LOT, Math.max(MIN_LOT, n));
}

export function footprint(def: Definition, rot: Turn): [number, number] {
  const [w, d] = def.size;
  return swapsAxes(rot) ? [d, w] : [w, d];
}

function legacyInstances(
  catalog: Definition[],
  layoutRecord: Record<string, Cell>,
): FurnitureInstance[] {
  // The 16×16 house holds only items with a fixed position. Newer furniture
  // belongs to the house with rooms (homePlan.ts) and to build mode.
  const placed = layout(catalog.filter(data => data.position));
  const list: FurnitureInstance[] = [];
  for (const item of placed) {
    const cell = layoutRecord[item.data.id];
    const [x, z] = isCell(cell) ? cell : [item.x, item.z];
    list.push({
      uid: item.data.id,
      defId: item.data.id,
      x,
      z,
      rot: 0,
    });
  }
  return list;
}

// Only records predating instances may use the legacy catalog layout.
// An explicit empty array is a valid player choice on every parcel.
function parseInstances(
  value: unknown[],
  catalog: Definition[],
  lotW: number,
  lotD: number,
) {
  const defs = new Map(catalog.map((d) => [d.id, d]));
  // Wall decorations only collide with each other, not with furniture.
  const floor: { x: number; z: number; w: number; d: number }[] = [];
  const hung: typeof floor = [];
  const ids = new Set<string>();
  const result: FurnitureInstance[] = [];
  for (const row of value) {
    if (!row || typeof row !== "object") continue;
    const { defId, x, z, uid, rot } = row as FurnitureInstance;
    const def = defs.get(defId);
    if (!def || !Number.isInteger(x) || !Number.isInteger(z)) continue;
    const rotation = readTurn(rot);
    const [w, d] = footprint(def, rotation);
    const rect = { x, z, w, d };
    const placed = def.wall ? hung : floor;
    if (!fits(rect, placed, { lotW, lotD })) continue;
    let key = typeof uid === "string" && uid ? uid : defId;
    while (ids.has(key)) key += "-copy";
    ids.add(key);
    placed.push(rect);
    result.push({ defId, x, z, uid: key, rot: rotation });
  }
  return result;
}

export function sanitizeWorld(
  saved: Partial<WorldRecord> | undefined,
  catalog: Definition[],
): WorldState {
  const layoutRecord =
    saved?.layout && typeof saved.layout === "object" ? saved.layout : {};
  const parcelId =
    typeof saved?.parcelId === "string"
      ? (parcels.find((p) => p.id === saved.parcelId)?.id ?? "home")
      : "home";
  const preset = parcels.find((p) => p.id === parcelId) ?? parcels[0];
  const lotW = clampLot(saved?.lotW, preset.lotW);
  const lotD = clampLot(saved?.lotD, preset.lotD);
  const structure = parseStructure(saved?.walls, saved?.openings, lotW, lotD);
  const floors =
    saved?.floors && typeof saved.floors === "object"
      ? (saved.floors as Record<string, string>)
      : {};
  const wallColors =
    saved?.wallColors && typeof saved.wallColors === "object"
      ? (saved.wallColors as Record<string, string>)
      : {};
  const roof =
    saved?.roof === "flat" || saved?.roof === "gable" || saved?.roof === "none"
      ? saved.roof
      : "gable";
  const fence = saved?.fence === true;
  const source = Array.isArray(saved?.instances)
    ? saved.instances
    : preset.empty
      ? []
      : preset.id === "rooms"
        ? roomyHome(catalog).instances
        : legacyInstances(catalog, layoutRecord);
  const instances = parseInstances(source, catalog, lotW, lotD);
  const r = saved?.garden;
  const garden =
    r &&
    [r.x, r.z, r.w, r.d].every(Number.isInteger) &&
    r.x >= 0 &&
    r.z >= 0 &&
    r.w >= 0 &&
    r.d >= 0 &&
    r.x + r.w <= lotW &&
    r.z + r.d <= lotD
      ? { ...r }
      : undefined;
  const timeZone = resolvedTimeZone(
    typeof saved?.timeZone === "string" ? saved.timeZone : undefined,
  );
  return {
    lotW,
    lotD,
    garden,
    structure,
    floors,
    wallColors,
    roof,
    fence,
    parcelId,
    instances,
    calendarStart: sanitizeCalendarStart(saved?.calendarStart, timeZone),
    timeZone,
  };
}

export function newParcel(presetId: string, catalog: Definition[]): WorldState {
  const preset = parcels.find((p) => p.id === presetId) ?? parcels[0];
  if (preset.id === "rooms") {
    const plan = roomyHome(catalog);
    return {
      lotW: preset.lotW,
      lotD: preset.lotD,
      structure: plan.structure,
      floors: plan.floors,
      wallColors: {},
      roof: "gable",
      fence: true,
      parcelId: preset.id,
      instances: plan.instances,
      calendarStart: localTodayIso(),
      timeZone: resolvedTimeZone(),
    };
  }
  const structure = structureForLot(preset.lotW, preset.lotD);
  return {
    lotW: preset.lotW,
    lotD: preset.lotD,
    structure,
    floors: {},
    wallColors: {},
    roof: "gable",
    fence: true,
    parcelId: preset.id,
    instances: preset.empty ? [] : legacyInstances(catalog, {}),
    calendarStart: localTodayIso(),
    timeZone: resolvedTimeZone(),
  };
}

export function expandLot(world: WorldState, delta = 2) {
  const nextW = Math.min(MAX_LOT, world.lotW + delta);
  const nextD = Math.min(MAX_LOT, world.lotD + delta);
  if (nextW === world.lotW && nextD === world.lotD) return false;
  if (world.garden) {
    for (const edge of perimeterEdges(world.lotW, world.lotD))
      world.structure.edges.delete(edge);
    for (let x = 0; x < world.lotW; x++) {
      if (world.floors[x + "," + (world.lotD - 1)] === "tas")
        for (let z = world.lotD; z < nextD; z++)
          world.floors[x + "," + z] = "tas";
    }
  }
  growLot(world.structure, world.lotW, world.lotD, nextW, nextD);
  world.lotW = nextW;
  world.lotD = nextD;
  return true;
}

export function serializeWorld(
  world: WorldState,
  base: Omit<WorldRecord, "key" | "layout">,
): WorldRecord {
  return {
    key: "world",
    ...base,
    garden: world.garden,
    lotW: world.lotW,
    lotD: world.lotD,
    walls: [...world.structure.edges],
    openings: world.structure.openings,
    floors: world.floors,
    wallColors: world.wallColors,
    roof: world.roof,
    fence: world.fence,
    parcelId: world.parcelId,
    instances: world.instances,
    calendarStart: world.calendarStart,
    timeZone: world.timeZone,
    layout: Object.fromEntries(
      world.instances.map((i) => [i.uid, [i.x, i.z] as Cell]),
    ),
  };
}

export function setFloor(world: WorldState, cell: Cell, material: string) {
  world.floors[cellKey(cell)] = material;
}

export function setWallColor(
  world: WorldState,
  edge: string,
  material: string,
) {
  world.wallColors[edge] = material;
}
