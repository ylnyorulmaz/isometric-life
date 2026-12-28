import { NewerSaveError } from "./saves";
import { start } from "./main";
import { friendly, installErrorHandlers, log } from "./log";

installErrorHandlers();
start().catch((error) => {
  log("error", "Oyun başlatılamadı", error);
  document.querySelector<HTMLElement>("#hint")!.textContent =
    error instanceof NewerSaveError ? friendly.newerSave : friendly.load;
});
