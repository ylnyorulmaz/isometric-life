import test from "node:test";
import assert from "node:assert/strict";
import { household } from "./support/household.mjs";
test("day-end expenses and sign-off belong to the day being closed", async () => {
  const h = await household(1, { clock: 1439.98, companionSeeded: true }, [
    { name: "Deniz", createdAt: 1, agency: "manual" },
  ]);
  h.wallet.sandbox = false;
  h.step(50);
  const events = h.book.events.filter((e) =>
    /Ev giderleri|Gün 1 bitti/.test(e.text),
  );
  assert.equal(events.length, 2);
  for (const e of events) assert.equal(e.minute, 1439);
});
test("an editor's own shift progress does not become the opening of their story", async () => {
  const h = await household(
    2,
    {
      companionSeeded: true,
      instances: [{ uid: "shelf", defId: "shelf", x: 3, z: 3, rot: 0 }],
    },
    [{ name: "Deniz", createdAt: 1, agency: "manual" }],
  );
  const p = h.people[0],
    item = h.items.find((i) => i.data.id === "shelf");
  p.record.career.job = "edit";
  h.book.events.push({ minute: 479, text: "Tarçın bahçede." });
  h.enqueue(p, {
    type: "item",
    item,
    index: item.data.interactions.findIndex((a) => a.animation === "write"),
    label: "Öykü yaz",
  });
  for (let i = 0; i < 1000 && !p.record.works.length; i++) h.step(50);
  assert.match(p.record.works[0].text, /Tarçın bahçede/);
  assert.ok(h.book.events.some((e) => e.text.includes("Mesai")));
});
