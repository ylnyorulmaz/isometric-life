// Dekorasyon modu: mobilya seçme, taşıma ve döndürme arayüzü.
import type { Item } from "./items.ts";

export type DecorationHost = {
  items: () => Item[];
  selected: () => Item | undefined;
  select: (item: Item | undefined) => void;
  move: (item: Item, x: number, z: number) => boolean;
  rotate: (item: Item) => boolean;
  setActive: (active: boolean) => void;
  isActive: () => boolean;
};

export function openDecoration(host: DecorationHost) {
  const menuButton = document.querySelector<HTMLButtonElement>("#decorate-menu")!;
  const panel = document.querySelector<HTMLElement>("#decorate")!;
  const title = document.querySelector<HTMLElement>("#decorate-item")!;
  const rotate = document.querySelector<HTMLButtonElement>("#decorate-rotate")!;
  const done = document.querySelector<HTMLButtonElement>("#decorate-done")!;
  const toggle = document.querySelector<HTMLButtonElement>("#decorate-toggle")!;

  function sync() {
    const active = host.isActive();
    const item = host.selected();
    menuButton.setAttribute("aria-pressed", String(active));
    toggle.setAttribute("aria-pressed", String(active));
    panel.hidden = !active;
    rotate.disabled = !item;
    title.textContent = item ? item.data.name : "Bir mobilya seç";
  }

  menuButton.onclick = () => {
    host.setActive(!host.isActive());
    sync();
  };
  toggle.onclick = () => {
    host.setActive(!host.isActive());
    sync();
  };
  done.onclick = () => {
    host.setActive(false);
    host.select(undefined);
    sync();
  };
  rotate.onclick = () => {
    const item = host.selected();
    if (item) host.rotate(item);
    sync();
  };

  return {
    refresh: sync,
    close() {
      host.setActive(false);
      host.select(undefined);
      sync();
    },
  };
}