export const genres = {
  scifi: "Bilim kurgu",
  mystery: "Polisiye",
  fantasy: "Fantastik",
  romance: "Romantik",
  history: "Tarih",
};
export type Genre = keyof typeof genres;
export type Reading = Partial<Record<Genre, number>>;
const kinds = Object.keys(genres) as Genre[];
export function readHistory(value: unknown): Reading {
  const counts: Reading = {};
  if (value && typeof value === "object")
    for (const k of kinds) {
      const n = (value as Reading)[k];
      if (n && Number.isSafeInteger(n) && n > 0)
        counts[k] = Math.min(n, 1000000);
    }
  return counts;
}
type Reader = { reading?: Reading };
export function favorite(p: Reader) {
  const scores = p.reading ?? {};
  const best = Math.max(...kinds.map((k) => scores[k] ?? 0));
  const winners = kinds.filter((k) => scores[k] === best);
  return best >= 3 && winners.length === 1 ? winners[0] : undefined;
}
export function finishBook(p: Reader, genre: Genre) {
  const before = favorite(p);
  const scores = (p.reading ??= {});
  scores[genre] = Math.min(1000000, (scores[genre] ?? 0) + 1);
  const after = favorite(p);
  return {
    bonus: before === genre ? 6 : 0,
    discovered: after !== before ? after : undefined,
  };
}
export function bookshelf(p: Reader) {
  const fav = favorite(p);
  return fav
    ? "★ " + genres[fav] + " · " + p.reading![fav] + " kitap"
    : "En az 3 kitapla tek başına öne çıkan tür favorin olur";
}
