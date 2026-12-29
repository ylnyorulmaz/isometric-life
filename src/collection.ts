import type { CharacterRecord } from "./state.ts";
import { money, type Wallet } from "./economy.ts";
import {
  attachment,
  gift,
  limit,
  price,
  recall,
  sellWork,
  type Work,
} from "./works.ts";
import { paint } from "./artwork.ts";

export function openCollection(
  panel: HTMLDialogElement,
  p: CharacterRecord,
  people: CharacterRecord[],
  frames: { uid: string; x: number; z: number }[],
  wallet: Wallet,
  day: number,
  order: (kind: Work["kind"]) => string | undefined,
  save: (message?: string) => void,
) {
  const list = (p.works ??= []);
  const node = <K extends keyof HTMLElementTagNameMap>(tag: K, text = "") => {
    const n = document.createElement(tag);
    n.textContent = text;
    return n;
  };
  function button(label: string, fn: () => void) {
    const b = node("button", label);
    b.onclick = fn;
    return b;
  }
  function draw(w = list[0], msg = "") {
    const head = node("header");
    head.append(
      node("h2", p.name + " · Eserlerim"),
      button("Kapat", () => panel.close()),
    );
    const feedback = node("p", msg);
    feedback.setAttribute("role", "status");
    const actions = node("div");
    for (const kind of ["paint", "write"] as const) {
      actions.append(
        button(kind === "paint" ? "Resim yap" : "Öykü yaz", () => {
          const error =
            list.length >= limit
              ? "Koleksiyon dolu. Önce bir eser sat veya hediye et."
              : order(kind);
          if (error) feedback.textContent = error;
          else panel.close();
        }),
      );
    }
    panel.replaceChildren(head, actions, feedback);
    panel.scrollTop = 0;
    if (!w) {
      panel.append(
        node(
          "p",
          "Tuvalde resim yap veya kitaplıktan “Öykü yaz” seç. Bitirdiğin eserler burada birikir.",
        ),
      );
      return;
    }
    const options = node("select");
    options.setAttribute("aria-label", "Koleksiyon");
    list.forEach((a, i) =>
      options.add(
        new Option(
          (a.kind === "paint" ? "Tablo" : "Öykü") +
            " · " +
            a.title +
            " · " +
            (i + 1),
          a.id,
        ),
      ),
    );
    options.value = w.id;
    options.onchange = () => draw(list[options.selectedIndex]);
    panel.append(options);
    const body = node("section");
    const title = node("input");
    title.value = w.title;
    title.maxLength = 48;
    title.setAttribute("aria-label", "Eser adı");
    const story = node("textarea");
    if (w.kind === "paint") body.append(paint(w));
    else {
      story.value = w.text ?? "";
      story.maxLength = 2000;
      story.setAttribute("aria-label", "Öykü metni");
      story.readOnly = w.author.key !== p.personKey;
      body.append(story);
    }
    // Preserve drafts when switching works, giving a gift or closing with Esc.
    story.oninput = () => {
      if (!story.readOnly) {
        w.text = story.value;
        save();
      }
    };
    title.oninput = () => {
      if (title.value.trim()) {
        w.title = title.value.trim();
        save();
      }
    };
    const meta = node(
      "p",
      w.author.name +
        " · " +
        (w.day + 1) +
        ". gün · Kalite " +
        w.quality +
        "/5 · " +
        money(price(w)),
    );
    body.append(
      meta,
      node(
        "p",
        attachment(w) +
          " · " +
          [...w.previous.map((c) => c.name), p.name].join(" → "),
      ),
    );
    const edit = node("div");
    edit.append(
      title,
      button("Kaydet", () => {
        if (!title.value.trim()) {
          feedback.textContent = "Eserine bir ad ver.";
          return;
        }
        w.title = title.value.trim();
        if (w.kind === "write" && !story.readOnly) w.text = story.value;
        save();
        draw(w, "Kaydedildi.");
      }),
    );
    body.append(edit);
    panel.append(body);
    if (w.previous.length)
      panel.append(
        button("Hatırla", () => {
          const msg = recall(p, w);
          save(msg);
          feedback.textContent = msg ?? "";
        }),
      );
    if (w.kind === "paint") {
      const available = frames.filter(
        (f) =>
          !people.some((o) =>
            o.works?.some((a) => a !== w && a.frame === f.uid),
          ),
      );
      if (available.length) {
        const row = node("div"),
          frame = node("select");
        frame.setAttribute("aria-label", "Duvardaki çerçeve");
        available.forEach((f) =>
          frame.add(
            new Option("Çerçeve · " + (f.x + 1) + ", " + (f.z + 1), f.uid),
          ),
        );
        if (w.frame) frame.value = w.frame;
        row.append(
          frame,
          button(w.frame ? "Duvardan al" : "Duvara as", () => {
            const msg = w.frame ? "Tablo koleksiyona döndü." : "Tablo duvarda.";
            w.frame = w.frame ? undefined : frame.value;
            save(
              p.name +
                " “" +
                w.title +
                "” tablosunu " +
                (w.frame ? "astı." : "duvardan aldı."),
            );
            draw(w, msg);
          }),
        );
        if (w.frame) frame.disabled = true;
        panel.append(row);
      } else
        panel.append(
          node(
            "p",
            "Asmak için İnşaat’tan duvara boş bir Manzara tablosu ekle.",
          ),
        );
    }
    const others = people.filter(
      (o) => o !== p && (o.works?.length ?? 0) < limit,
    );
    if (others.length) {
      const row = node("div"),
        to = node("select");
      to.setAttribute("aria-label", "Hediye alacak kişi");
      others.forEach((o) => to.add(new Option(o.name, o.personKey)));
      row.append(
        to,
        button("Hediye et", () => {
          const other = others[to.selectedIndex];
          if (!gift(p, other, w)) return;
          const msg =
            p.name +
            " “" +
            w.title +
            "” eserini hediye etti. Yeni sahibi " +
            other.name +
            ".";
          save(msg);
          draw(list[0], msg);
        }),
      );
      panel.append(row);
    }
    if (wallet.sandbox)
      panel.append(
        node("p", "Satış için Bütçe ve meslek menüsünden serbest modu kapat."),
      );
    else
      panel.append(
        button("Sat · " + money(price(w)), () => {
          const giver = w.previous.at(-1);
          const q = node(
            "p",
            (giver ? giver.name + " sana bu eseri hediye etmişti. " : "") +
              "“" +
              w.title +
              "” satılsın mı? Bu işlem geri alınamaz.",
          );
          const row = node("div");
          row.append(
            button("Vazgeç", () => draw(w)),
            button("Satışı onayla", () => {
              if (!sellWork(p, w, wallet, day)) return;
              const msg =
                p.name +
                " “" +
                w.title +
                "” eserini " +
                money(price(w)) +
                " karşılığında sattı." +
                (giver ? " " + giver.name + " aklına geldi." : "");
              save(msg);
              draw(list[0], msg);
            }),
          );
          panel.replaceChildren(head, q, row);
        }),
      );
  }
  draw();
  panel.showModal();
}
