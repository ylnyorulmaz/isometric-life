import type { Activity } from "./catalog.ts";
import { MINUTES_PER_DAY } from "./time.ts";

export const swingPivot = 2.68;
export const swingLength = 1.84;
// Fraction is shared by seat rig and occupant, including ease-in and stop.
export function swingAngle(fraction: number, rest: boolean) {
  const ease = Math.min(
    1,
    Math.max(0, fraction * 7),
    Math.max(0, (1 - fraction) * 7),
  );
  return (rest ? 0.1 : 0.27) * Math.sin(fraction * Math.PI * 6) * ease;
}
export function darkSky(clock: number) {
  const minute =
    ((clock % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  return minute >= 20 * 60 || minute < 6 * 60;
}
export const requiresDark = (kind?: Activity) =>
  kind === "scope-stars" || kind === "scope-duet";
export const pianoActivity = (kind?: Activity) =>
  kind === "piano-practice" ||
  kind === "piano-compose" ||
  kind === "piano-duet";
export const vinylActivity = (kind?: Activity) =>
  kind === "vinyl-listen" || kind === "vinyl-dance";
export const leisureNotes: Partial<Record<Activity, string>> = {
  "piano-practice": "piyanoda egzersiz yaptı",
  "piano-compose": "piyanoda kendi melodisini denedi",
  "scope-view": "teleskopla manzarayı inceledi",
  "scope-stars": "teleskopla yıldızları izledi",
  "swing-solo": "bahçe salıncağında sallandı",
  "swing-rest": "salıncakta dinlendi",
  "vinyl-listen": "pikapta plak dinledi",
  "yarn-wind": "yün yumağını sardı",
};
export const sharedLeisureNotes: Partial<Record<Activity, string>> = {
  "piano-duet": "dört el piyano çaldı",
  "scope-duet": "birlikte gökyüzüne baktı",
  "swing-chat": "salıncakta sohbet etti",
  "vinyl-dance": "pikapta çalan müzikle dans etti",
};
