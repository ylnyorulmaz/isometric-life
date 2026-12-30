import {
  decodeArchive,
  encodeArchive,
  MAX_BYTES,
  type Snapshot,
} from "./archive.ts";
import { NewerSaveError } from "./saves.ts";
import type { Store } from "./store.ts";

export function recoveryPanel(
  store: Store,
  restore: (data: Snapshot) => Promise<void>,
  current?: () => Snapshot,
) {
  const dialog = document.querySelector<HTMLDialogElement>("#recovery")!;
  const list = dialog.querySelector<HTMLElement>("section")!;
  const message = dialog.querySelector<HTMLElement>("output")!;
  const file = dialog.querySelector<HTMLInputElement>("input")!;
  const download = dialog.querySelector<HTMLButtonElement>("#export-save")!;
  const apply = dialog.querySelector<HTMLButtonElement>("#apply-save")!;
  const close = dialog.querySelector<HTMLButtonElement>("#close-save")!;
  let pending: Snapshot | undefined;
  let busy = false;
  let session = 0;

  function stage(data?: Snapshot, label = "") {
    pending = data;
    apply.hidden = !data;
    message.textContent = data
      ? label + " tüm mahalleyi değiştirecek. Devam edilsin mi?"
      : "";
  }
  close.onclick = () => dialog.close();
  dialog.oncancel = (e) => {
    if (busy) e.preventDefault();
  };
  dialog.onclose = () => {
    session++;
    stage();
    file.value = "";
  };
  download.hidden = !current;
  download.onclick = () => {
    stage();
    try {
      const blob = new Blob([encodeArchive(current!())], {
        type: "application/json",
      });
      if (blob.size > MAX_BYTES) throw new Error();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "SUDE-" + Date.now() + ".json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    } catch {
      message.textContent =
        "Dosya oluşturulamadı. En fazla 16 MB destekleniyor.";
    }
  };
  file.disabled = !store.restore;
  file.onchange = async () => {
    const selected = file.files?.[0];
    if (!selected) return;
    const id = ++session;
    stage();
    file.value = "";
    try {
      if (selected.size > MAX_BYTES) throw new Error();
      const raw = await selected.text();
      if (id === session) stage(decodeArchive(raw), "Dosyadaki kayıt");
    } catch (error) {
      if (id === session)
        message.textContent =
          error instanceof NewerSaveError
            ? "Bu yedek daha yeni bir oyun sürümü gerektiriyor."
            : "Geçersiz veya çok büyük yedek. SUDE JSON dosyası seç (en fazla 16 MB).";
    }
  };
  apply.onclick = async () => {
    if (!pending || busy) return;
    busy = true;
    dialog
      .querySelectorAll("button,input")
      .forEach((e) => e.setAttribute("disabled", ""));
    message.textContent = "Yükleniyor…";
    try {
      await restore(pending);
      location.reload();
    } catch {
      busy = false;
      dialog
        .querySelectorAll("button,input")
        .forEach((e) => e.removeAttribute("disabled"));
      stage();
      message.textContent =
        "Yedek yüklenemedi. Depolama alanını ve dosyayı kontrol et.";
    }
  };
  return {
    get open() {
      return dialog.open;
    },
    async show() {
      stage();
      list.replaceChildren();
      dialog.showModal();
      if (!store.backups) {
        message.textContent =
          "Geçici oturumda yalnızca indirme kullanılabilir.";
        return;
      }
      const id = ++session;
      try {
        const rows = await store.backups();
        if (id !== session) return;
        if (!rows.length) list.textContent = "Henüz otomatik yedek yok.";
        for (const row of rows) {
          const button = document.createElement("button");
          button.textContent =
            (row.key === "rollback" ? "Yükleme öncesi" : "Otomatik") +
            " · " +
            new Date(row.at).toLocaleString("tr-TR");
          button.onclick = () => {
            session++;
            stage(row.data, "Seçilen yedek");
          };
          list.append(button);
        }
      } catch {
        list.textContent = "Otomatik yedekler okunamadı.";
      }
    },
  };
}
