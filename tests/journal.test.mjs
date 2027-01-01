import { test } from "node:test";
import assert from "node:assert/strict";
import {
  dayOf,
  readJournal,
  writePage,
  recordMoment,
  MAX_EVENTS,
} from "../src/journal.ts";
import { sanitizeWorld, serializeWorld } from "../src/world.ts";
import { SAVE_VERSION, upgradeSave } from "../src/saves.ts";
import { MemoryStore } from "../src/store.ts";

test("old worlds open with blank pages and malformed events are isolated", () => {
  assert.deepEqual(
    readJournal(
      upgradeSave({ world: { version: 1 }, characters: [] }).world.journal,
    ),
    { pages: {}, events: [] },
  );
  const book = readJournal({
    pages: { 0: "not", 1: 123, bad: "?", 2: " " },
    events: [
      null,
      { minute: 3, text: "Kedi" },
      { minute: -1, text: "!" },
      { minute: 4, text: 43 },
    ],
  });
  assert.deepEqual(book, {
    pages: { 0: "not" },
    events: [{ minute: 3, text: "Kedi" }],
  });
});
test("midnight creates a new page, clearing a page preserves other days and automatic notes", () => {
  const book = readJournal();
  writePage(book, dayOf(1439.99), "Dün");
  writePage(book, dayOf(1440), "Bugün");
  recordMoment(book, 1440, "Bir misafir geldi.");
  writePage(book, 1, " ");
  assert.deepEqual(book.pages, { 0: "Dün" });
  assert.equal(book.events.length, 1);
});
test("repeat events cool down for an hour, rolling history never removes authored pages", () => {
  const book = readJournal();
  writePage(book, 0, "Kalacak");
  recordMoment(book, 0, "A");
  recordMoment(book, 2, "B");
  recordMoment(book, 59.99, "A");
  assert.equal(book.events.length, 2);
  recordMoment(book, 60, "A");
  assert.equal(book.events.length, 3);
  for (let i = 0; i < MAX_EVENTS; i++) recordMoment(book, 100 + i, String(i));
  assert.equal(book.events.length, MAX_EVENTS);
  assert.equal(book.events[0].text, "0");
  assert.equal(book.pages[0], "Kalacak");
});
test("multiline Turkish prose survives a world round trip and resets with the household", async () => {
  const store = new MemoryStore();
  const journal = readJournal();
  const prose = "  Çınar Sokak\nŞu kediye bak! 🐈 <b>not</b>";
  writePage(journal, 4, prose);
  const world = serializeWorld(sanitizeWorld(undefined, []), {
    journal,
    version: SAVE_VERSION,
  });
  await store.save(world, []);
  assert.equal(
    readJournal(upgradeSave(await store.load()).world.journal).pages[4],
    prose,
  );
  await store.clear();
  assert.equal((await store.load()).world, undefined);
});

test("daily background events roll up across saves without hiding memories", () => {
  let book = readJournal();
  recordMoment(book, 1, "Tarçın kanepesini özledi.");
  recordMoment(book, 2, "Patik temizlik yaptı.", "cleaning");
  book = readJournal(book);
  recordMoment(book, 300, "Patik temizlik yaptı.", "cleaning");
  assert.equal(book.events.length, 2);
  assert.equal(book.events[1].count, 2);
  recordMoment(book, 1440, "Patik temizlik yaptı.", "cleaning");
  assert.equal(book.events[2].count, 1);
  for (let i=0;i<MAX_EVENTS-2;i++) recordMoment(book, 1450+i, "Anı " + i);
  assert.equal(book.events[0].text, "Tarçın kanepesini özledi.");
  assert.equal(book.events[1].minute, 1440);
});

test("evicted daily history becomes a compact archive and survives reload", () => {
  const book = readJournal();
  recordMoment(book, 1, "Patik", "cleaning");
  recordMoment(book, 2, "Patik", "cleaning");
  recordMoment(book, 3, "Piyano");
  writePage(book, 0, "Hatıram");
  for (let i=0;i<MAX_EVENTS;i++) recordMoment(book, 1440+i, "Yeni " + i);
  assert.equal(book.events.length, MAX_EVENTS);
  assert.deepEqual(book.archive[0], {count:3, highlights:["Piyano"]});
  const restored = readJournal(JSON.parse(JSON.stringify(book)));
  assert.deepEqual(restored.archive, book.archive);
  assert.equal(restored.pages[0], "Hatıram");
  const legacy = readJournal({events:Array.from({length:MAX_EVENTS+8},(_,i)=>({minute:i,text:"Eski "+i}))});
  assert.equal(legacy.archive[0].count, 8);
  assert.equal(legacy.archive[0].highlights.length, 4);
  assert.equal(legacy.events.length, MAX_EVENTS);
});

test("old generated Turkish-lira labels display as SL; handwritten notes are unchanged", () => {
  const b=readJournal({pages:{0:"100 ₺ notum"},events:[{minute:1,text:"Ev giderleri · 40 ₺"}],archive:{0:{count:1,highlights:["Bakiye 1.200 ₺"]}}});
  assert.equal(b.events[0].text,"Ev giderleri · 40 S\u0338");
  assert.equal(b.archive[0].highlights[0],"Bakiye 1.200 S\u0338");
  assert.equal(b.pages[0],"100 ₺ notum");
});
