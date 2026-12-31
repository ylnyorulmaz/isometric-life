import * as THREE from "three";
import type { Social } from "./social.ts";

// Four shared textures. A pair only owns its sprite, never the texture.
const materials = new Map<Social, THREE.SpriteMaterial>();
export function socialBubble(kind: Social) {
  let material = materials.get(kind);
  if (!material) {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 104;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#fffaf0";
    ctx.strokeStyle = "#674328";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(3, 3, 122, 80, 38);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(46, 79);
    ctx.lineTo(56, 101);
    ctx.lineTo(78, 79);
    ctx.fill();
    ctx.fillStyle =
      kind === "hug" ? "#de4352" : kind === "argue" ? "#b4482f" : "#214d41";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 58px sans-serif";
    if (kind === "hug") {
      ctx.beginPath();
      ctx.moveTo(64, 72);
      ctx.bezierCurveTo(-12, 21, 49, 2, 64, 27);
      ctx.bezierCurveTo(79, 2, 140, 21, 64, 72);
      ctx.fill();
    } else if (kind === "talk" || kind === "share") {
      for (const x of [34, 64, 94]) {
        ctx.beginPath();
        ctx.arc(x, 43, 9, 0, Math.PI * 2);
        ctx.fill();
      }
    } else ctx.fillText(kind === "argue" ? "!?" : kind === "praise" ? "★" : "Ha!", 64, 46);
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    material = new THREE.SpriteMaterial({
      map,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    materials.set(kind, material);
  }
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(1.37, 1.11, 1);
  sprite.renderOrder = 11;
  sprite.visible = false;
  return sprite;
}
