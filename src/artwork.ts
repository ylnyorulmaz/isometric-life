import * as THREE from "three";
import type { Item } from "./items.ts";
import { seedOf, type Work } from "./works.ts";

// The save contains just the seed (work id) and skill at creation.
export function paint(w: Work) {
  const canvas = document.createElement("canvas");
  canvas.width = 480;
  canvas.height = 336;
  canvas.setAttribute("aria-label", w.title);
  const c = canvas.getContext("2d")!;
  let seed = seedOf(w.id);
  const theme = seed % 5;
  const rand = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const colors = ["#234c50", "#e26947", "#f8c765", "#fff2ca", "#759979"];
  const pick = () => colors[Math.floor(rand() * colors.length)];
  function dot(x: number, y: number, r: number, color: string) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, 2 * Math.PI);
    c.fill();
  }
  const sky = c.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(
    0,
    ["#b85c64", "#537799", "#7ab2a9", "#574773", "#f6d5ac"][theme],
  );
  sky.addColorStop(1, "#ffe6a2");
  c.fillStyle = sky;
  c.fillRect(0, 0, 480, 336);
  if (theme === 4) {
    for (let i = 0; i < 8 + w.quality * 4; i++) {
      c.save();
      c.translate(rand() * 480, rand() * 336);
      c.rotate(rand() * Math.PI);
      c.globalAlpha = 0.82;
      c.fillStyle = pick();
      if (i % 2) c.fillRect(-60, -40, 120, 80);
      else dot(0, 0, 25 + rand() * 70, pick());
      c.restore();
    }
  } else if (theme === 2) {
    for (let i = 0; i < 9 + w.quality * 6; i++) {
      const x = rand() * 480,
        y = 45 + rand() * 245,
        r = 8 + rand() * 15;
      c.strokeStyle = colors[0];
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + rand() * 50 - 25, 336);
      c.stroke();
      const color = colors[1 + Math.floor(rand() * 3)];
      for (let j = 0; j < 6; j++)
        dot(
          x + Math.sin((j * Math.PI) / 3) * r,
          y + Math.cos((j * Math.PI) / 3) * r,
          r * 0.75,
          color,
        );
      dot(x, y, r * 0.5, colors[0]);
    }
  } else {
    const x = 80 + rand() * 320;
    dot(x, 80 + rand() * 75, 34 + rand() * 30, "#fff3c3");
    for (let j = 0; j < 2 + w.quality; j++) {
      c.fillStyle =
        "hsl(" +
        (theme === 0 ? 8 : 175 + j * 6) +
        " 32% " +
        (58 - j * 6) +
        "%)";
      c.beginPath();
      c.moveTo(0, 336);
      for (let k = 0; k <= 480; k += 60)
        c.lineTo(k, 130 + j * 23 + rand() * 78);
      c.lineTo(480, 336);
      c.fill();
    }
    if (theme === 3) {
      c.fillStyle = "#386176";
      c.fillRect(0, 220, 480, 116);
      for (let i = 0; i < 25 * w.quality; i++) {
        c.fillStyle = i % 3 ? "#ffd393" : "#d77461";
        c.fillRect(x - 60 + rand() * 100, 220 + rand() * 116, rand() * 45, 2);
      }
    }
  }
  return canvas;
}

const displayed = new Map<
  Item,
  {
    id: string;
    plane: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  }
>();
export function syncArt(items: Item[], works: Work[]) {
  for (const [item, { id, plane }] of displayed) {
    if (
      items.includes(item) &&
      works.some((w) => w.id === id && w.frame === item.uid)
    )
      continue;
    plane.removeFromParent();
    plane.material.map?.dispose();
    plane.geometry.dispose();
    plane.material.dispose();
    displayed.delete(item);
  }
  for (const item of items) {
    if (item.data.id !== "painting" || displayed.has(item)) continue;
    const w = works.find((w) => w.frame === item.uid);
    if (!w) continue;
    const map = new THREE.CanvasTexture(paint(w));
    map.colorSpace = THREE.SRGBColorSpace;
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.76, 0.55),
      new THREE.MeshBasicMaterial({ map }),
    );
    plane.position.set(0, 1.55, -0.34);
    item.model.add(plane);
    displayed.set(item, { id: w.id, plane });
  }
}
