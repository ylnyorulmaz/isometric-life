// One depth-ordered picker for hover, live interaction and build mode.
import * as THREE from "three";
import type { Item } from "./items.ts";

export type PickTarget<T> = {
  root: THREE.Object3D;
  value: T;
  label?: THREE.Sprite;
  // Local-space selectable volume for an open/slender model, used only when
  // no real surface was hit. It never hides a visible animal or other item.
  bounds?: readonly THREE.Box3[];
};
export type PickHit<T> = { target: PickTarget<T>; distance: number; label: boolean };

export function isVisible(object: THREE.Object3D) {
  for (let node: THREE.Object3D | null = object; node; node = node.parent)
    if (!node.visible) return false;
  return true;
}
const box = (x: number, y: number, z: number, X: number, Y: number, Z: number) =>
  new THREE.Box3(new THREE.Vector3(x, y, z), new THREE.Vector3(X, Y, Z));
const shower = [box(-.97, 0, -.97, .97, 2.95, .97)];
const tv = [
  box(-1.46, 0, -.47, 1.46, .82, .47),
  box(-.36, .78, -.14, .36, 1.05, .14),
  box(-1.39, 1.0, -.14, 1.39, 2.66, .14),
];
export function itemPickTarget(item: Item): PickTarget<Item> {
  return { root: item.model, value: item,
    bounds: item.data.model === "shower" ? shower : item.data.model === "tv" ? tv : undefined };
}

const inverse = new THREE.Matrix4(), localRay = new THREE.Ray(), point = new THREE.Vector3();
const hits: THREE.Intersection[] = [];
export function pickNearest<T>(ray: THREE.Raycaster, targets: readonly PickTarget<T>[]): PickHit<T> | undefined {
  let surface: PickHit<T> | undefined, proxy: PickHit<T> | undefined, label: PickHit<T> | undefined;
  for (const target of targets) {
    if (!isVisible(target.root)) continue;
    target.root.updateWorldMatrix(true, true);
    hits.length = 0;
    ray.intersectObject(target.root, true, hits);
    for (const hit of hits) {
      if (!isVisible(hit.object)) continue;
      if (hit.object === target.label) {
        if (!label || hit.distance < label.distance) label = { target, distance: hit.distance, label: true };
        continue;
      }
      // Progress bars, name tags, and other floating visual overlays are not bodies.
      if (!(hit.object instanceof THREE.Mesh)) continue;
      if (!surface || hit.distance < surface.distance) surface = { target, distance: hit.distance, label: false };
      break;
    }
    if (!target.bounds) continue;
    inverse.copy(target.root.matrixWorld).invert();
    localRay.copy(ray.ray).applyMatrix4(inverse);
    for (const bounds of target.bounds) {
      if (!localRay.intersectBox(bounds, point)) continue;
      point.applyMatrix4(target.root.matrixWorld);
      const distance = point.distanceTo(ray.ray.origin);
      if (distance >= ray.near && distance <= ray.far && (!proxy || distance < proxy.distance))
        proxy = { target, distance, label: false };
    }
  }
  // A billboard is a fallback, never an invisible shield over real geometry.
  return surface ?? proxy ?? label;
}
