// Removing a resident and resetting everything each take two confirmations.
import { test } from "node:test";
import assert from "node:assert/strict";
import { openMenu } from "../src/menu.ts";
import { readPets, tarcin } from "../src/pets.ts";

function fakeMenu(t) {
  const el = () => ({
    textContent: "",
    disabled: false,
    hidden: true,
    setAttribute() {},
    contains: () => false,
  });
  const dialog = {
    open: false,
    showModal() {
      this.open = true;
    },
    close() {
      this.open = false;
    },
  };
  const parts = {
    "#confirm-title": el(),
    "#confirm-text": el(),
    "#confirm-yes": el(),
    "#confirm-no": el(),
  };
  dialog.querySelector = (s) => parts[s];
  const elements = {
    "#menu-button": el(),
    "#menu": el(),
    "#new-character": el(),
    "#new-pet": el(),
    "#delete-character": el(),
    "#edit-personality": el(),
    "#new-game": el(),
    "#menu-note": el(),
    "#confirm": dialog,
  };
  const before = Object.getOwnPropertyDescriptor(globalThis, "document");
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: { querySelector: (s) => elements[s] ?? null, addEventListener() {} },
  });
  t.after(() => {
    if (before) Object.defineProperty(globalThis, "document", before);
    else delete globalThis.document;
  });
  return { elements, dialog, parts };
}

for (const [id, action] of [
  ["#delete-character", "remove"],
  ["#new-game", "reset"],
])
  test(id + " asks twice before acting", (t) => {
    const { elements, dialog, parts } = fakeMenu(t);
    const calls = [];
    openMenu({
      status: () => ({ count: 2, max: 6, persistent: true }),
      create() {},
      pets: () => 1,
      addPet() {},
      maxPets: 6,
      edit() {},
      remove: () => calls.push("remove"),
      selectedName: () => "Deniz",
      reset: () => calls.push("reset"),
    });
    elements[id].onclick();
    assert.ok(dialog.open);
    const first = parts["#confirm-title"].textContent;
    parts["#confirm-yes"].onclick();
    assert.deepEqual(calls, [], "one yes is not enough");
    assert.ok(dialog.open, "a second question follows");
    assert.notEqual(parts["#confirm-title"].textContent, first);
    parts["#confirm-yes"].onclick();
    assert.deepEqual(calls, [action]);
    assert.ok(!dialog.open);
  });

test("a household may have no pets; saves from before pets get Tarçın", () => {
  assert.deepEqual(readPets({ pets: [] }), []);
  assert.equal(readPets({}).length, 1);
  assert.equal(readPets({})[0].name, tarcin.name);
  assert.equal(readPets(undefined)[0].name, tarcin.name);
});
