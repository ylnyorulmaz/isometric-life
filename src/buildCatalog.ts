import type { Definition } from "./catalog.ts";
export const categories = [
  {id:"living", label:"Salon", icon:"🛋️", items:{sofa:"🛋️",stool:"🪑",table:"🪵",fireplace:"🔥",tv:"📺",shelf:"📚",phone:"☎️"}},
  {id:"kitchen", label:"Mutfak", icon:"🍳", items:{fridge:"🧊",dining:"🍽️",range:"🍳",coffee:"☕",tea:"🫖",icecream:"🍦"}},
  {id:"bedbath", label:"Yatak & banyo", icon:"🛁", items:{bed:"🛏️",mirror:"🪞",bathtub:"🛁",shower:"🚿",sink:"🧼",toilet:"🚽",laundry:"🧺"}},
  {id:"music", label:"Müzik", icon:"🎵", items:{guitar:"🎸",piano:"🎹",drumkit:"🥁",stereo:"📻",turntable:"💿"}},
  {id:"hobbies", label:"Hobi & oyun", icon:"🎨", items:{chess:"♟️",computer:"🖥️",easel:"🎨",modeltrain:"🚂",pingpong:"🏓",potterywheel:"🏺",sewing:"🧵",tavla:"🎲",telescope:"🔭",treadmill:"🏃",tripodcamera:"📷",woodbench:"🪚"}},
  {id:"garden", label:"Bahçe", icon:"🌿", items:{birdfeeder:"🐦",gardenbench:"🪑",grill:"🍖",lavender:"🪻",orchard:"🍎",swing:"🌳",vegetablebed:"🥕"}},
  {id:"pets", label:"Hayvanlar", icon:"🐾", items:{aquarium:"🐠",dogtoybox:"🎾",yarnbasket:"🧶"}},
  {id:"decor", label:"Dekor", icon:"🖼️", items:{painting:"🖼️",photos:"📸",plant:"🪴"}},
] as const;
export type CategoryId = typeof categories[number]["id"] | "all" | "favorites";
const lookup = new Map<string,{category: CategoryId;icon:string}>();
for(const category of categories)for(const [id,icon] of Object.entries(category.items))lookup.set(id,{category:category.id,icon});
export function catalogMeta(def:Definition) {
  return lookup.get(def.id) ?? {category:def.outdoor?"garden" as const:"decor" as const,icon:def.outdoor?"🌿":"📦"};
}
// Turkish i/ı and accented Latin letters should be searchable with either
// keyboard. Search the display name and identifier, never user HTML.
const normalize = (value:string) => value.toLocaleLowerCase("tr").normalize("NFD").replace(/\p{M}/gu,"").replace(/ı/g,"i");
export function catalogItems(catalog:Definition[],category:CategoryId,query="",favorites:ReadonlySet<string>=new Set()) {
  const terms=normalize(query).trim().split(/\s+/).filter(Boolean);
  return catalog.filter(def=>(category==="all" || (category==="favorites"?favorites.has(def.id):catalogMeta(def).category===category)) &&
    terms.every(term=>normalize(def.name+" "+def.id+" "+categories.find(c=>c.id===catalogMeta(def).category)?.label).includes(term)));
}
export function readFavorites(raw:unknown, catalog:Definition[]):Set<string> {
  const ids=new Set(catalog.map(d=>d.id));
  return new Set(Array.isArray(raw)?raw.filter((id):id is string=>typeof id==="string"&&ids.has(id)):[]);
}
