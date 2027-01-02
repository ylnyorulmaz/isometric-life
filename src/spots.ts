import { swapsAxes, toLocal, type Turn } from "./rotation.ts";
// Ortak eşyalarda karakterin duracağı ayrı noktayı ve eşyanın kenarına
// uzanma yönünü hesaplayan saf yardımcılar. DOM ya da Three.js bilmez.
export type SpotItem = {
  x: number;
  z: number;
  w: number;
  d: number;
  rot?: Turn;
};

// Geniş bir oturakta kişinin kenarlardan ne kadar içeride oturacağı.
// Kanepe (4 birim) iki kişiye ayrı yer bırakır: her yönde en fazla 0.85.
export const SEAT_MARGIN = 1.15;

// Aktörün bulunduğu noktadan eşya dikdörtgeninin kenarına en yakın nokta.
// Eşyanın içindeyse merkeze dönerek sıfır mesafe sorununu önler.
export function edgePoint(item: SpotItem, x: number, z: number) {
  const cx = item.x + item.w / 2,
    cz = item.z + item.d / 2;
  const px = Math.min(item.x + item.w, Math.max(item.x, x)),
    pz = Math.min(item.z + item.d, Math.max(item.z, z));
  if (Math.hypot(px - x, pz - z) < 1e-6) return { x: cx, z: cz };
  return { x: px, z: pz };
}

// Otururken yan kayma: aktörün eşyanın hangi yanına yaklaştığına göre
// modelin yerel x ekseninde seçilen nokta. Dar oturaklarda (puf) sıfırdır.
export function seatSide(item: SpotItem, actorX: number, actorZ: number) {
  const rot = item.rot ?? 0;
  const width = swapsAxes(rot) ? item.d : item.w;
  const limit = Math.max(0, width / 2 - SEAT_MARGIN);
  if (limit <= 0) return 0;
  const wx = actorX - (item.x + item.w / 2),
    wz = actorZ - (item.z + item.d / 2);
  const localX = toLocal(wx,wz,rot)[0];
  return Math.max(-limit, Math.min(limit, localX));
}
