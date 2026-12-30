import { NewerSaveError } from "./saves";
import { start } from "./main";
import { blockGame, friendly, installErrorHandlers, log } from "./log";

installErrorHandlers();
const cover = document.querySelector("#arrival");
const began = performance.now();
log("info", "Oyun başlatılıyor");
start()
  .then(() => {
    requestAnimationFrame(() => {
      if (cover?.classList.contains("fatal")) return;
      cover?.classList.add("ready");
      log("info", "Oyun hazır", undefined, {
        elapsedMs: Math.round(performance.now() - began),
      });
    });
  })
  .catch((error) => {
    log("error", "Oyun başlatılamadı", error);
    blockGame(
      error instanceof NewerSaveError ? friendly.newerSave : friendly.load,
    );
  });
