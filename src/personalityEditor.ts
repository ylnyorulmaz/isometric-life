import {
  balanced,
  choices,
  profiles,
  randomPersonality,
  traits,
  validPersonality,
  type Personality,
} from "./personality.ts";

const questions = {
  leisure: "Boş bir akşamı nasıl geçirir?",
  bond: "Yakınlığını nasıl gösterir?",
  pace: "Evde nasıl hareket eder?",
};
const labels = {
  variety: "O an ne isterse",
  books: "Kitap okur",
  company: "Birini arar",
  care: "Hayvanlarla ilgilenir",
  talk: "Sohbet eder",
  joke: "Şaka yapar",
  hug: "Sarılır",
  slow: "Ağır ağır",
  steady: "Rahat adımlarla",
  brisk: "Hızlı hızlı",
};
const hints = {
  variety: "O anki ihtiyaçlarına göre seçim yapar.",
  books: "Kitap okumayı tercih eder ve yalnızken daha geç sıkılır.",
  company:
    "Sohbeti daha sık arar ve telefon görüşmelerinden daha çok keyif alır.",
  care: "Boştayken yanındaki hayvanı sever ve bitkilerle ilgilenmeyi tercih eder.",
};
// A short read-only line such as "Kitap okur · Şaka yapar · Hızlı hızlı".
export function personalitySummary(p: Personality) {
  return traits.map((k) => labels[p[k]]).join(" · ");
}

export function personalityEditor() {
  const panel = document.querySelector<HTMLElement>("#personality")!;
  const tabs = document.querySelector<HTMLElement>("#creator-tabs")!;
  const appearance = document.querySelector<HTMLElement>(".creator-body")!;
  const save = document.querySelector<HTMLButtonElement>("#creator-save")!;
  const hint = document.querySelector<HTMLElement>("#trait-hint")!;
  const select = document.querySelector<HTMLSelectElement>("#profile")!;
  const host = document.querySelector<HTMLElement>("#traits")!;
  let draft = balanced();
  function show(personal: boolean) {
    panel.hidden = !personal;
    appearance.hidden = personal;
    for (const button of tabs.querySelectorAll("button"))
      button.setAttribute(
        "aria-pressed",
        String((button.dataset.page === "traits") === personal),
      );
  }
  for (const button of tabs.querySelectorAll("button"))
    button.onclick = () => show(button.dataset.page === "traits");
  for (const name of Object.keys(profiles)) select.add(new Option(name, name));
  select.onchange = () => {
    draft = { ...profiles[select.value as keyof typeof profiles] };
    refresh();
  };
  document.querySelector<HTMLButtonElement>("#roll")!.onclick = () => {
    draft = randomPersonality();
    refresh();
  };
  const rows = traits.map((key) => {
    const row = document.createElement("fieldset");
    const legend = document.createElement("legend");
    legend.textContent = questions[key];
    row.append(legend);
    const radios = choices[key].map((value) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = key;
      input.value = value;
      input.onchange = () => {
        draft = { ...draft, [key]: value };
        refresh();
      };
      const caption = document.createElement("span");
      caption.textContent = labels[value];
      label.append(input, caption);
      row.append(label);
      return input;
    });
    host.append(row);
    return { key, radios };
  });
  function refresh() {
    for (const { key, radios } of rows)
      for (const radio of radios) radio.checked = draft[key] === radio.value;
    hint.textContent =
      hints[draft.leisure] +
      (draft.bond === "hug"
        ? " Kendiliğinden sarılmak için iki tarafın da sarılmayı sevmesi gerekir."
        : "");
    save.disabled = !validPersonality(draft);
    select.value =
      Object.entries(profiles).find(([, p]) =>
        traits.every((k) => draft[k] === p[k]),
      )?.[0] ?? "";
  }
  return {
    begin(personality?: Personality) {
      draft = { ...(personality ?? balanced()) };
      tabs.hidden = !!personality;
      refresh();
      show(!!personality);
    },
    read() {
      return validPersonality(draft) ? { ...draft } : undefined;
    },
  };
}
