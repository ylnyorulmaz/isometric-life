import { periods, strength } from "./habits.ts";
import type { CharacterRecord } from "./state.ts";
export function showHabits(
  dialog: HTMLDialogElement,
  p: CharacterRecord,
  home: number,
  clock: number,
  save: () => void,
) {
  dialog.querySelector("b")!.textContent = p.name + " · Alışkanlıklar";
  const list = dialog.querySelector("ul")!;
  function render() {
    list.replaceChildren();
    const habits = (p.habits ?? [])
      .filter((h) => h.home === home && strength(h, clock) > 0)
      .sort(
        (a, b) =>
          strength(b, clock) - strength(a, clock) || a.period - b.period,
      );
    for (const h of habits) {
      const row = document.createElement("li"),
        info = document.createElement("span"),
        progress = document.createElement("small"),
        forget = document.createElement("button");
      const count = strength(h, clock);
      info.textContent = h.label;
      progress.textContent =
        periods[h.period] + " · " + (count === 3 ? "Rutin" : count + "/3 gün");
      info.append(progress);
      forget.type = "button";
      forget.textContent = "Unut";
      forget.setAttribute(
        "aria-label",
        h.label + " · " + periods[h.period] + " alışkanlığını unut",
      );
      forget.onclick = () => {
        p.habits = p.habits?.filter((other) => other !== h);
        save();
        render();
      };
      row.append(info, forget);
      list.append(row);
    }
    if (!habits.length) {
      const empty = document.createElement("li");
      empty.textContent = "Bu evde henüz bir alışkanlık yok.";
      list.append(empty);
    }
  }
  render();
  dialog.showModal();
}
