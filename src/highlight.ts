// Etkileşime girilebilen eşya, kişi ya da hayvanın üstüne gelince hafifçe
// parlar. Malzemeler renk başına paylaşıldığı için parlayan nesne kendi
// kopyasını kullanır, diğerleri etkilenmez.
import * as THREE from "three";

export const GLOW = new THREE.Color(0xfff0c8);
export const STRENGTH = 0.22;
type Materials = THREE.Material | THREE.Material[];
type Copy = { original: Materials; lit: Materials };

function brighten(material: THREE.Material) {
  const copy = material.clone();
  const m = copy as THREE.Material & {
    emissive?: THREE.Color;
    emissiveIntensity?: number;
    color?: THREE.Color;
  };
  if (m.emissive instanceof THREE.Color) {
    // Keep any glow the object already has, such as a lamp at night.
    m.emissive.multiplyScalar(m.emissiveIntensity ?? 1);
    m.emissive.add(GLOW.clone().multiplyScalar(STRENGTH));
    m.emissiveIntensity = 1;
  } else if (m.color instanceof THREE.Color) m.color.lerp(GLOW, STRENGTH);
  return copy;
}

export function highlighter() {
  const copies = new WeakMap<THREE.Mesh, Copy>();
  let current: THREE.Object3D | undefined;
  function light(object: THREE.Object3D, on: boolean) {
    object.traverse((node) => {
      const mesh = node as THREE.Mesh;
      if (!mesh.isMesh) return;
      let copy = copies.get(mesh);
      if (on) {
        // Code elsewhere may have swapped the material since the last time.
        if (!copy || (mesh.material !== copy.original && mesh.material !== copy.lit)) {
          const original = mesh.material;
          copy = {
            original,
            lit: Array.isArray(original)
              ? original.map(brighten)
              : brighten(original),
          };
          copies.set(mesh, copy);
        }
        mesh.material = copy.lit;
      } else if (copy && mesh.material === copy.lit) mesh.material = copy.original;
    });
  }
  return {
    get current() {
      return current;
    },
    /** Lights one object at a time. Returns true when the view changed. */
    set(object: THREE.Object3D | undefined) {
      if (object === current) return false;
      if (current) light(current, false);
      current = object;
      if (object) light(object, true);
      return true;
    },
  };
}
