import { dayOf, writePage, type Journal } from "./journal.ts";
import { formatClock, MINUTES_PER_DAY } from "./time.ts";
import { formatCalendarUi } from "./season.ts";
import type { WorldState } from "./world.ts";

export function journalView(
  book: Journal,
  world: WorldState,
  clock: () => number,
  blocked: () => boolean,
  closeMenu: () => void,
  save: () => void,
  persistent: boolean,
) {
  const panel = document.querySelector<HTMLDialogElement>("#journal")!;
  const editor = panel.querySelector("textarea")!;
  const previous = panel.querySelector<HTMLButtonElement>("#older")!;
  const next = panel.querySelector<HTMLButtonElement>("#newer")!;
  const today = panel.querySelector<HTMLButtonElement>("#today")!;
  const status = panel.querySelector("output")!;
  const list = panel.querySelector("ol")!;
  let day = 0,
    revision = 0;
  function show(target: number) {
    day = Math.max(0, Math.min(target, dayOf(clock())));
    const date = formatCalendarUi(
      day * MINUTES_PER_DAY,
      world.calendarStart,
      "",
      world.timeZone,
    );
    panel.querySelector("h3")!.textContent =
      date.dayLine + " · " + (day + 1) + ". gün";
    previous.disabled = day === 0;
    next.disabled = today.disabled = day === dayOf(clock());
    editor.value = book.pages[day] ?? "";
    editor.scrollTop = 0;
    list.replaceChildren();
    const archive = book.archive?.[day];
    if (archive) {
      const summary = document.createElement("li");
      summary.className = "journal-archive";
      const title = document.createElement("strong");
      title.textContent = "Arşiv özeti · " + archive.count + " eski olay";
      summary.append(title);
      for (const text of archive.highlights) {
        const line = document.createElement("span");
        line.textContent = text;
        summary.append(line);
      }
      list.append(summary);
    }
    for (const e of book.events) {
      if (dayOf(e.minute) !== day) continue;
      const row = document.createElement("li"),
        stamp = document.createElement("time");
      stamp.textContent = formatClock(e.minute).time;
      row.append(stamp, document.createTextNode(e.count && e.count > 1 ? e.text + " · " + e.count + " kez" : e.text));
      list.append(row);
    }
    if (!list.childElementCount)
      list.textContent = "Bu gün için kayıtlı bir olay yok.";
    list.scrollTop = 0;
  }
  function open() {
    if (blocked() || document.querySelector("dialog[open]")) return;
    closeMenu();
    show(dayOf(clock()));
    panel.showModal();
    fit();
    panel.scrollTop = 0;
  }
  document.querySelector<HTMLButtonElement>("#journal-close")!.onclick = () =>
    panel.close();
  document.querySelector<HTMLButtonElement>("#journal-menu")!.onclick = open;
  // A soft keyboard can shrink the visual viewport without resizing the canvas.
  const fit = () => {
    const vp = window.visualViewport;
    if (!vp || !panel.open) return;
    panel.style.setProperty(
      "--journal-height",
      Math.max(120, vp.height - 24) + "px",
    );
    panel.style.top = vp.offsetTop + "px";
    panel.style.bottom = innerHeight - vp.height - vp.offsetTop + "px";
    if (document.activeElement === editor)
      editor.scrollIntoView({ block: "nearest" });
  };
  window.visualViewport?.addEventListener("resize", fit);
  previous.onclick = () => show(day - 1);
  next.onclick = () => show(day + 1);
  today.onclick = () => show(dayOf(clock()));
  editor.oninput = () => {
    writePage(book, day, editor.value);
    revision++;
    status.textContent = persistent ? "Kaydediliyor…" : "Yalnızca bu oturumda";
    save();
  };
  panel.onclose = () => {
    if (revision) save();
  };
  document.querySelector<HTMLButtonElement>("#open-journal")!.onclick = open;
  window.addEventListener("keydown", (e) => {
    if (typeof e.key !== "string") return;
    if (
      e.key.toLowerCase() !== "j" ||
      e.repeat ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      e.isComposing
    )
      return;
    if (
      e.target instanceof HTMLElement &&
      (e.target.isContentEditable || e.target.closest("input,textarea,select"))
    )
      return;
    if (panel.open) panel.close();
    else open();
  });
  status.textContent = persistent
    ? "Otomatik kayıt açık"
    : "Yalnızca bu oturumda";
  return {
    get open() {
      return panel.open;
    },
    get revision() {
      return revision;
    },
    saved(version: number, ok: boolean) {
      if (version !== revision || !version || !persistent) return;
      status.textContent = ok
        ? "Kaydedildi"
        : "Kayıt başarısız. Yeniden deneniyor.";
    },
  };
}
