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
    const done = (value: boolean) => {
      dialog.close();
      yes.onclick = null;
      no.onclick = null;
      resolve(value);
    };
    yes.onclick = () => done(true);
    no.onclick = () => done(false);
    dialog.showModal();
  });
}