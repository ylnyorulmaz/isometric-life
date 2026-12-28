import type { Cell } from "./catalog.ts";
import {
  edgeKey,
  edgesBetween,
  isCellWallSave,
  isPerimeterEdge,
  migrateCellWalls,
  parseEdge,
  perimeterEdges,
  type Edge,
} from "./edges.ts";

export type OpeningKind = "window" | "door";
export type Opening = { edge: Edge; kind: OpeningKind };

export type StructureState = {
  edges: Set<Edge>;
  openings: Opening[];
};

export function structureForLot(lotW: number, lotD: number): StructureState {
  return { edges: perimeterEdges(lotW, lotD), openings: [] };
}

export function parseStructure(
  walls: unknown,
  openingsRaw: unknown,
  lotW: number,
  lotD: number,
): StructureState {
  const list = Array.isArray(walls)
    ? walls.filter((w) => typeof w === "string")
    : [];
  let edges: Set<Edge>;
  if (!list.length) edges = perimeterEdges(lotW, lotD);
  else if (isCellWallSave(list)) edges = migrateCellWalls(list, lotW, lotD);
  else {
    edges = new Set<Edge>();
    for (const key of list) {
      if (parseEdge(key)) edges.add(key as Edge);
    }
    if (!edges.size) edges = perimeterEdges(lotW, lotD);
    else for (const key of perimeterEdges(lotW, lotD)) edges.add(key);
  }
  const openings: Opening[] = [];
  if (Array.isArray(openingsRaw)) {
    for (const row of openingsRaw) {
      if (!row || typeof row !== "object") continue;
      const v = row as Record<string, unknown>;
      const kind = v.kind;
      if (kind !== "window" && kind !== "door") continue;
      let edge: Edge | undefined;
      if (typeof v.edge === "string")
        edge = parseEdge(v.edge) ? (v.edge as Edge) : undefined;
      else if (typeof v.x === "number" && typeof v.z === "number") {
        edge = edgeKey("h", v.x, v.z);
      }
      // A former perimeter becomes an interior wall after expanding a lot.
      if (!edge) continue;
      const p = parseEdge(edge);
      if (
        !p ||
        p.x < (p.kind === "v" ? -1 : 0) ||
        p.z < (p.kind === "h" ? -1 : 0) ||
        p.x >= lotW ||
        p.z >= lotD
      )
        continue;
      if (kind === "door") edges.delete(edge);
      else edges.add(edge);
      openings.push({ edge, kind });
    }
  }
  return { edges, openings };
}

export function openingAt(openings: Opening[], edge: Edge) {
  return openings.find((o) => o.edge === edge);
}

export function edgeBlocks(edges: Set<Edge>, openings: Opening[], edge: Edge) {
  const opening = openingAt(openings, edge);
  if (opening?.kind === "door") return false;
  return edges.has(edge);
}

export function canCross(
  a: Cell,
  b: Cell,
  lotW: number,
  lotD: number,
  structure: StructureState,
) {
  const [ax, az] = a;
  const [bx, bz] = b;
  const dx = bx - ax;
  const dz = bz - az;
  if (Math.abs(dx) + Math.abs(dz) !== 1) return false;
  let edge: Edge;
  if (dx === 1) edge = edgeKey("v", ax, az);
  else if (dx === -1) edge = edgeKey("v", bx, bz);
  else if (dz === 1) edge = edgeKey("h", ax, az);
  else edge = edgeKey("h", ax, bz);
  return !edgeBlocks(structure.edges, structure.openings, edge);
}

export function toggleEdge(
  state: StructureState,
  edge: Edge,
  lotW: number,
  lotD: number,
) {
  if (!parseEdge(edge)) return false;
  if (isPerimeterEdge(edge, lotW, lotD)) return false;
  if (state.edges.has(edge) || openingAt(state.openings, edge)) {
    state.edges.delete(edge);
    state.openings = state.openings.filter((o) => o.edge !== edge);
    return true;
  }
  state.edges.add(edge);
  return true;
}

export function setOpeningOnEdge(
  state: StructureState,
  edge: Edge,
  kind: OpeningKind,
  lotW: number,
  lotD: number,
) {
  if (!parseEdge(edge)) return false;
  if (!state.edges.has(edge) && !openingAt(state.openings, edge)) return false;
  state.edges.add(edge);
  state.openings = state.openings.filter((o) => o.edge !== edge);
  if (kind === "door") state.edges.delete(edge);
  state.openings.push({ edge, kind });
  return true;
}

export function growLotStructure(
  state: StructureState,
  lotW: number,
  lotD: number,
  nextW: number,
  nextD: number,
) {
  if (nextW <= lotW && nextD <= lotD) return false;
  for (const edge of perimeterEdges(nextW, nextD)) state.edges.add(edge);
  return true;
}

export function paintRun(
  state: StructureState,
  from: Edge,
  to: Edge,
  lotW: number,
  lotD: number,
  add: boolean,
) {
  const list = edgesBetween(lotW, lotD, from, to);
  for (const edge of list) {
    if (isPerimeterEdge(edge, lotW, lotD)) continue;
    if (add) {
      state.edges.add(edge);
      state.openings = state.openings.filter((o) => o.edge !== edge);
    } else {
      state.edges.delete(edge);
      state.openings = state.openings.filter((o) => o.edge !== edge);
    }
  }
  return list.length;
}

// Eski API (testler / geçiş)
export const isPerimeter = (x: number, z: number, lotW: number, lotD: number) =>
  x === 0 || z === 0 || x === lotW - 1 || z === lotD - 1;

export function toggleWall(
  state: StructureState,
  cell: Cell,
  lotW: number,
  lotD: number,
) {
  const [x, z] = cell;
  if (x < 0 || z < 0 || x >= lotW || z >= lotD) return false;
  const edge = edgeKey("h", x, Math.min(z, lotD - 2));
  if (z < lotD - 1) return toggleEdge(state, edgeKey("h", x, z), lotW, lotD);
  return toggleEdge(state, edge, lotW, lotD);
}

export function setOpening(
  state: StructureState,
  cell: Cell,
  kind: OpeningKind,
  lotW: number,
  lotD: number,
) {
  const [x, z] = cell;
  let edge: Edge = edgeKey(
    "h",
    x,
    z === 0 ? -1 : z === lotD - 1 ? lotD - 1 : z,
  );
  if (z > 0 && z < lotD - 1) edge = edgeKey("v", x === 0 ? -1 : lotW - 1, z);
  if (z === 0) edge = edgeKey("h", x, -1);
  else if (z === lotD - 1) edge = edgeKey("h", x, lotD - 1);
  else if (x === 0) edge = edgeKey("v", -1, z);
  else if (x === lotW - 1) edge = edgeKey("v", lotW - 1, z);
  return setOpeningOnEdge(state, edge, kind, lotW, lotD);
}

export function wallBlocks(
  _walls: Set<string>,
  _openings: Opening[],
  _x: number,
  _z: number,
) {
  return false;
}

export function growLot(
  state: StructureState,
  lotW: number,
  lotD: number,
  nextW: number,
  nextD: number,
) {
  return growLotStructure(state, lotW, lotD, nextW, nextD);
}

export const perimeterKeys = perimeterEdges;
