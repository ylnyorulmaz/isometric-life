// Küçük oyun menüsü: yeni karakter, karakter silme, her şeyi sıfırlama.
export type MenuActions = {
  status: () => { count: number; max: number; persistent: boolean };
  create: () => void;
  pets: () => number;
  addPet: () => void;
  maxPets: number;
  edit: () => void;
  remove: () => void;
  /** Name of the selected resident, used in menu labels. */
  selectedName?: () => string | undefined;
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
  const edit = document.querySelector<HTMLButtonElement>("#edit-personality")!;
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
    const name = actions.selectedName?.();
    edit.textContent = name ? name + " · Kişiliği düzenle" : "Kişiliği düzenle";
    remove.textContent = name ? "Karakteri sil · " + name : "Karakteri sil";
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
  edit.onclick = () => {
    show(false);
    actions.edit();
  };
  const shortcuts = document.querySelector<HTMLDialogElement>("#shortcuts");
  const openShortcuts = () => {
    show(false);
    if (shortcuts && !shortcuts.open) shortcuts.showModal();
  };
  const shortcutsButton =
    document.querySelector<HTMLButtonElement>("#show-shortcuts");
  if (shortcutsButton) shortcutsButton.onclick = openShortcuts;
  remove.onclick = () => {
    show(false);
    const name = actions.selectedName?.();
    ask(
      name ? name + " silinsin mi?" : "Karakter silinsin mi?",
      (name ?? "Seçili karakter") +
        " ve koleksiyonundaki eserler kalıcı olarak silinir. Bu işlem geri alınamaz.",
      "Sil",
      () =>
        ask(
          "Emin misin?",
          (name ?? "Seçili karakter") +
            " bir daha geri gelmez. Silmek için bir kez daha onayla.",
          "Evet, sil",
          actions.remove,
        ),
    );
  };
  reset.onclick = () => {
    show(false);
    ask(
      "Her şey sıfırlansın mı?",
      "Tüm karakterler, evcil hayvanlar, ihtiyaçlar, günlük sayfaları, yerel yedekler ve mobilya düzeni silinir. Bu işlem geri alınamaz.",
      "Sıfırla",
      () =>
        ask(
          "Emin misin?",
          "Kayıt tamamen silinir ve oyun en baştan açılır.",
          "Evet, sıfırla",
          actions.reset,
        ),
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
    if (event.key !== "?" || event.ctrlKey || event.metaKey || event.altKey)
      return;
    const target = event.target as HTMLElement | null;
    if (
      target?.isContentEditable ||
      /^(INPUT|TEXTAREA|SELECT)$/.test(target?.tagName ?? "") ||
      document.querySelector("dialog[open]")
    )
      return;
    event.preventDefault();
    openShortcuts();
  });
  return { close: () => show(false) };
}
