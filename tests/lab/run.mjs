// Observe the actual game. No replica AI, pricing or accelerated decay formulas.
import { household, catalog } from "../support/household.mjs";
import { newParcel, serializeWorld } from "../../src/world.ts";
import { jobs, level, workingHours } from "../../src/economy.ts";
import { limit, sellWork } from "../../src/works.ts";
import { keys, CRITICAL_AT } from "../../src/needs.ts";
import { MINUTES_PER_DAY as DAY, START_CLOCK } from "../../src/time.ts";
import { strength } from "../../src/habits.ts";
import { choices, balanced } from "../../src/personality.ts";
import { tarcin } from "../../src/pets.ts";

export const modes = ["idle", ...jobs, "spam", "social"];
const now = Date.UTC(2026, 0, 1, 8);
const base = {
  ...serializeWorld(newParcel("rooms", catalog), {}),
  clock: START_CLOCK,
  calendarStart: "2026-01-01",
  timeZone: "UTC",
  companionSeeded: true,
  wallet: { balance: 1000, sandbox: false },
};
const home = (seed, world, characters) =>
  household(
    seed,
    structuredClone({ ...base, ...world }),
    characters,
    undefined,
    undefined,
    now,
  );
const round = (x) => Math.round(x * 100) / 100;
const meters = (value) => Object.fromEntries(keys.map((k) => [k, value]));
function residents(n, profile, seed) {
  return Array.from({ length: n }, (_, i) => {
    const personality = balanced();
    if (profile === "mixed") {
      const offset = (seed + i) % 36;
      personality.leisure = choices.leisure[offset % 4];
      personality.bond = choices.bond[(Math.floor(offset / 4) + i) % 3];
      personality.pace = choices.pace[(Math.floor(offset / 12) + i) % 3];
    }
    return { name: "Test" + (i + 1), createdAt: i + 1, personality };
  });
}

export async function offlineAudit() {
  const samples = [];
  for (const hours of [0, 2, 12, 24, 25, 336]) {
    const h = await home(
      1,
      { savedAt: now - hours * 3600000, paused: true, speed: 10 },
      [{ name: "Ada", createdAt: 1, needs: meters(100) }],
    );
    if (h.clock !== START_CLOCK || h.wallet.balance !== 1000)
      throw Error("Çevrimdışı saat veya bakiye değişti");
    const needs = { ...h.people[0].record.needs };
    for (const k of keys) {
      const prior = samples.at(-1)?.needs[k] ?? 100;
      if (
        !Number.isFinite(needs[k]) ||
        needs[k] < 0 ||
        (hours === 0
          ? needs[k] !== 100
          : hours <= 24
            ? needs[k] >= prior
            : needs[k] !== prior)
      )
        throw Error("Çevrimdışı ihtiyaç sınırı: " + hours + "h " + k);
    }
    samples.push({ hours, needs });
  }
  return samples;
}

// A sleeping resident can legitimately hold a ticket for hours. Track lack of
// progress, not total ticket age. Observe both route and action progress.
export function observeStall(state, p, minutes) {
  const head = p.queue.list[0];
  const busy = head || p.route.length || p.care || p.pair || p.pending;
  const mark = busy
    ? [
        head?.ticket,
        p.record.cell,
        p.route.length,
        p.pending?.elapsed,
        p.pair?.event.remaining,
        p.care?.elapsed,
      ].join("|")
    : null;
  state.minutes = mark && mark === state.mark ? state.minutes + minutes : 0;
  state.mark = mark;
  state.longest = Math.max(state.longest, state.minutes);
  if (state.minutes >= 120 && !state.flagged) {
    state.count++;
    state.flagged = true;
  }
  if (!state.minutes) state.flagged = false;
}

export async function run({
  mode,
  days,
  people,
  seed,
  profile = "mixed",
  pets = "both",
}) {
  const animals = [
    tarcin,
    { name: "Fındık", breed: "corgi", coat: "honey", temper: "curious" },
  ];
  const h = await home(
    seed,
    {
      pets:
        pets === "both" ? animals : pets === "cat" ? animals.slice(0, 1) : [],
    },
    residents(people, profile, seed),
  );
  if (h.people.length !== people || h.wallet.sandbox || !h.robot)
    throw Error("Geçersiz başlangıç hanesi");
  h.setSpeed(10);
  const actor = h.people[0],
    job = mode === "spam" ? "art" : mode;
  const employed = jobs.includes(job);
  if (employed) actor.record.career.job = job;
  const easel = h.items.find((i) => i.data.id === "easel");
  if (mode === "spam" && !easel) throw Error("Tuval yok");
  // Catalogue prices are fixed. Measure purchasing power against the same basket.
  const basket = ["bed", "sofa", "plant"].reduce(
    (sum, id) => sum + catalog.find((x) => x.id === id).price,
    0,
  );
  const economy = {
    basket,
    dailyBalances: [],
    start: h.wallet.balance,
    income: 0,
    expenses: 0,
    aid: 0,
    sales: 0,
    saleIncome: 0,
    peakInventory: 0,
    fullMinutes: 0,
    minimum: h.wallet.balance,
  };
  const queue = { attempts: 0, rejected: 0, maxDepth: 0 };
  const stats = h.people.map((p) => ({
    personality: { ...p.record.personality },
    minimum: meters(100),
    critical: meters(0),
    criticalMinutes: 0,
    emotions: {},
    socialStarts: 0,
    stall: { mark: null, minutes: 0, longest: 0, count: 0 },
  }));
  const petsReport = h.pets.map(({ data }) => ({
    breed: data.breed,
    walkingMinutes: 0,
    nestingMinutes: 0,
  }));
  const robot = { minimumBattery: 100, sweepingMinutes: 0, movingMinutes: 0 };
  const pairs = new WeakSet();
  let ledgerTail,
    day = -1,
    attempts = 0;
  const end = START_CLOCK + DAY * days;
  for (let n = 0; h.clock < end; n++) {
    const before = h.clock,
      d = Math.floor(before / DAY);
    if (n > 4000 * days) throw Error("Saat ilerlemiyor");
    if (d !== day) {
      day = d;
      attempts = 0;
    }
    if (
      employed &&
      attempts < (mode === "spam" ? 16 : 2) &&
      workingHours(before) &&
      !actor.queue.list.length
    ) {
      attempts++;
      queue.attempts++;
      const accepted =
        mode === "spam"
          ? h.enqueue(actor, {
              type: "item",
              item: easel,
              index: 0,
              label: "Resim yap",
            })
          : h.queueWork(actor) === undefined;
      if (!accepted) queue.rejected++;
    }
    if (
      mode === "social" &&
      !attempts &&
      workingHours(before) &&
      !actor.queue.list.length
    ) {
      attempts++;
      const batch = [];
      if (people > 1) {
        const kind = ["talk", "joke", "argue", "hug"][d % 4];
        batch.push({
          type: "social",
          kind,
          other: h.people[1 + (d % (people - 1))],
          label: kind,
        });
      }
      for (const pet of h.pets)
        batch.push({ type: "pet", kind: "pet", pet, label: "Sev" });
      queue.attempts += batch.length;
      if (batch.length && !h.enqueue(actor, ...batch))
        queue.rejected += batch.length;
    }
    queue.maxDepth = Math.max(queue.maxDepth, actor.queue.list.length);
    h.step(50);
    if (!Number.isFinite(h.clock) || h.clock <= before)
      throw Error("Saat durdu veya bozuldu");
    const minutes = Math.min(end, h.clock) - before;
    // Sample at the end of each frame. Weight by the simulated clock, including sleep.
    for (const [i, p] of h.people.entries()) {
      const s = stats[i],
        r = p.record;
      let critical = false;
      for (const key of keys) {
        const v = r.needs[key];
        if (!Number.isFinite(v) || v < 0 || v > 100)
          throw Error("İhtiyaç sınırı: " + key);
        s.minimum[key] = Math.min(s.minimum[key], v);
        if (v <= CRITICAL_AT) {
          critical = true;
          s.critical[key] += minutes;
        }
      }
      if (critical) s.criticalMinutes += minutes;
      const mood = r.emotion?.trigger;
      if (mood) s.emotions[mood] = (s.emotions[mood] ?? 0) + minutes;
      if (p.pair && p.pair.a === p && !pairs.has(p.pair)) {
        pairs.add(p.pair);
        s.socialStarts++;
      }
      queue.maxDepth = Math.max(queue.maxDepth, p.queue.list.length);
      observeStall(s.stall, p, minutes);
    }
    for (const [i, { animal }] of h.pets.entries()) {
      if (animal.walking) petsReport[i].walkingMinutes += minutes;
      if (animal.nesting) petsReport[i].nestingMinutes += minutes;
    }
    const b = h.robot.bot;
    robot.minimumBattery = Math.min(robot.minimumBattery, b.battery);
    if (b.sweeping) robot.sweepingMinutes += minutes;
    if (b.moving) robot.movingMinutes += minutes;
    const works = actor.record.works;
    if (works.length > limit) throw Error("Koleksiyon sınırı");
    economy.peakInventory = Math.max(economy.peakInventory, works.length);
    if (works.length === limit) economy.fullMinutes += minutes;
    if (employed && works.length) {
      const cash = h.wallet.balance;
      if (
        sellWork(actor.record, works[0], h.wallet, Math.floor(h.clock / DAY))
      ) {
        economy.sales++;
        economy.saleIncome += h.wallet.balance - cash;
      }
    }
    // The game's ledger only retains twelve entries. Read deltas before rollover.
    const { ledger, balance } = h.wallet;
    if (ledgerTail !== ledger.at(-1)) {
      const start = ledgerTail ? ledger.lastIndexOf(ledgerTail) + 1 : 0;
      if (ledgerTail && !start) throw Error("Hesap hareketi atlandı");
      for (const e of ledger.slice(start)) {
        if (e.amount < 0) economy.expenses -= e.amount;
        else if (e.label === "Mahalle desteği") economy.aid += e.amount;
        else economy.income += e.amount;
      }
      ledgerTail = ledger.at(-1);
    }
    if (
      !Number.isSafeInteger(balance) ||
      balance < 0 ||
      balance !==
        economy.start + economy.income + economy.aid - economy.expenses
    )
      throw Error("Hesap tutarsız");
    economy.minimum = Math.min(economy.minimum, balance);
    if (h.clock >= START_CLOCK + DAY * (economy.dailyBalances.length + 1))
      economy.dailyBalances.push(balance);
  }
  Object.assign(economy, {
    end: h.wallet.balance,
    baskets: h.wallet.balance / basket,
    netPerDay: round((h.wallet.balance - economy.start) / days),
    inventory: actor.record.works.length,
    created: actor.record.works.length + economy.sales,
    shifts: actor.record.career.shifts[job] ?? 0,
    level: employed ? level(actor.record.career, job) : null,
  });
  for (const [i, p] of h.people.entries()) {
    const s = stats[i],
      r = p.record;
    s.ties = Object.entries(r.ties ?? {}).map(
      ([key, { trust, closeness, tension, memories }]) => ({
        other: h.people.findIndex((p) => p.record.personKey === key) + 1,
        trust,
        closeness,
        tension,
        memories: memories.length,
      }),
    );
    s.habits = (r.habits ?? []).filter(
      (habit) => strength(habit, h.clock) >= 3,
    ).length;
    s.stall = { count: s.stall.count, longest: s.stall.longest };
  }
  Object.assign(robot, { cleaned: h.robot.bot.cleaned });
  for (const [i, { data }] of h.pets.entries())
    petsReport[i].bond = data.bond ?? 0;
  return JSON.parse(
    JSON.stringify(
      {
        mode,
        days,
        people,
        seed,
        profile,
        pets,
        economy,
        queue,
        robot,
        animals: petsReport,
        residents: stats,
        minimum: Math.min(...stats.flatMap((s) => Object.values(s.minimum))),
        criticalPct:
          (100 * stats.reduce((t, s) => t + s.criticalMinutes, 0)) /
          (days * DAY * people),
        stalls: stats.reduce((t, s) => t + s.stall.count, 0),
      },
      (_, v) => (typeof v === "number" ? round(v) : v),
    ),
  );
}
