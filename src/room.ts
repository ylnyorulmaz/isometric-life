import * as THREE from "three";
import { ball, box, shape, group, oak, cream, dark } from "./shapes";
import { daylight } from "./time.ts";

const LAMP = 46;

export function room(scene: THREE.Scene, N: number) {
  const ambient = new THREE.AmbientLight(0xfff6ec, 1.65);
  // Tek yönlü ışık gündüz güneş, gece ay olur; gölgeyi her zaman o döküyor.
  const light = new THREE.DirectionalLight(0xfff1d9, 2.05);
  light.position.set(12, 19, 16);
  light.target.position.set(8, 0, 8);
  light.castShadow = true;
  Object.assign(light.shadow.camera, {
    left: -13,
    right: 13,
    top: 13,
    bottom: -13,
    near: 1,
    far: 70,
  });
  light.shadow.mapSize.set(2048, 2048);
  light.shadow.normalBias = 0.018;
  scene.add(ambient, light, light.target);

  box(scene, oak, 8, -0.39, 8, 16.15, 0.48, 16.15);
  box(scene, cream, 8, -0.105, 8, 16.1, 0.19, 16.1);
  // One draw call for all 256 tiles.
  const tiles = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 0.08, 1),
    new THREE.MeshStandardMaterial(),
    N * N,
  );
  tiles.receiveShadow = true;
  const palette = [0xeec597, 0xeac091, 0xe9ba89, 0xf0c99d];
  for (let x = 0; x < N; x++)
    for (let z = 0; z < N; z++) {
      tiles.setMatrixAt(
        x * N + z,
        new THREE.Matrix4().makeTranslation(x + 0.5, -0.04, z + 0.5),
      );
      tiles.setColorAt(
        x * N + z,
        new THREE.Color(palette[(x * 7 + z * 3 + x * z) % 4]),
      );
    }
  scene.add(tiles);
  const lines = new THREE.GridHelper(N, N, 0x865330, 0x865330);
  lines.position.set(8, 0.009, 8);
  lines.material.transparent = true;
  lines.material.opacity = 0.26;
  scene.add(lines);

  // İki duvarın yerel +Z yüzü odaya bakar.
  const left = group(scene),
    right = group(scene);
  left.rotation.y = Math.PI / 2;
  for (const wall of [left, right]) {
    const mid = wall === left ? -8 : 8;
    box(
      wall,
      wall === left ? 0x8ab8a7 : 0xb6cfb7,
      mid,
      1.85,
      -0.13,
      16.25,
      3.7,
      0.26,
    );
    box(wall, cream, mid, 3.72, -0.13, 16.38, 0.14, 0.36);
    box(wall, cream, mid, 0.15, 0.04, 16, 0.3, 0.09);
    for (const edge of [mid - 8, mid + 8])
      box(wall, cream, edge, 1.85, 0, 0.13, 3.7, 0.15);
  }
  let pane: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial> | undefined;
  for (const x of [-11.8, -5.4]) {
    box(left, cream, x, 2, 0.07, 3.65, 2.55, 0.15);
    pane = box(left, 0x9fdced, x, 2, 0.16, 3.36, 2.25, 0.06);
    for (const dx of [-0.58, 0.58])
      box(left, cream, x + dx, 2, 0.23, 0.09, 2.3, 0.1);
    box(left, cream, x, 2.28, 0.23, 3.4, 0.09, 0.1);
    box(left, oak, x, 0.73, 0.2, 3.95, 0.13, 0.54);
  }
  // Soyut manzara baskıları
  for (const x of [4, 6.5, 9]) {
    box(right, oak, x, 2.15, 0.08, 1.98, 2.44, 0.14);
    box(right, cream, x, 2.15, 0.16, 1.8, 2.26, 0.05);
    ball(right, 0xe98543, x - 0.26, 2.55, 0.2, 0.38, 0.38, 0.03);
    box(right, 0x548777, x, 1.68, 0.21, 1.52, 0.72, 0.04);
    box(right, 0x295e57, x, 1.49, 0.24, 1.52, 0.34, 0.04);
  }
  // Duvar lambaları: hava kararınca yanar.
  const lamps: THREE.PointLight[] = [];
  const bulbs: THREE.MeshStandardMaterial[] = [];
  function sconce(wall: THREE.Group, x: number) {
    box(wall, dark, x, 2.5, 0.1, 0.22, 0.62, 0.12);
    box(wall, dark, x, 2.9, 0.32, 0.09, 0.09, 0.44);
    const material = new THREE.MeshStandardMaterial({
      color: 0xfff3dc,
      emissive: 0xffb85c,
      emissiveIntensity: 0,
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 14), material);
    bulb.position.set(x, 2.72, 0.52);
    wall.add(bulb);
    const lamp = new THREE.PointLight(0xffc27a, 0, 20, 1.4);
    lamp.position.set(x, 2.7, 1.5);
    wall.add(lamp);
    lamps.push(lamp);
    bulbs.push(material);
  }
  sconce(left, -8.6);
  sconce(right, 2.1);
  sconce(right, 11.2);

  // Halı yürünebilir. Işın testi tüm zeminde aynı matematiksel düzlemi kullanır.
  box(scene, 0xb5805d, 8, 0.012, 8, 7, 0.018, 6).castShadow = false;
  box(scene, 0xffdfa8, 8, 0.025, 8, 6.76, 0.012, 5.76).castShadow = false;
  for (const x of [5, 11])
    for (const dx of [-0.1, 0.1])
      box(scene, 0xcf754f, x + dx, 0.034, 8, 0.08, 0.007, 5.74).castShadow =
        false;
  lines.position.y = 0.045;

  const dayAmbient = new THREE.Color(0xfff6ec),
    nightAmbient = new THREE.Color(0x7186c4);
  const dayLight = new THREE.Color(0xfff1d9),
    duskLight = new THREE.Color(0xff9a4d),
    moonLight = new THREE.Color(0xa9bcff);
  const dayPane = new THREE.Color(0x9fdced),
    nightPane = new THREE.Color(0x1c2a52);
  const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

  // Saate göre ışığı ayarlar ve gece oranını döndürür.
  function update(clock: number) {
    const { angle, height, night } = daylight(clock);
    if (height > 0) {
      light.position.set(8 + 26 * Math.cos(angle), 2 + 24 * Math.sin(angle), 22);
      light.color.copy(duskLight).lerp(dayLight, clamp01(height * 2.4));
      light.intensity = 2.05 * clamp01(height * 1.7);
    } else {
      // Güneş ufukta sönerken ay devreye girer; ikisi de aynı anda yanmaz.
      light.position.set(22, 24, 26);
      light.color.copy(moonLight);
      light.intensity = 0.6 * clamp01(-height / 0.3);
    }
    ambient.intensity = 1.65 - 1.05 * night;
    ambient.color.copy(dayAmbient).lerp(nightAmbient, night);
    const glow = clamp01((night - 0.4) / 0.4);
    for (const lamp of lamps) lamp.intensity = LAMP * glow;
    for (const bulb of bulbs) bulb.emissiveIntensity = 1.8 * glow;
    pane?.material.color.copy(dayPane).lerp(nightPane, night);
    return night;
  }

  return { left, right, update };
}