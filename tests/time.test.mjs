import { test } from "node:test";
import assert from "node:assert/strict";
import {
  advance,
  daylight,
  formatClock,
  formatMinutes,
  isNight,
  MINUTES_PER_DAY,
  sanitizeClock,
  sanitizeSpeed,
  SLEEP_BOOST,
  START_CLOCK,
} from "../src/time.ts";

test("one real second is one game minute at 1× and scales with speed", () => {
  assert.equal(advance(0, 1, 1, false), 1);
  assert.equal(advance(0, 10, 2, false), 20);
  assert.equal(advance(0, 1, 3, false), 3);
  assert.equal(advance(5, 1, 0, false), 5);
  assert.equal(advance(5, -1, 1, false), 5);
  assert.equal(advance(5, NaN, 1, false), 5);
});

test("sleeping turns one second into one game hour", () => {
  assert.equal(SLEEP_BOOST, 60);
  assert.equal(advance(0, 1, 1, true), 60);
  assert.equal(advance(0, 9, 1, true), 9 * 60);
  assert.equal(advance(0, 9, 3, true), 9 * 60 * 3);
});

test("the clock and calendar roll over at midnight", () => {
  assert.deepEqual(formatClock(START_CLOCK), {
    time: "08:00",
    day: 1,
    weekday: "Pazartesi",
  });
  assert.deepEqual(formatClock(23 * 60 + 59), {
    time: "23:59",
    day: 1,
    weekday: "Pazartesi",
  });
  assert.deepEqual(formatClock(START_CLOCK + 16 * 60), {
    time: "00:00",
    day: 2,
    weekday: "Salı",
  });
  assert.deepEqual(formatClock(START_CLOCK + MINUTES_PER_DAY * 7), {
    time: "08:00",
    day: 8,
    weekday: "Pazartesi",
  });
  assert.equal(formatClock(0).time, "00:00");
});

test("the sun rises at six, peaks at one and sets at twenty", () => {
  assert.equal(daylight(3 * 60).sun, 0);
  assert.equal(daylight(3 * 60).night, 1);
  assert.equal(daylight(6 * 60).sun, 0);
  assert.equal(daylight(6 * 60).night, 0.5);
  assert.ok(daylight(20 * 60).sun < 1e-9);
  assert.ok(Math.abs(daylight(13 * 60).sun - 1) < 1e-9);
  assert.equal(daylight(13 * 60).night, 0);
  assert.ok(daylight(7 * 60).sun > 0 && daylight(7 * 60).night > 0);
  assert.ok(daylight(19 * 60).sun > 0 && daylight(19 * 60).night > 0);
  assert.equal(daylight(22 * 60).night, 1);
});

test("night runs from 22:00 to 06:00", () => {
  assert.equal(isNight(22 * 60), true);
  assert.equal(isNight(23 * 60 + 30), true);
  assert.equal(isNight(3 * 60), true);
  assert.equal(isNight(6 * 60), false);
  assert.equal(isNight(13 * 60), false);
  assert.equal(isNight(21 * 60 + 59), false);
});

test("damaged saved time falls back to a sane start", () => {
  assert.equal(sanitizeClock(undefined), START_CLOCK);
  assert.equal(sanitizeClock(-5), START_CLOCK);
  assert.equal(sanitizeClock("8"), START_CLOCK);
  assert.equal(sanitizeClock(1234.5), 1234.5);
  assert.equal(sanitizeSpeed(2), 2);
  assert.equal(sanitizeSpeed(7), 1);
  assert.equal(sanitizeSpeed(undefined), 1);
});
test("durations read as hours and minutes", () => {
  assert.equal(formatMinutes(180), "3 sa");
  assert.equal(formatMinutes(130.2), "2 sa 11 dk");
  assert.equal(formatMinutes(0), "1 dk");
});
