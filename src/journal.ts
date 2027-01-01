import { historicalMoney } from "./currency.ts";
import { MINUTES_PER_DAY } from "./time.ts";

export type Moment = { minute: number; text: string; routine?: string; count?: number };
export type DayArchive = { count: number; highlights: string[] };
export type Journal = {
  pages: Record<string, string>;
  events: Moment[];
  archive?: Record<string, DayArchive>;
};
export const dayOf = (clock: number) => Math.floor(clock / MINUTES_PER_DAY);
export const MAX_EVENTS = 240;

// Keep the recent timeline bounded; each older day retains a count and up
// to four representative non-routine moments. Authored pages never expire.
const MAX_HIGHLIGHTS = 4;
function archiveMoment(book: Journal, e: Moment) {
  const day = dayOf(e.minute);
  const archive = (book.archive ??= {});
  const summary = (archive[day] ??= { count: 0, highlights: [] });
  summary.count = Math.min(Number.MAX_SAFE_INTEGER, summary.count + (e.count ?? 1));
  if (!e.routine && !summary.highlights.includes(e.text)) {
    if (summary.highlights.length === MAX_HIGHLIGHTS) summary.highlights.shift();
    summary.highlights.push(e.text);
  }
}
function trim(book: Journal, clock: number) {
  while (book.events.length > MAX_EVENTS) {
    const i = book.events.findIndex(e => e.routine && dayOf(e.minute) < dayOf(clock));
    const [old] = book.events.splice(Math.max(0, i), 1);
    archiveMoment(book, old);
  }
}
export function readJournal(raw?: Partial<Journal>): Journal {
  const pages: Journal["pages"] = {};
  for (const [key, text] of Object.entries(raw?.pages ?? {})) {
    if (/^(0|[1-9]\d*)$/.test(key) && typeof text === "string" && text.trim())
      pages[key] = text;
  }
  const events = Array.isArray(raw?.events)
    ? raw.events
        .filter(
          (e) =>
            e &&
            Number.isSafeInteger(e.minute) &&
            e.minute >= 0 &&
            typeof e.text === "string" &&
            e.text.trim(),
        )
        .map(({ minute, text, routine, count }) =>
          typeof routine === "string" && routine.length > 0 && routine.length <= 100
            ? { minute, text: historicalMoney(text), routine, count: count && Number.isSafeInteger(count) && count > 0 ? Math.min(9999, count) : 1 }
            : { minute, text: historicalMoney(text) })
    : [];
  const book: Journal = { pages, events };
  if (raw?.archive && typeof raw.archive === "object" && !Array.isArray(raw.archive)) {
    for (const [day, a] of Object.entries(raw.archive)) {
      if (!/^(0|[1-9]\d*)$/.test(day) || !Number.isSafeInteger(Number(day)) ||
          !a || !Number.isSafeInteger(a.count) || a.count <= 0) continue;
      (book.archive ??= {})[day] = {
        count: a.count,
        highlights: Array.isArray(a.highlights)
          ? [...new Set(a.highlights.filter((t): t is string => typeof t === "string" && !!t.trim()))].slice(-MAX_HIGHLIGHTS).map(historicalMoney)
          : [],
      };
    }
  }
  trim(book, events.at(-1)?.minute ?? 0);
  return book;
}
export function writePage(book: Journal, day: number, text: string) {
  if (text.trim()) book.pages[day] = text;
  else delete book.pages[day];
}
export function recordMoment(book: Journal, clock: number, text: string, routine?: string) {
  const minute = Math.floor(clock);
  // A single daily line per routine. Player choices and attachment memories
  // remain individual events and take precedence in the limited history.
  if (routine && text.trim()) {
    const prior = book.events.find(e => e.routine === routine && dayOf(e.minute) === dayOf(minute));
    if (prior) {
      prior.count = Math.min(9999, (prior.count ?? 1) + 1);
      return;
    }
  }
  if (
    !text.trim() ||
    book.events.some(
      (e) => !routine && !e.routine && e.text === text && minute >= e.minute && minute - e.minute < 60,
    )
  )
    return;
  book.events.push(routine ? { minute, text, routine, count: 1 } : { minute, text: historicalMoney(text) });
  trim(book, minute);
}
