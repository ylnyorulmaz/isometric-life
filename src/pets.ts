import type { Cell } from "./catalog.ts";
import type { CatMemory } from "./catMemory.ts";
import { isCell, sanitizeName, type WorldRecord } from "./state.ts";
import { readBond } from "./petCare.ts";

export const MAX_PETS = 6;
export const breeds = {
  cat: "Kedi",
  corgi: "Corgi",
  lab: "Labrador",
  dachshund: "Dachshund",
};
export const coats = {
  ginger: ["Sarman", 0xf47b19, 0xb44411],
  black: ["Siyah", 0x352f39, 0x211e26],
  snow: ["Beyaz", 0xfff8eb, 0xd8c5ae],
  grey: ["Gri tekir", 0x919198, 0x504b55],
  honey: ["Bal rengi", 0xe5aa59, 0xae6831],
  cocoa: ["Çikolata", 0x89503b, 0x533025],
} as const;
export const temperaments = {
  calm: "Sakin",
  playful: "Oyuncu",
  curious: "Meraklı",
};
export type Pet = {
  name: string;
  breed: keyof typeof breeds;
  coat: keyof typeof coats;
  temper: keyof typeof temperaments;
};
// bond grows when residents pet and play with the animal (0–100).
export type PetRecord = Pet & { petKey?: string; cell?: Cell; memory?: CatMemory; bond?: number };
export const tarcin: Pet = {
  name: "Tarçın",
  breed: "cat",
  coat: "ginger",
  temper: "playful",
};
export const colorsFor = (breed: Pet["breed"]): Pet["coat"][] =>
  breed === "cat"
    ? ["ginger", "black", "snow", "grey"]
    : ["honey", "black", "snow", "cocoa"];
export function readPets(world?: WorldRecord): PetRecord[] {
  const result: PetRecord[] = [];
  if (Array.isArray(world?.pets))
    for (const p of world.pets.slice(0, MAX_PETS)) {
      if (
        !p ||
        !Object.hasOwn(breeds, p.breed) ||
        !colorsFor(p.breed).includes(p.coat) ||
        !Object.hasOwn(temperaments, p.temper)
      )
        continue;
      result.push({
        name: sanitizeName(p.name, breeds[p.breed]),
        breed: p.breed,
        coat: p.coat,
        temper: p.temper,
        cell: isCell(p.cell) ? p.cell : undefined,
        memory: p.memory,
        ...(typeof p.petKey === "string" && /^pet-[a-z0-9-]{1,80}$/i.test(p.petKey)
          ? { petKey: p.petKey } : {}),
        ...(readBond(p.bond) ? { bond: readBond(p.bond) } : {}),
      });
    }
  // An empty list is the player's choice. Saves from before pets get Tarçın.
  if (Array.isArray(world?.pets) && world.pets.length === 0) return result;
  return result.length
    ? result
    : [{ ...tarcin, cell: world?.catCell, memory: world?.catMemory }];
}
