import type { Turn } from "./rotation.ts";
import { log } from "./log.ts";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { box, group } from "./shapes.ts";
import { builders, type Parts } from "./models.ts";
import { layout, type Definition } from "./catalog.ts";
import type { FurnitureInstance } from "./world.ts";
import { footprint } from "./world.ts";
export type { Cell, Rect } from "./catalog.ts";
declare const HEADLESS: boolean;
declare const CATALOG: Definition[];
declare const ASSETS: Record<string, string>;

export type Item = {
  data: Definition;
  x: number;
  z: number;
  w: number;
  d: number;
  uid: string;
  rot: Turn;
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
  rot: Turn,
): Promise<Item> {
  const model = new THREE.Group();
  model.position.set(x + w / 2, 0, z + d / 2);
  const [width, depth] = data.size;
  model.rotation.y = (rot * Math.PI) / 2;
  const key = data.model ?? "box";
  let parts: Parts = {};
  let placeholder = key === "box";
  if (key.endsWith(".glb") && typeof HEADLESS !== "undefined" && HEADLESS) {
    // The simulation harness has no browser asset loader. Keep the footprint.
    placeholder = true;
  } else if (key.endsWith(".glb")) {
    try {
      if (!ASSETS[key]) throw Error("Eksik GLB");
      const { scene: mesh, animations } = await new GLTFLoader().loadAsync(
        ASSETS[key],
      );
      const bounds = new THREE.Box3().setFromObject(mesh);
      const size = bounds.getSize(new THREE.Vector3());
      const center = bounds.getCenter(new THREE.Vector3());
      const factor =
        0.96 * Math.min(width / size.x, depth / size.z, 3.5 / size.y);
      if (!Number.isFinite(factor) || factor <= 0 || bounds.isEmpty())
        throw Error("Geçersiz model boyutu");
      const pivot = group(model);
      pivot.add(mesh);
      const clip = animations.find((a) => a.name === "use");
      if (clip && clip.duration > 0) {
        const mixer = new THREE.AnimationMixer(mesh);
        const action = mixer.clipAction(clip).setLoop(THREE.LoopOnce, 1);
        action.clampWhenFinished = true;
        action.play();
        parts.animate = (fraction) => {
          action.paused = false;
          mixer.setTime(clip.duration * fraction);
        };
      }
      pivot.scale.setScalar(factor);
      pivot.position
        .set(-center.x, -bounds.min.y, -center.z)
        .multiplyScalar(factor);
      mesh.traverse((o) => {
        if (o instanceof THREE.Mesh) o.castShadow = o.receiveShadow = true;
      });
    } catch (error) {
      log("warn", "Eşya modeli yerine kutu kullanıldı", error, {
        model: data.id,
      });
      model.clear();
      placeholder = true;
    }
  } else if (!placeholder)
    parts = builders[key as keyof typeof builders](group(model));
  if (placeholder) {
    box(
      model,
      parseInt((data.color ?? "#528678").slice(1), 16),
      0,
      0.55,
      0,
      width * 0.94,
      1.1,
      depth * 0.94,
    );
  }
  scene.add(model);
  return { data, x, z, w, d, uid, rot, model, parts };
}

export async function loadItems(
  scene: THREE.Scene,
  catalog: Definition[],
  instances: FurnitureInstance[],
): Promise<Item[]> {
  const defs = new Map(catalog.map((d) => [d.id, d]));
  // Commit the entire batch only after every instance has been built.
  const staging = new THREE.Scene();
  const items = await Promise.all(
    instances.map(async (inst) => {
      const data = defs.get(inst.defId);
      if (!data) throw Error("Unknown item definition");
      const [w, d] = footprint(data, inst.rot);
      return spawn(staging, data, inst.x, inst.z, w, d, inst.uid, inst.rot);
    }),
  );
  for (const item of items) scene.add(item.model);
  return items;
}

export function removeItem(scene: THREE.Scene, item: Item) {
  scene.remove(item.model);
}

export async function furnish(scene: THREE.Scene): Promise<Item[]> {
  return loadItems(
    scene,
    CATALOG,
    layout(CATALOG.filter(data => data.position)).map(({ data, x, z }) => ({
      uid: data.id,
      defId: data.id,
      x,
      z,
      rot: 0,
    })),
  );
}

export async function addItem(
  scene: THREE.Scene,
  catalog: Definition[],
  data: Definition,
  x: number,
  z: number,
  rot: Turn,
  uid: string,
): Promise<Item> {
  const [w, d] = footprint(data, rot);
  return spawn(scene, data, x, z, w, d, uid, rot);
}
