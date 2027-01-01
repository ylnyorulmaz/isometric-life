import {
  roles,
  setRole,
  type Role,
  feelings,
  stage,
  refusesHug,
  memoryLabels,
} from "./relationships.ts";
import { formatClock } from "./time.ts";
import { socialGains, socials, type Social } from "./social.ts";
import { meters, type Need } from "./needs.ts";
import type { CharacterRecord } from "./state.ts";

/** Plain summary of what a social action does to the acting resident. */
export function socialSummary(kind: Social, person: CharacterRecord) {
  const gains = socialGains(kind, person) as Partial<Record<Need, number>>;
  const parts = (Object.keys(gains) as Need[])
    .filter((key) => gains[key])
    .map((key) => meters[key].label + (gains[key]! > 0 ? " ↑" : " ↓"));
  return socials[kind].duration + " sn · " + parts.join(" · ");
}
export function socialDialog<T extends { record: CharacterRecord }>(
  changed: () => void,
  select: (person: T) => void,
  start: (a: T, b: T, kind: Social) => boolean,
) {
  const dialog = document.querySelector<HTMLDialogElement>("#social")!;
  const title = document.querySelector<HTMLElement>("#social-title")!;
  const partner = document.querySelector<HTMLSelectElement>("#partner")!;
  const role = document.querySelector<HTMLSelectElement>("#relation")!;
  role.replaceChildren(
    new Option("Belirtilmedi", ""),
    ...Object.entries(roles).map(([key, text]) => new Option(text, key)),
  );
  const choices = document.querySelector<HTMLElement>("#social-choices")!;
  const switchTo = document.querySelector<HTMLButtonElement>("#switch-person")!;
  const error = document.querySelector<HTMLElement>("#social-error")!;
  // A touch on a resident opens the dialog on pointerup. The synthesized
  // click at the same coordinates must not activate a newly exposed button.
  let pressedInside = false;
  dialog.addEventListener(
    "pointerdown",
    () => {
      pressedInside = true;
    },
    true,
  );
  dialog.addEventListener(
    "click",
    (event) => {
      if (event.detail > 0 && !pressedInside) {
        event.preventDefault();
        event.stopPropagation();
      }
      pressedInside = false;
    },
    true,
  );
  return (person: T, others: T[], initial?: T) => {
    pressedInside = false;
    if (!others.length) return;
    title.textContent = person.record.name + " · Sosyalleş";
    partner.replaceChildren(
      ...others.map((p, i) => new Option(p.record.name, String(i))),
    );
    partner.selectedIndex = initial ? others.indexOf(initial) : 0;
    const selected = () => others[partner.selectedIndex];
    error.textContent = "";
    function refresh() {
      const a = person.record,
        b = selected().record;
      const panel = dialog.querySelector<HTMLElement>("#connections")!;
      panel.replaceChildren();
      dialog.querySelector("#relation-label")!.textContent =
        a.name + " → " + b.name + " · İlişki (anında kaydedilir)";
      role.value = feelings(a, b).role ?? "";
      role.onchange = () => {
        setRole(a, b, (role.value || undefined) as Role | undefined);
        changed();
        refresh();
      };
      for (const [from, to] of [
        [a, b],
        [b, a],
      ]) {
        const t = feelings(from, to);
        const row = document.createElement("div"),
          title = document.createElement("strong"),
          stats = document.createElement("small");
        title.textContent =
          from.name +
          " → " +
          to.name +
          " · " +
          (t.role ? roles[t.role] + " · " : "") +
          (t.role && stage(t) === "Arkadaş"
            ? "Yakın"
            : t.role && stage(t) === "Yeni tanışıyor"
              ? "Henüz ortak anı yok"
              : stage(t));
        stats.textContent =
          "Yakınlık " +
          t.closeness +
          "   Güven " +
          t.trust +
          "   Gerginlik " +
          t.tension;
        row.append(title, stats);
        panel.append(row);
      }
      const memories = feelings(a, b).memories;
      if (memories.length) {
        const details = document.createElement("details"),
          summary = document.createElement("summary");
        summary.textContent = "Ortak anılar · " + memories.length;
        details.append(summary);
        for (const m of [...memories].reverse()) {
          const row = document.createElement("div"),
            when = formatClock(m.minute);
          row.textContent =
            when.day +
            ". gün " +
            when.time +
            " · " +
            m.place +
            " · " +
            (m.activity ?? memoryLabels[m.kind]) +
            " (" +
            (m.initiated ? a : b).name +
            ")";
          details.append(row);
        }
        panel.append(details);
      }
      const hug = choices.querySelector<HTMLButtonElement>(
        '[data-social="hug"]',
      )!;
      hug.disabled = refusesHug(b, a);
      error.textContent = hug.disabled
        ? b.name + " şu an sarılmak istemiyor. Önce konuşmayı dene."
        : "";
    }
    partner.onchange = refresh;
    switchTo.onclick = () => {
      dialog.close();
      select(selected());
    };
    choices.replaceChildren();
    for (const kind of Object.keys(socials) as Social[]) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.social = kind;
      const label = document.createElement("span");
      label.textContent = socials[kind].label;
      const effect = document.createElement("small");
      effect.textContent = socialSummary(kind, person.record);
      button.append(label, effect);
      button.title =
        kind === "argue"
          ? "İkisinin de keyfi ve enerjisi düşer"
          : "İkisinin de sosyalliği ve keyfi artar";
      button.onclick = () => {
        if (start(person, selected(), kind)) dialog.close();
        else error.textContent = "Sıra dolu. Önce bir eylemi çıkar.";
      };
      choices.append(button);
    }
    refresh();
    dialog.showModal();
  };
}
