// The camera can center once on a Sude, and follow mode keeps doing it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { OrthographicCamera } from "three";
import { controls } from "../src/camera.ts";

function setup(t) {
  const follow = new EventTarget();
  follow.setAttribute = () => {};
  const props = {
    window: new EventTarget(),
    document: {
      querySelector: (s) => (s === "#follow" ? follow : null),
      querySelectorAll: () => [],
    },
    innerWidth: 820,
    innerHeight: 1180,
    devicePixelRatio: 2,
  };
  for (const [key, value] of Object.entries(props)) {
    const before = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => {
      if (before) Object.defineProperty(globalThis, key, before);
      else delete globalThis[key];
    });
  }
  const canvas = new EventTarget();
  canvas.setPointerCapture = () => {};
  const camera = new OrthographicCamera();
  const cam = controls(
    { domElement: canvas, setSize() {}, setPixelRatio() {} },
    camera,
    () => {},
    () => {},
  );
  cam.setParcelCenter(24, 24);
  return { cam, camera, follow };
}

test("focus centers the camera on a Sude and clears any pan", (t) => {
  const { cam, camera } = setup(t);
  cam.restore({ ox: 40, oy: -20 });
  cam.focus(5.5, 7.5);
  assert.equal(cam.state().ox, 0);
  assert.equal(cam.state().oy, 0);
  assert.ok(Math.abs(camera.position.x - (5.5 + 24)) < 1e-9);
  assert.ok(Math.abs(camera.position.z - (7.5 + 24)) < 1e-9);
});

test("follow mode keeps tracking, focus alone does not", (t) => {
  const { cam, camera, follow } = setup(t);
  cam.focus(5.5, 7.5);
  cam.track(9.5, 3.5);
  assert.ok(Math.abs(camera.position.x - (5.5 + 24)) < 1e-9, "no follow yet");
  follow.onclick();
  cam.track(9.5, 3.5);
  assert.ok(Math.abs(camera.position.x - (9.5 + 24)) < 1e-9);
  assert.ok(Math.abs(camera.position.z - (3.5 + 24)) < 1e-9);
});

test("focus does nothing while building", (t) => {
  const { cam, camera } = setup(t);
  cam.setEditing(true);
  const before = camera.position.clone();
  cam.focus(2.5, 2.5);
  assert.ok(camera.position.equals(before));
});

test("explicit resident focus gently zooms, never shrinks existing zoom", (t) => {
  const { cam } = setup(t);
  cam.focus(4, 5, true);
  assert.equal(cam.state().zoom, 1.35);
  cam.restore({zoom: 2});
  cam.focus(4, 5, true);
  assert.equal(cam.state().zoom, 2);
});
