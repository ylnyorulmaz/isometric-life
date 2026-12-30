import { NewerSaveError } from "./saves";
import { start } from "./main";
import { blockGame, friendly, installErrorHandlers, log } from "./log";
import { openStore, type Store } from "./store";
import { recoveryPanel } from "./recovery";

installErrorHandlers();
const cover = document.querySelector<HTMLElement>("#arrival")!;
async function boot() {
  const began = performance.now();
  let store: Store | undefined;
  log("info", "Oyun başlatılıyor");
  try {
    store = await openStore();
    await start(store);
    requestAnimationFrame(() => {
      if (cover.classList.contains("fatal")) return;
      cover.classList.add("ready");
      log("info", "Oyun hazır", undefined, {
        elapsedMs: Math.round(performance.now() - began),
      });
    });
  } catch (error) {
    log("error", "Oyun başlatılamadı", error);
    blockGame(
      error instanceof NewerSaveError ? friendly.newerSave : friendly.load,
    );
    if (store?.restore && !(error instanceof NewerSaveError)) {
      const panel = recoveryPanel(store, store.restore.bind(store));
      const button = document.createElement("button");
      button.textContent = "Yedekten kurtar";
      button.onclick = () => void panel.show();
      cover.append(button);
    }
  }
}

// Waiting tabs must load only after the previous owner has left.
if (navigator.locks) {
  const waiting = setTimeout(() => {
    cover.textContent =
      "SUDE başka bir sekmede açık. Devam etmek için o sekmeyi kapat.";
  }, 500);
  const released = new Promise<void>((resolve) =>
    window.addEventListener("pagehide", () => resolve(), { once: true }),
  );
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) location.reload();
  });
  void navigator.locks
    .request("sude:avlu:writer", async () => {
      clearTimeout(waiting);
      cover.textContent = "SUDE · Ev hazırlanıyor…";
      await boot();
      await released;
    })
    .catch(() => {
      clearTimeout(waiting);
      blockGame(friendly.load);
    });
} else void boot();
