// Oyun içi günlük kaydı ve oyuncuya gösterilen sade hata bildirimi.
// Teknik ayrıntılar yalnızca konsola ve bellekteki kısa kayda yazılır;
// oyuncu her zaman ne olduğunu ve ne yapabileceğini anlatan bir cümle görür.

export type Level = "info" | "warn" | "error";
export type Entry = { at: string; level: Level; event: string; detail?: string };

const LIMIT = 100;
const entries: Entry[] = [];

function describe(detail: unknown): string | undefined {
  if (detail === undefined || detail === null) return;
  if (detail instanceof Error) return detail.name + ": " + detail.message;
  if (typeof detail === "string") return detail;
  try {
    return JSON.stringify(detail);
  } catch {
    return String(detail);
  }
}

/** Records a technical event. Never shown to the player. */
export function log(level: Level, event: string, detail?: unknown) {
  const entry: Entry = { at: new Date().toISOString(), level, event };
  const text = describe(detail);
  if (text) entry.detail = text.slice(0, 500);
  entries.push(entry);
  if (entries.length > LIMIT) entries.splice(0, entries.length - LIMIT);
  const out = level === "error" ? console.error : level === "warn" ? console.warn : console.info;
  if (detail !== undefined) out("[SUDE]", event, detail);
  else out("[SUDE]", event);
  return entry;
}

/** The recent technical log, newest last, for bug reports. */
export function recentLog(): Entry[] {
  return entries.map((e) => ({ ...e }));
}

export const friendly = {
  unexpected:
    "Beklenmedik bir sorun oldu. Oyun devam ediyor; bir şey ters giderse sayfayı yenileyebilirsin.",
  action: "Bu işlem şu an yapılamadı. Biraz sonra tekrar dene.",
  reset: "Yeni oyun başlatılamadı. Sayfayı yenileyip tekrar dene.",
  parcel: "Parsel değiştirilemedi. Evin olduğu gibi duruyor.",
  save: "İlerleme kaydedilemedi. Tekrar denenecek; sayfayı şimdilik kapatma.",
  storage:
    "Bu tarayıcı kayıt tutmaya izin vermiyor. Oynayabilirsin, ama sekmeyi kapatınca ilerleme silinir.",
  load: "Ev yüklenemedi. Kaydın olduğu gibi duruyor; sayfayı yenileyip tekrar dene.",
  newerSave:
    "Bu kayıt oyunun daha yeni bir sürümüyle yapılmış. Sayfayı yenile; kaydın üzerine yazılmadı.",
  webgl:
    "Bu tarayıcı 3D sahneyi açamadı. Tarayıcı ayarlarında donanım hızlandırmayı açıp sayfayı yenile ya da güncel Chrome, Edge, Firefox veya Safari ile dene.",
} as const;

type Note = { show: (message: string) => void };

let note: Note | undefined;
let lastShown = 0;
const QUIET_MS = 30_000;

function noteElement(): Note | undefined {
  if (note) return note;
  if (typeof document === "undefined") return;
  const box = document.querySelector<HTMLElement>("#error-note");
  if (!box) return;
  const text = box.querySelector("span")!;
  const close = box.querySelector("button");
  let timer: ReturnType<typeof setTimeout> | undefined;
  const hide = () => {
    box.hidden = true;
    if (timer) clearTimeout(timer);
  };
  if (close) close.onclick = hide;
  note = {
    show(message) {
      text.textContent = message;
      box.hidden = false;
      if (timer) clearTimeout(timer);
      timer = setTimeout(hide, 9000);
    },
  };
  return note;
}

/** Shows a plain-language message to the player. Repeats of the same
 *  unexpected error are held back for 30 seconds so play is not flooded. */
export function tellPlayer(message: string, { now = Date.now(), force = false } = {}) {
  if (!force && message === friendly.unexpected && now - lastShown < QUIET_MS) return false;
  if (message === friendly.unexpected) lastShown = now;
  const target = noteElement();
  if (!target) return false;
  target.show(message);
  return true;
}

/** Logs a failure and tells the player in plain words. */
export function report(event: string, error: unknown, message: string = friendly.unexpected) {
  log("error", event, error);
  return tellPlayer(message);
}

let installed = false;
/** Catches uncaught errors and rejected promises anywhere in the page. */
export function installErrorHandlers(target: Pick<Window, "addEventListener"> = window) {
  if (installed) return;
  installed = true;
  target.addEventListener("error", (event) => {
    const e = event as ErrorEvent;
    report("Yakalanmamış hata", e.error ?? e.message);
  });
  target.addEventListener("unhandledrejection", (event) => {
    report("Yakalanmamış söz reddi", (event as PromiseRejectionEvent).reason);
  });
  (globalThis as { sudeLog?: () => Entry[] }).sudeLog = recentLog;
}

/** For tests only. */
export function resetLogForTests() {
  entries.length = 0;
  lastShown = 0;
  note = undefined;
  installed = false;
}
