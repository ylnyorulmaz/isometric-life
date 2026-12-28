import { inside } from "./garden.ts";
import { wallScale, type WallMode } from "./visibility.ts";
import * as THREE from "three";
import { MAX_LOT } from "./catalog.ts";
import { box, group, shape } from "./shapes.ts";
import { daylight } from "./time.ts";
import type { WorldState } from "./world.ts";
import { floorSwatches, swatchColor, wallSwatches } from "./materials.ts";
import { openingAt } from "./structure.ts";
import { isPerimeterEdge, parseEdge, type Edge } from "./edges.ts";

// How close a Sude comes before a door opens, and how far it swings.
export const DOOR_REACH = 1.15;
export const DOOR_OPEN = 1.45;
export function worldScene(scene: THREE.Scene, world: WorldState) {
  let cx = world.lotW / 2;
  let cz = world.lotD / 2;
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

  let tileCapacity = MAX_LOT * MAX_LOT;
  let tiles = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 0.08, 1),
    new THREE.MeshStandardMaterial(),
    tileCapacity,
  );
  tiles.receiveShadow = true;
  scene.add(tiles);

  let lines = new THREE.GridHelper(
    Math.max(world.lotW, world.lotD),
    Math.max(world.lotW, world.lotD),
    0x865330,
    0x865330,
  );
  lines.position.set(cx, 0.009, cz);
  lines.material.transparent = true;
  lines.material.opacity = 0.16;
  scene.add(lines);

  const gable = new THREE.ShapeGeometry(
    new THREE.Shape([
      new THREE.Vector2(-1, 0),
      new THREE.Vector2(1, 0),
      new THREE.Vector2(0, 1),
    ]),
  );
  const buildRoot = group(scene);
  const doors: {
    hinge: THREE.Group;
    x: number;
    z: number;
    vertical: boolean;
    side: number;
  }[] = [];
  const roofRoot = group(scene);
  roofRoot.name = "roof";
  buildRoot.name = "structure";
  const fenceRoot = group(scene);
  const edgeGhost = group(scene);
  edgeGhost.visible = false;
  scene.add(edgeGhost);

  const dayAmbient = new THREE.Color(0xfff6ec),
    nightAmbient = new THREE.Color(0x7186c4);
  const dayLight = new THREE.Color(0xfff1d9),
    duskLight = new THREE.Color(0xff9a4d),
    moonLight = new THREE.Color(0xa9bcff);
  const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

  function defaultFloor(x: number, z: number) {
    if (world.garden && !inside(world.garden, x, z))
      return [0x99bc70, 0xa1bf76, 0x9fbe73, 0xa6c67c][
        (x * 5 + z * 3 + x * z) % 4
      ];
    const palette = [0xeec597, 0xeac091, 0xe9ba89, 0xf0c99d];
    return palette[(x * 7 + z * 3 + x * z) % 4];
  }

  function resizeGridHelper() {
    scene.remove(lines);
    lines.geometry.dispose();
    lines.material.dispose();
    lines = new THREE.GridHelper(
      Math.max(world.lotW, world.lotD),
      Math.max(world.lotW, world.lotD),
      0x865330,
      0x865330,
    );
    lines.material.transparent = true;
    lines.material.opacity = 0.16;
    lines.position.set(cx, 0.045, cz);
    lines.scale.set(
      world.lotW / Math.max(world.lotW, world.lotD),
      1,
      world.lotD / Math.max(world.lotW, world.lotD),
    );
    scene.add(lines);
  }

  function paintFloors() {
    const need = world.lotW * world.lotD;
    if (need > tileCapacity) {
      scene.remove(tiles);
      tiles.geometry.dispose();
      (tiles.material as THREE.Material).dispose();
      tileCapacity = MAX_LOT * MAX_LOT;
      tiles = new THREE.InstancedMesh(
        new THREE.BoxGeometry(1, 0.08, 1),
        new THREE.MeshStandardMaterial(),
        tileCapacity,
      );
      tiles.receiveShadow = true;
      scene.add(tiles);
    }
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
    tiles.count = need;
    tiles.computeBoundingSphere();
    tiles.instanceMatrix.needsUpdate = true;
    if (tiles.instanceColor) tiles.instanceColor.needsUpdate = true;
    resizeGridHelper();
  }

  let mode: WallMode = "cut",
    quarter = 0,
    focusX = cx,
    focusZ = cz;
  roofRoot.visible = false;
  function setView(
    next: WallMode,
    q: number,
    preview: boolean,
    x: number,
    z: number,
  ) {
    mode = next;
    quarter = q;
    focusX = x;
    focusZ = z;
    roofRoot.visible = preview;
    for (const part of buildRoot.children) {
      const vertical = part.userData.vertical;
      const offset = vertical ? part.position.x - x : part.position.z - z;
      part.scale.y = wallScale(
        preview ? "up" : mode,
        vertical ? "v" : "h",
        offset,
        q,
      );
    }
  }
  // Opens each door away from whoever comes close and closes it behind them.
  function swingDoors(points: { x: number; z: number }[], seconds: number) {
    let moved = false;
    const ease = Math.min(1, seconds * 7);
    for (const door of doors) {
      let near: { x: number; z: number } | undefined,
        best = DOOR_REACH;
      for (const p of points) {
        const d = Math.hypot(p.x - door.x, p.z - door.z);
        if (d < best) {
          best = d;
          near = p;
        }
      }
      const angle = door.hinge.rotation.y;
      if (near && Math.abs(angle) < 0.05) {
        const off = door.vertical ? near.x - door.x : near.z - door.z;
        door.side = off >= 0 ? 1 : -1;
      }
      const goal = near ? door.side * DOOR_OPEN : 0;
      const next = angle + (goal - angle) * ease;
      if (Math.abs(next - angle) < 1e-4) continue;
      door.hinge.rotation.y = Math.abs(next - goal) < 1e-3 ? goal : next;
      moved = true;
    }
    return moved;
  }
  function edgeMesh(edge: Edge) {
    const p = parseEdge(edge);
    if (!p) return;
    const vertical = p.kind === "v",
      opening = openingAt(world.structure.openings, edge);
    const wall = group(
      buildRoot,
      p.x + (vertical ? 1 : 0.5),
      0,
      p.z + (vertical ? 0.5 : 1),
    );
    wall.userData.vertical = vertical;
    if (vertical) wall.rotation.y = Math.PI / 2;
    const color = swatchColor(
      wallSwatches,
      world.wallColors[edge],
      isPerimeterEdge(edge, world.lotW, world.lotD) || world.garden
        ? 0x99bdaa
        : 0xd7e2da,
    );
    if (opening?.kind === "door") {
      // The leaf turns on a hinge at one jamb when someone walks through.
      const hinge = group(wall, -0.455, 0, 0);
      box(hinge, 0x915736, 0.455, 1.06, 0, 0.91, 2.12, 0.12);
      box(hinge, 0xe6b365, 0.745, 1, 0, 0.12, 0.12, 0.2);
      doors.push({
        hinge,
        x: wall.position.x,
        z: wall.position.z,
        vertical,
        side: 1,
      });
    } else if (opening?.kind === "window") {
      box(wall, color, 0, 0.41, 0, 1, 0.82, 0.14);
      box(wall, color, 0, 2.04, 0, 1, 0.32, 0.14);
      box(wall, 0x9fdced, 0, 1.35, 0, 1, 1.06, 0.06);
      for (const x of [-0.47, 0, 0.47])
        box(wall, 0xffefd2, x, 1.35, 0, 0.06, 1.1, 0.14);
      box(wall, 0xffefd2, 0, 0.82, 0, 1, 0.08, 0.25);
    } else box(wall, color, 0, 1.1, 0, 1, 2.2, 0.14);
    box(wall, 0xffefd2, 0, 2.2, 0, 1, 0.08, 0.17);
  }
  function rebuildStructure() {
    buildRoot.clear();
    doors.length = 0;
    for (const edge of world.structure.edges) {
      if (world.garden && isPerimeterEdge(edge, world.lotW, world.lotD))
        continue;
      const parsed = parseEdge(edge);
      if (!parsed) continue;
      const opening = openingAt(world.structure.openings, edge);
      if (opening?.kind === "door") continue;
      edgeMesh(edge);
    }
    for (const opening of world.structure.openings) {
      if (opening.kind === "door") edgeMesh(opening.edge);
    }
  }

  function rebuildRoof() {
    roofRoot.clear();
    if (world.roof === "none") return;
    const { x, z, w, d } = world.garden ?? {
      x: 0,
      z: 0,
      w: world.lotW,
      d: world.lotD,
    };
    if (!w) return;
    const cx = x + w / 2,
      cz = z + d / 2;
    if (world.roof === "flat") {
      box(roofRoot, 0x8a5f52, cx, 2.35, cz, w + 0.4, 0.2, d + 0.4);
      return;
    }
    const run = d / 2 + 0.27,
      rise = run * 0.32;
    for (const side of [-1, 1]) {
      shape(
        roofRoot,
        gable,
        0x99bdaa,
        cx + (side * w) / 2,
        2.2,
        cz,
        run,
        rise + 0.15,
        1,
      ).rotation.y = (side * Math.PI) / 2;
      box(
        roofRoot,
        0xa15e46,
        cx,
        2.35 + rise / 2,
        cz + (side * run) / 2,
        w + 0.6,
        0.19,
        Math.hypot(run, rise) + 0.08,
      ).rotation.x = side * Math.atan2(rise, run);
    }
  }

  function rebuildFence() {
    fenceRoot.clear();
    const { lotW: w, lotD: d } = world;
    box(fenceRoot, 0x996949, w / 2, -0.21, d / 2, w, 0.33, d);
    box(fenceRoot, 0x73797b, w / 2, -0.28, d + 1.8, w, 0.28, 3.6);
    for (let x = 0; x < w; x++)
      box(fenceRoot, 0xead9bd, x + 0.5, -0.1, d + 0.42, 0.982, 0.2, 0.84);
    for (let x = 1; x < w; x += 3)
      box(fenceRoot, 0xffedcb, x, -0.13, d + 2.2, 1.46, 0.018, 0.09);
    if (!world.fence) return;
    const h = 0.75;
    for (let x = 0; x < world.lotW; x++) {
      box(fenceRoot, 0x9a7355, x + 0.5, h / 2, -0.15, 0.08, h, 0.08);
      if (world.floors[x + "," + (d - 1)] === "tas") continue;
      box(
        fenceRoot,
        0x9a7355,
        x + 0.5,
        h / 2,
        world.lotD + 0.15,
        0.08,
        h,
        0.08,
      );
    }
    for (let z = 0; z < world.lotD; z++) {
      box(fenceRoot, 0x9a7355, -0.15, h / 2, z + 0.5, 0.08, h, 0.08);
      box(
        fenceRoot,
        0x9a7355,
        world.lotW + 0.15,
        h / 2,
        z + 0.5,
        0.08,
        h,
        0.08,
      );
    }
  }

  paintFloors();
  rebuildStructure();
  rebuildRoof();
  rebuildFence();
  setView(mode, quarter, false, cx, cz);

  function sync() {
    cx = world.lotW / 2;
    cz = world.lotD / 2;
    light.target.position.set(cx, 0, cz);
    paintFloors();
    rebuildStructure();
    rebuildRoof();
    rebuildFence();
    setView(mode, quarter, roofRoot.visible, focusX, focusZ);
  }

  function showEdgePreview(edge: Edge | undefined, ok: boolean) {
    edgeGhost.clear();
    if (!edge || !parseEdge(edge)) {
      edgeGhost.visible = false;
      return;
    }
    const p = parseEdge(edge)!;
    const color = ok ? 0x00ad58 : 0xb4482f;
    if (p.kind === "h")
      box(edgeGhost, color, p.x + 0.5, 0.05, p.z + 1, 1.02, 0.02, 0.1);
    else box(edgeGhost, color, p.x + 1, 0.05, p.z + 0.5, 0.1, 0.02, 1.02);
    edgeGhost.visible = true;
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

  // Tops of the outer walls that are currently drawn at full height. The roof
  // itself is only shown while choosing one in build mode.
  function roofline() {
    const r = world.garden;
    if (!r?.w) return [];
    return buildRoot.children
      .filter(({ position: p, scale, userData }) =>
        scale.y !== 1
          ? false
          : userData.vertical
            ? (p.x === r.x || p.x === r.x + r.w) && inside(r, r.x, p.z)
            : (p.z === r.z || p.z === r.z + r.d) && inside(r, p.x, r.z),
      )
      .map(({ position: p }) => ({ x: p.x, y: 2.24, z: p.z }));
  }

  return {
    roofline,
    setView,
    update,
    sync,
    center: { x: cx, z: cz },
    showEdgePreview,
    swingDoors,
  };
}
