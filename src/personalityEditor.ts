import {
  balanced,
  budget,
  profiles,
  randomPersonality,
  total,
  traits,
  validPersonality,
  type Personality,
} from "./personality.ts";

const labels = {
  neat: [
    "Dağınık",
    "Titiz",
    "Titiz karakterler hijyenleri çok düşmeden yıkanır.",
  ],
  outgoing: [
    "Çekingen",
    "Dışa dönük",
    "Dışa dönük karakterler daha sık sohbet etmek ister.",
  ],
  active: ["Tembel", "Enerjik", "Enerjik karakterler daha hızlı yürür."],
  playful: [
    "Ciddi",
    "Oyuncu",
    "Ciddi karakterler okumayı tercih eder. Oyuncu karakterler daha sık eğlenmek ister.",
  ],
  kind: [
    "Huysuz",
    "Sevecen",
    "Sevecen karakterler sohbetten daha çok keyif alır ve yakındaki Tarçın’ı sever.",
  ],
};

export function personalityEditor() {
  const panel = document.querySelector<HTMLElement>("#personality")!;
  const tabs = document.querySelector<HTMLElement>("#creator-tabs")!;
  const appearance = document.querySelector<HTMLElement>(".creator-body")!;
  const save = document.querySelector<HTMLButtonElement>("#creator-save")!;
  const points = document.querySelector<HTMLElement>("#points")!;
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
    hint.textContent = "";
    refresh();
  };
  document.querySelector<HTMLButtonElement>("#roll")!.onclick = () => {
    draft = randomPersonality();
    hint.textContent = "";
    refresh();
  };
  const rows = traits.map((key) => {
    const [low, high, description] = labels[key];
    const row = document.createElement("label");
    row.innerHTML =
      '<span></span><output></output><span></span><input type="range" min="0" max="10" step="1">';
    row.firstElementChild!.textContent = low;
    row.querySelector("span:last-of-type")!.textContent = high;
    const slider = row.querySelector("input")!;
    slider.id = "trait-" + key;
    slider.setAttribute("aria-label", low + " – " + high);
    slider.setAttribute("aria-describedby", "trait-hint");
    slider.onfocus = () => (hint.textContent = description);
    slider.oninput = () => {
      draft[key] = slider.valueAsNumber;
      hint.textContent = description;
      refresh();
    };
    host.append(row);
    return { key, slider, score: row.querySelector("output")! };
  });
  function refresh() {
    for (const { key, slider, score } of rows)
      score.value = slider.value = String(draft[key]);
    const diff = budget - total(draft);
    points.textContent =
      diff === 0
        ? "25 / 25 puan"
        : diff > 0
          ? diff + " puan dağıt"
          : -diff + " puan azalt";
    points.dataset.ready = String(diff === 0);
    save.disabled = !validPersonality(draft);
    select.value =
      Object.entries(profiles).find(([, p]) =>
        traits.every((k) => draft[k] === p[k]),
      )?.[0] ?? "";
    if (!hint.textContent)
      hint.textContent = "25 puanı dağıt. Bir özelliğe dokunarak etkisini gör.";
  }
  return {
    begin(personality?: Personality) {
      draft = { ...(personality ?? balanced()) };
      tabs.hidden = !!personality;
      hint.textContent = "";
      refresh();
      show(!!personality);
    },
    read() {
      return validPersonality(draft) ? { ...draft } : undefined;
    },
  };
}
