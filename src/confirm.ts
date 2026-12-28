export function confirmDialog(
  heading: string,
  body: string,
  yesLabel = "Evet",
): Promise<boolean> {
  const dialog = document.querySelector<HTMLDialogElement>("#confirm")!;
  const title = dialog.querySelector<HTMLElement>("#confirm-title")!;
  const text = dialog.querySelector<HTMLElement>("#confirm-text")!;
  const yes = document.querySelector<HTMLButtonElement>("#confirm-yes")!;
  const no = document.querySelector<HTMLButtonElement>("#confirm-no")!;
  title.textContent = heading;
  text.textContent = body;
  yes.textContent = yesLabel;
  return new Promise((resolve) => {
    let settled = false;
    const done = (value: boolean) => {
      if (settled) return;
      settled = true;
      dialog.removeEventListener("close", dismissed);
      yes.onclick = null;
      no.onclick = null;
      if (dialog.open) dialog.close();
      resolve(value);
    };
    // Esc or any other close counts as "no", so callers never wait forever.
    const dismissed = () => done(false);
    dialog.addEventListener("close", dismissed);
    yes.onclick = () => done(true);
    no.onclick = () => done(false);
    dialog.showModal();
  });
}