import { bookshelf } from "./reading.ts";
import type { CharacterRecord } from "./state.ts";
import { readAgency } from "./stories.ts";

export function showStory(
  dialog: HTMLDialogElement,
  person: CharacterRecord,
  decision: string,
  memories: string[],
  queue: () => string | undefined,
  save: () => void,
) {
  const el = (selector: string) => dialog.querySelector<HTMLElement>(selector)!;
  const wish = person.wish;
  el("h2").textContent = person.name + " · Bugün";
  el("h3").textContent = wish
    ? (wish.done ? "✓ " : "") + wish.label
    : "Bugün özel bir isteğim yok.";
  el("#wish-why").textContent =
    wish?.why ?? "Bir ev arkadaşı veya yeni bir eşya bana ilham verebilir.";
  el("#decision").textContent = decision;
  if (Object.keys(person.reading ?? {}).length) memories = [bookshelf(person), ...memories];
  const list = el("ul");
  list.replaceChildren(
    ...(memories.length
      ? memories
      : ["Henüz bir anı yok. Aynı eşyayı farklı günlerde kullanmayı dene."]
    ).map((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      return li;
    }),
  );
  const mode = dialog.querySelector("select")!;
  mode.value = readAgency(person.agency);
  mode.onchange = () => {
    person.agency = readAgency(mode.value);
    save();
  };
  const button = el("#wish-order");
  button.hidden = !wish || wish.done;
  el("#wish-notice").textContent = "";
  button.onclick = () => {
    const error = queue();
    if (error) el("#wish-notice").textContent = error;
    else dialog.close();
  };
  dialog.showModal();
}
