// Karakterin başının üstünde duran isim etiketi.
import * as THREE from "three";

const HEIGHT = 0.4;

export function nameTag(initialName: string) {
  const canvas = document.createElement("canvas");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    }),
  );
  sprite.renderOrder = 10;
  sprite.position.y = 2.66;
  let name = initialName;
  let highlighted = false;
  let drawn = false;

  function draw() {
    const ratio = Math.min(globalThis.devicePixelRatio || 1, 2);
    const context = canvas.getContext("2d")!;
    const font = `600 ${28 * ratio}px system-ui, sans-serif`;
    const text = name || "Sakin";
    context.font = font;
    const width = Math.ceil(context.measureText(text).width + 36 * ratio);
    const height = Math.ceil(46 * ratio);
    canvas.width = width;
    canvas.height = height;
    context.font = font;
    context.textBaseline = "middle";
    context.textAlign = "center";
    context.beginPath();
    context.roundRect(0, 0, width, height, height / 2);
    context.fillStyle = highlighted ? "#214d41" : "#fffdf5";
    context.fill();
    context.fillStyle = highlighted ? "#ffffff" : "#254539";
    context.fillText(text, width / 2, height / 2 + ratio);
    texture.needsUpdate = true;
    sprite.scale.set((width / height) * HEIGHT, HEIGHT, 1);
    drawn = true;
  }

  return {
    sprite,
    update(nextName: string, selected: boolean) {
      if (drawn && nextName === name && selected === highlighted) return;
      name = nextName;
      highlighted = selected;
      draw();
    },
    dispose() {
      texture.dispose();
      sprite.material.dispose();
    },
  };
}
// Süreli bir eylemde başın üstünde sıfıra doğru azalan çubuk ve kalan süre.
const BAR_HEIGHT = 0.3;
export function actionBar() {
  const canvas = document.createElement("canvas");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    }),
  );
  sprite.renderOrder = 11;
  sprite.position.y = 3.06;
  sprite.visible = false;
  let shown = "";
  function draw(fill: number, text: string) {
    const ratio = Math.min(globalThis.devicePixelRatio || 1, 2);
    const width = Math.ceil(132 * ratio),
      height = Math.ceil(34 * ratio);
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d")!;
    const r = height / 2;
    context.beginPath();
    context.roundRect(0, 0, width, height, r);
    context.fillStyle = "rgba(33, 77, 65, 0.88)";
    context.fill();
    const inset = 4 * ratio;
    const inner = width - 2 * inset;
    if (fill > 0) {
      context.save();
      context.beginPath();
      context.roundRect(inset, inset, inner, height - 2 * inset, r - inset);
      context.clip();
      context.fillStyle = "#6fc28f";
      context.fillRect(inset, inset, inner * fill, height - 2 * inset);
      context.restore();
    }
    context.font = `700 ${19 * ratio}px system-ui, sans-serif`;
    context.textBaseline = "middle";
    context.textAlign = "center";
    context.lineWidth = 3 * ratio;
    context.strokeStyle = "rgba(20, 48, 40, 0.9)";
    context.strokeText(text, width / 2, height / 2 + ratio);
    context.fillStyle = "#ffffff";
    context.fillText(text, width / 2, height / 2 + ratio);
    texture.needsUpdate = true;
    sprite.scale.set((width / height) * BAR_HEIGHT, BAR_HEIGHT, 1);
  }
  return {
    sprite,
    /** fill runs from 1 down to 0 as the action ends. */
    show(fill: number, text: string) {
      const f = Math.min(1, Math.max(0, Number.isFinite(fill) ? fill : 0));
      // Redraw only when the picture changes: a 1/100 step or a new label.
      const key = Math.round(f * 100) + "|" + text;
      const changed = !sprite.visible || key !== shown;
      sprite.visible = true;
      if (key !== shown) {
        shown = key;
        draw(f, text);
      }
      return changed;
    },
    hide() {
      const changed = sprite.visible;
      sprite.visible = false;
      return changed;
    },
    dispose() {
      texture.dispose();
      sprite.material.dispose();
    },
  };
}
