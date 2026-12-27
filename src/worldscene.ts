import * as THREE from "three";
import { box, group } from "./shapes";
import { daylight } from "./time.ts";
import type { WorldState } from "./world.ts";
import { floorSwatches, roofStyles, swatchColor, wallSwatches } from "./materials.ts";
import { isPerimeter, openingAt } from "./structure.ts";

const LAMP = 46;

export function worldScene(scene: THREE.Scene, world: WorldState) {
  const cx = world.lotW / 2;
  const cz = world.lotD / 2;
  const ambient = new THREE.AmbientLight(0xfff6ec, 1.65);
  const light = new THREE.DirectionalLight(0xfff1d9, 2.05);
  light.position.set(cx + 4, 19, cz + 8);
  light.target.position.set(cx, 0, cz);
  light.castShadow = true;
  const span = Math.max(world.lotW, world.lotD);
  Object.assign(light.shadow.camera, {
    left: -span,
    right: span,
    top: span,
    bottom: -span,
    near: 1,
    far: 70,
  });
  light.shadow.mapSize.set(2048, 2048);
  light.shadow.normalBias = 0.018;
  scene.add(ambient, light, light.target);

  const tiles = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 0.08, 1),
    new THREE.MeshStandardMaterial(),
    world.lotW * world.lotD,
  );
  tiles.receiveShadow = true;
  scene.add(tiles);
  const lines = new THREE.GridHelper(
    Math.max(world.lotW, world.lotD),
    Math.max(world.lotW, world.lotD),
    0x865330,
    0x865330,
  );
  lines.position.set(cx, 0.009, cz);
  lines.material.transparent = true;
  lines.material.opacity = 0.26;
  scene.add(lines);

  const left = group(scene);
  const right = group(scene);
  left.rotation.y = Math.PI / 2;
  left.visible = right.visible = false;

  const buildRoot = group(scene);
  const roofRoot = group(scene);
  const fenceRoot = group(scene);

  const dayAmbient = new THREE.Color(0xfff6ec),
    nightAmbient = new THREE.Color(0x7186c4);
  const dayLight = new THREE.Color(0xfff1d9),
    duskLight = new THREE.Color(0xff9a4d),
    moonLight = new THREE.Color(0xa9bcff);
  const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

  function defaultFloor(x: number, z: number) {
    const palette = [0xeec597, 0xeac091, 0xe9ba89, 0xf0c99d];
    return palette[(x * 7 + z * 3 + x * z) % 4];
  }

  function paintFloors() {
    let i = 0;
    for (let z = 0; z < world.lotD; z++)
      for (let x = 0; x < world.lotW; x++, i++) {
        tiles.setMatrixAt(
          i,
          new THREE.Matrix4().makeTranslation(x + 0.5, -0.04, z + 0.5),
        );
        const id = world.floors[x + "," + z];
        const color = id
          ? swatchColor(floorSwatches, id, defaultFloor(x, z))
          : defaultFloor(x, z);
        tiles.setColorAt(i, new THREE.Color(color));
      }
    tiles.count = world.lotW * world.lotD;
    tiles.instanceMatrix.needsUpdate = true;
    tiles.instanceColor && (tiles.instanceColor.needsUpdate = true);
    lines.scale.set(world.lotW / Math.max(world.lotW, world.lotD), 1, world.lotD / Math.max(world.lotW, world.lotD));
    lines.position.set(cx, 0.045, cz);
  }

  function rebuildStructure() {
    buildRoot.clear();
    for (const key of world.structure.walls) {
      const [x, z] = key.split(",").map(Number);
      const opening = openingAt(world.structure.openings, x, z);
      const colorId = world.wallColors[key];
      const color = swatchColor(
        wallSwatches,
        colorId,
        isPerimeter(x, z, world.lotW, world.lotD) ? 0xb6cfb7 : 0xd7e2da,
      );
      if (opening?.kind === "window") {
        box(buildRoot, color, x + 0.5, 1.1, z + 0.5, 0.92, 2.2, 0.18);
        box(buildRoot, 0x9fdced, x + 0.5, 1.35, z + 0.5, 0.62, 1.1, 0.08);
        continue;
      }
      box(buildRoot, color, x + 0.5, 1.1, z + 0.5, 0.94, 2.2, 0.94);
    }
    for (const opening of world.structure.openings) {
      if (opening.kind !== "door") continue;
      box(buildRoot, 0x8a5a3c, opening.x + 0.5, 1.05, opening.z + 0.5, 0.72, 2.05, 0.14);
    }
  }

  function rebuildRoof() {
    roofRoot.clear();
    if (world.roof === "none") return;
    const y = 2.45;
    if (world.roof === "flat") {
      box(roofRoot, 0x8a5f52, cx, y, cz, world.lotW * 0.92, 0.16, world.lotD * 0.92);
      return;
    }
    box(roofRoot, 0x9a6b5d, cx, y + 0.55, cz, world.lotW * 0.9, 0.1, world.lotD * 0.55);
    box(roofRoot, 0x9a6b5d, cx, y + 0.55, cz, world.lotW * 0.55, 0.1, world.lotD * 0.9);
  }

  function rebuildFence() {
    fenceRoot.clear();
    if (!world.fence) return;
    const h = 0.75;
    for (let x = 0; x < world.lotW; x++) {
      box(fenceRoot, 0x9a7355, x + 0.5, h / 2, -0.15, 0.08, h, 0.08);
      box(fenceRoot, 0x9a7355, x + 0.5, h / 2, world.lotD - 0.85, 0.08, h, 0.08);
    }
    for (let z = 0; z < world.lotD; z++) {
      box(fenceRoot, 0x9a7355, -0.15, h / 2, z + 0.5, 0.08, h, 0.08);
      box(fenceRoot, 0x9a7355, world.lotW - 0.85, h / 2, z + 0.5, 0.08, h, 0.08);
    }
  }

  paintFloors();
  rebuildStructure();
  rebuildRoof();
  rebuildFence();

  function sync() {
    paintFloors();
    rebuildStructure();
    rebuildRoof();
    rebuildFence();
  }

  function update(clock: number) {
    const { angle, height, night } = daylight(clock);
    if (height > 0) {
      light.position.set(
        cx + 26 * Math.cos(angle),
        2 + 24 * Math.sin(angle),
        cz + 14,
      );
      light.color.copy(duskLight).lerp(dayLight, clamp01(height * 2.4));
      light.intensity = 2.05 * clamp01(height * 1.7);
    } else {
      light.position.set(cx + 14, 24, cz + 18);
      light.color.copy(moonLight);
      light.intensity = 0.6 * clamp01(-height / 0.3);
    }
    ambient.intensity = 1.65 - 1.05 * night;
    ambient.color.copy(dayAmbient).lerp(nightAmbient, night);
    return night;
  }

  return { left, right, update, sync, center: { x: cx, z: cz } };
}