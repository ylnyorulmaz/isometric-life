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