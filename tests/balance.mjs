// Optional slow audit. Run from the repo root with node tests/balance.mjs idle 90 2
import { household } from "./support/household.mjs";
import { sellWork } from "../src/works.ts";
import { level } from "../src/economy.ts";
const [mode = "idle", days = "30", size = "2"] = process.argv.slice(2);
const h = await household(
  17,
  null,
  Array.from({ length: +size }, (_, i) => ({
    createdAt: i + 1,
    name: "Test" + i,
    personality: {
      leisure: ["books", "company", "care", "variety"][i % 4],
      pace: i % 2 ? "brisk" : "slow",
      bond: i % 2 ? "talk" : "joke",
    },
  })),
);
h.setSpeed(10);
if (+size === 1 && h.people.length > 1) {
  h.select(h.people[1]);
  h.removeSelected();
}
if (h.people.length !== +size) throw Error("Unexpected household size");
const p = h.people[0],
  job = mode === "spam" ? "art" : mode;
if (mode !== "idle") p.record.career.job = job;
const item = h.items.find((i) => i.data.id === "easel");
let min = 100,
  critical = 0,
  orders = 0,
  sales = 0,
  earned = 0,
  created = 0,
  peak = 0,
  day = -1;
for (let n = 0; h.clock < 480 + 1440 * Number(days); n++) {
  if (n > 4000 * Number(days)) throw Error("Clock stalled");
  const d = Math.floor(h.clock / 1440);
  if (d !== day) {
    day = d;
    orders = 0;
  }
  if (
    mode !== "idle" &&
    orders < (mode === "spam" ? 16 : 2) &&
    h.clock % 1440 >= 480 &&
    h.clock % 1440 < 1200 &&
    !p.queue.list.length
  ) {
    if (mode === "spam")
      h.enqueue(p, { type: "item", item, index: 0, label: "Resim yap" });
    else h.queueWork(p);
    orders++;
  }
  h.step(50);
  for (const r of h.people) {
    const low = Math.min(...Object.values(r.record.needs));
    min = Math.min(min, low);
    if (low <= 15) critical++;
  }
  const works = p.record.works ?? [];
  if (works.length + sales > created) {
    created = works.length + sales;
    const before = h.wallet.balance;
    if (sellWork(p.record, works[0], h.wallet, Math.floor(h.clock / 1440))) {
      sales++;
      earned += h.wallet.balance - before;
    }
  }
  peak = Math.max(peak, works.length);
  if (n % 20000 === 0) console.error("day", d);
}
console.log({
  mode,
  days,
  residents: h.people.length,
  min,
  critical,
  created,
  sales,
  earned,
  peak,
  level: mode === "idle" ? 0 : level(p.record.career, job),
  balance: h.wallet.balance,
  shifts: p.record.career.shifts[job],
});
