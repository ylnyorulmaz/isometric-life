import { test } from "node:test";
import assert from "node:assert/strict";
import { OrthographicCamera } from "three";
import { controls } from "../src/camera.ts";
import { attachWallStroke } from "../src/buildsession.ts";
import { structureForLot } from "../src/structure.ts";

function tablet(t, wall = false, erase = false) {
  const props = {
    window: new EventTarget(),
    document: {
      querySelector: (s) =>
        s === "#wall-erase" ? { getAttribute: () => String(erase) } : null,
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
  const world = { structure: structureForLot(24, 24), lotW: 24, lotD: 24 };
  let taps = 0,
    stroke;
  const cam = controls(
    { domElement: canvas, setSize() {}, setPixelRatio() {} },
    new OrthographicCamera(),
    () => taps++,
    () => {},
    () => wall,
  );
  attachWallStroke(canvas, {
    isBuilding: () => wall,
    getTool: () => "wall",
    world,
    refreshWorld() {},
    saveSoon() {},
    pickDetail: (e) => ({ edge: "h:" + Math.floor(e.clientX / 100) + ",5" }),
    getWallStroke: () => stroke,
    setWallStroke: (s) => (stroke = s),
  });
  function send(kind, id, x) {
    const e = Object.assign(new Event("pointer" + kind), {
      pointerId: id,
      isPrimary: id === 1,
      clientX: x,
      clientY: 300,
      pointerType: "touch",
      button: 0,
    });
    canvas.dispatchEvent(e);
    canvas["onpointer" + kind]?.(e);
  }
  return {
    send,
    cam,
    edges: world.structure.edges,
    get taps() {
      return taps;
    },
  };
}
test("a slight wobble taps once, a drag pans and cancellation cannot tap", (t) => {
  const s = tablet(t);
  s.send("down", 1, 200);
  s.send("up", 1, 208);
  assert.equal(s.taps, 1);
  s.send("down", 1, 200);
  s.send("move", 1, 245);
  s.send("up", 1, 200);
  assert.ok(s.cam.state().ox > 0);
  s.send("down", 1, 200);
  s.send("cancel", 1, 200);
  s.send("up", 1, 200);
  assert.equal(s.taps, 1);
});
test("pinching in wall mode zooms without painting or moving a character", (t) => {
  const s = tablet(t, true);
  s.send("down", 1, 200);
  s.send("down", 2, 400);
  s.send("move", 2, 500);
  s.send("up", 2, 500);
  s.send("up", 1, 200);
  assert.equal(s.cam.state().zoom, 1.5);
  assert.equal(s.edges.size, 96);
  assert.equal(s.taps, 0);
  s.send("down", 1, 200);
  s.send("move", 1, 400);
  s.send("up", 1, 400);
  assert.equal(s.edges.size, 99);
});
test("touch eraser removes a row without Alt and never creates an edge", (t) => {
  const s = tablet(t, true, true);
  s.edges.add("h:3,5");
  s.send("down", 1, 200);
  s.send("up", 1, 400);
  s.send("down", 1, 200);
  s.send("up", 1, 200);
  assert.equal(s.edges.size, 96);
});
