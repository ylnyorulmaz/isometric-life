// Zemin ve duvar kaplamaları (build modu).
export type Swatch = { id: string; label: string; color: number };

export const floorSwatches: Swatch[] = [
  { id: "tas", label: "Kum taşı", color: 0xdfbd92 },
  { id: "parke", label: "Parke", color: 0xeec597 },
  { id: "fayans", label: "Fayans", color: 0xd8e4e8 },
  { id: "cimen", label: "Çim", color: 0x7dad6a },
  { id: "beton", label: "Beton", color: 0xb9b2a8 },
  { id: "kilim", label: "Kilim", color: 0xb5805d },
];

export const wallSwatches: Swatch[] = [
  { id: "krem", label: "Krem", color: 0xf3e8d6 },
  { id: "yesil", label: "Yeşil", color: 0xb6cfb7 },
  { id: "mavi", label: "Mavi", color: 0x9ab8d4 },
  { id: "turuncu", label: "Turuncu", color: 0xe8a676 },
  { id: "antrasit", label: "Antrasit", color: 0x4a5550 },
];

export const roofStyles = [
  { id: "none", label: "Çatı yok" },
  { id: "flat", label: "Düz çatı" },
  { id: "gable", label: "Beşik" },
] as const;

export type RoofStyle = (typeof roofStyles)[number]["id"];

export const swatchColor = (list: Swatch[], id: string, fallback: number) =>
  list.find((s) => s.id === id)?.color ?? fallback;