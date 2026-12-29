import { NewerSaveError } from "./saves";
import { start } from "./main";
import { friendly, installErrorHandlers, log } from "./log";

installErrorHandlers();
const cover = document.querySelector("#arrival");
start()
  .then(() => {
    requestAnimationFrame(() => cover?.classList.add("ready"));
  })
  .catch((error) => {
    cover?.classList.add("ready");
    log("error", "Oyun başlatılamadı", error);
    document.querySelector<HTMLElement>("#hint")!.textContent =
      error instanceof NewerSaveError ? friendly.newerSave : friendly.load;
  });
