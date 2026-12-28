import { MINUTES_PER_DAY } from "./time.ts";

export type Moment = { minute: number; text: string };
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
        .map(({ minute, text }) => ({ minute, text }))
    : [];
  return { pages, events };
}
export function writePage(book: Journal, day: number, text: string) {
  if (text.trim()) book.pages[day] = text;
  else delete book.pages[day];
}
export function recordMoment(book: Journal, clock: number, text: string) {
  const minute = Math.floor(clock);
  if (
    !text.trim() ||
    book.events.some(
      (e) => e.text === text && minute >= e.minute && minute - e.minute < 60,
    )
  )
    return;
  book.events.push({ minute, text });
  if (book.events.length > MAX_EVENTS) book.events.shift();
}
