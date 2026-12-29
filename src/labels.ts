// Karakterin başının üstünde duran isim etiketi ve eylem çubuğu.
import * as THREE from "three";

// İsim etiketi okunur boyutta: 1440×900'de ~18 px, 1366×768'de ~16 px.
const HEIGHT = 0.56;
const SELECTED_SCALE = 1.06;
const HOVER_SCALE = 1.03;

type Look = "normal" | "selected" | "hovered";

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
  sprite.position.y = 2.72;
  let name = initialName;
  let look: Look = "normal";
  let drawn = false;
  let aspect = 4;
  let currentHeight = HEIGHT;

  function draw() {
    const ratio = Math.min(globalThis.devicePixelRatio || 1, 2);
    const context = canvas.getContext("2d")!;
    const selected = look === "selected";
    const hovered = look === "hovered";
    const font = `700 ${34 * ratio}px system-ui, sans-serif`;
    const text = name || "Sakin";
    context.font = font;
    const width = Math.ceil(context.measureText(text).width + 44 * ratio);
    const height = Math.ceil(52 * ratio);
    canvas.width = width;
    canvas.height = height;
    context.font = font;
    context.textBaseline = "middle";
    context.textAlign = "center";
    context.beginPath();
    context.roundRect(0, 0, width, height, height / 2);
    context.fillStyle = selected ? "#214d41" : hovered ? "#bd5534" : "#fffdf5";
    context.fill();
    if (!selected && !hovered) {
      context.lineWidth = 2 * ratio;
      context.strokeStyle = "rgba(33, 77, 65, 0.28)";
      context.stroke();
    }
    context.fillStyle = selected || hovered ? "#ffffff" : "#254539";
    context.fillText(text, width / 2, height / 2 + ratio);
    texture.needsUpdate = true;
    aspect = width / height;
    currentHeight = HEIGHT * (selected ? SELECTED_SCALE : hovered ? HOVER_SCALE : 1);
    sprite.scale.set(aspect * currentHeight, currentHeight, 1);
    drawn = true;
  }

  return {
    sprite,
    get height() {
      return drawn ? currentHeight : HEIGHT;
    },
    get width() {
      return (drawn ? currentHeight : HEIGHT) * aspect;
    },
    update(nextName: string, selected: boolean, hovered = false) {
      const nextLook: Look = selected ? "selected" : hovered ? "hovered" : "normal";
      if (drawn && nextName === name && nextLook === look) return;
      name = nextName;
      look = nextLook;
      draw();
    },
    // Etiket çakışmasını çözmek için dünya yüksekliğini doğrudan ayarlar.
    setLift(y: number) {
      sprite.position.y = y;
    },
    dispose() {
      texture.dispose();
      sprite.material.dispose();
    },
  };
}

// Süreli bir eylemde başın üstünde sıfıra doğru azalan çubuk ve kalan süre.
// Eski 10 px'lik yeşil çubuk okunmuyordu; artık iki katına yakın ve kalın yazılı.
const BAR_HEIGHT = 0.72;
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
  sprite.position.y = 3.4;
  sprite.visible = false;
  let shown = "";
  function draw(fill: number, text: string) {
    const ratio = Math.min(globalThis.devicePixelRatio || 1, 2);
    const width = Math.ceil(160 * ratio),
      height = Math.ceil(46 * ratio);
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d")!;
    const r = height / 2;
    context.beginPath();
    context.roundRect(0, 0, width, height, r);
    context.fillStyle = "rgba(33, 77, 65, 0.92)";
    context.fill();
    const inset = 5 * ratio;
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
    context.font = `700 ${31 * ratio}px system-ui, sans-serif`;
    context.textBaseline = "middle";
    context.textAlign = "center";
    context.lineWidth = 4 * ratio;
    context.strokeStyle = "rgba(20, 48, 40, 0.9)";
    context.strokeText(text, width / 2, height / 2 + ratio);
    context.fillStyle = "#ffffff";
    context.fillText(text, width / 2, height / 2 + ratio);
    texture.needsUpdate = true;
    sprite.scale.set((width / height) * BAR_HEIGHT, BAR_HEIGHT, 1);
  }
  return {
    sprite,
    get height() {
      return BAR_HEIGHT;
    },
    get width() {
      return (160 / 46) * BAR_HEIGHT;
    },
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
