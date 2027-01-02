import { categories, catalogItems, catalogMeta, readFavorites, type CategoryId } from "./buildCatalog.ts";
import type { Turn } from "./rotation.ts";
// Sims tarzı build modu arayüzü ve araç seçimi.
import { money, type Wallet } from "./economy.ts";
import type { Definition } from "./catalog.ts";
import {
  floorSwatches,
  roofStyles,
  wallSwatches,
  type RoofStyle,
} from "./materials.ts";
import { parcels } from "./world.ts";

export type BuildTool =
  | "wall"
  | "window"
  | "door"
  | "floor"
  | "paint"
  | "place"
  | "move"
  | "erase"
  | "lot"
  | "roof"
  | "fence";

export type BuildHost = {
  wallet: Wallet;
  isActive: () => boolean;
  setActive: (active: boolean) => void;
  tool: () => BuildTool;
  setTool: (tool: BuildTool) => void;
  catalog: () => Definition[];
  placeId: () => string;
  turn: () => Turn;
  canRotate: () => boolean;
  setPlaceId: (id: string) => void;
  floorId: () => string;
  setFloorId: (id: string) => void;
  wallId: () => string;
  setWallId: (id: string) => void;
  roof: () => RoofStyle;
  setRoof: (style: RoofStyle) => void;
  fence: () => boolean;
  toggleFence: () => void;
  expandLot: () => void;
  applyParcel: (id: string) => void;
  undo: () => void;
};

const tools: { id: BuildTool; label: string }[] = [
  { id: "wall", label: "Duvar" },
  { id: "window", label: "Pencere" },
  { id: "door", label: "Kapı" },
  { id: "floor", label: "Zemin" },
  { id: "paint", label: "Boya" },
  { id: "place", label: "Eşya koy" },
  { id: "move", label: "Taşı" },
  { id: "erase", label: "Sil" },
  { id: "lot", label: "Parsel" },
  { id: "roof", label: "Çatı" },
  { id: "fence", label: "Çit" },
];

const hints: Record<BuildTool, string> = {
  wall: "Kare kenarına tıkla veya sürükle · Alt ile sil.",
  window: "Duvar kenarına pencere.",
  door: "Duvar kenarına kapı.",
  floor: "Zemin kaplaması seç, kareye boya.",
  paint: "Duvar rengi seç, duvara boya.",
  place: "Eşya seç · Döndür (R) · yeşil erişim oklarını boş bırak.",
  move: "Mobilyaya tıkla, yere taşı; döndür ile çevir.",
  erase: "Kaldırmak için mobilyaya tıkla.",
  lot: "Yeni parsel seç veya alanı genişlet.",
  roof: "Çatı tipi.",
  fence: "Bahçe çiti aç/kapa.",
};

export function openBuild(host: BuildHost) {
  const menuButton =
    document.querySelector<HTMLButtonElement>("#decorate-menu")!;
  const panel = document.querySelector<HTMLElement>("#build")!;
  const toolHost = document.querySelector<HTMLElement>("#build-tools")!;
  const context = document.querySelector<HTMLElement>("#build-context")!;
  const done = document.querySelector<HTMLButtonElement>("#build-done")!;
  const toggle = document.querySelector<HTMLButtonElement>("#decorate-toggle")!;
  const status = document.querySelector<HTMLElement>("#build-status")!;
  const floorHost = document.querySelector<HTMLElement>("#build-floors")!;
  const wallHost = document.querySelector<HTMLElement>("#build-walls")!;
  const catalogHost = document.querySelector<HTMLElement>("#build-catalog")!;
  const parcelHost = document.querySelector<HTMLElement>("#build-parcels")!;
  const roofHost = document.querySelector<HTMLElement>("#build-roofs")!;
  const expand = document.querySelector<HTMLButtonElement>("#build-expand")!;
  const fence = document.querySelector<HTMLButtonElement>("#build-fence")!;
  const erase = document.querySelector<HTMLButtonElement>("#wall-erase")!;
  erase.onclick = () =>
    erase.setAttribute(
      "aria-pressed",
      String(erase.getAttribute("aria-pressed") !== "true"),
    );
  const undoBtn = document.querySelector<HTMLButtonElement>("#build-undo")!;

  const fold = document.querySelector<HTMLButtonElement>("#catalog-toggle")!;
  const categoryHost = document.querySelector<HTMLElement>("#build-categories")!;
  const cards = document.querySelector<HTMLElement>("#build-cards")!;
  const rotate = document.querySelector<HTMLButtonElement>("#build-rotate")!;
  const catalogNav = document.querySelector<HTMLElement>("#build-catalog-nav")!;
  const prev = document.querySelector<HTMLButtonElement>("#catalog-prev")!;
  const next = document.querySelector<HTMLButtonElement>("#catalog-next")!;
  const search=document.querySelector<HTMLInputElement>("#catalog-search")!;
  const favorite=document.querySelector<HTMLButtonElement>("#catalog-favorite")!;
  const empty=document.querySelector<HTMLElement>("#catalog-empty")!;
  const favoriteKey="sude.catalog.favorites.v1";
  let favorites=new Set<string>();
  try { favorites=readFavorites(JSON.parse(localStorage.getItem(favoriteKey)??"[]"),host.catalog()); } catch { /* Preferences are optional. */ }
  search.oninput=()=>{if(search.value.trim()&&category!=="favorites")category="all";cards.scrollLeft=0;syncCatalog();};
  favorite.onclick=()=>{
    const id=host.placeId();
    if(!host.catalog().some(d=>d.id===id))return;
    if(favorites.has(id))favorites.delete(id);else favorites.add(id);
    try{localStorage.setItem(favoriteKey,JSON.stringify([...favorites]));}catch{/* Keep the session preference. */}
    syncCatalog();
  };
  let compact = false, category: CategoryId = "living";
  let catalogKey = "";
  const categoryButtons = new Map<CategoryId,HTMLButtonElement>();
  function categoryButton(id: CategoryId,label:string,icon:string){
    const b=document.createElement("button");b.type="button";b.dataset.category=id;
    b.textContent=icon+" "+label;b.onclick=()=>{category=id;cards.scrollLeft=0;syncCatalog();};
    categoryButtons.set(id,b);categoryHost.append(b);
  }
  categoryButton("all","Tümü","▦");
  categoryButton("favorites","Favoriler","★");
  for(const c of categories)categoryButton(c.id,c.label,c.icon);
  function navState(){
    prev.disabled=cards.scrollLeft<2;
    next.disabled=cards.scrollLeft+cards.clientWidth>=cards.scrollWidth-2;
  }
  cards.addEventListener("scroll",navState,{passive:true});
  if(typeof ResizeObserver!=="undefined")new ResizeObserver(navState).observe(cards);
  prev.onclick=()=>cards.scrollBy({left:-Math.max(160,cards.clientWidth*.85),behavior:"smooth"});
  next.onclick=()=>cards.scrollBy({left:Math.max(160,cards.clientWidth*.85),behavior:"smooth"});
  fold.onclick = () => {
    compact = !compact;
    refresh();
  };
  const toolButtons = tools.map((tool) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = tool.label;
    button.title = hints[tool.id];
    button.onclick = () => {
      host.setTool(tool.id);
      refresh();
    };
    toolHost.append(button);
    return { button, id: tool.id };
  });

  function paintSwatches(
    hostEl: HTMLElement,
    list: typeof floorSwatches,
    current: () => string,
    pick: (id: string) => void,
  ) {
    hostEl.replaceChildren();
    for (const swatch of list) {
      const button = document.createElement("button");
      button.type = "button";
      const dot = document.createElement("i");
      dot.style.background = "#" + swatch.color.toString(16).padStart(6, "0");
      button.append(dot, swatch.label);
      button.onclick = () => pick(swatch.id);
      hostEl.append(button);
    }
    return () => {
      for (const button of hostEl.querySelectorAll<HTMLButtonElement>(
        "button",
      )) {
        const id = list.find((s) => button.textContent?.includes(s.label))?.id;
        if (id) button.setAttribute("aria-pressed", String(id === current()));
      }
    };
  }

  const syncFloors = paintSwatches(
    floorHost,
    floorSwatches,
    () => host.floorId(),
    (id) => {
      host.setFloorId(id);
      host.setTool("floor");
      refresh();
    },
  );
  const syncWalls = paintSwatches(
    wallHost,
    wallSwatches,
    () => host.wallId(),
    (id) => {
      host.setWallId(id);
      host.setTool("paint");
      refresh();
    },
  );

  function syncCatalog() {
    const definitions=host.catalog(), visible=catalogItems(definitions,category,search.value,favorites);
    const selected=definitions.find(d=>d.id===host.placeId());
    favorite.disabled=!selected;
    favorite.textContent=selected?(favorites.has(selected.id)?"★ Favoriden çıkar":"☆ Favoriye ekle"):"☆ Favori";
    favorite.title=selected?.name??"";favorite.setAttribute("aria-pressed",String(!!selected&&favorites.has(selected.id)));
    empty.hidden=visible.length!==0;
    empty.textContent=category==="favorites"&&!search.value.trim()?"Favori eşya yok · Bir eşya seçip yıldızı kullan.":"Aramana uygun eşya yok.";
    const keyWillChange=()=>!catalogKey.startsWith(category+":");
    for(const [id,btn] of categoryButtons){
      btn.setAttribute("aria-pressed",String(id===category));
      if(id===category && keyWillChange()) {
        const start=btn.offsetLeft-categoryHost.offsetLeft;
        if(start<categoryHost.scrollLeft || start+btn.offsetWidth>categoryHost.scrollLeft+categoryHost.clientWidth) categoryHost.scrollLeft=Math.max(0,start-8);
      }
      btn.title=catalogItems(definitions,id,"",favorites).length+" eşya";
    }
    const key=category+":"+visible.map(d=>d.id).join(",");
    if(key!==catalogKey){
      const scroll=cards.scrollLeft;
      cards.replaceChildren();catalogKey=key;
      for(const def of visible){
        const button=document.createElement("button");
        button.type="button";button.className="catalog-card";button.dataset.itemId=def.id;
        const icon=document.createElement("span");icon.className="catalog-icon";icon.setAttribute("aria-hidden","true");icon.textContent=catalogMeta(def).icon;
        const name=document.createElement("strong");name.className="catalog-name";name.textContent=def.name;
        const detail=document.createElement("span");detail.className="catalog-detail";
        const price=document.createElement("span");price.className="catalog-price";
        const size=document.createElement("span");size.className="catalog-size";size.textContent=def.size.join("×");
        detail.append(price,size);button.append(icon,name,detail);
        button.onclick=()=>{
          host.setPlaceId(def.id);
          if(host.tool()!=="place")host.setTool("place");
          refresh();
        };
        cards.append(button);
      }
      cards.scrollLeft=scroll;
    }
    for(const button of cards.querySelectorAll<HTMLButtonElement>("button")){
      const def=visible.find(d=>d.id===button.dataset.itemId);
      if(!def)continue;
      const price=Math.ceil(def.price);
      button.disabled=!host.wallet.sandbox&&price>host.wallet.balance;
      const priceText=host.wallet.sandbox?"Serbest":money(price);
      button.querySelector(".catalog-price")!.textContent=priceText;
      button.querySelector(".catalog-name")!.textContent=(favorites.has(def.id)?"★ ":"")+def.name;
      button.setAttribute("aria-label",def.name+" · "+priceText+" · "+def.size.join("×")+" kare");
      button.setAttribute("aria-pressed",String(host.placeId()===def.id&&host.tool()==="place"));
    }
    catalogNav.hidden=visible.length===0;
    navState();
  }

  function syncParcels() {
    parcelHost.replaceChildren();
    for (const parcel of parcels) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = parcel.label;
      button.onclick = () => host.applyParcel(parcel.id);
      parcelHost.append(button);
    }
  }

  function syncRoofs() {
    roofHost.replaceChildren();
    for (const style of roofStyles) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = style.label;
      button.onclick = () => {
        host.setRoof(style.id);
        refresh();
      };
      button.setAttribute("aria-pressed", String(host.roof() === style.id));
      roofHost.append(button);
    }
  }

  function refresh() {
    const active = host.isActive();
    menuButton.setAttribute("aria-pressed", String(active));
    toggle.setAttribute("aria-pressed", String(active));
    panel.hidden = !active;
    const tool = host.tool();
    fold.hidden = !active || tool !== "place";
    if (fold.hidden) compact = false;
    panel.classList.toggle("compact", compact);
    fold.setAttribute("aria-expanded", String(!compact));
    const selected = tool==="place" && host.catalog().find(d => d.id === host.placeId());
    rotate.textContent = "Döndür ↻ · "+host.turn()*90+"°";
    rotate.disabled = !host.canRotate();
    rotate.title="Saat yönünde 90° döndür (R)";
    fold.textContent = compact ? "Kataloğu aç" : "Kataloğu daralt";
    erase.hidden = tool !== "wall" || !active;
    if (erase.hidden) erase.setAttribute("aria-pressed", "false");
    const budget = host.wallet.sandbox
      ? "Serbest inşaat"
      : money(host.wallet.balance);
    status.textContent =
      budget +
      " · " +
      (tool === "erase" && !host.wallet.sandbox
        ? "Satış %60 · Ücretsiz eşyalar " + money(0)
        : selected ? selected.name + " · "+host.turn()*90+"° · Yerleştirmek için zemine tıkla" : hints[tool]);
    const eraseTool = toolButtons.find((t) => t.id === "erase")!;
    eraseTool.button.textContent = host.wallet.sandbox ? "Sil" : "Sat";
    for (const { button, id } of toolButtons)
      button.setAttribute("aria-pressed", String(id === tool));
    context.querySelectorAll<HTMLElement>("[data-pane]").forEach((pane) => {
      const name = pane.dataset.pane ?? "";
      pane.hidden =
        name !== tool &&
        !(tool === "place" && name === "catalog") &&
        !(tool === "floor" && name === "floors") &&
        !(tool === "paint" && name === "walls") &&
        !(tool === "lot" && name === "parcels") &&
        !(tool === "roof" && name === "roofs") &&
        !(tool === "fence" && name === "fence");
    });
    if (tool === "place") syncCatalog();
    if (tool === "floor") syncFloors();
    if (tool === "paint") syncWalls();
    if (tool === "lot") syncParcels();
    if (tool === "roof") syncRoofs();
    fence.textContent = host.fence() ? "Çiti kapat" : "Çiti aç";
  }

  menuButton.onclick = () => {
    host.setActive(!host.isActive());
    refresh();
  };
  toggle.onclick = () => {
    host.setActive(!host.isActive());
    refresh();
  };
  done.onclick = () => {
    host.setActive(false);
    refresh();
  };
  expand.onclick = () => host.expandLot();
  fence.onclick = () => host.toggleFence();
  undoBtn.onclick = () => host.undo();

  return { refresh, close: () => (host.setActive(false), refresh()) };
}
