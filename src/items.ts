import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { box, group } from "./shapes";
import { builders, type Parts } from "./models";
import { layout, type Definition } from "./catalog";
export type { Cell, Rect } from "./catalog";
declare const CATALOG: Definition[];
declare const ASSETS: Record<string, string>;
export type Item = ReturnType<typeof layout>[number] & {
  model: THREE.Group;
  parts: Parts;
};

export async function furnish(scene: THREE.Scene): Promise<Item[]> {
  return Promise.all(
    layout(CATALOG).map(async (entry) => {
      const { data, x, z, w, d } = entry;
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
      return { ...entry, model, parts };
    }),
  );
}
