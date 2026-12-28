import { log } from "./log.ts";
// Yeni karakter oluşturucu: canlı önizleme, isim ve görünüm seçenekleri.
import { personalityEditor } from "./personalityEditor.ts";
import type { Personality } from "./personality.ts";
import * as THREE from "three";
import { character } from "./actor.ts";
import {
  heights,
  frames,
  hairColors,
  hairStyles,
  outfits,
  skinTones,
  type Look,
} from "./look.ts";

type Choice = { id: string; label: string; color?: number };
type Preview = { show(look: Look): void };

const randomOf = <T>(list: readonly T[]) =>
  list[Math.floor(Math.random() * list.length)];

const initialLook = (): Look => ({
  hair: randomOf(Object.keys(hairStyles) as Look["hair"][]),
  hairColor: randomOf(hairColors).id,
  skin: randomOf(skinTones).id,
  outfit: randomOf(outfits).id,
});

// Önizleme kendi küçük WebGL sahnesini kullanır; oyun sahnesine dokunmaz.
function createPreview(canvas: HTMLCanvasElement): Preview {
  const width = 220,
    height = 260;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(width, height, false);
  const scene = new THREE.Scene();
  scene.add(new THREE.AmbientLight(0xfff6ec, 1.65));
  const sun = new THREE.DirectionalLight(0xfff1d9, 2.05);
  sun.position.set(4, 9, 8);
  scene.add(sun);
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(0.8, 40),
    new THREE.MeshBasicMaterial({ color: 0xe6d8bd }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.01;
  scene.add(floor);
  const half = 1.51,
    camera = new THREE.OrthographicCamera(
      (-half * width) / height,
      (half * width) / height,
      half,
      -half,
      0.1,
      60,
    );
  camera.position.set(4.2, 4.4, 9);
  camera.lookAt(0, 1.23, 0);
  let rig: ReturnType<typeof character> | undefined;
  return {
    show(look: Look) {
      if (rig) {
        scene.remove(rig.actor);
        rig.dispose();
      }
      rig = character(scene, look);
      rig.actor.position.set(0, 0.05, 0);
      rig.actor.rotation.y = 0.12;
      renderer.render(scene, camera);
    },
  };
}

export function openCreator(options: {
  suggestName: () => string;
  save: (name: string, look: Look, personality: Personality) => void;
}) {
  const dialog = document.querySelector<HTMLDialogElement>("#creator")!;
  const form = document.querySelector<HTMLFormElement>("#creator-form")!;
  const input = document.querySelector<HTMLInputElement>("#c-name")!;
  const canvas = document.querySelector<HTMLCanvasElement>("#preview")!;
  const cancel = document.querySelector<HTMLButtonElement>("#creator-cancel")!;
  const editor = personalityEditor();
  const title = document.querySelector<HTMLElement>("#creator-title")!;
  const save = document.querySelector<HTMLButtonElement>("#creator-save")!;
  let onEdit: ((p: Personality) => void) | undefined;
  // A one-off save, e.g. the first resident of a new house.
  let onCreate: typeof options.save | undefined;
  let look = initialLook();
  let preview: Preview | undefined;
  try {
    preview = createPreview(canvas);
  } catch (error) {
    log("warn", "Karakter önizlemesi açılamadı", error);
    canvas.hidden = true;
  }

  function row(
    selector: string,
    choices: Choice[],
    current: () => string,
    apply: (id: string) => void,
  ) {
    const host = document.querySelector<HTMLElement>(selector)!;
    const buttons = choices.map((choice) => {
      const button = document.createElement("button");
      button.type = "button";
      if (choice.color !== undefined) {
        const dot = document.createElement("i");
        dot.style.background = "#" + choice.color.toString(16).padStart(6, "0");
        button.append(dot);
      }
      button.append(choice.label);
      button.onclick = () => {
        apply(choice.id);
        refresh();
      };
      host.append(button);
      return { button, id: choice.id };
    });
    return () =>
      buttons.forEach(({ button, id }) =>
        button.setAttribute("aria-pressed", String(id === current())),
      );
  }

  const refreshers = [
    row(
      "#c-height",
      Object.entries(heights).map(([id, label]) => ({ id, label })),
      () => look.height ?? "orta",
      (id) => (look = { ...look, height: id as Look["height"] }),
    ),
    row(
      "#c-frame",
      Object.entries(frames).map(([id, label]) => ({ id, label })),
      () => look.frame ?? "orta",
      (id) => (look = { ...look, frame: id as Look["frame"] }),
    ),
    row(
      "#c-hair",
      Object.entries(hairStyles).map(([id, label]) => ({ id, label })),
      () => look.hair,
      (id) => (look = { ...look, hair: id as Look["hair"] }),
    ),
    row(
      "#c-hair-color",
      hairColors,
      () => look.hairColor,
      (id) => (look = { ...look, hairColor: id }),
    ),
    row(
      "#c-skin",
      skinTones,
      () => look.skin,
      (id) => (look = { ...look, skin: id }),
    ),
    row(
      "#c-outfit",
      outfits.map(({ id, label, top }) => ({ id, label, color: top })),
      () => look.outfit,
      (id) => (look = { ...look, outfit: id }),
    ),
  ];

  function refresh() {
    refreshers.forEach((update) => update());
    preview?.show(look);
  }

  form.onsubmit = (event) => {
    event.preventDefault();
    const p = editor.read();
    if (!p) return;
    dialog.close();
    if (onEdit) onEdit(p);
    else (onCreate ?? options.save)(input.value, look, p);
  };
  cancel.onclick = () => dialog.close();

  return {
    edit(name: string, p: Personality, commit: (p: Personality) => void) {
      onEdit = commit;
      title.textContent = name + " · Kişilik";
      save.textContent = "Kaydet";
      editor.begin(p);
      dialog.showModal();
      dialog.scrollTop = 0;
    },
    open(create?: typeof options.save, heading = "Yeni karakter") {
      onEdit = undefined;
      onCreate = create;
      title.textContent = heading;
      save.textContent = "Kaydet ve ekle";
      editor.begin();
      look = initialLook();
      input.value = "";
      input.placeholder = options.suggestName();
      dialog.showModal();
      refresh();
      dialog.scrollTop = 0;
      form.querySelector<HTMLElement>(".creator-options")!.scrollTop = 0;
      input.focus({ preventScroll: true });
    },
  };
}
