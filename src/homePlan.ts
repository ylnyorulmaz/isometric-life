// The default "Odalı ev": a 24×18 house split into rooms. Coordinates are
// house cells, before surround() adds the yard around it.
//
//   z 0-6   kitchen (x0-7) | bath (x8-11) | bedroom (x12-17) | bedroom (x18-23)
//   z 7-8   living room (x0-7)   hall (x8-23), open to the living room
//   z 9-17  living room (x0-11)  | study (x12-17) | gym and hobby (x18-23)
import type { Definition } from "./catalog.ts";
import { edgeKey, perimeterEdges, type Edge } from "./edges.ts";
import type { StructureState } from "./structure.ts";
import type { FurnitureInstance } from "./world.ts";

export const ROOMY_W = 24;
export const ROOMY_D = 18;

export type Room = { name: string; x: number; z: number; w: number; d: number };
export const rooms: Room[] = [
  { name: "Mutfak", x: 0, z: 0, w: 8, d: 7 },
  { name: "Banyo", x: 8, z: 0, w: 4, d: 7 },
  { name: "Yatak odası", x: 12, z: 0, w: 6, d: 7 },
  { name: "Yatak odası", x: 18, z: 0, w: 6, d: 7 },
  { name: "Koridor", x: 8, z: 7, w: 16, d: 2 },
  { name: "Oturma odası", x: 0, z: 7, w: 12, d: 11 },
  { name: "Çalışma odası", x: 12, z: 9, w: 6, d: 9 },
  { name: "Spor ve hobi odası", x: 18, z: 9, w: 6, d: 9 },
];

const range = (a: number, b: number) =>
  Array.from({ length: b - a + 1 }, (_, i) => a + i);

function structure(): StructureState {
  const edges = perimeterEdges(ROOMY_W, ROOMY_D);
  // h:x,z separates (x,z) from (x,z+1); v:x,z separates (x,z) from (x+1,z).
  const h = (z: number, xs: number[]) =>
    xs.forEach((x) => edges.add(edgeKey("h", x, z)));
  const v = (x: number, zs: number[]) =>
    zs.forEach((z) => edges.add(edgeKey("v", x, z)));
  // Kitchen opens onto the living room through a four-cell gap.
  h(6, [0, 1, 6, 7]);
  v(7, range(0, 6));
  // Bath and bedrooms along the hall.
  h(6, range(8, 23));
  v(11, range(0, 6));
  v(17, range(0, 6));
  // Study and gym off the hall, walled from the living room and each other.
  h(8, range(12, 23));
  v(11, range(9, 17));
  v(17, range(9, 17));
  const door = (edge: Edge) => {
    edges.delete(edge);
    return { edge, kind: "door" as const };
  };
  const window = (edge: Edge) => ({ edge, kind: "window" as const });
  const openings = [
    door(edgeKey("h", 9, 6)),
    door(edgeKey("h", 14, 6)),
    door(edgeKey("h", 20, 6)),
    door(edgeKey("h", 14, 8)),
    door(edgeKey("h", 20, 8)),
    // Front door of the living room, facing the street.
    door(edgeKey("h", 5, ROOMY_D - 1)),
    window(edgeKey("h", 4, -1)),
    window(edgeKey("h", 16, -1)),
    window(edgeKey("h", 22, -1)),
    window(edgeKey("h", 2, ROOMY_D - 1)),
    window(edgeKey("h", 9, ROOMY_D - 1)),
    window(edgeKey("h", 15, ROOMY_D - 1)),
    window(edgeKey("h", 21, ROOMY_D - 1)),
    window(edgeKey("v", -1, 12)),
    window(edgeKey("v", ROOMY_W - 1, 13)),
  ];
  return { edges, openings };
}

function floors() {
  const result: Record<string, string> = {};
  const fill = (room: Room, id: string) => {
    for (let x = room.x; x < room.x + room.w; x++)
      for (let z = room.z; z < room.z + room.d; z++) result[x + "," + z] = id;
  };
  fill(rooms[0], "fayans");
  fill(rooms[1], "fayans");
  fill(rooms[2], "kilim");
  fill(rooms[3], "kilim");
  fill(rooms[7], "beton");
  return result;
}

// [defId, x, z]. Rotation 0 everywhere: beds have the headboard at the back
// wall and the sofa faces the street.
const furniture: [string, number, number][] = [
  ["range", 6, 0],
  ["dining", 8, 12],
  ["chess", 15, 13],
  ["guitar", 21, 14],
  ["fridge", 2, 0],
  ["tea", 4, 0],
  ["coffee", 0, 5],
  ["shower", 10, 3],
  ["tv", 7, 9],
  ["aquarium", 21, 16],
  ["plant", 16, 1],
  ["table", 2, 3],
  ["stool", 5, 3],
  ["toilet", 8, 0],
  ["sink", 10, 0],
  ["bed", 14, 0],
  ["bed", 20, 0],
  ["sofa", 2, 11],
  ["phone", 0, 9],
  ["stereo", 2, 17],
  ["shelf", 8, 16],
  ["plant", 0, 16],
  ["shelf", 14, 17],
  ["table", 12, 10],
  ["treadmill", 19, 13],
  ["easel", 22, 10],
  // Hung on the walls; each picks the wall beside its cell.
  ["painting", 0, 14],
  ["photos", 6, 7],
  ["mirror", 10, 0],
  ["painting", 16, 9],
];

export function roomyHome(catalog: Definition[]) {
  const known = new Set(catalog.map((d) => d.id));
  const count = new Map<string, number>();
  const instances: FurnitureInstance[] = [];
  for (const [defId, x, z] of furniture) {
    if (!known.has(defId)) continue;
    const n = (count.get(defId) ?? 0) + 1;
    count.set(defId, n);
    instances.push({
      uid: n > 1 ? defId + "-" + n : defId,
      defId,
      x,
      z,
      rot: 0,
    });
  }
  return { structure: structure(), floors: floors(), instances };
}
