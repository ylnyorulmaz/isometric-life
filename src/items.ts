import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { box, group } from "./shapes";
import { builders, type Parts } from "./models";
import { layout, type Definition } from "./catalog";
import type { FurnitureInstance } from "./world.ts";
import { footprint } from "./world.ts";
export type { Cell, Rect } from "./catalog";
declare const CATALOG: Definition[];
declare const ASSETS: Record<string, string>;

export type Item = {
  data: Definition;
  x: number;
  z: number;
  w: number;
  d: number;
  uid: string;
  rot: 0 | 1;
  model: THREE.Group;
  parts: Parts;
};

async function spawn(
  scene: THREE.Scene,
  data: Definition,
  x: number,
  z: number,
  w: number,
  d: number,
  uid: string,
  rot: 0 | 1,
): Promise<Item> {
  const model = group(scene, x + w / 2, 0, z + d / 2);
  const key = data.model ?? "box";
  let parts: Parts = {};
  if (key.endsWith(".glb")) {
    const { scene: mesh } = await new GLTFLoader().loadAsync(ASSETS[key]);
    const bounds = new THREE.Box3().setFromObject(mesh);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const factor = 0.96 * Math.min(w / size.x, d / size.z, 3.5 / size.y);
    const pivot = group(model);
    pivot.add(mesh);
    pivot.scale.setScalar(factor);
    pivot.position
      .set(-center.x, -bounds.min.y, -center.z)
      .multiplyScalar(factor);
    mesh.traverse((o) => {
      if (o instanceof THREE.Mesh) o.castShadow = o.receiveShadow = true;
    });
  } else if (key === "box") {
    box(
      model,
      parseInt((data.color ?? "#528678").slice(1), 16),
      0,
      0.55,
      0,
      w * 0.94,
      1.1,
      d * 0.94,
    );
  } else parts = builders[key as keyof typeof builders](model);
  return { data, x, z, w, d, uid, rot, model, parts };
}

export async function loadItems(
  scene: THREE.Scene,
  catalog: Definition[],
  instances: FurnitureInstance[],
): Promise<Item[]> {
  const defs = new Map(catalog.map((d) => [d.id, d]));
  const list: FurnitureInstance[] =
    instances.length > 0
      ? instances
      : layout(catalog).map((entry) => ({
          uid: entry.data.id,
          defId: entry.data.id,
          x: entry.x,
          z: entry.z,
          rot: 0 as const,
        }));
  return Promise.all(
    list.map(async (inst) => {
      const data = defs.get(inst.defId);
      if (!data) throw Error("Unknown item " + inst.defId);
      const [w, d] = footprint(data, inst.rot);
      return spawn(scene, data, inst.x, inst.z, w, d, inst.uid, inst.rot);
    }),
  );
}

export function removeItem(scene: THREE.Scene, item: Item) {
  scene.remove(item.model);
}

export async function furnish(scene: THREE.Scene): Promise<Item[]> {
  return loadItems(scene, CATALOG, []);
}

export async function addItem(
  scene: THREE.Scene,
  catalog: Definition[],
  data: Definition,
  x: number,
  z: number,
  rot: 0 | 1,
  uid: string,
): Promise<Item> {
  const [w, d] = footprint(data, rot);
  return spawn(scene, data, x, z, w, d, uid, rot);
}