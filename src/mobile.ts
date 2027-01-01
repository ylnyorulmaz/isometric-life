import { log } from "./log.ts";
import { radio, styles } from "./radio.ts";
import { money, type Wallet } from "./economy.ts";
import { offer, sellWork, type Work } from "./works.ts";
import type { CharacterRecord } from "./state.ts";

export function mobile(panel: HTMLDialogElement, hasStereo: () => boolean) {
  let onFailure: (() => void) | undefined;
  const player = radio(() => onFailure?.());
  function stop() {
    player.stop();
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
      if (panel.open) panel.close();
    }
  });
  window.addEventListener("pagehide", stop);
  function open(
    p: CharacterRecord,
    wallet: Wallet,
    day: number,
    save: (message: string) => void,
    screen: "home" | "market" | "music",
    initial?: Work,
  ) {
    const el = <T extends keyof HTMLElementTagNameMap>(tag: T, text = "") => {
      const a = document.createElement(tag);
      a.textContent = text;
      return a;
    };
    function button(label: string, action: () => void) {
      const b = el("button", label);
      b.onclick = action;
      return b;
    }
    function header(title: string) {
      const row = el("header");
      row.append(
        button("‹ Telefon", home),
        button("Kapat", () => panel.close()),
      );
      panel.replaceChildren(row, el("h2", title));
      panel.scrollTop = 0;
    }
    function home() {
      const row = el("header");
      row.append(
        el("strong", "SUDE · " + (day + 1) + ". gün"),
        button("Kapat", () => panel.close()),
      );
      const apps = el("section");
      function link(id: string) {
        panel.close();
        document.querySelector<HTMLButtonElement>(id)?.click();
      }
      apps.append(
        button("Eser pazarı", () => market()),
        button("Eserlerim", () => link("#show-collection")),
        button("Bütçe", () => link("#show-account")),
        button("Günlük", () => link("#journal-menu")),
        button("Müzik seti", music),
        button("Sosyalleş", () => link("#socialize")),
      );
      panel.replaceChildren(
        row,
        el("h2", p.name),
        el("p", wallet.sandbox ? "Serbest mod" : money(wallet.balance)),
        apps,
      );
      if (player.style)
        panel.append(el("p", "Şimdi çalıyor · " + player.style));
    }
    function market(work = p.works?.[0], message = "") {
      header("Eser pazarı");
      if (message) panel.append(el("p", message));
      if (wallet.sandbox) {
        panel.append(
          el("p", "Satış için Bütçe ekranından serbest modu kapat."),
        );
        return;
      }
      panel.append(
        el("p", "Hane bütçesi · " + money(wallet.balance)),
        el(
          "p",
          "Günde 4 alıcı var. İlki tam, ikincisi yarı, son ikisi çeyrek fiyat verir.",
        ),
      );
      if (!work) {
        panel.append(el("p", "Satabileceğin bir eser yok."));
        return;
      }
      const select = el("select");
      select.setAttribute("aria-label", "Satılacak eser");
      p.works!.forEach((a, i) =>
        select.add(new Option(i + 1 + " · " + a.title, a.id)),
      );
      select.value = work.id;
      select.onchange = () => market(p.works![select.selectedIndex]);
      const amount = offer(work, wallet, day);
      panel.append(
        select,
        el(
          "p",
          work.author.name +
            " · " +
            (work.kind === "paint" ? "Tablo" : "Öykü") +
            " · Kalite " +
            work.quality +
            "/5",
        ),
      );
      if (!amount) {
        panel.append(
          el("p", "Bugünkü alıcılar eserlerini seçti. Yarın tekrar gel."),
        );
        return;
      }
      panel.append(
        button("Sat · " + money(amount), () => {
          header("Satışı onayla");
          const giver = work.previous.at(-1);
          if (giver)
            panel.append(
              el("p", giver.name + " sana bu eseri hediye etmişti."),
            );
          panel.append(
            el(
              "p",
              "“" +
                work.title +
                "” " +
                money(amount) +
                " karşılığında satılsın mı? Bu işlem geri alınamaz.",
            ),
            button("Vazgeç", () => market(work)),
            button("Satışı onayla", () => {
              if (!sellWork(p, work, wallet, day)) return;
              const msg =
                p.name +
                " “" +
                work.title +
                "” eserini " +
                money(amount) +
                " karşılığında sattı." +
                (giver ? " " + giver.name + " aklına geldi." : "");
              save(msg);
              market(p.works?.[0], msg);
            }),
          );
        }),
      );
    }
    function music() {
      header("Müzik seti");
      if (!hasStereo()) {
        panel.append(
          el("p", "İnşaat menüsünden eve bir müzik seti yerleştir."),
        );
        return;
      }
      const info = el("p");
      info.setAttribute("role", "status");
      const volume = el("input");
      volume.type = "range";
      volume.setAttribute("aria-label", "Ses seviyesi");
      volume.value = String(player.volume * 100);
      volume.oninput = () => player.setVolume(Number(volume.value) / 100);
      async function tune(style: (typeof styles)[number]) {
        try {
          await player.play(style);
          refresh();
        } catch (error) {
          log("warn", "Müzik başlatılamadı", error);
          stop();
          refresh();
          info.textContent = "Ses başlatılamadı. Tekrar dene.";
        }
      }
      const channels = styles.map((style) =>
        button(style, () => void tune(style)),
      );
      onFailure = () => {
        refresh();
        info.textContent = "Müzik durdu. Yeniden bir tarz seç.";
      };
      function refresh() {
        info.textContent = player.style
          ? "Çalıyor · " + player.style
          : "Bir tarz seç";
        channels.forEach((b, i) =>
          b.setAttribute("aria-pressed", String(styles[i] === player.style)),
        );
      }
      panel.append(
        info,
        ...channels,
        button(
          "Sonraki tarz",
          () =>
            void tune(
              styles[
                (styles.findIndex((s) => s === player.style) + 1) %
                  styles.length
              ],
            ),
        ),
        button("Rastgele tarz", () => {
          const other = styles.filter((s) => s !== player.style);
          void tune(other[Math.floor(Math.random() * other.length)]);
        }),
        el("p", "Ses seviyesi"),
        volume,
        button("Durdur", () => {
          stop();
          refresh();
        }),
      );
      refresh();
    }
    if (screen === "market") market(initial);
    else if (screen === "music") music();
    else home();
    panel.showModal();
  }
  return {
    open,
    get music() {
      return player.style;
    },
    sync: () => {
      if (!hasStereo()) stop();
    },
  };
}
