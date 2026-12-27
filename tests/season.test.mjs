import { test } from "node:test";
import assert from "node:assert/strict";
import {
  addCalendarDays,
  calendarOnGameDay,
  formatCalendarUi,
  localTodayIso,
  seasonForIsoDate,
  seasonDecayModifiers,
} from "../src/season.ts";
import { START_CLOCK, MINUTES_PER_DAY } from "../src/time.ts";

test("calendar advances with game days", () => {
  assert.equal(addCalendarDays("2026-12-27", 1), "2026-12-28");
  assert.equal(calendarOnGameDay("2026-12-27", 5), "2027-01-01");
});

test("december is winter in format ui", () => {
  const ui = formatCalendarUi(
    START_CLOCK + MINUTES_PER_DAY * 2,
    "2026-12-27",
    "08:00",
    "Europe/Istanbul",
  );
  assert.match(ui.dayLine, /Aralık/);
  assert.match(ui.dayLine, /Kış/);
  assert.equal(seasonForIsoDate(ui.iso), "winter");
});

test("summer boosts hygiene decay", () => {
  const summer = seasonDecayModifiers("summer");
  const winter = seasonDecayModifiers("winter");
  assert.ok(summer.hygiene > winter.hygiene);
  assert.ok(winter.energy > summer.energy);
});

test("local today iso is yyyy-mm-dd", () => {
  assert.match(localTodayIso("UTC"), /^\d{4}-\d{2}-\d{2}$/);
});