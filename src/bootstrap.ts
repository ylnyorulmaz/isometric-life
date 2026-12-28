import { start } from "./main";

start().catch((error) => {
  console.error(error);
  document.querySelector<HTMLElement>("#hint")!.textContent =
    "Oda veya kayıt yüklenemedi. Kayıt üzerine yazılmadı.";
});
