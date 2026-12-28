import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { confirmDialog } from "../src/confirm.ts";
import { socialSummary } from "../src/socialDialog.ts";
import {
  friendly,
  log,
  recentLog,
  report,
  resetLogForTests,
  tellPlayer,
} from "../src/log.ts";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

function withDocument(t, elements) {
  const before = Object.getOwnPropertyDescriptor(globalThis, "document");
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: { querySelector: (s) => elements[s] ?? null },
  });
  t.after(() => {
    if (before) Object.defineProperty(globalThis, "document", before);
    else delete globalThis.document;
  });
}

function fakeDialog() {
  const dialog = new EventTarget();
  dialog.open = false;
  dialog.showModal = () => (dialog.open = true);
  dialog.close = () => {
    if (!dialog.open) return;
    dialog.open = false;
    dialog.dispatchEvent(new Event("close"));
  };
  return dialog;
}

test("build tool hints are not hidden at any screen size", () => {
  assert.doesNotMatch(html, /#build-status\{display:none\}/);
});

test("the page has the shortcut list, pause badge and error note", () => {
  for (const id of ["shortcuts", "pause-badge", "error-note", "show-shortcuts"])
    assert.match(html, new RegExp('id="' + id + '"'));
  for (const id of ["ccw", "out", "reset", "in", "cw"])
    assert.match(html, new RegExp('<button id="' + id + '"[^>]*title="'));
});

test("irreversible menu entries sit together at the end of the menu", () => {
  const menu = html.slice(html.indexOf('<div id="menu"'), html.indexOf('id="menu-note"'));
  const danger = menu.indexOf("Geri alınamaz");
  assert.ok(danger > 0);
  for (const id of ["shuffle", "delete-character", "new-game"])
    assert.ok(menu.indexOf('id="' + id + '"') > danger, id);
});

test("404 page explains the problem and links home without technical detail", () => {
  const page = readFileSync(new URL("../404.html", import.meta.url), "utf8");
  assert.match(page, /noindex/);
  assert.match(page, /Bu sayfa bulunamadı/);
  assert.match(page, /href="\/isometric-life\/"/);
  assert.doesNotMatch(page, /stack|Error:/);
});

test("closing the confirm dialog with Escape counts as no", async (t) => {
  const dialog = fakeDialog();
  const yes = {};
  const no = {};
  withDocument(t, {
    "#confirm": Object.assign(dialog, {
      querySelector: (s) => (s === "#confirm-title" || s === "#confirm-text" ? {} : null),
    }),
    "#confirm-yes": yes,
    "#confirm-no": no,
  });
  const answer = confirmDialog("Başlık", "Metin");
  assert.equal(dialog.open, true);
  dialog.close();
  assert.equal(await answer, false);
  assert.equal(yes.onclick, null);
});

test("the confirm dialog still answers yes once", async (t) => {
  const dialog = fakeDialog();
  const yes = {};
  const no = {};
  withDocument(t, {
    "#confirm": Object.assign(dialog, { querySelector: () => ({}) }),
    "#confirm-yes": yes,
    "#confirm-no": no,
  });
  const answer = confirmDialog("Başlık", "Metin", "Evet");
  yes.onclick();
  assert.equal(await answer, true);
  assert.equal(dialog.open, false);
});

test("social choices describe their effect in plain words", () => {
  const person = { personality: { bond: "talk" } };
  assert.equal(socialSummary("talk", person), "4 sn · Sosyallik ↑ · Eğlence ↑");
  assert.equal(
    socialSummary("argue", person),
    "4 sn · Sosyallik ↓ · Eğlence ↓ · Enerji ↓",
  );
});

test("the log keeps the last 100 entries and never stores huge details", (t) => {
  resetLogForTests();
  t.mock.method(console, "info", () => {});
  for (let i = 0; i < 130; i++) log("info", "olay " + i, "x".repeat(900));
  const entries = recentLog();
  assert.equal(entries.length, 100);
  assert.equal(entries[0].event, "olay 30");
  assert.equal(entries[99].detail.length, 500);
});

test("players get a plain message and repeats are held back", (t) => {
  resetLogForTests();
  t.mock.method(console, "error", () => {});
  const shown = [];
  const box = {
    hidden: true,
    querySelector: (s) => (s === "span" ? { set textContent(v) { shown.push(v); } } : null),
  };
  withDocument(t, { "#error-note": box });
  t.mock.timers.enable({ apis: ["setTimeout"] });
  assert.equal(report("bozuk", new TypeError("x is undefined")), true);
  assert.equal(box.hidden, false);
  assert.deepEqual(shown, [friendly.unexpected]);
  assert.doesNotMatch(shown[0], /TypeError|undefined/);
  assert.equal(report("bozuk", new Error("again")), false);
  assert.equal(tellPlayer(friendly.parcel), true);
  assert.equal(recentLog().at(-1).detail, "Error: again");
  t.mock.timers.tick(9000);
  assert.equal(box.hidden, true);
});
