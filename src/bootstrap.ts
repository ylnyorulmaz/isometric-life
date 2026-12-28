import { NewerSaveError } from "./saves";
import { start } from "./main";

start().catch((error) => {
  console.error(error);
  document.querySelector<HTMLElement>("#hint")!.textContent =
    error instanceof NewerSaveError
      ? "Bu kayıt daha yeni bir sürümle oluşturulmuş. Sayfayı yenile. Kayıt üzerine yazılmadı."
      : "Oda veya kayıt yüklenemedi. Kayıt üzerine yazılmadı.";
});
