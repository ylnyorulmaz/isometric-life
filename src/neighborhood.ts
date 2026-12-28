import type { WorldState } from "./world.ts";

// Selection is local to this view. Parcel presets in build mode reset a world.
export function neighborhood(
  world: WorldState,
  blocked: () => boolean,
  closeMenu: () => void,
) {
  const map = document.querySelector<HTMLDialogElement>("#neighborhood")!;
  const grid = map.querySelector("section")!;
  const detail = map.querySelector("output")!;
  const names = [
    "İncir Evi",
    "Evimiz",
    "Boş arsa",
    "Boş arsa",
    "Ada Evi",
    "Limon Evi",
  ];
  function select(i: number) {
    Array.from(grid.children).forEach((button, j) =>
      button.setAttribute("aria-pressed", String(j === i)),
    );
    detail.textContent =
      names[i] +
      " · No. " +
      (i + 1) +
      " · " +
      (i === 1
        ? world.lotW + " × " + world.lotD + " kare"
        : names[i] === "Boş arsa"
          ? "Yerleşim yok"
          : "Komşu evi");
  }
  names.forEach((name, i) => {
    const button = document.createElement("button");
    button.setAttribute("aria-label", name + ", numara " + (i + 1));
    button.innerHTML =
      "<i></i>" +
      (name === "Boş arsa" ? "" : "<em></em>") +
      "<span>" +
      name +
      "</span>";
    button.onclick = () => select(i);
    grid.append(button);
  });
  function open() {
    if (blocked() || document.querySelector("dialog[open]")) return;
    closeMenu();
    select(1);
    map.showModal();
  }
  document.querySelector<HTMLButtonElement>("#show-map")!.onclick = open;
  window.addEventListener("keydown", (e) => {
    if (
      e.key.toLowerCase() !== "m" ||
      e.repeat ||
      e.altKey ||
      e.metaKey ||
      e.ctrlKey ||
      e.isComposing ||
      (e.target instanceof HTMLElement &&
        (e.target.isContentEditable ||
          e.target.closest("input,textarea,select")))
    )
      return;
    if (map.open) map.close();
    else open();
  });
  return map;
}
