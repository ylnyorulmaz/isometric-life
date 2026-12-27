// Gerçek yerel takvim + mevsim; ihtiyaç düşüş hızını mevsime göre ayarlar.
import { keys, type Need } from "./needs.ts";
import { MINUTES_PER_DAY } from "./time.ts";

export type Season = "winter" | "spring" | "summer" | "autumn";

const MONTHS_TR = [
  "Ocak",
  "Şubat",
  "Mart",
  "Nisan",
  "Mayıs",
  "Haziran",
  "Temmuz",
  "Ağustos",
  "Eylül",
  "Ekim",
  "Kasım",
  "Aralık",
];

const WEEKDAYS_TR = [
  "Pazar",
  "Pazartesi",
  "Salı",
  "Çarşamba",
  "Perşembe",
  "Cuma",
  "Cumartesi",
];

export function resolvedTimeZone(fallback?: string) {
  try {
    return (
      fallback ||
      Intl.DateTimeFormat().resolvedOptions().timeZone ||
      "UTC"
    );
  } catch {
    return fallback || "UTC";
  }
}

export function localTodayIso(timeZone?: string): string {
  const tz = resolvedTimeZone(timeZone);
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const y = parts.find((p) => p.type === "year")?.value ?? "2000";
  const m = parts.find((p) => p.type === "month")?.value ?? "01";
  const d = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${y}-${m}-${d}`;
}

export function sanitizeCalendarStart(value: unknown, timeZone?: string) {
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value))
    return value;
  return localTodayIso(timeZone);
}

function parseIso(iso: string) {
  const y = Number(iso.slice(0, 4));
  const m = Number(iso.slice(5, 7));
  const d = Number(iso.slice(8, 10));
  return { y, m, d };
}

/** UTC gününden takvim günü ekle (ISO YYYY-MM-DD). */
export function addCalendarDays(iso: string, days: number) {
  const { y, m, d } = parseIso(iso);
  const utc = Date.UTC(y, m - 1, d + days);
  const dt = new Date(utc);
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(dt.getUTCDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

export function calendarOnGameDay(calendarStart: string, gameDay: number) {
  return addCalendarDays(calendarStart, Math.max(0, gameDay));
}

export function seasonForIsoDate(iso: string): Season {
  const month = parseIso(iso).m;
  if (month === 12 || month <= 2) return "winter";
  if (month >= 3 && month <= 5) return "spring";
  if (month >= 6 && month <= 8) return "summer";
  return "autumn";
}

export function seasonLabel(season: Season) {
  return (
    { winter: "Kış", spring: "İlkbahar", summer: "Yaz", autumn: "Sonbahar" }[
      season
    ] ?? season
  );
}

export function weekdayForIso(iso: string, timeZone?: string) {
  const tz = resolvedTimeZone(timeZone);
  const noon = new Date(iso + "T12:00:00");
  const wd = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    weekday: "short",
  }).format(noon);
  const map: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  return WEEKDAYS_TR[map[wd] ?? 0];
}

export function formatCalendarUi(
  clock: number,
  calendarStart: string,
  time: string,
  timeZone?: string,
) {
  const gameDay = Math.floor(clock / MINUTES_PER_DAY);
  const iso = calendarOnGameDay(calendarStart, gameDay);
  const season = seasonForIsoDate(iso);
  const { d, m } = { d: parseIso(iso).d, m: MONTHS_TR[parseIso(iso).m - 1] };
  return {
    clockLine: weekdayForIso(iso, timeZone) + " · " + time,
    dayLine: d + " " + m + " · " + seasonLabel(season),
    season,
    iso,
  };
}

export type DecayModifiers = Record<Need, number>;

export function seasonDecayModifiers(season: Season): DecayModifiers {
  const mod = Object.fromEntries(keys.map((k) => [k, 1])) as DecayModifiers;
  if (season === "winter") {
    mod.energy *= 1.22;
    mod.hunger *= 1.14;
    mod.social *= 1.1;
    mod.hygiene *= 0.88;
    mod.fun *= 0.96;
  } else if (season === "summer") {
    mod.hygiene *= 1.3;
    mod.energy *= 1.12;
    mod.hunger *= 1.06;
    mod.fun *= 1.1;
    mod.bladder *= 1.05;
  } else if (season === "spring") {
    mod.fun *= 1.08;
    mod.social *= 1.05;
  } else {
    mod.energy *= 1.05;
    mod.hygiene *= 1.04;
  }
  return mod;
}