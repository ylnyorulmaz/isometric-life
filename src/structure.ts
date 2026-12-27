import type { Cell } from "./catalog.ts";
import { cellKey } from "./state.ts";

export type OpeningKind = "window" | "door";
export type Opening = { x: number; z: number; kind: OpeningKind };

export type StructureState = {
  walls: Set<string>;
  openings: Opening[];
};

export function isPerimeter(x: number, z: number, lotW: number, lotD: number) {
  return x === 0 || z === 0 || x === lotW - 1 || z === lotD - 1;
}

export function perimeterKeys(lotW: number, lotD: number) {
  const keys: string[] = [];
  for (let x = 0; x < lotW; x++) {
    keys.push(cellKey([x, 0]), cellKey([x, lotD - 1]));
  }
  for (let z = 1; z < lotD - 1; z++) {
    keys.push(cellKey([0, z]), cellKey([lotW - 1, z]));
  }
  return keys;
}

export function structureForLot(lotW: number, lotD: number): StructureState {
  return { walls: new Set(perimeterKeys(lotW, lotD)), openings: [] };
}

export function parseWalls(value: unknown, lotW: number, lotD: number) {
  const walls = new Set<string>();
  if (Array.isArray(value)) {
    for (const key of value) {
      if (typeof key !== "string") continue;
      const [x, z] = key.split(",").map(Number);
      if (
        Number.isInteger(x) &&
        Number.isInteger(z) &&
        x >= 0 &&
        z >= 0 &&
        x < lotW &&
        z < lotD
      )
        walls.add(cellKey([x, z]));
    }
  }
  if (!walls.size) return structureForLot(lotW, lotD).walls;
  return walls;
}

export function parseOpenings(value: unknown, lotW: number, lotD: number) {
  if (!Array.isArray(value)) return [];
  const list: Opening[] = [];
  for (const entry of value) {
    const row = entry as Record<string, unknown>;
    const kind = row.kind;
    if (kind !== "window" && kind !== "door") continue;
    const x = row.x;
    const z = row.z;
    if (
      typeof x !== "number" ||
      typeof z !== "number" ||
      !Number.isInteger(x) ||
      !Number.isInteger(z) ||
      x < 0 ||
      z < 0 ||
      x >= lotW ||
      z >= lotD
    )
      continue;
    if (!isPerimeter(x, z, lotW, lotD)) continue;
    list.push({ x, z, kind });
  }
  return list;
}

export function openingAt(openings: Opening[], x: number, z: number) {
  return openings.find((o) => o.x === x && o.z === z);
}

export function toggleWall(
  state: StructureState,
  cell: Cell,
  lotW: number,
  lotD: number,
) {
  const [x, z] = cell;
  if (x < 0 || z < 0 || x >= lotW || z >= lotD) return false;
  const key = cellKey(cell);
  if (state.walls.has(key)) {
    if (isPerimeter(x, z, lotW, lotD)) return false;
    state.walls.delete(key);
    state.openings = state.openings.filter((o) => o.x !== x || o.z !== z);
    return true;
  }
  state.walls.add(key);
  return true;
}

export function setOpening(
  state: StructureState,
  cell: Cell,
  kind: OpeningKind,
  lotW: number,
  lotD: number,
) {
  const [x, z] = cell;
  if (!isPerimeter(x, z, lotW, lotD)) return false;
  const key = cellKey(cell);
  if (!state.walls.has(key)) state.walls.add(key);
  state.openings = state.openings.filter((o) => o.x !== x || o.z !== z);
  if (kind === "door") state.walls.delete(key);
  state.openings.push({ x, z, kind });
  return true;
}

export function wallBlocks(
  walls: Set<string>,
  openings: Opening[],
  x: number,
  z: number,
) {
  const door = openingAt(openings, x, z);
  if (door?.kind === "door") return false;
  return walls.has(cellKey([x, z]));
}

export function growLot(
  state: StructureState,
  lotW: number,
  lotD: number,
  nextW: number,
  nextD: number,
) {
  if (nextW <= lotW && nextD <= lotD) return false;
  const added = new Set<string>();
  for (const x of perimeterKeys(nextW, nextD)) {
    if (!state.walls.has(x)) added.add(x);
  }
  for (const key of added) state.walls.add(key);
  return true;
}