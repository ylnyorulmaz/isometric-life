import { log } from "./log.ts";
import * as THREE from "three";
import { group, ball, box, cream } from "./shapes.ts";
import type { Patik, Order, Gesture } from "./patik.ts";
import type { CharacterRecord } from "./state.ts";

// Reusable geometry, including the crumbs. The dock is a flush floor pad.
export function patikView(scene: THREE.Scene, { bot }: Patik) {
  const root = group(scene),
    body = group(root),
    pad = group(scene);
  root.scale.setScalar(1.16);
  const ink = 0x122b32,
    teal = 0x196862,
    orange = 0xf48738,
    mint = 0x8effdd;
  box(pad, teal, 0, 0.021, 0, 0.94, 0.038, 0.9);
  for (const x of [-0.28, 0.28])
    box(pad, orange, x, 0.044, 0, 0.075, 0.015, 0.63);
  ball(body, teal, 0, 0.22, 0, 0.43, 0.19, 0.4);
  ball(body, cream, 0, 0.43, 0, 0.4, 0.34, 0.36);
  ball(body, orange, 0, 0.736, 0, 0.29, 0.06, 0.27);
  const head = group(body, 0, 0.5, 0.2);
  ball(head, ink, 0, 0, 0.082, 0.324, 0.198, 0.124);
  const eyes: THREE.Object3D[] = [],
    arms: THREE.Object3D[] = [],
    brushes: THREE.Object3D[] = [];
  for (const s of [-1, 1]) {
    ball(root, ink, 0.3 * s, 0.13, 0, 0.09, 0.13, 0.14);
    eyes.push(ball(head, mint, s * 0.12, 0.008, 0.199, 0.034, 0.069, 0.018));
    const arm = group(body, s * 0.366, 0.42, 0);
    ball(arm, orange, 0, -0.09, 0, 0.075, 0.16, 0.075);
    ball(arm, teal, 0, -0.21, 0.015, 0.08, 0.075, 0.08);
    arms.push(arm);
    const brush = group(root, 0.29 * s, 0.071, 0.23);
    for (let i = 0; i < 3; i++)
      box(brush, teal, 0, 0, 0, 0.36, 0.038, 0.048).rotation.y =
        (i * Math.PI) / 3;
    brushes.push(brush);
  }
  const aerial = group(body, -0.24, 0.61, -0.15);
  box(aerial, teal, 0, 0.14, 0, 0.036, 0.28, 0.036);
  ball(aerial, orange, 0, 0.29, 0, 0.075, 0.075, 0.075);
  const bars = [-1, 0, 1].map((i) =>
    box(head, i ? mint : orange, i * 0.064, -0.115, 0.19, 0.048, 0.022, 0.028),
  );
  const dirt = Array.from({ length: 32 }, () => {
    const mark = group(scene);
    for (const [x, z, r] of [
      [0.13, 0.1, 0.065],
      [-0.12, 0.02, 0.09],
      [0.06, -0.12, 0.047],
    ])
      ball(mark, 0x966036, x, 0.049, z, r, 0.022, r);
    return mark;
  });
  function draw(building: boolean) {
    pad.visible = root.visible = !building && bot.active;
    let n = 0;
    if (root.visible)
      for (const [x, z] of bot.dirt.values()) {
        const mark = dirt[n++];
        mark.visible = true;
        mark.position.set(x + 0.5, 0, z + 0.5);
      }
    while (n < dirt.length) dirt[n++].visible = false;
    if (!root.visible) return;
    pad.position.set(bot.dock[0] + 0.5, 0, bot.dock[1] + 0.5);
    const t = bot.time,
      d = bot.dance > 0,
      beat = Math.sin(t * 8),
      m = bot.moodTime ? bot.expression : "";
    root.position.set(bot.x, 0, bot.z);
    root.rotation.y = bot.angle + (d ? beat * 0.83 : 0);
    body.rotation.z = d
      ? 0.22 * beat
      : m === "scold"
        ? 0.24
        : 0.025 * Math.sin(t * 3);
    body.position.y = d ? 0.085 * Math.abs(beat) : 0.009 * Math.sin(t * 4);
    head.rotation.x = m === "thank" ? 0.3 * Math.sin(t * 6) : 0;
    aerial.rotation.z = 0.32 + 0.15 * Math.sin(t * (bot.moving ? 10 : 3));
    for (let i = 0; i < 2; i++) {
      eyes[i].scale.y =
        t % 4.7 < 0.14 || m === "pat" ? 0.012 : m === "scold" ? 0.029 : 0.069;
      arms[i].rotation.z =
        (i ? 1 : -1) * (d ? 1.8 + beat : 0.32 + (m ? 0.5 : 0));
      if (bot.sweeping || d) brushes[i].rotation.y = t * 13;
    }
    bars.forEach(
      (b, i) => (b.visible = i === 1 || bot.battery > (i ? 65 : 20)),
    );
  }
  return { root, draw };
}

const titles = {
  auto: "Serbest dolaş",
  room: "Odayı süpür",
  home: "Evi temizle",
  spot: "Burayı temizle",
  dock: "Şarja dön",
  follow: "Beni takip et",
  wait: "Bekle",
};
const gestures = {
  talk: "Konuş",
  joke: "Şakalaş",
  pat: "Başını okşa",
  dance: "Dans et",
  thank: "Teşekkür et",
  scold: "Azarla",
  report: "Temizlik raporu al",
  spin: "Bir tur dön",
  wipe: "Gövdesini sil",
};
let audio: AudioContext | undefined;
function chirp() {
  try {
    const ctx = (audio ??= new AudioContext());
    void ctx.resume().catch(error => log("warn", "Robot sesi açılamadı", error));
    const o = ctx.createOscillator(),
      g = ctx.createGain(),
      t = ctx.currentTime;
    o.type = "sine";
    o.frequency.setValueAtTime(580, t);
    o.frequency.exponentialRampToValueAtTime(1260, t + 0.088);
    o.frequency.exponentialRampToValueAtTime(850, t + 0.15);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.047, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(t + 0.17);
  } catch (error) {
    log("warn", "Robot sesi çalınamadı", error);
  }
}
export function showPatik(
  panel: HTMLDialogElement,
  robot: Patik,
  p: CharacterRecord,
  pick: (mode: "room" | "spot") => void,
  done: (text: string) => void,
) {
  const { bot } = robot;
  panel.innerHTML =
    '<header><strong></strong><button type="button" aria-label="Kapat">×</button></header><p></p><b>Temizlik ve hareket</b><section></section><b>Birlikte</b><section></section><b>İsim ve bilgi</b><form><input maxlength="18" required aria-label="Robot adı"><button>Adını değiştir</button></form>';
  panel.querySelector("strong")!.textContent =
    bot.name + " · %" + Math.round(bot.battery);
  panel.querySelector("button")!.onclick = () => panel.close();
  panel.querySelector("p")!.textContent =
    (!bot.active
      ? "Şarj için evde yer aç"
      : bot.mode === "dock" &&
          !bot.moving &&
          String(bot.cell) === String(bot.dock)
        ? "Şarj oluyor"
        : titles[bot.mode]) +
    " · " +
    bot.dirt.size +
    " kirli nokta · " +
    bot.cleaned +
    " temizlik · Bağ " +
    bot.bond +
    (bot.favorite ? " · Son dostu " + bot.favorite : "");
  const sections = panel.querySelectorAll("section");
  function add(i: number, title: string, fn: () => string) {
    const b = document.createElement("button");
    b.textContent = title;
    b.onclick = () => {
      panel.close();
      chirp();
      done(fn());
    };
    b.disabled = !bot.active || (bot.battery <= 20 && title !== titles.dock);
    sections[i].append(b);
    return b;
  }
  for (const mode of Object.keys(titles) as Order[])
    add(0, titles[mode], () => {
      if (mode === "room" || mode === "spot") {
        pick(mode);
        return "Temizlenecek zemine dokun";
      }
      return robot.order(mode, undefined, p) || bot.name + " · " + titles[mode];
    }).setAttribute("aria-pressed", String(mode === bot.mode));
  for (const g of Object.keys(gestures) as Gesture[])
    add(1, gestures[g], () => robot.gesture(g, p));
  const input = panel.querySelector("input")!;
  input.value = bot.name;
  input.oninput = () => input.setCustomValidity("");
  panel.querySelector("form")!.onsubmit = (e) => {
    e.preventDefault();
    if (!input.value.trim()) {
      input.setCustomValidity("Bir isim yaz.");
      input.reportValidity();
      return;
    }
    bot.name = input.value.trim();
    panel.close();
    done("Merhaba " + bot.name + "!");
  };
  panel.showModal();
  panel.scrollTop = 0;
}
