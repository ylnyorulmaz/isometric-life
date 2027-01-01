import type { character } from "./actor.ts";
import type { Activity } from "./catalog.ts";
import type { Item } from "./items.ts";
import { HIP } from "./anatomy.ts";

type Rig = ReturnType<typeof character>;

/** The body may lean or sit without moving the pathfinder's actor/cell. */
export function hobbyPose(
  r: Rig,
  item: Item,
  kind: Activity,
  t: number,
  f: number,
) {
  const { actor, body, spine, head, arms, elbows, legs, knees, props } = r;
  const beat = Math.sin(t * 8);
  const screen = kind === "pc-game" || kind === "pc-draw" || kind === "pc-chat";
  const sewing = kind === "sew-stitch" || kind === "sew-patch";
  const washing =
    kind === "laundry-quick" ||
    kind === "laundry-wash" ||
    kind === "laundry-fold";
  const fire = kind === "fire-warm" || kind === "fire-watch";
  const garden =
    kind === "veg-water" || kind === "veg-tend" || kind === "veg-pick";
  if (!(screen || sewing || washing || fire || garden)) return false;
  if (!garden) {
    actor.rotation.y = item.rot === 1 ? -Math.PI / 2 : Math.PI;
    const dx = item.x + item.w / 2 - actor.position.x,
      dz = item.z + item.d / 2 - actor.position.z;
    const s = Math.sin(actor.rotation.y),
      c = Math.cos(actor.rotation.y);
    const lx = dx * c - dz * s,
      lz = dx * s + dz * c;
    if (screen || sewing) {
      // Both workstations include a seat. Use its center even when the
      // reserved front tile is off-center; the root stays on the free tile.
      body.position.set(lx * f, (0.7 - HIP * r.height) * f, (lz - 0.61) * f);
      for (const leg of legs) leg.rotation.x = -1.51 * f;
      for (const knee of knees) knee.rotation.x = 1.51 * f;
      spine.rotation.x = 0.16 * f;
      head.rotation.x = 0.17 * f;
      const key = kind === "pc-game" ? 10 : kind === "pc-chat" ? 13 : 7;
      for (let i = 0; i < 2; i++) {
        const pulse = Math.sin(t * key + i * Math.PI);
        arms[i].rotation.x = (-0.73 + 0.15 * pulse) * f;
        elbows[i].rotation.x = (-0.92 + 0.19 * pulse) * f;
        arms[i].rotation.z = (i ? 1 : -1) * 0.18 * f;
      }
      if (kind === "pc-draw" || kind === "sew-patch") {
        arms[1].rotation.y = 0.13 * beat * f;
        head.rotation.y = 0.12 * beat * f;
      }
    } else if (washing) {
      const fold = kind === "laundry-fold";
      body.position.set(lx * 0.65 * f, 0, (lz - 1.02) * 0.55 * f);
      spine.rotation.x = (fold ? 0.17 : 0.31) * f;
      head.rotation.x = (fold ? 0.19 : 0.32) * f;
      for (let i = 0; i < 2; i++) {
        const pulse = Math.sin(t * (fold ? 5 : 3) + i * Math.PI);
        arms[i].rotation.x = (-0.72 - 0.28 * pulse) * f;
        elbows[i].rotation.x = (-0.83 + 0.35 * pulse) * f;
        arms[i].rotation.y = (i ? 1 : -1) * 0.19 * pulse * f;
      }
    } else {
      body.position.set(lx * 0.6 * f, 0, (lz - 0.86) * 0.35 * f);
      head.rotation.x = 0.26 * f;
      spine.rotation.x = (0.13 + 0.03 * beat) * f;
      for (let i = 0; i < 2; i++) {
        arms[i].rotation.x = (kind === "fire-warm" ? -1.12 : -0.38) * f;
        elbows[i].rotation.x =
          (kind === "fire-warm" ? -0.37 - 0.12 * beat : -0.83) * f;
        arms[i].rotation.z = (i ? 1 : -1) * 0.23 * f;
      }
    }
    return true;
  }
  body.position.z = 0.27 * f;
  head.rotation.x = 0.26 * f;
  if (kind === "veg-water") {
    spine.rotation.x = 0.26 * f;
    props.can.visible = f > 0.45;
    props.can.rotation.z = -0.44 * f;
    arms[1].rotation.x = -0.89 * f;
    elbows[1].rotation.x = -0.84 * f;
    arms[0].rotation.x = -0.52 * f;
    elbows[0].rotation.x = -0.56 * f;
  } else {
    const pick = kind === "veg-pick",
      bend = pick ? Math.max(0, Math.sin(t * 1.6)) : 0.7 + 0.15 * beat;
    spine.rotation.x = 0.65 * bend * f;
    body.position.y = -0.25 * bend * f;
    for (let i = 0; i < 2; i++) {
      legs[i].rotation.x = -0.72 * bend * f;
      knees[i].rotation.x = 0.75 * bend * f;
    }
    arms[0].rotation.x = -0.85 * bend * f;
    elbows[0].rotation.x = -0.58 * f;
    arms[1].rotation.x = (-0.56 - 0.58 * bend) * f;
    elbows[1].rotation.x = (-0.83 - 0.16 * beat) * f;
    if (pick && t > 4 && f > 0.45) {
      props.snack.visible = true;
      props.snack.position.set(0.15, 1.36, 0.25);
      arms[1].rotation.x = -1.04 * f;
      elbows[1].rotation.x = -1.62 * f;
    }
  }
  return true;
}

export const hobbyNotes: Partial<Record<Activity, string>> = {
  "pc-game": "bilgisayarda oyun oynadı",
  "pc-draw": "dijital bir çizim yaptı",
  "pc-chat": "bilgisayardan bir arkadaşına mesaj yazdı",
  "laundry-quick": "hızlı çamaşır yıkadı",
  "laundry-wash": "renkli çamaşırları yıkadı",
  "laundry-fold": "temiz çamaşırları katladı",
  "fire-warm": "şömineyi yakıp ısındı",
  "fire-watch": "şöminenin alevlerini seyretti",
  "sew-stitch": "dikiş makinesinde kumaş dikti",
  "sew-patch": "kumaşa renkli bir yama yaptı",
  "veg-water": "sebze fidelerini suladı",
  "veg-tend": "sebze bahçesindeki toprağı havalandırdı",
  "veg-pick": "bahçeden domates toplayıp tattı",
};
