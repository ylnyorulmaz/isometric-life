import type { CharacterRecord } from "./state.ts";
import { level, post, type Wallet } from "./economy.ts";
import { identify, validKey } from "./relationships.ts";

type Credit = { key: string; name: string };
export type Work = {
  id: string;
  kind: "paint" | "write";
  title: string;
  day: number;
  quality: number;
  author: Credit;
  previous: Credit[];
  frame?: string;
  text?: string;
};
export const limit = 60;
const credit = (p: CharacterRecord) => ({ key: identify(p), name: p.name });
const valid = (c: Credit) =>
  c &&
  validKey(c.key) &&
  typeof c.name === "string" &&
  c.name.trim() &&
  [...c.name].length <= 20;
export function readWorks(raw: unknown): Work[] {
  const out: Work[] = [];
  if (!Array.isArray(raw)) return out;
  const ids = new Set<string>();
  for (const w of raw.slice(0, limit)) {
    if (
      !w ||
      !valid(w.author) ||
      typeof w.id !== "string" ||
      !/^work-[a-z0-9-]{1,100}$/i.test(w.id) ||
      ids.has(w.id) ||
      !["paint", "write"].includes(w.kind) ||
      typeof w.title !== "string" ||
      !w.title.trim() ||
      !Number.isSafeInteger(w.day) ||
      w.day < 0 ||
      !Number.isInteger(w.quality) ||
      w.quality < 1 ||
      w.quality > 5
    )
      continue;
    ids.add(w.id);
    out.push({
      id: w.id,
      kind: w.kind,
      title: w.title.trim().slice(0, 48),
      author: w.author,
      day: w.day,
      quality: w.quality,
      previous: Array.isArray(w.previous)
        ? w.previous.filter(valid).slice(-12)
        : [],
      frame:
        w.kind === "paint" && typeof w.frame === "string"
          ? w.frame.slice(0, 128)
          : undefined,
      text:
        w.kind === "write" && typeof w.text === "string"
          ? w.text.slice(0, 2000)
          : undefined,
    });
  }
  return out;
}
export function seedOf(id: string) {
  let hash = 17;
  for (const ch of id) hash = (Math.imul(hash, 31) + ch.charCodeAt(0)) | 0;
  return hash >>> 0;
}
const titles = [
  "Akşam Güneşi",
  "Uzak Tepeler",
  "Kır Çiçekleri",
  "Yansımalar",
  "Renkli Düşler",
];
let serial = 0;
export function createWork(
  p: CharacterRecord,
  kind: Work["kind"],
  day: number,
  detail?: string,
) {
  const list = (p.works ??= []);
  if (list.length >= limit) return;
  const id =
    "work-" +
    (globalThis.crypto?.randomUUID?.() ??
      Date.now() + "-" + ++serial + "-" + Math.random().toString(36).slice(2));
  const quality = level(p.career!, kind === "paint" ? "art" : "edit");
  const w: Work = {
    id,
    author: credit(p),
    day,
    quality,
    kind,
    title: kind === "paint" ? titles[seedOf(id) % 5] : "Evden Bir Sayfa",
    previous: [],
  };
  if (kind === "write")
    w.text = detail
      ? "Kapının altından bir not atılmıştı. “" +
        detail +
        "” Yazı bana aitti ama tarih yarını gösteriyordu."
      : "Sabah pencereyi açtım. Sokakta kimse yoktu ama kapının önünde bir çift çamurlu pati izi vardı.";
  list.unshift(w);
  return w;
}
export const price = (w: Work) => 8 + 5 * w.quality + (seedOf(w.id) % 5);
export const attachment = (w: Work) =>
  w.previous.length ? "Hatıra" : "Kendi eserim";
export function gift(from: CharacterRecord, to: CharacterRecord, w: Work) {
  const i = from.works?.indexOf(w) ?? -1;
  if (
    i < 0 ||
    from === to ||
    (to.works?.length ?? 0) >= limit ||
    to.works?.some((x) => x.id === w.id)
  )
    return false;
  from.works!.splice(i, 1);
  w.previous = [...w.previous.slice(-11), credit(from)];
  (to.works ??= []).unshift(w);
  recall(to, w);
  return true;
}
export function recall(p: CharacterRecord, w: Work) {
  const giver = w.previous.at(-1);
  if (!giver || !p.works?.includes(w)) return;
  const strained = (p.ties?.[giver.key]?.tension ?? 0) >= 30;
  p.emotion = {
    trigger: strained ? "longing" : "keepsake",
    name: giver.name,
    source: giver.key,
    remaining: strained ? 25 : 30,
  };
  return (
    p.name +
    " “" +
    w.title +
    "” eserine bakınca " +
    giver.name +
    " ile " +
    (strained
      ? "eski güzel günlerini özledi."
      : "hediyeleştiği günü hatırladı.")
  );
}
// Demand belongs to the household, independent of creator, gifts or ledger rollover.
export function offer(w:Work, wallet:Wallet,day:number){
  const sold=wallet.market?.day===day?wallet.market.sold:0;
  if(wallet.sandbox || sold>=2)return 0;
  return sold===0?price(w):Math.floor(price(w)/2);
}
export function sellWork(
  p: CharacterRecord,
  w: Work,
  wallet: Wallet,
  day: number,
) {
  const i = p.works?.indexOf(w) ?? -1;
  const amount=offer(w,wallet,day);
  if (i < 0 || !amount) return false;
  wallet.market={day,sold:wallet.market?.day===day?wallet.market.sold+1:1};
  p.works!.splice(i, 1);
  post(wallet, day, "Eser · " + w.title, amount);
  const giver = w.previous.at(-1);
  if (giver)
    p.emotion = {
      trigger: "longing",
      name: giver.name,
      source: giver.key,
      remaining: 25,
    };
  return true;
}
