import { initialNeeds, apply, decay, effect } from "./needs";
import { needsPanel } from "./hud";
import * as THREE from "three";
import { gridFor, pathTo, shuffleLayout } from "./navigation";
import { room } from "./room";
import { pose, resetPose } from "./poses";
import { character } from "./actor";
import { furnish, type Item, type Cell } from "./items";
import { N } from "./catalog";
import { controls } from "./camera";
const hint = document.querySelector<HTMLElement>("#hint")!,
  shuffle = document.querySelector<HTMLButtonElement>("#shuffle")!;
const status = document.querySelector<HTMLElement>("#status")!;
const instruction = "Zemine tıkla · Sürükleyerek kaydır";
async function start() {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-12, 12, 12, -12, 0.1, 100);
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  } catch {
    hint.textContent = "Bu sahne için WebGL desteği gerekiyor.";
    return;
  }
  document.body.append(renderer.domElement);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const walls = room(scene, N);
  const items = await furnish(scene);
  const rig = character(scene);
  const { actor, body, legs, arms } = rig;
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const ray = new THREE.Raycaster(),
    point = new THREE.Vector3();
  function ring(color: number) {
    const mesh = new THREE.Mesh(
      new THREE.RingGeometry(0.32, 0.46, 40),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }),
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.visible = false;
    scene.add(mesh);
    return mesh;
  }
  const target = ring(0x00ad58),
    hover = ring(0xffffff);
  let grid = gridFor(items),
    route: Cell[] = [],
    cell: Cell = [0, 0],
    phase = 0,
    timer: number;
  function notice(message: string) {
    clearTimeout(timer);
    hint.textContent = message;
    timer = setTimeout(() => (hint.textContent = instruction), 1700);
  }
  function pick(event: { clientX: number; clientY: number }): Cell | undefined {
    ray.setFromCamera(
      new THREE.Vector2(
        (event.clientX / innerWidth) * 2 - 1,
        1 - (event.clientY / innerHeight) * 2,
      ),
      camera,
    );
    if (!ray.ray.intersectPlane(plane, point)) return;
    const x = Math.floor(point.x),
      z = Math.floor(point.z);
    if (grid.isInside(x, z)) return [x, z];
  }
  let dirty = true;
  const canvas = renderer.domElement;
  canvas.onpointermove = (e) => {
    if (e.buttons || e.pointerType !== "mouse") return;
    dirty = true;
    const c = pick(e);
    hover.visible = !!c && grid.isWalkableAt(...c) && e.pointerType === "mouse";
    if (c && hover.visible) hover.position.set(c[0] + 0.5, 0.055, c[1] + 0.5);
  };
  const invalidate = () => {
    hover.visible = false;
    dirty = true;
  };
  canvas.onpointerleave = invalidate;

  // Furniture actions use the closest reachable free edge of the footprint.
  let pending: { item: Item; index: number; remaining: number } | undefined;
  const actions = document.querySelector<HTMLElement>("#actions")!;
  const progress = document.querySelector<HTMLProgressElement>("#progress")!;
  const cancel = document.querySelector<HTMLButtonElement>("#cancel")!;
  function clearAction() {
    pending = undefined;
    resetPose(rig);
    dirty = true;
    actions.hidden = progress.hidden = cancel.hidden = true;
    status.textContent = "";
  }
  function stop() {
    clearAction();
    route = route.slice(0, 1);
    target.visible = false;
    notice("İptal edildi.");
  }
  cancel.onclick = stop;
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !cancel.hidden) stop();
  });
  const needs = initialNeeds();
  const update = needsPanel((key) => {
    const options = items.flatMap((item) =>
      item.data.interactions.map((action, index) => ({
        item,
        index,
        gain: effect(action, key),
      })),
    );
    const best = options.sort((a, b) => b.gain - a.gain)[0];
    if (!best || best.gain <= 0) return notice("Uygun eşya yok.");
    useItem(best.item, best.index);
  });
  update(needs);
  function move(goal: Cell) {
    const from = route[0] || cell;
    const path = pathTo(grid, from, goal);
    if (!path.length) return false;
    route = route.length ? path : path.slice(1);
    target.position.set(goal[0] + 0.5, 0.065, goal[1] + 0.5);
    dirty = true;
    target.visible = true;
    hover.visible = false;
    return true;
  }
  function tap(event: PointerEvent) {
    const goal = pick(event);
    const hits = ray.intersectObjects(
      items.map((i) => i.model),
      true,
    );
    let node: THREE.Object3D | null = hits[0]?.object;
    while (node && node.parent !== scene) node = node.parent;
    const item =
      items.find((i) => i.model === node) ??
      (goal &&
        items.find(
          (i) =>
            goal[0] >= i.x &&
            goal[0] < i.x + i.w &&
            goal[1] >= i.z &&
            goal[1] < i.z + i.d,
        ));
    if (!item) {
      if (!goal) return;
      if (!move(goal)) return notice("Bu kareye yol yok.");
      clearAction();
      return;
    }
    if (item.data.interactions.length <= 1) return useItem(item, 0);
    clearAction();
    route = route.slice(0, 1);
    target.visible = false;
    actions.replaceChildren();
    actions.hidden = cancel.hidden = false;
    status.textContent = item.data.name;
    item.data.interactions.forEach((action, index) => {
      const choice = document.createElement("button");
      choice.textContent = action.action + " · " + action.duration + " sn";
      choice.onclick = () => useItem(item, index);
      actions.append(choice);
    });
  }
  function useItem(item: Item, index: number) {
    if (!item.data.interactions.length) return notice(item.data.name);
    const { x, z, w, d } = item;
    const edges: Cell[] = [];
    for (let a = x; a < x + w; a++) edges.push([a, z - 1], [a, z + d]);
    for (let b = z; b < z + d; b++) edges.push([x - 1, b], [x + w, b]);
    const [cx, cz] = route[0] || cell;
    // Prefer the appliance front, keeping the other edges as fallbacks.
    const dist = ([a, b]: Cell) => {
      const front = item.data.model === "fridge" ? a === x + w : b === z + d;
      return Math.hypot(a - cx, b - cz) + (front ? 0 : 2 * N);
    };
    if (
      !edges
        .sort((a, b) => dist(a) - dist(b))
        .some((p) => grid.isWalkableAt(...p) && move(p))
    )
      return notice("Yol yok.");
    const action = item.data.interactions[index];
    clearAction();
    cancel.hidden = false;
    progress.max = action.duration;
    progress.value = 0;
    pending = { item, index, remaining: action.duration };
    status.textContent =
      item.data.name + " · " + action.action + (route.length ? " …" : "");
  }
  function interact(dt: number) {
    if (!pending || route.length) return;
    pending.remaining -= dt;
    if (pending.remaining > 0) {
      const action = pending.item.data.interactions[pending.index];
      progress.hidden = false;
      target.visible = false;
      progress.value = action.duration - pending.remaining;
      pose(
        rig,
        pending.item,
        action.animation,
        progress.value,
        pending.remaining,
      );
      dirty = true;
      const text =
        pending.item.data.interactions[pending.index].action +
        " · " +
        Math.ceil(pending.remaining) +
        " sn";
      if (status.textContent !== text) status.textContent = text;
      return;
    }
    const action = pending.item.data.interactions[pending.index];
    apply(needs, action);
    update(needs);
    clearAction();
    status.textContent = "✓ " + action.action;
  }
  controls(renderer, camera, walls, tap, invalidate);
  // Arada en az bir hücre bırakarak geçitleri açık tut.
  shuffle.onclick = () => {
    const next = shuffleLayout(items, [cell, route[0]].filter(Boolean));
    if (!next) return notice("Yeni düzen için tekrar dene.");
    next.forEach((p, i) => {
      Object.assign(items[i], p);
      items[i].model.position.set(p.x + p.w / 2, 0, p.z + p.d / 2);
    });
    grid = gridFor(items);
    clearAction();
    route = route.slice(0, 1);
    dirty = true;
    target.visible = hover.visible = false;
    notice("Mobilyalar taşındı.");
  };
  function walk(dt: number) {
    if (route.length) {
      const [x, z] = route[0],
        dx = x + 0.5 - actor.position.x,
        dz = z + 0.5 - actor.position.z;
      const distance = Math.hypot(dx, dz),
        step = Math.min(distance, dt * 4);
      const angle = Math.atan2(dx, dz) - actor.rotation.y;
      actor.rotation.y +=
        Math.atan2(Math.sin(angle), Math.cos(angle)) * (1 - Math.exp(-19 * dt));
      if (step >= distance) {
        actor.position.set(x + 0.5, 0.05, z + 0.5);
        cell = route.shift()!;
      } else {
        actor.position.x += (step * dx) / distance;
        actor.position.z += (step * dz) / distance;
      }
      phase += step * 4.2;
    }
    const swing = route.length ? Math.sin(phase) * 0.55 : 0;
    legs[0].rotation.x = arms[1].rotation.x = swing;
    legs[1].rotation.x = arms[0].rotation.x = -swing;
    body.position.y = Math.abs(swing) * 0.11;
  }
  hint.textContent = instruction;
  shuffle.disabled = false;
  let last = performance.now();
  document.addEventListener("visibilitychange", () => {
    last = performance.now();
  });
  let elapsed = 0;
  function frame(now: number) {
    const moving = route.length > 0;
    if (document.hidden) {
      last = now;
      requestAnimationFrame(frame);
      return;
    }
    const seconds = Math.max(0, (now - last) / 1000);
    const dt = Math.min(0.05, seconds);
    elapsed += seconds;
    decay(needs, seconds);
    walk(dt);
    if (!moving) interact(seconds);
    if (elapsed >= 0.2) {
      update(needs);
      elapsed = 0;
    }
    last = now;
    if (moving || dirty) {
      target.scale.setScalar(
        route.length ? 0.94 + 0.07 * Math.sin(now * 0.006) : 1,
      );
      renderer.render(scene, camera);
      dirty = false;
    }
    requestAnimationFrame(frame);
  }
  frame(last);
}
start().catch((error) => {
  console.error(error);
  hint.textContent = "Oda yüklenemedi.";
});
