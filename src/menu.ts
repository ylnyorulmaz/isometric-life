// Küçük oyun menüsü: yeni karakter, karakter silme, yeni oyun.
export type MenuActions = {
  status: () => { count: number; max: number; persistent: boolean };
  create: () => void;
  pets: () => number;
  addPet: () => void;
  maxPets: number;
  edit: () => void;
  remove: () => void;
  reset: () => void;
};

export function openMenu(actions: MenuActions) {
  const button = document.querySelector<HTMLButtonElement>("#menu-button")!;
  const panel = document.querySelector<HTMLElement>("#menu")!;
  const create = document.querySelector<HTMLButtonElement>("#new-character")!;
  const pet = document.querySelector<HTMLButtonElement>("#new-pet")!;
  pet.onclick = () => {
    show(false);
    actions.addPet();
  };
  const remove =
    document.querySelector<HTMLButtonElement>("#delete-character")!;
  const reset = document.querySelector<HTMLButtonElement>("#new-game")!;
  const note = document.querySelector<HTMLElement>("#menu-note")!;
  const dialog = document.querySelector<HTMLDialogElement>("#confirm")!;
  const title = dialog.querySelector<HTMLElement>("#confirm-title")!;
  const text = dialog.querySelector<HTMLElement>("#confirm-text")!;
  const yes = dialog.querySelector<HTMLButtonElement>("#confirm-yes")!;
  const no = dialog.querySelector<HTMLButtonElement>("#confirm-no")!;

  function show(open: boolean) {
    panel.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    if (!open) return;
    const { count, max, persistent } = actions.status();
    pet.disabled = actions.pets() >= actions.maxPets;
    pet.textContent =
      "Yeni evcil hayvan · " + actions.pets() + "/" + actions.maxPets;
    create.disabled = count >= max;
    remove.disabled = count <= 1;
    note.textContent =
      count +
      "/" +
      max +
      " karakter · " +
      (persistent ? "kayıt açık" : "kayıt kapalı, bu oturumla sınırlı");
  }

  function ask(
    heading: string,
    body: string,
    label: string,
    action: () => void,
  ) {
    title.textContent = heading;
    text.textContent = body;
    yes.textContent = label;
    yes.onclick = () => {
      dialog.close();
      action();
    };
    dialog.showModal();
  }

  button.onclick = () => show(panel.hidden);
  create.onclick = () => {
    show(false);
    actions.create();
  };
  document.querySelector<HTMLButtonElement>("#edit-personality")!.onclick =
    () => {
      show(false);
      actions.edit();
    };
  remove.onclick = () => {
    show(false);
    ask(
      "Karakter silinsin mi?",
      "Seçili karakter ve ihtiyaçları kalıcı olarak silinir.",
      "Sil",
      actions.remove,
    );
  };
  reset.onclick = () => {
    show(false);
    ask(
      "Yeni oyun başlatılsın mı?",
      "Tüm karakterler, evcil hayvanlar, ihtiyaçlar, günlük sayfaları ve mobilya düzeni silinir. Bu işlem geri alınamaz.",
      "Sıfırla",
      actions.reset,
    );
  };
  no.onclick = () => dialog.close();
  // Menü dışına dokununca kapat; sahneye tıklama aynı dokunuşta işlenmesin.
  document.addEventListener(
    "pointerdown",
    (event) => {
      if (panel.hidden) return;
      const target = event.target as Node;
      if (panel.contains(target) || button.contains(target)) return;
      show(false);
      event.stopPropagation();
    },
    true,
  );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) show(false);
  });
  return { close: () => show(false) };
}
