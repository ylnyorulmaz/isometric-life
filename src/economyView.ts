import {
  attendance,
  maxXP,
  chooseJob,
  expenses,
  jobs,
  level,
  money,
  rank,
  ranks,
  salary,
  trades,
  workingHours,
  type Career,
  type Wallet,
} from "./economy.ts";
import { CURRENCY_NAME, CURRENCY_CODE, SUPPORT_FLOOR } from "./currency.ts";
import { MINUTES_PER_DAY } from "./time.ts";

export function showEconomy(
  panel: HTMLDialogElement,
  name: string,
  c: Career,
  w: Wallet,
  home: number,
  clock: number,
  count: number,
  work: () => string | undefined,
  save: () => void,
) {
  const day = Math.floor(clock / MINUTES_PER_DAY);
  const el = (id: string) => panel.querySelector<HTMLElement>("#" + id)!;
  const job = panel.querySelector<HTMLSelectElement>("select")!;
  const sandbox = panel.querySelector<HTMLInputElement>("input")!;
  const start = panel.querySelector<HTMLButtonElement>("#work")!;
  el("career-name").textContent = name + " · Meslek ve beceriler";
  job.replaceChildren(
    new Option("Meslek seç", ""),
    ...jobs.map((k) => new Option(trades[k].title, k)),
  );
  job.value = c.job ?? "";
  job.options[0].disabled = true;
  sandbox.checked = w.sandbox;
  function draw() {
    const shift = attendance(c, home, day);
    const k = c.job;
    job.disabled = !!shift;
    el("balance").textContent = money(w.balance) + " · " + CURRENCY_NAME + " (" + CURRENCY_CODE + ")";
    const today = w.ledger.filter(e=>e.day===day);
    const income = today.reduce((sum,e)=>sum+Math.max(0,e.amount),0);
    const spent = today.reduce((sum,e)=>sum+Math.max(0,-e.amount),0);
    el("today-finance").textContent = "Bugünkü mesai "+(shift?.tasks??0)+"/2 · Kayıtlı gelir "+money(income)+" · Kayıtlı harcama "+money(spent);
    el("bills").textContent = w.sandbox
      ? "Bütçe donduruldu. Ücretsiz eşyalar satılamaz."
      : "Gece yarısı ev gideri " +
        money(expenses(count)) +
        " · " + money(SUPPORT_FLOOR) + " altına düşersen mahalle destek olur.";
    el("shift").textContent = k
      ? [
          ranks[rank(c, k)],
          trades[k].task,
          (shift?.tasks ?? 0) + "/2",
          c.shifts[k] + " mesai",
          w.sandbox ? "Ücretsiz" : money(salary(c, k)) + " taban ücret",
        ].join(" · ")
      : "Bir meslek seç ve evden çalış.";
    start.hidden = !k;
    start.disabled = !workingHours(clock) || shift?.tasks === 2;
    start.textContent =
      shift?.tasks === 2
        ? "Bugünkü mesai bitti"
        : !workingHours(clock)
          ? "Mesai 08.00–20.00"
          : "İşi sıraya ekle";
    el("skills").replaceChildren(
      ...jobs.map((j) => {
        const row = document.createElement("li");
        const bar = document.createElement("progress");
        bar.max = maxXP;
        bar.value = c.xp[j];
        row.textContent = trades[j].skill + " · Seviye " + level(c, j) + " · " + c.xp[j] + "/" + maxXP;
        row.append(bar);
        return row;
      }),
    );
    el("entries").replaceChildren(
      ...w.ledger
        .slice()
        .reverse()
        .map((e) => {
          const row = document.createElement("li"),
            n = document.createElement("strong");
          row.textContent = e.day + 1 + ". gün · " + e.label;
          n.textContent = (e.amount > 0 ? "+" : "") + money(e.amount);
          row.append(n);
          return row;
        }),
    );
    if (!w.ledger.length)
      el("entries").textContent = "Henüz hesap hareketi yok.";
    el("work-note").textContent = "";
  }
  sandbox.onchange = () => {
    w.sandbox = sandbox.checked;
    save();
    draw();
  };
  job.onchange = () => {
    if (chooseJob(c, job.value as keyof typeof trades, home, day)) save();
    draw();
  };
  start.onclick = () => {
    const error = work();
    if (error) el("work-note").textContent = error;
    else panel.close();
  };
  draw();
  panel.showModal();
}
