// Karakter görünümü. Kayıtta yalnızca seçenek kimlikleri saklanır.
export type Option = { id: string; label: string; color: number };

export const hairStyles = { kisa: "Kısa", topuz: "Topuz", uzun: "Uzun" };
export type HairStyle = keyof typeof hairStyles;

export const hairColors: Option[] = [
  { id: "kahve", label: "Koyu kahve", color: 0x493134 },
  { id: "siyah", label: "Siyah", color: 0x1e1a1b },
  { id: "sari", label: "Sarı", color: 0xd7a13b },
  { id: "kizil", label: "Kızıl", color: 0xa5462f },
  { id: "gri", label: "Gri", color: 0xb9b4ae },
];

export const skinTones: Option[] = [
  { id: "acik", label: "Açık", color: 0xffd9b8 },
  { id: "bugday", label: "Buğday", color: 0xffb481 },
  { id: "esmer", label: "Esmer", color: 0xd68f5c },
  { id: "koyu", label: "Koyu", color: 0x8a5a3c },
];

export type Outfit = {
  id: string;
  label: string;
  top: number;
  sleeve: number;
  legs: number;
};

export const outfits: Outfit[] = [
  {
    id: "turuncu",
    label: "Turuncu tişört",
    top: 0xffac21,
    sleeve: 0xffa622,
    legs: 0x304363,
  },
  {
    id: "yesil",
    label: "Yeşil kazak",
    top: 0x3f8f6b,
    sleeve: 0x3f8f6b,
    legs: 0x2f3e46,
  },
  {
    id: "kirmizi",
    label: "Kırmızı gömlek",
    top: 0xc9483a,
    sleeve: 0xc9483a,
    legs: 0x2b2d42,
  },
  {
    id: "mor",
    label: "Mor sweatshirt",
    top: 0x7a5ea8,
    sleeve: 0x7a5ea8,
    legs: 0x3b3b4f,
  },
];

export const heights = { kisa: "Kısa", orta: "Orta", uzun: "Uzun" };
export const frames = { ince: "İnce", orta: "Orta", genis: "Geniş" };
export type Look = {
  height?: keyof typeof heights;
  frame?: keyof typeof frames;
  hair: HairStyle;
  hairColor: string;
  skin: string;
  outfit: string;
};

export const defaultLook: Look = {
  hair: "topuz",
  hairColor: "kahve",
  skin: "bugday",
  outfit: "turuncu",
};

const isHair = (value: unknown): value is HairStyle =>
  typeof value === "string" && Object.hasOwn(hairStyles, value);
const has = (options: readonly { id: string }[], id: unknown) =>
  options.some((option) => option.id === id);

// Kayıttan gelen veya elle yazılmış veriyi geçerli seçeneklere indirger.
export function normalizeLook(value: unknown): Look {
  const v = (
    typeof value === "object" && value !== null ? value : {}
  ) as Record<string, unknown>;
  return {
    ...(typeof v.height === "string" && Object.hasOwn(heights, v.height)
      ? { height: v.height as keyof typeof heights }
      : {}),
    ...(typeof v.frame === "string" && Object.hasOwn(frames, v.frame)
      ? { frame: v.frame as keyof typeof frames }
      : {}),
    hair: isHair(v.hair) ? v.hair : defaultLook.hair,
    hairColor: has(hairColors, v.hairColor)
      ? (v.hairColor as string)
      : defaultLook.hairColor,
    skin: has(skinTones, v.skin) ? (v.skin as string) : defaultLook.skin,
    outfit: has(outfits, v.outfit) ? (v.outfit as string) : defaultLook.outfit,
  };
}

export const colorOf = (options: readonly Option[], id: string) =>
  (options.find((option) => option.id === id) ?? options[0]).color;

export const outfitOf = (id: string) =>
  outfits.find((outfit) => outfit.id === id) ?? outfits[0];
