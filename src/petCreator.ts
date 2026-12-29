import { log } from "./log.ts";
import * as THREE from "three";
import { gingerCat } from "./catModel.ts";
import { breeds, colorsFor, coats, temperaments, type Pet } from "./pets.ts";
import { sanitizeName } from "./state.ts";

function preview(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setSize(480, 240, false);
  const scene = new THREE.Scene(),
    sun = new THREE.DirectionalLight(0xffefd9, 2.3);
  sun.position.set(3, 6, 5);
  scene.add(sun, new THREE.AmbientLight(0xfffaf4, 1.8));
  const camera = new THREE.OrthographicCamera(
    -1.72,
    1.72,
    0.86,
    -0.86,
    0.1,
    30,
  );
  camera.position.set(5, 2.8, 6);
  camera.lookAt(0, 0.64, 0);
  return (p: Pet) => {
    const view = gingerCat(scene, p);
    view.draw(
      {
        time: 0,
        heading: 0,
        affection: 0,
        play: 0,
        crouch: 0,
        hiss: 0,
        x: 0,
        z: 0,
        stride: 0,
        sit: 0,
        longing: 0,
        sleep: 0,
        bounce: 0,
        spin: 0,
      },
      camera,
    );
    renderer.render(scene, camera);
    view.dispose();
  };
}

export function petCreator(add: (pet: Pet) => string | undefined) {
  const dialog = document.querySelector<HTMLDialogElement>("#pet-creator")!;
  const form = dialog.querySelector("form")!;
  const name = dialog.querySelector("input")!;
  const breed = dialog.querySelector<HTMLSelectElement>("#pet-breed")!;
  const coat = dialog.querySelector<HTMLSelectElement>("#pet-coat")!;
  const temper = dialog.querySelector<HTMLSelectElement>("#pet-temper")!;
  const hint = dialog.querySelector("p")!;
  const canvas = dialog.querySelector("canvas")!;
  let draw: ReturnType<typeof preview> | undefined;
  for (const [id, label] of Object.entries(breeds))
    breed.add(new Option(id === "cat" ? label : "Köpek · " + label, id));
  for (const [id, label] of Object.entries(temperaments))
    temper.add(new Option(label, id));
  const read = (): Pet => ({
    name: sanitizeName(name.value, ""),
    breed: breed.value as Pet["breed"],
    coat: coat.value as Pet["coat"],
    temper: temper.value as Pet["temper"],
  });
  function update() {
    const p = read();
    hint.textContent =
      {
        calm: "Uzun uyur, ağır ağır dolaşır.",
        curious: "Evin her köşesini keşfetmeyi sever.",
        playful: "Hızlı yürür, yerinde duramaz.",
      }[p.temper] +
      (p.coat === "ginger"
        ? " Sarmanların arada bir delilik saati tutar!"
        : "");
    draw?.(p);
  }
  function colors() {
    const last = coat.value;
    coat.replaceChildren();
    for (const id of colorsFor(read().breed))
      coat.add(new Option(coats[id][0], id));
    if (Array.from(coat.options).some((o) => o.value === last))
      coat.value = last;
    update();
  }
  breed.onchange = colors;
  coat.onchange = temper.onchange = update;
  name.oninvalid = (e) => {
    e.preventDefault();
    hint.textContent = "Evcil hayvanına bir isim ver.";
    name.setAttribute("aria-invalid", "true");
    name.focus();
  };
  name.oninput = () => {
    name.removeAttribute("aria-invalid");
    update();
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    const pet = read();
    const error = pet.name ? add(pet) : "Bir isim yaz.";
    if (error) {
      hint.textContent = error;
      name.focus();
    } else dialog.close();
  };
  dialog.querySelector<HTMLButtonElement>("#pet-cancel")!.onclick = () =>
    dialog.close();
  return {
    open() {
      form.reset();
      name.removeAttribute("aria-invalid");
      temper.value = "playful";
      dialog.showModal();
      dialog.scrollTop = 0;
      if (!draw && !canvas.hidden)
        try {
          draw = preview(canvas);
        } catch (error) {
          log("warn", "Evcil hayvan önizlemesi açılamadı", error);
          canvas.hidden = true;
        }
      colors();
    },
    get active() {
      return dialog.open;
    },
  };
}
