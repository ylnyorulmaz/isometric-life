import { MINUTES_PER_DAY } from "./time.ts";

export type Moment = { minute: number; text: string; routine?: string; count?: number };
export type Journal = { pages: Record<string, string>; events: Moment[] };
export const dayOf = (clock: number) => Math.floor(clock / MINUTES_PER_DAY);
export const MAX_EVENTS = 240;

// Automatic history rolls over independently. Handwritten pages never expire.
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
        .slice(-MAX_EVENTS)
        .map(({ minute, text, routine, count }) =>
          typeof routine === "string" && routine.length > 0 && routine.length <= 100
            ? { minute, text, routine, count: count && Number.isSafeInteger(count) && count > 0 ? Math.min(9999, count) : 1 }
            : { minute, text })
    : [];
  return { pages, events };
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
  book.events.push(routine ? { minute, text, routine, count: 1 } : { minute, text });
  if (book.events.length > MAX_EVENTS) {
    const i = book.events.findIndex(e => e.routine && dayOf(e.minute) < dayOf(minute));
    book.events.splice(Math.max(0, i), 1);
  }
}
