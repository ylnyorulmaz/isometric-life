// Oyun içi günlük kaydı ve oyuncuya gösterilen sade hata bildirimi.
// Teknik ayrıntılar yalnızca konsola ve bellekteki kısa kayda yazılır;
// oyuncu her zaman ne olduğunu ve ne yapabileceğini anlatan bir cümle görür.

export type Level = "info" | "warn" | "error";
// Only anonymous operational metadata belongs here. Never pass a save or journal.
export type Context = {
  phase?: string;
  version?: number;
  model?: string;
  plot?: number;
  target?: number;
  residents?: number;
  persistent?: boolean;
  existing?: boolean;
  day?: number;
  items?: number;
  attempts?: number;
  elapsedMs?: number;
  line?: number;
  column?: number;
};
export type Entry = {
  at: string;
  level: Level;
  event: string;
  detail?: string;
  context?: Context;
  count?: number;
  source?: string;
};
const entries: Entry[] = [];
function clean(value: string) {
  return value
    .replace(/(?:https?|file|blob|data):[^\s]+/gi, "[URL]")
    .replace(
      /(bearer\s+|(?:token|password|secret|api_key)\s*[:=]\s*)[^\s&]+/gi,
      "$1***",
    )
    .replace(/[\r\n]+/g, " ")
    .slice(0, 500);
}
export function isFailure(error: unknown, ...names: string[]) {
  try {
    for (let i = 0; i < 4 && error && typeof error === "object"; i++) {
      const e = error as { name?: string; inner?: unknown; cause?: unknown };
      if (e.name && names.includes(e.name)) return true;
      error = e.inner ?? e.cause;
    }
  } catch {
    /* A rejection can be an unreadable proxy. */
  }
  return false;
}
export function log(
  level: Level,
  event: string,
  detail?: unknown,
  context?: Context,
) {
  const entry: Entry = {
    at: new Date().toISOString(),
    level,
    event: clean(event),
  };
  try {
    if (context) {
      entry.context = { ...context };
      if (context.model) entry.context.model = clean(context.model);
    }
    if (detail instanceof Error) {
      entry.detail = clean(detail.name + ": " + detail.message);
      const source = detail.stack?.match(/\bavlu\.js:\d+:\d+/)?.[0];
      if (source) entry.source = source;
    } else if (detail != null)
      entry.detail =
        typeof detail === "object" ? "[object]" : clean(String(detail));
  } catch {
    entry.detail = "[unreadable]";
  }
  const prev = entries.at(-1);
  if (
    level !== "info" &&
    prev &&
    prev.level === level &&
    prev.event === entry.event &&
    prev.detail === entry.detail &&
    prev.source === entry.source &&
    prev.context?.phase === entry.context?.phase &&
    prev.context?.model === entry.context?.model &&
    prev.context?.plot === entry.context?.plot &&
    Date.parse(entry.at) - Date.parse(prev.at) < 10000
  ) {
    entry.count = (prev.count ?? 1) + 1;
    entries[entries.length - 1] = entry;
    return entry;
  }
  entries.push(entry);
  if (entries.length > 100) entries.shift();
  try {
    console[level]("[SUDE]", entry.event, JSON.stringify(entry));
  } catch {
    /* Diagnostics must never interrupt play. */
  }
  return entry;
}
export function recentLog(): Entry[] {
  return entries.map((e) =>
    e.context ? { ...e, context: { ...e.context } } : { ...e },
  );
}

export function blockGame(message: string) {
  const cover = document.querySelector<HTMLElement>("#arrival");
  if (!cover) return;
  for (const dialog of document.querySelectorAll<HTMLDialogElement>(
    "dialog[open]",
  ))
    dialog.close();
  for (const child of document.body.children) {
    if (child !== cover && child instanceof HTMLElement) child.inert = true;
  }
  cover.classList.remove("ready");
  cover.classList.add("fatal");
  cover.setAttribute("role", "alert");
  cover.textContent = message;
}

export const friendly = {
  unexpected:
    "Beklenmedik bir sorun oldu. Sorun sürerse sayfayı yenileyebilirsin.",
  action: "Bu işlem şu an yapılamadı. Biraz sonra tekrar dene.",
  reset: "Oyun sıfırlanamadı. Sayfayı yenileyip tekrar dene.",
  parcel: "Parsel değiştirilemedi. Evin olduğu gibi duruyor.",
  quota:
    "Kayıt alanı dolu. Sekmeyi açık tut ve cihazda yer aç. Kayıt tekrar denenecek.",
  stopped:
    "Oyun bir hata nedeniyle durdu. Otomatik kayıt durduruldu. Son kayıttan devam etmek için sayfayı yenile.",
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
  const text = box.querySelector("span");
  if (!text) return;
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
export function tellPlayer(
  message: string,
  { now = Date.now(), force = false } = {},
) {
  if (!force && message === friendly.unexpected && now - lastShown < QUIET_MS)
    return false;
  if (message === friendly.unexpected) lastShown = now;
  const target = noteElement();
  if (!target) return false;
  target.show(message);
  return true;
}

/** Logs a failure and tells the player in plain words. */
export function report(
  event: string,
  error: unknown,
  message: string = friendly.unexpected,
  context?: Context,
) {
  log("error", event, error, context);
  return tellPlayer(message);
}

let installed = false;
/** Catches uncaught errors and rejected promises anywhere in the page. */
export function installErrorHandlers(
  target: Pick<Window, "addEventListener"> = window,
) {
  if (installed) return;
  installed = true;
  target.addEventListener("error", (event) => {
    const e = event as ErrorEvent;
    report("Yakalanmamış hata", e.error ?? e.message, friendly.unexpected, {
      line: e.lineno,
      column: e.colno,
    });
  });
  target.addEventListener("unhandledrejection", (event) => {
    report("İşlenmeyen asenkron hata", (event as PromiseRejectionEvent).reason);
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
