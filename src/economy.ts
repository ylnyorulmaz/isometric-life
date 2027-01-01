import { START_BALANCE, SUPPORT_FLOOR } from "./currency.ts";
export { money } from "./currency.ts";
import { money } from "./currency.ts";
import type { Action } from "./catalog.ts";
import type { Item } from "./items.ts";
import { MINUTES_PER_DAY } from "./time.ts";

export const trades = {
  garden: {
    title: "Bahçıvan",
    skill: "Bahçecilik",
    task: "Bitki sula",
    animation: "water",
    tool: "Bitki",
  },
  edit: {
    title: "Editör",
    skill: "Okuma ve yazma",
    task: "Öykü yaz",
    animation: "write",
    tool: "Kitaplık",
  },
  art: {
    title: "Ressam",
    skill: "Resim",
    task: "Resim yap",
    animation: "paint",
    tool: "Tuval",
  },
  fitness: {
    title: "Antrenör",
    skill: "Spor",
    task: "Koş",
    animation: "run",
    tool: "Koşu bandı",
  },
} as const;
export type Trade = keyof typeof trades;
export const jobs = Object.keys(trades) as Trade[];
export const ranks = ["Çırak", "Uzman", "Usta"];
const milestones = [0, 4, 10, 20, 34] as const;
export const maxXP = milestones[4];
export const offers = [1, 0.5, 0.25, 0.25] as const;
export type Career = {
  progression?: 2;
  job?: Trade;
  practice: Record<string, Partial<Record<Trade, number>>>;
  xp: Record<Trade, number>;
  shifts: Record<Trade, number>;
  // Each lot keeps its own clock, including when a resident moves back.
  attendance: Record<string, { day: number; tasks: number; job: Trade }>;
};
export type Wallet = {
  market?: { day: number; sold: number };
  balance: number;
  sandbox: boolean;
  resale: Record<string, number>;
  ledger: { day: number; label: string; amount: number }[];
};
const valid = (n: unknown): n is number =>
  Number.isSafeInteger(n) && Number(n) >= 0;
const isJob = (v: unknown): v is Trade =>
  typeof v === "string" && jobs.includes(v as Trade);
export function readCareer(raw?: Partial<Career>): Career {
  function counts(src: Career["xp"] | undefined, limit: number) {
    const out = { garden: 0, edit: 0, art: 0, fitness: 0 };
    for (const k of jobs)
      if (src && valid(src[k])) out[k] = Math.min(limit, src[k]);
    return out;
  }
  const practice: Career["practice"] = {};
  for (const [lot, days] of Object.entries(raw?.practice ?? {})) {
    if (!/^\d{1,2}$/.test(lot) || !days) continue;
    for (const k of jobs)
      if (valid(days[k])) (practice[lot] ??= {})[k] = days[k];
  }
  const attendance: Career["attendance"] = {};
  for (const [lot, a] of Object.entries(raw?.attendance ?? {})) {
    if (
      /^\d{1,2}$/.test(lot) &&
      a &&
      valid(a.day) &&
      valid(a.tasks) &&
      a.tasks <= 2 &&
      isJob(a.job)
    )
      attendance[lot] = { day: a.day, tasks: a.tasks, job: a.job };
  }
  const xp = counts(raw?.xp, maxXP);
  // Legacy levels took four days each. Preserve the level and partial progress.
  if (raw?.progression !== 2) {
    for (const job of jobs) {
      const n = Math.min(16, xp[job]);
      const i = Math.floor(n / 4);
      const span = (milestones[i + 1] ?? maxXP) - milestones[i];
      xp[job] = milestones[i] + Math.floor((n % 4) * span / 4);
    }
  }
  return {
    progression: 2,
    job: isJob(raw?.job) ? raw.job : undefined,
    practice,
    xp,
    shifts: counts(raw?.shifts, 1000000),
    attendance,
  };
}
// Maximum prices from the previous catalog. Old purchased furniture keeps
// the recorded resale amount rather than losing value during the price change.
const previousPrices: Record<string, number> = {
  "aquarium": 155,
  "bed": 400,
  "chess": 155,
  "coffee": 165,
  "computer": 280,
  "dining": 145,
  "easel": 120,
  "fireplace": 240,
  "fridge": 150,
  "gardenbench": 45,
  "grill": 125,
  "guitar": 115,
  "laundry": 225,
  "lavender": 10,
  "mirror": 60,
  "orchard": 65,
  "painting": 90,
  "phone": 150,
  "photos": 40,
  "piano": 360,
  "plant": 45,
  "range": 190,
  "sewing": 180,
  "shelf": 210,
  "shower": 270,
  "sink": 150,
  "sofa": 350,
  "stereo": 135,
  "stool": 80,
  "swing": 210,
  "table": 95,
  "tea": 85,
  "telescope": 230,
  "toilet": 150,
  "treadmill": 300,
  "turntable": 195,
  "tv": 240,
  "vegetablebed": 85,
  "yarnbasket": 55
};

export function readWallet(
  raw: Partial<Wallet> | undefined,
  items: Pick<Item, "uid" | "data">[],
  legacy = false,
): Wallet {
  const resale: Record<string, number> = {};
  for (const i of items) {
    const current = Math.ceil(i.data.price);
    const limit = Math.floor(Math.max(current, previousPrices[i.data.id] ?? 0) * 0.6);
    const amount = raw ? raw.resale?.[i.uid] : Math.floor(current * 0.6);
    if (valid(amount) && amount > 0) resale[i.uid] = Math.min(limit, amount);
  }
  return {
    market:
      raw?.market && valid(raw.market.day) && valid(raw.market.sold)
        ? { day: raw.market.day, sold: Math.min(offers.length, raw.market.sold) }
        : undefined,
    balance: valid(raw?.balance) ? raw.balance : START_BALANCE,
    sandbox: raw ? raw.sandbox === true : legacy,
    resale,
    ledger: Array.isArray(raw?.ledger)
      ? raw.ledger
          .slice(-12)
          .filter(
            (e) =>
              e &&
              valid(e.day) &&
              Number.isSafeInteger(e.amount) &&
              typeof e.label === "string",
          )
          .map((e) => ({
            day: e.day,
            label: e.label.slice(0, 90),
            amount: e.amount,
          }))
      : [],
  };
}
export function post(w: Wallet, day: number, label: string, amount: number) {
  w.balance += amount;
  w.ledger.push({ day, label, amount });
  if (w.ledger.length > 12) w.ledger.shift();
}
export function purchase(
  w: Wallet,
  day: number,
  item: Pick<Item, "uid" | "data">,
) {
  const cost = Math.ceil(item.data.price);
  if (w.sandbox) return true;
  if (cost > w.balance) return false;
  post(w, day, item.data.name, -cost);
  w.resale[item.uid] = Math.floor(cost * 0.6);
  return true;
}
export function sell(w: Wallet, day: number, item: Pick<Item, "uid" | "data">) {
  const value = w.resale[item.uid];
  delete w.resale[item.uid];
  if (w.sandbox || !valid(value) || !value) return 0;
  post(w, day, item.data.name + " satıldı", value);
  return value;
}
export const expenses = (residents: number) => 20 + 10 * residents;
export function settle(w: Wallet, day: number, residents: number) {
  if (w.sandbox) return;
  const charge = Math.min(w.balance, expenses(residents));
  post(w, day, "Ev giderleri", -charge);
  // Preserve a way back into paid work on empty lots (including a basic plant).
  if (w.balance < SUPPORT_FLOOR) post(w, day, "Mahalle desteği", SUPPORT_FLOOR - w.balance);
  return charge;
}
export const level = (c: Career, k: Trade) =>
  milestones.filter(n => c.xp[k] >= n).length;
export const rank = (c: Career, k: Trade) =>
  c.shifts[k] >= 7 && level(c, k) >= 4
    ? 2
    : c.shifts[k] >= 3 && level(c, k) >= 2
      ? 1
      : 0;
export const salary = (c: Career, k: Trade) =>
  k === "art" || k === "edit"
    ? 46 + rank(c, k) * 12 + level(c,k) * 2
    : 65 + rank(c, k) * 15 + level(c,k) * 5;
export function attendance(c: Career, home: number, day: number) {
  const a = c.attendance[home];
  return a?.day === day ? a : undefined;
}
export function workingHours(clock: number) {
  const minute = clock % MINUTES_PER_DAY;
  return minute >= 480 && minute < 1200;
}
export function chooseJob(c: Career, k: Trade, home: number, day: number) {
  if (!isJob(k) || attendance(c, home, day)) return false;
  c.job = k;
  return true;
}
// Only call after a completed player order. Practice outside paid hours still counts.
export function practiceTrade(
  c: Career,
  w: Wallet,
  home: number,
  clock: number,
  name: string,
  action: Action,
) {
  const k =
    action.animation === "read"
      ? "edit"
      : jobs.find((j) => trades[j].animation === action.animation);
  if (!k) return [];
  const notes: string[] = [];
  const before = level(c, k),
    oldRank = rank(c, k);
  const day = Math.floor(clock / MINUTES_PER_DAY);
  const practice = (c.practice[home] ??= {});
  if (practice[k] !== day) {
    practice[k] = day;
    c.xp[k] = Math.min(maxXP, c.xp[k] + 1);
  }
  if (level(c, k) > before)
    notes.push(name + " · " + trades[k].skill + " seviye " + level(c, k));
  const prior = attendance(c, home, day);
  if (
    c.job === k &&
    workingHours(clock) &&
    (!prior || (prior.job === k && prior.tasks < 2))
  ) {
    const tasks = (prior?.tasks ?? 0) + 1;
    c.attendance[home] = { day, job: k, tasks };
    if (tasks === 2) {
      c.shifts[k]++;
      const amount = salary(c, k);
      if (!w.sandbox) post(w, day, name + " · " + trades[k].title, amount);
      notes.push(
        name + " · Mesai bitti" + (w.sandbox ? "" : " · +" + money(amount)),
      );
    } else notes.push(name + " · Mesai 1/2");
  }
  if (rank(c, k) > oldRank)
    notes.push(
      name + " · " + trades[k].title + " · " + ranks[rank(c, k)] + " oldu!",
    );
  return notes;
}
