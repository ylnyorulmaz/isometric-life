import { genres, type Genre } from "./reading.ts";
import { keys, type Effects } from "./needs.ts";
export type Cell = [number, number];
export type Rect = { x: number; z: number; w: number; d: number };
export const animations = [
  "sit",
  "sleep",
  "read",
  "write",
  "water",
  "call",
  "wash",
  "eat",
  "run",
  "paint",
  "look",
] as const;
export type Animation = (typeof animations)[number];
export const activities = ["eggs", "soup", "cake", "skewer", "grill", "dine", "eat", "breakfast", "chess", "study", "solo", "dance",
  "pc-game", "pc-draw", "pc-chat", "laundry-quick", "laundry-wash", "laundry-fold", "fire-warm", "fire-watch", "sew-stitch", "sew-patch", "veg-water", "veg-tend", "veg-pick",
  "piano-practice", "piano-compose", "piano-duet", "scope-view", "scope-stars", "scope-duet", "swing-solo", "swing-chat", "swing-rest", "vinyl-listen", "vinyl-dance", "yarn-wind", "photo-frame", "photo-shot", "photo-portrait", "tavla-setup", "tavla-match", "pottery-cup", "pottery-bowl", "dog-tidy", "pong-serve", "pong-match", "train-run", "train-switch", "train-watch", "drum-practice", "drum-solo", "bath-soak", "bath-bubbles", "bird-feed", "bird-watch", "wood-carve", "wood-sand", "wood-sculpt", "ice-make", "ice-eat", "ice-share"] as const;
export type Activity = typeof activities[number];
export type Action = {
  activity?: Activity;
  animation?: Animation;
  genre?: Genre;
  manual?: boolean;
  action: string;
  duration: number;
} & Effects;
export type Definition = {
  id: string;
  name: string;
  price: number;
  size: Cell;
  position?: Cell;
  outdoor?: boolean;
  // Hangs on a wall edge of its cell and does not block walking.
  wall?: boolean;
  model?: string;
  color?: string;
  interactions: Action[];
};
export const N = 16;
export const MAX_LOT = 36;
const pair = (p: unknown): p is Cell =>
  Array.isArray(p) && p.length === 2 && p.every(Number.isInteger);
const label = (s: unknown) => typeof s === "string" && s.trim().length > 0;
export function validateCatalog(definitions: Definition[]) {
  const ids = new Set<string>();
  for (const data of definitions) {
    const { id, name, price, size, position, model, color, interactions } =
      data;
    const fail = (field: string): never => {
      throw Error(String(id) + ": invalid " + field);
    };
    if (!label(id) || !/^[a-z][a-z0-9_-]*$/.test(id) || ids.has(id))
      fail("or duplicate id");
    ids.add(id);
    if (!label(name) || !Number.isFinite(price) || price < 0)
      fail("name/price");
    if (!pair(size) || size.some((n) => n < 1 || n > N - 2)) fail("size");
    if (position !== undefined && !pair(position)) fail("position");
    if (color !== undefined && !/^#[0-9a-f]{6}$/i.test(color)) fail("color");
    if (
      model !== undefined &&
      (!label(model) ||
        !/^(?:[a-z][a-z0-9_-]*|(?:models\/)?[\w-]+\.glb)$/.test(model))
    )
      fail("model");
    if (!Array.isArray(interactions)) fail("interactions");
    for (const a of interactions) {
      if (!label(a.action) || !Number.isFinite(a.duration) || a.duration <= 0)
        fail("action/duration");
      for (const [key, value] of Object.entries(a)) {
        if (key === "activity" && a.manual && activities.includes(value as Activity)) continue;
        if (key === "manual" && typeof value === "boolean") continue;
        if (key === "genre" && a.animation === "read" && typeof value === "string" && Object.hasOwn(genres, value)) continue;
        if (key === "animation") {
          if (!animations.includes(value as Animation)) fail("animation");
          continue;
        }
        if (key === "action" || key === "duration") continue;
        if (![...keys, "happiness"].includes(key) || !Number.isFinite(value))
          fail(key);
      }
    }
  }
}
export function layout(definitions: Definition[]) {
  validateCatalog(definitions);
  const result: (Rect & { data: Definition })[] = [];
  // This legacy packer is only for a specific layout, not a product catalog.
  for (const data of [...definitions].sort(
    (a, b) => Number(!!b.position) - Number(!!a.position),
  )) {
    if (data.outdoor || data.wall) continue;
    const { size, position } = data;
    const fail = (field: string): never => { throw Error(data.id + ": invalid " + field); };
    const [w, d] = size;
    const fits = ([x, z]: Cell) =>
      x >= 0 &&
      z >= 0 &&
      x + w <= N &&
      z + d <= N &&
      (x > 0 || z > 0) &&
      !result.some(
        (o) => x < o.x + o.w && x + w > o.x && z < o.z + o.d && z + d > o.z,
      );
    const candidates: Cell[] = [];
    for (let z = 1; z < N - d; z++)
      for (let x = 1; x < N - w; x++) candidates.push([x, z]);
    const [x, z] = position ?? candidates.find(fits) ?? fail("placement");
    if (!fits([x, z])) fail("position or overlap");
    result.push({ data, x, z, w, d });
  }
  return result;
}
