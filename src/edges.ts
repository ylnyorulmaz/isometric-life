// Duvarlar hücre yerine kenarlar üzerinde (Sims tarzı).
import type { Cell } from "./catalog.ts";

export type EdgeKind = "h" | "v";
export type Edge = `${EdgeKind}:${number},${number}`;

export function edgeKey(kind: EdgeKind, x: number, z: number): Edge {
  return `${kind}:${x},${z}`;
}

export function parseEdge(value: string): { kind: EdgeKind; x: number; z: number } | undefined {
  const m = /^([hv]):(-?\d+),(-?\d+)$/.exec(value);
  if (!m) return undefined;
  return { kind: m[1] as EdgeKind, x: Number(m[2]), z: Number(m[3]) };
}

/** h:x,z → (x,z) ile (x,z+1) arası; v:x,z → (x,z) ile (x+1,z) arası. Sınırlar negatif/üst indeks. */
export function perimeterEdges(lotW: number, lotD: number): Set<Edge> {
  const set = new Set<Edge>();
  for (let x = 0; x < lotW; x++) {
    set.add(edgeKey("h", x, -1));
    set.add(edgeKey("h", x, lotD - 1));
  }
  for (let z = 0; z < lotD; z++) {
    set.add(edgeKey("v", -1, z));
    set.add(edgeKey("v", lotW - 1, z));
  }
  return set;
}

export function isPerimeterEdge(edge: Edge, lotW: number, lotD: number) {
  const p = parseEdge(edge);
  if (!p) return false;
  const { kind, x, z } = p;
  if (kind === "h") return z < 0 || z >= lotD - 1;
  return x < 0 || x >= lotW - 1;
}

export function borderEdgeBetween(
  lotW: number,
  lotD: number,
  a: Cell,
  b: Cell,
): Edge | undefined {
  const [ax, az] = a;
  const [bx, bz] = b;
  const dx = bx - ax;
  const dz = bz - az;
  if (dx === 1 && dz === 0) return edgeKey("v", ax, az);
  if (dx === -1 && dz === 0) return edgeKey("v", bx, bz);
  if (dz === 1 && dx === 0) return edgeKey("h", ax, az);
  if (dz === -1 && dx === 0) return edgeKey("h", ax, bz);
  return undefined;
}

/** Eski hücre-duvar kayıtlarını kenarlara taşır. */
export function migrateCellWalls(
  cells: Iterable<string>,
  lotW: number,
  lotD: number,
): Set<Edge> {
  const edges = perimeterEdges(lotW, lotD);
  for (const raw of cells) {
    const [x, z] = raw.split(",").map(Number);
    if (
      !Number.isInteger(x) ||
      !Number.isInteger(z) ||
      x < 0 ||
      z < 0 ||
      x >= lotW ||
      z >= lotD
    )
      continue;
    if (x === 0 || z === 0 || x === lotW - 1 || z === lotD - 1) continue;
    if (z > 0) edges.add(edgeKey("h", x, z - 1));
    if (z < lotD - 1) edges.add(edgeKey("h", x, z));
    if (x > 0) edges.add(edgeKey("v", x - 1, z));
    if (x < lotW - 1) edges.add(edgeKey("v", x, z));
  }
  return edges;
}

export function isCellWallSave(values: Iterable<string>) {
  for (const v of values) {
    if (typeof v !== "string") return false;
    if (parseEdge(v)) return false;
    if (/^\d+,\d+$/.test(v)) return true;
  }
  return false;
}

/** Tıklama noktasından en yakın kenar. */
export function pickEdge(
  lotW: number,
  lotD: number,
  cell: Cell,
  localX: number,
  localZ: number,
): Edge {
  const [cx, cz] = cell;
  const dx = localX - (cx + 0.5);
  const dz = localZ - (cz + 0.5);
  if (Math.abs(dx) > Math.abs(dz)) {
  const onEast = dx > 0;
    const x = onEast ? cx : cx - 1;
    if (x >= -1 && x < lotW - 1) return edgeKey("v", x, cz);
  }
  const onNorth = dz > 0;
  const z = onNorth ? cz : cz - 1;
  return edgeKey("h", cx, Math.min(lotD - 1, Math.max(-1, z)));
}

export function edgesBetween(
  lotW: number,
  lotD: number,
  a: Edge,
  b: Edge,
): Edge[] {
  const pa = parseEdge(a);
  const pb = parseEdge(b);
  if (!pa || !pb || pa.kind !== pb.kind) return [a];
  const out: Edge[] = [];
  if (pa.kind === "h") {
    const z = pa.z;
    if (z < -1 || z >= lotD - 1) return [a];
    const x0 = Math.min(pa.x, pb.x);
    const x1 = Math.max(pa.x, pb.x);
    for (let x = x0; x <= x1 && x < lotW; x++) out.push(edgeKey("h", x, z));
    return out.length ? out : [a];
  }
  const x = pa.x;
  if (x < -1 || x >= lotW - 1) return [a];
  const z0 = Math.min(pa.z, pb.z);
  const z1 = Math.max(pa.z, pb.z);
  for (let z = z0; z <= z1 && z < lotD; z++) out.push(edgeKey("v", x, z));
  return out.length ? out : [a];
}