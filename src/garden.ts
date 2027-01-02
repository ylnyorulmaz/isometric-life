import { swapsAxes } from "./rotation.ts";
import { MAX_LOT, type Cell, type Rect, type Definition } from "./catalog.ts";
import { edgeKey, parseEdge, perimeterEdges, type Edge } from "./edges.ts";
import { isCell, type CharacterRecord } from "./state.ts";
import type { PetRecord } from "./pets.ts";
import type { WorldState } from "./world.ts";
import { overlaps } from "./placement.ts";

export function inside(r: Rect, x: number, z: number) {
  return x >= r.x && z >= r.z && x < r.x + r.w && z < r.z + r.d;
}
function shift(edge: string, n: number) {
  const p = parseEdge(edge);
  return p ? edgeKey(p.kind, p.x + n, p.z + n) : undefined;
}

// The old lot becomes the house. Move all spatial references together, once.
export function surround(
  w: WorldState,
  catalog: Definition[],
  people: CharacterRecord[] = [],
  pets: PetRecord[] = [],
) {
  if (w.garden) return;
  const width = w.lotW,
    depth = w.lotD;
  const n = Math.min(4, Math.floor((MAX_LOT - Math.max(width, depth)) / 2));
  if (!n) return;
  const blank =
    w.parcelId !== "home" &&
    !w.instances.length &&
    !w.structure.openings.length &&
    w.structure.edges.size === 2 * (width + depth) &&
    !Object.keys(w.floors).length;
  w.garden = { x: n, z: n, w: blank ? 0 : width, d: blank ? 0 : depth };
  w.lotW += 2 * n;
  w.lotD += 2 * n;
  const move = ([x, z]: Cell): Cell => [x + n, z + n];
  for (const p of people) p.cell = move(p.cell);
  for (const p of pets) {
    if (isCell(p.cell)) p.cell = move(p.cell);
    if (p.memory && isCell(p.memory.anchor) && isCell(p.memory.spot))
      p.memory = {
        ...p.memory,
        anchor: move(p.memory.anchor),
        spot: move(p.memory.spot),
      };
  }
  const outer = perimeterEdges(w.lotW, w.lotD);
  if (!blank)
    for (const e of w.structure.edges) {
      const next = shift(e, n);
      if (next) outer.add(next);
    }
  w.structure.edges = outer;
  for (const o of w.structure.openings) o.edge = shift(o.edge, n)!;
  const colors: Record<string, string> = {};
  for (const [e, c] of Object.entries(w.wallColors)) {
    const next = shift(e, n);
    if (next) colors[next] = c;
  }
  w.wallColors = colors;
  const floors: Record<string, string> = {};
  for (const [key, color] of Object.entries(w.floors)) {
    const cell = key.split(",").map(Number);
    if (isCell(cell)) floors[String(move(cell))] = color;
  }
  w.floors = floors;
  for (const i of w.instances) {
    i.x += n;
    i.z += n;
  }
  if (blank) return;
  const occupied = w.instances.map((i) => {
    const size = catalog.find((d) => d.id === i.defId)!.size;
    const axis = swapsAxes(i.rot) ? 1 : 0;
    return { ...i, w: size[axis], d: size[1 - axis] };
  });
  const front = n + depth - 1;
  const doors = w.structure.openings;
  const candidates = Array.from({ length: width }, (_, i) => i + n).filter(
    (x) => !occupied.some((r) => inside(r, x, front)),
  );
  candidates.sort(
    (a, b) => Math.abs(a - w.lotW / 2) - Math.abs(b - w.lotW / 2),
  );
  const gate =
    candidates.find((x) =>
      doors.some((o) => o.kind === "door" && o.edge === edgeKey("h", x, front)),
    ) ??
    candidates.find(
      (x) => !doors.some((o) => o.edge === edgeKey("h", x, front)),
    ) ??
    candidates[0];
  if (gate !== undefined) {
    const edge = edgeKey("h", gate, front);
    w.structure.edges.delete(edge);
    w.structure.openings = doors.filter((o) => o.edge !== edge);
    w.structure.openings.push({ edge, kind: "door" });
    for (let z = front + 1; z < w.lotD; z++) w.floors[gate + "," + z] = "tas";
  }
  if (n < 4) return;
  const plant = (id: string, x: number, z: number) => {
    const def = catalog.find((d) => d.id === id);
    if (!def) return;
    const [a, b] = def.size;
    if (gate !== undefined && z >= front && x <= gate && gate < x + a) return;
    // Leave every existing entrance accessible, even on a customised home.
    for (const opening of w.structure.openings) {
      const e = parseEdge(opening.edge);
      if (!e || opening.kind !== "door") continue;
      if (
        inside({ x, z, w: a, d: b }, e.x, e.z) ||
        inside(
          { x, z, w: a, d: b },
          e.x + Number(e.kind === "v"),
          e.z + Number(e.kind === "h"),
        )
      )
        return;
    }
    const rect = { x, z, w: a, d: b };
    if (occupied.some((r) => overlaps(rect, r))) return;
    w.instances.push({
      uid: "yard-" + id + "-" + x + "-" + z,
      defId: id,
      x,
      z,
      rot: 0,
    });
  };
  const X = w.lotW,
    Z = w.lotD;
  plant("orchard", 1, 1);
  plant("orchard", 1, Z - 7);
  plant("orchard", X - 6, 1);
  plant("orchard", X - 4, Z - 4);
  plant("gardenbench", 5, Z - 3);
  for (const [x, z] of [
    [1, 6],
    [2, 7],
    [2, Z - 3],
    [4, Z - 3],
    [8, Z - 2],
    [X - 3, 6],
    [X - 2, 7],
    [X - 3, Z - 7],
    [8, 1],
    [9, 2],
    [X - 8, Z - 2],
  ])
    plant("lavender", x, z);
  if (w.parcelId === "rooms") plant("grill", X - 12, Z - 3);
}

// Move the façade one tile towards the street, carrying its doors and trim.
export function extendHome(w: WorldState, items: Rect[]) {
  const r = w.garden;
  if (!r?.w || r.z + r.d >= w.lotD - 1) return false;
  const z = r.z + r.d;
  if (items.some((i) => overlaps(i, { x: r.x, z, w: r.w, d: 1 }))) return false;
  const { edges, openings } = w.structure;
  const used = (e: Edge) => edges.has(e) || openings.some((o) => o.edge === e);
  for (let x = r.x; x < r.x + r.w; x++) {
    if (used(edgeKey("h", x, z)) || used(edgeKey("v", x, z))) return false;
  }
  if (used(edgeKey("v", r.x - 1, z))) return false;
  for (let x = r.x; x < r.x + r.w; x++) {
    const a = edgeKey("h", x, z - 1),
      b = edgeKey("h", x, z);
    if (edges.delete(a)) edges.add(b);
    for (const o of openings) if (o.edge === a) o.edge = b;
    if (w.wallColors[a]) {
      w.wallColors[b] = w.wallColors[a];
      delete w.wallColors[a];
    }
    if (w.floors[x + "," + z] === "tas") delete w.floors[x + "," + z];
  }
  edges.add(edgeKey("v", r.x - 1, z));
  edges.add(edgeKey("v", r.x + r.w - 1, z));
  r.d++;
  return true;
}
