import { test } from "node:test";
import assert from "node:assert/strict";
import { OrthographicCamera, Vector3 } from "three";
import { controls } from "../src/camera.ts";
test("pointer anchoring, gesture suppression, rotation and reset", () => {
  const handlers = {};
  const register = (name, fn) => (handlers[name] = fn);
  globalThis.window = { addEventListener: register };
  globalThis.document = { querySelectorAll: () => [], querySelector: () => null };
  Object.assign(globalThis, {
    innerWidth: 900,
    innerHeight: 700,
    devicePixelRatio: 1,
  });
  const canvas = { setPointerCapture() {}, addEventListener: register };
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  let taps = 0;
  const walls = { left: {}, right: {} };
  controls(
    { domElement: canvas, setPixelRatio() {}, setSize() {} },
    camera,
    walls,
    () => taps++,
    () => {},
  );
  const project = () => new Vector3(5, 0, 6).project(camera);
  const before = project();
  handlers.wheel({
    clientX: 450 * (1 + before.x),
    clientY: 350 * (1 - before.y),
    deltaY: -120,
    preventDefault() {},
  });
  assert.ok(project().distanceTo(before) < 1e-8);
  const key = (key) => handlers.keydown({ key, preventDefault() {} });
  const p = (pointerId, clientX) => ({
    pointerId,
    clientX,
    clientY: 200,
    button: 0,
  });
  canvas.onpointerdown(p(1, 10));
  canvas.onpointerup(p(1, 14));
  canvas.onpointerdown(p(1, 10));
  handlers.pointermove(p(1, 70));
  canvas.onpointerup(p(1, 70));
  canvas.onpointerdown(p(1, 10));
  canvas.onpointerdown(p(2, 50));
  handlers.pointermove(p(2, 100));
  canvas.onpointerup(p(1, 10));
  canvas.onpointerup(p(2, 100));
  assert.equal(taps, 1);
  assert.ok(project().distanceTo(before) > 0.01);
  key("e");
  assert.equal(walls.right.visible, false);
  key("Home");
  assert.ok(project().distanceTo(before) < 1e-8);
  for (let i = 0; i < 4; i++) key("q");
  assert.ok(project().distanceTo(before) < 1e-8);
});
