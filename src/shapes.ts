import * as THREE from "three";
// Ortak geometriler ve malzemeler düzen değiştiğinde de kullanılır.
const cube = new THREE.BoxGeometry(),
  sphere = new THREE.SphereGeometry(1, 20, 14);
const materials = new Map<number, THREE.MeshStandardMaterial>();
export function shape(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  color: number,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
) {
  if (!materials.has(color))
    materials.set(color, new THREE.MeshStandardMaterial({ color }));
  const mesh = new THREE.Mesh(geometry, materials.get(color));
  mesh.scale.set(w, h, d);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
export const box = (
  parent: THREE.Object3D,
  ...args: [number, number, number, number, number, number, number]
) => shape(parent, cube, ...args);
export const ball = (
  parent: THREE.Object3D,
  ...args: [number, number, number, number, number, number, number]
) => shape(parent, sphere, ...args);
export function group(parent: THREE.Object3D, x = 0, y = 0, z = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}
export const oak = 0xa86643,
  cream = 0xffefd2,
  dark = 0x493134;
