// Hover lights one object and leaves shared materials untouched.
import { test } from "node:test";
import assert from "node:assert/strict";
import * as THREE from "three";
import { highlighter } from "../src/highlight.ts";

test("only the pointed object glows and it returns to its own materials", () => {
  const shared = new THREE.MeshStandardMaterial({ color: 0xc5543b });
  const sofa = new THREE.Group(),
    chair = new THREE.Group();
  const a = new THREE.Mesh(new THREE.BoxGeometry(), shared);
  const b = new THREE.Mesh(new THREE.BoxGeometry(), shared);
  sofa.add(a);
  chair.add(b);
  const glow = highlighter();
  assert.equal(glow.set(sofa), true);
  assert.notEqual(a.material, shared);
  assert.ok(a.material.emissive.getHex() > 0);
  assert.equal(b.material, shared);
  assert.equal(shared.emissive.getHex(), 0);
  assert.equal(glow.set(sofa), false);
  glow.set(chair);
  assert.equal(a.material, shared);
  assert.notEqual(b.material, shared);
  glow.set(undefined);
  assert.equal(b.material, shared);
  assert.equal(glow.current, undefined);
});

test("a material swapped elsewhere is respected", () => {
  const first = new THREE.MeshStandardMaterial(),
    second = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(), first);
  const glow = highlighter();
  glow.set(mesh);
  glow.set(undefined);
  mesh.material = second;
  glow.set(mesh);
  assert.equal(mesh.material.color.getHex(), 0x00ff00);
  glow.set(undefined);
  assert.equal(mesh.material, second);
});
