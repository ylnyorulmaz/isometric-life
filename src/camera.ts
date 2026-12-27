import * as THREE from "three";
import type { CameraState } from "./state.ts";
type Point = { x: number; y: number };
const clamp = THREE.MathUtils.clamp;
const finite = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

export function controls(
  renderer: THREE.WebGLRenderer,
  camera: THREE.OrthographicCamera,
  walls: { left: THREE.Group; right: THREE.Group },
  tap: (e: PointerEvent) => void,
  hide: () => void,
) {
  const canvas = renderer.domElement;
  const center = new THREE.Vector3(8, 1.65, 8);
  let lotCx = 8;
  let lotCz = 8;
  let zoom = 1,
    quarter = 0,
    scale = 1,
    ox = 0,
    oy = 0,
    midY = 0;
  function update() {
    hide();
    const w = innerWidth,
      h = innerHeight,
      unit = scale * zoom;
    // Keep the room center within a reachable distance at every zoom.
    ox = clamp(
      ox,
      -Math.min(10 * unit, w * 0.34 + 9 * scale * (zoom - 1)),
      Math.min(10 * unit, w * 0.34 + 9 * scale * (zoom - 1)),
    );
    oy = clamp(
      oy,
      -Math.min(6 * unit, h * 0.3 + 5 * scale * (zoom - 1)),
      Math.min(6 * unit, h * 0.3 + 5 * scale * (zoom - 1)),
    );
    // Projected floor is a diamond. Clamp both axes together at the corners.
    const radius = Math.abs(ox) / (11 * unit) + Math.abs(oy) / (6.4 * unit);
    if (radius > 1) {
      ox /= radius;
      oy /= radius;
    }
    camera.left = (-w / 2 - ox) / unit;
    camera.right = camera.left + w / unit;
    camera.top = (midY + oy) / unit;
    camera.bottom = camera.top - h / unit;
    const x = [1, 1, -1, -1][quarter],
      z = [1, -1, -1, 1][quarter];
    camera.position.set(lotCx + 24 * x, 1.65 + 24, lotCz + 24 * z);
    camera.lookAt(center);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    walls.left.visible = x > 0;
    walls.right.visible = z > 0;
  }
  function resize() {
    const w = innerWidth,
      h = innerHeight;
    const bottom = w <= 650 ? 126 : 76;
    const top = w <= 740 && h >= 580 ? 212 : 94;
    midY = (h + top - bottom) / 2;
    const next = Math.min(w / 24.5, Math.max(h * 0.4, h - top - bottom) / 16.5);
    ox *= next / scale;
    oy *= next / scale;
    scale = next;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w, h);
    update();
  }
  // Reproject around the mouse or the moving midpoint of two fingers.
  function change(factor: number, from: Point, to = from) {
    const next = clamp(zoom * factor, 0.75, 4);
    ox = to.x - innerWidth / 2 - ((from.x - innerWidth / 2 - ox) * next) / zoom;
    oy = to.y - midY - ((from.y - midY - oy) * next) / zoom;
    zoom = next;
    update();
  }
  function command(id: string) {
    if (id === "reset") {
      ox = oy = quarter = 0;
      zoom = 1;
    } else if (id === "cw" || id === "ccw")
      quarter = (quarter + (id === "cw" ? 1 : 3)) % 4;
    else
      return change(id === "in" ? 1.25 : 0.8, { x: innerWidth / 2, y: midY });
    update();
  }
  document
    .querySelectorAll<HTMLButtonElement>("nav button")
    .forEach((b) => (b.onclick = () => command(b.id)));
  window.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    // Yazı alanları ve açık diyaloglar kısayolları yutmasın.
    const target = e.target as HTMLElement | null;
    if (
      target?.isContentEditable ||
      /^(INPUT|TEXTAREA|SELECT)$/.test(target?.tagName ?? "") ||
      document.querySelector("dialog[open]")
    )
      return;
    const keys: Record<string, string> = {
      q: "ccw",
      e: "cw",
      home: "reset",
      "+": "in",
      "=": "in",
      "-": "out",
    };
    const id = keys[e.key.toLowerCase()];
    if (id) {
      e.preventDefault();
      command(id);
    }
  });
  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      change(
        Math.exp(-clamp(e.deltaY * (e.deltaMode ? 16 : 1), -180, 180) * 0.002),
        { x: e.clientX, y: e.clientY },
      );
    },
    { passive: false },
  );
  const pointers = new Map<number, Point>();
  let dragged = false,
    origin: Point = { x: 0, y: 0 };
  const point = (e: PointerEvent) => ({ x: e.clientX, y: e.clientY });
  const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
  function gesture() {
    const [a, b] = pointers.values();
    return b
      ? {
          mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
          span: Math.max(1, dist(a, b)),
        }
      : { mid: a, span: 1 };
  }
  canvas.onpointerdown = (e) => {
    if (e.button !== 0 || pointers.size >= 2) return;
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, point(e));
    origin = point(e);
    dragged = pointers.size > 1;
    hide();
  };
  canvas.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId)) return;
    if (!dragged && dist(point(e), origin) < 6) return;
    dragged = true;
    const prev = gesture();
    pointers.set(e.pointerId, point(e));
    const next = gesture();
    change(next.span / prev.span, prev.mid, next.mid);
  });
  canvas.onpointerup = (e) => {
    if (!pointers.delete(e.pointerId)) return;
    if (!dragged && dist(point(e), origin) < 6) tap(e);
  };
  canvas.onlostpointercapture = canvas.onpointercancel = (e) => {
    pointers.delete(e.pointerId);
    dragged = true;
  };
  window.addEventListener("resize", resize);
  resize();

  function setParcelCenter(lotW: number, lotD: number) {
    lotCx = lotW / 2;
    lotCz = lotD / 2;
    center.set(lotCx, 1.65, lotCz);
    const span = Math.max(lotW, lotD);
    const unit = scale * zoom;
    const pan = Math.min(10 * unit, 4 + span * 0.45 * unit);
    ox = clamp(ox, -pan, pan);
    oy = clamp(oy, -pan * 0.6, pan * 0.6);
    update();
  }

  return {
    setParcelCenter,
    state: (): CameraState => ({ zoom, quarter, ox, oy }),
    // Kayıttan gelen kamera değerlerini güvenli aralığa indirger.
    restore(saved: Partial<CameraState> | undefined) {
      if (!saved) return;
      if (finite(saved.zoom)) zoom = clamp(saved.zoom, 0.75, 4);
      if (finite(saved.quarter))
        quarter = ((Math.round(saved.quarter) % 4) + 4) % 4;
      if (finite(saved.ox)) ox = saved.ox;
      if (finite(saved.oy)) oy = saved.oy;
      update();
    },
  };
}