import { friendly, log } from "./log.ts";
import * as THREE from "three";
import type { worldScene } from "./worldscene";
import type { WallMode } from "./visibility";
type Frame = {
  now: number;
  clock: number;
  dirty: boolean;
  walls: ReturnType<typeof worldScene>;
  position?: THREE.Vector3;
  walking: boolean;
  mode: WallMode;
  quarter: number;
  preview: boolean;
  x: number;
  z: number;
};
export function createView(hint: HTMLElement) {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-12, 12, 12, -12, 0.1, 100);
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  } catch (error) {
    hint.textContent = friendly.webgl;
    document.body.classList.add("no-webgl");
    log("error", "WebGL başlatılamadı",error);
    return;
  }
  document.body.append(renderer.domElement);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  function ring(color: number, inner = 0.32, outer = 0.46) {
    const mesh = new THREE.Mesh(
      new THREE.RingGeometry(inner, outer, 40),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }),
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.visible = false;
    scene.add(mesh);
    return mesh;
  }
  const target = ring(0x00ad58),
    hover = ring(0xffffff),
    marker = ring(0x214d41, 0.43, 0.53);

  function paintSky(night: number) {
    const mix = (day: number, dark: number) =>
      Math.round(day + (dark - day) * night);
    document.body.style.background =
      "radial-gradient(ellipse at 50% 40%, rgb(" +
      [mix(255, 26), mix(249, 34), mix(234, 56)].join(",") +
      "), rgb(" +
      [mix(235, 15), mix(223, 21), mix(206, 36)].join(",") +
      "))";
  }

  let skyClock = -1,
    skyAt = 0;
  function render({
    now,
    clock,
    walls,
    dirty,
    position,
    walking,
    mode,
    quarter,
    preview,
    x,
    z,
  }: Frame) {
    if (Math.abs(clock - skyClock) >= 5 && now - skyAt > 120) {
      skyClock = clock;
      skyAt = now;
      paintSky(walls.update(clock));
      dirty = true;
    }
    if (!dirty) return;
    if (position) {
      marker.position.set(position.x, 0.06, position.z);
      target.scale.setScalar(walking ? 0.94 + 0.07 * Math.sin(now * 0.006) : 1);
    }
    walls.setView(mode, quarter, preview, x, z);
    renderer.render(scene, camera);
  }
  return { scene, camera, renderer, target, hover, marker, render };
}
