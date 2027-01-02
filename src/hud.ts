import { describe, type Emotion } from "./emotions.ts";
import {
  CRITICAL_AT,
  HUNGRY_AT,
  criticalKeys,
  keys,
  meters,
  mood,
  type Need,
  type Needs,
} from "./needs";
export function needsPanel(choose: (key: Need) => void) {
  const panel = document.querySelector<HTMLDetailsElement>("#needs")!;
  const header = panel.querySelector("summary")!;
  const container = panel.querySelector("div")!;
  // Open from the start except on very short (phone landscape) screens.
  let compact=innerHeight<520 || innerWidth<=740;
  panel.open = !compact;
  window.addEventListener("resize",()=>{const next=innerHeight<520||innerWidth<=740;if(next!==compact){compact=next;panel.open=!compact;}});
  const rows = keys.map((key) => {
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = "<span></span><output></output><i></i>";
    button.querySelector("span")!.textContent = meters[key].label;
    button.title = meters[key].label + " · tıkla: en uygun eşyayla karşıla";
    button.onclick = () => choose(key);
    container.append(button);
    const output = button.querySelector("output")!;
    const bar = button.querySelector("i")!;
    return { key, button, bar, output };
  });
  const note = document.querySelector<HTMLElement>("#emotion")!;
  const warning = document.querySelector<HTMLElement>("#need-warning");
  return (state: Needs, emotion?: Emotion) => {
    const current = emotion && describe(emotion);
    const reason = current?.reason ?? "";
    if (note.textContent !== reason) note.textContent = reason;
    const { label, lowest } = mood(state);
    const title =
      "Ruh hâli · " +
      (current?.label ?? label) +
      (state[lowest] <= 25 ? "  —  " + meters[lowest].label + " düşük" : "");
    if (header.textContent !== title) header.textContent = title;
    if (warning) {
      const low = criticalKeys(state);
      const text = low.length
        ? "⚠ Kritik: " + low.map((k) => meters[k].label).join(", ")
        : state.hunger<HUNGRY_AT?"Acıktı · Şakalardan daha az keyif alıyor":"";
      if (warning.textContent !== text) warning.textContent = text;
    }
    for (const { key, button, bar, output } of rows) {
      const value = Math.round(state[key]);
      const critical = state[key] <= CRITICAL_AT;
      if (button.classList.contains("critical") !== critical)
        button.classList.toggle("critical", critical);
      if (output.value === String(value)) continue;
      output.value = String(value);
      button.setAttribute(
        "aria-label",
        meters[key].label + " " + value + "/100, karşıla",
      );
      bar.style.setProperty("--value", value + "%");
      bar.style.setProperty(
        "--tone",
        value <= 25 ? "#be4934" : value < 50 ? "#d49332" : "#348568",
      );
    }
  };
}
