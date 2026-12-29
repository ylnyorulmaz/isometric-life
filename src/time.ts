// Oyun içi zaman. 1× hızda 1 gerçek saniye = 1 oyun dakikasıdır.
export const MINUTES_PER_DAY = 24 * 60;
export const START_CLOCK = 8 * 60;
export const SPEEDS = [1, 2, 3, 5, 10] as const;
export type Speed = (typeof SPEEDS)[number];
// Herkes uyurken 1 gerçek saniye = 1 oyun saati. Uyku kazancı da saate uyar.
export const SLEEP_BOOST = 60;
export const SUNRISE = 6;
export const SUNSET = 20;
export const WEEKDAYS = [
  "Pazartesi",
  "Salı",
  "Çarşamba",
  "Perşembe",
  "Cuma",
  "Cumartesi",
  "Pazar",
];

// A player can settle in earlier than the autonomous bedtime.
export function bedtime(clock: number) {
  const hour = (clock % MINUTES_PER_DAY) / 60;
  return hour >= 20 || hour < 6;
}
export function sleepLabel(clock: number) {
  return bedtime(clock)
    ? "Gece uykusu · 06.00’ya kadar"
    : "Kestir · Enerji dolana kadar";
}
// Gece yatma saatleri: 22:00 ile 06:00 arası.
export const isNight = (clock: number) => {
  const hours =
    (((clock % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY) / 60;
  return hours >= 22 || hours < 6;
};

export const sanitizeClock = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) && value >= 0
    ? value
    : START_CLOCK;

export const sanitizeSpeed = (value: unknown): Speed =>
  SPEEDS.includes(value as Speed) ? (value as Speed) : 1;

// Geçen gerçek süreyi oyun dakikasına çevirir. Duraklatılmışsa saat durur.
export function advance(
  clock: number,
  seconds: number,
  speed: number,
  sleeping: boolean,
) {
  if (!Number.isFinite(seconds) || seconds <= 0 || speed <= 0) return clock;
  return clock + seconds * speed * (sleeping ? SLEEP_BOOST : 1);
}

const pad = (value: number) => String(value).padStart(2, "0");

export function formatClock(clock: number) {
  const total = Math.floor(clock);
  const day = Math.floor(total / MINUTES_PER_DAY);
  const minute = total % MINUTES_PER_DAY;
  return {
    time: pad(Math.floor(minute / 60)) + ":" + pad(minute % 60),
    day: day + 1,
    weekday: WEEKDAYS[day % 7],
  };
}

// "2 sa 10 dk". Süreler oyun saatine göredir.
export function formatMinutes(minutes: number) {
  const total = Math.max(1, Math.ceil(minutes));
  const h = Math.floor(total / 60),
    m = total % 60;
  return [h && h + " sa", m && m + " dk"].filter(Boolean).join(" ");
}

// Güneşin yüksekliği (1 tepe, 0 ufuk, eksi değerler gece), gündüz oranı ve
// gece oranı (0 tam gündüz, 1 tam gece). Alacakaranlık ufukta yaşanır.
export function daylight(clock: number) {
  const hours =
    (((clock % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY) / 60;
  const angle = (Math.PI * (hours - SUNRISE)) / (SUNSET - SUNRISE);
  const height = Math.sin(angle);
  return {
    angle,
    height,
    sun: Math.max(0, height),
    night: Math.min(1, Math.max(0, (0.3 - height) / 0.6)),
  };
}
export function activeRate(
  speed: Speed,
  paused: boolean,
  building: boolean,
  hidden: boolean,
) {
  return paused || building || hidden ? 0 : speed;
}
