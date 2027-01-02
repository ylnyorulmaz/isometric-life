// Mobilya yerleşim kuralları: kayıtlı düzen ve dekorasyon modu aynı denetimi kullanır.
import { N, type Rect } from "./catalog.ts";

export const overlaps = (a: Rect, b: Rect) =>
  a.x < b.x + b.w && a.x + a.w > b.x && a.z < b.z + b.d && a.z + a.d > b.z;

export function fits(
  rect: Rect,
  others: Rect[],
  options: {
    ignore?: Rect;
    blocked?: Iterable<Rect>;
    lotW?: number;
    lotD?: number;
    walls?: Set<string>;
  } = {},
) {
  const { x, z, w, d } = rect;
  const lotW = options.lotW ?? N;
  const lotD = options.lotD ?? N;
  if (!Number.isInteger(x + z + w + d) || w < 1 || d < 1) return false;
  if (x < 0 || z < 0 || x + w > lotW || z + d > lotD) return false;
  if (x === 0 && z === 0) return false;
  if (options.walls) {
    for (let a = x; a < x + w; a++)
      for (let b = z; b < z + d; b++)
        if (options.walls.has(a + "," + b)) return false;
  }
  for (const block of options.blocked ?? []) {
    if (overlaps(rect, block)) return false;
  }
  for (const other of others) {
    if (options.ignore && other === options.ignore) continue;
    if (overlaps(rect, other)) return false;
  }
  return true;
}

// Seçili mobilyayı merkez etrafında 90° saat yönünde döndürür.
export function rotated(rect: Rect): Rect {
  const { x, z, w, d } = rect;
  // Preserve the snapped anchor cell so four turns never drift by a tile.
  const cx = x + Math.floor(w / 2);
  const cz = z + Math.floor(d / 2);
  const nw = d;
  const nd = w;
  return {
    x: cx - Math.floor(nw / 2),
    z: cz - Math.floor(nd / 2),
    w: nw,
    d: nd,
  };
}

// İmleç karesinden mobilyanın sol üst köşesini hesaplar.
export function anchorAt(item: Rect, cell: [number, number]): Rect {
  const [cx, cz] = cell;
  const x = cx - Math.floor(item.w / 2);
  const z = cz - Math.floor(item.d / 2);
  return { x, z, w: item.w, d: item.d };
}