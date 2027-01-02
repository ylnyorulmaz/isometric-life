import type { WorldState } from "./world.ts";
import {
  houseTypes,
  plotStatus,
  residents,
  type NeighborhoodRecord,
} from "./neighborhoodState.ts";
import type { CharacterRecord } from "./state.ts";

export type Hood = {
  map: () => NeighborhoodRecord;
  here: () => CharacterRecord[];
  selectedName: () => string | undefined;
  goTo: (i: number) => void;
  move: (i: number) => void;
  build: (i: number, parcel: string, label: string) => void;
};

// Selection is local to this view. Only the house you are in runs.
export function neighborhood(
  world: WorldState,
  blocked: () => boolean,
  closeMenu: () => void,
  hood: Hood,
) {
  const map = document.querySelector<HTMLDialogElement>("#neighborhood")!;
  const grid = map.querySelector("section")!;
  const detail = map.querySelector("output")!;
  const tools = map.querySelector<HTMLElement>("#plot-actions")!;
  function button(label: string, run: () => void) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.onclick = () => {
      map.close();
      run();
    };
    tools.append(b);
  }
  function select(i: number) {
    const n = hood.map();
    const status = plotStatus(n, i);
    Array.from(grid.children).forEach((b, j) =>
      b.setAttribute("aria-pressed", String(j === i)),
    );
    const people = residents(n, i, hood.here());
    detail.textContent =
      plotLabel(n.plots[i].name, i) +
      " · " +
      (status === "here"
        ? "Buradasın · " + world.lotW + " × " + world.lotD + " kare"
        : status === "lived"
          ? "Sen yokken zaman duruyor"
          : status === "vacant"
            ? "Boş ev, kimse oturmuyor"
            : "Yerleşim yok") +
      (people.length ? " · Sakinler: " + people.join(", ") : "");
    tools.replaceChildren();
    const who = hood.selectedName();
    if (status === "lived") button("Bu eve git", () => hood.goTo(i));
    if ((status === "lived" || status === "vacant") && who)
      button(who + " buraya taşınsın", () => hood.move(i));
    if (status === "empty")
      for (const type of houseTypes)
        button(type.label + " kur", () => hood.build(i, type.id, type.label));
  }
  function draw() {
    const n = hood.map();
    grid.replaceChildren();
    n.plots.forEach((plot, i) => {
      const b = document.createElement("button");
      const state=plotStatus(n,i);
      const empty = state === "empty";
      b.setAttribute("aria-label", plot.name + ", numara " + (i + 1));
      b.innerHTML = "<i></i>" + (empty ? "" : "<em></em>") + "<span></span>";
      b.querySelector("span")!.textContent = plot.name;
      const badge=document.createElement("small");badge.textContent=state==="here"?"Buradasın":state==="empty"?"Boş arsa":state==="vacant"?"Boş ev":"Dolu ev";badge.className="plot-badge";b.append(badge);
      b.onclick = () => select(i);
      grid.append(b);
    });
  }
  function open() {
    if (blocked() || document.querySelector("dialog[open]")) return;
    closeMenu();
    draw();
    select(hood.map().active);
    map.showModal();
  }
  draw();
  document.querySelector<HTMLButtonElement>("#show-map")!.onclick = open;
  window.addEventListener("keydown", (e) => {
    if (typeof e.key !== "string") return;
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

// Old saves included the address in the generated house name.
export function plotLabel(name:string,index:number){
 const suffix=" · No. "+(index+1);
 return name.endsWith(suffix)?name:name+suffix;
}
