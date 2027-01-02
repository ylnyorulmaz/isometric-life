// Rehber paneli: ilk adımlar, günlük hedef, kritik ihtiyaç uyarıları ve
// gün sonu özeti. Tüm metinler Türkçe ve ekran okuyucuya uygun.
import {
  DAILY_GOAL,
  dailyProgress,
  onboardingStep,
  summaryLines,
  summaryTitle,
  type DailyState,
  type DaySummaryData,
  type OnboardingState,
} from "./goals.ts";
import { meters, type Need } from "./needs.ts";

export type GuideAlert = {
  id: string;
  personKey?: string;
  name: string;
  need: Need;
  text: string;
};

export type GuideView = {
  onboarding: OnboardingState;
  people: number;
  daily: DailyState;
  day: number;
};

export function guidePanel(options: { onAlert: (alert: GuideAlert) => void }) {
  const panel = document.querySelector<HTMLDetailsElement>("#guide")!;
  const title = document.querySelector<HTMLElement>("#guide-title")!;
  const body = document.querySelector<HTMLElement>("#guide-body")!;
  const alertHost = document.querySelector<HTMLElement>("#need-alert")!;
  const summaryCard = document.querySelector<HTMLElement>("#day-summary")!;
  const summaryTitleEl =
    document.querySelector<HTMLElement>("#day-summary-title")!;
  const summaryBody = document.querySelector<HTMLElement>("#day-summary-body")!;
  const summaryClose =
    document.querySelector<HTMLButtonElement>("#day-summary-close")!;
  let lastGuide = "",
    lastAlerts = "";
  const nextStep = document.querySelector<HTMLElement>("#guide-next");
  let narrow=innerWidth<=740||innerHeight<520;
  if(narrow) panel.open=false;
  const needsPanel = document.querySelector<HTMLElement>("#needs");
  const topBar = document.querySelector<HTMLElement>("aside");
  // Rehber, üstteki panellerin hemen altına yerleşir; mobilde ihtiyaç
  // kutusunun altına iner. Böylece hiçbir kontrolü örtmez.
  for (const [link, target] of [["guide-job", "cash"], ["guide-map", "show-map"]]) {
    document.getElementById(link)!.onclick = () => document.getElementById(target)!.click();
  }
  function place() {
    const nextNarrow=innerWidth<=740||innerHeight<520;
    if(nextNarrow!==narrow){narrow=nextNarrow;panel.open=!narrow;}
    const anchor = innerWidth <= 740 && innerHeight>=520 ? needsPanel : topBar;
    if (!anchor) return;
    const bottom = Math.round(anchor.getBoundingClientRect().bottom);
    const top = Math.max(8, bottom + 10);
    panel.style.top = top + "px";
    panel.style.setProperty("--guide-room", Math.max(48, innerHeight - top - (innerWidth <= 740 ? 118 : 80)) + "px");
  }
  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(place);
    if (needsPanel) observer.observe(needsPanel);
    if (topBar) observer.observe(topBar);
  }
  window.addEventListener("resize", place);

  function row(icon: string, text: string, done: boolean, current = false) {
    const line = document.createElement("p");
    line.className = "guide-row";
    line.dataset.done = String(done);
    if (current) line.dataset.current = "true";
    const mark = document.createElement("span");
    mark.setAttribute("aria-hidden", "true");
    mark.textContent = icon;
    line.append(mark, document.createTextNode(text));
    return line;
  }

  function render(view: GuideView) {
    const key = JSON.stringify(view);
    if (key === lastGuide) return;
    lastGuide = key;
    panel.hidden = false;
    place();
    const rows: HTMLElement[] = [];
    if (!view.onboarding.done) {
      title.textContent = "İlk adımlar";
      panel.dataset.mode = "onboarding";
      const o = view.onboarding;
      const step = onboardingStep(o, view.people);
      rows.push(row(o.walk ? "✓" : "○", "Zemine tıkla: yürü", o.walk, step === "walk"));
      rows.push(row(o.run ? "✓" : "○", "Çift tıkla: koş", o.run, step === "run"));
      rows.push(
        row(
          o.interact ? "✓" : "○",
          "Parlayan eşyaya ya da İhtiyaçlar kutusuna tıkla",
          o.interact,
          step === "interact",
        ),
      );
      if (view.people > 1)
        rows.push(
          row(
            o.switched ? "✓" : "○",
            "Ev halkı veya ihtiyaç panelinden diğer Sude’yi seç",
            o.switched,
            step === "switch",
          ),
        );
      body.replaceChildren(...rows);
      if(nextStep) nextStep.textContent = ({walk:"Zemine tıkla: yürü",run:"Çift tıkla: koş",interact:"Parlayan eşyayı seç",switch:"Ev halkından diğer Sude’yi seç",done:"İlk adımlar tamam"})[step];
    } else {
      title.textContent = "Bugünün hedefi";
      panel.dataset.mode = "daily";
      const p = dailyProgress(view.daily);
      rows.push(
        row(
          p.raised >= DAILY_GOAL.raised ? "✓" : "○",
          "3 ihtiyaç yükselt · " + p.raised + "/" + DAILY_GOAL.raised,
          p.raised >= DAILY_GOAL.raised,
        ),
      );
      if(view.people>1)rows.push(
        row(
          p.social >= DAILY_GOAL.social ? "✓" : "○",
          "1 sosyal etkileşim · " + p.social + "/" + DAILY_GOAL.social,
          p.social >= DAILY_GOAL.social,
        ),
      );
      rows.push(
        row(
          p.placed >= DAILY_GOAL.placed ? "✓" : "○",
          "1 eşya yerleştir · " + p.placed + "/" + DAILY_GOAL.placed,
          p.placed >= DAILY_GOAL.placed,
        ),
      );
      body.replaceChildren(...rows);
      if(nextStep) nextStep.textContent = p.raised + "/" + DAILY_GOAL.raised + " ihtiyaç · hedefleri aç";
    }
  }

  function alerts(list: GuideAlert[]) {
    const key = list.map((a) => a.id + "|" + a.text).join(";");
    if (key === lastAlerts) return;
    lastAlerts = key;
    alertHost.replaceChildren(
      ...list.map((alert) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "need-alert";
        button.textContent = alert.text;
        button.title =
          alert.name +
          " · " +
          meters[alert.need].label +
          " kritik · kişiye odaklan";
        button.onclick = () => options.onAlert(alert);
        return button;
      }),
    );
  }

  function hideSummary() {
    summaryCard.hidden = true;
  }

  function summary(data: DaySummaryData) {
    summaryTitleEl.textContent = summaryTitle(data.day);
    summaryBody.replaceChildren(
      ...summaryLines(data).map((line) => {
        const item = document.createElement("li");
        item.dataset.done = String(line.done);
        item.textContent = (line.done ? "✓ " : "· ") + line.text;
        return item;
      }),
    );
    for(const text of data.moments??[]){
      const line=document.createElement("li");
      line.textContent="“"+text+"”";
      summaryBody.append(line);
    }
    summaryCard.hidden = false;
    // The player dismisses the summary; reading time never expires.
  }

  summaryClose.onclick = hideSummary;
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !summaryCard.hidden) hideSummary();
  });

  return { render, alerts, summary, hideSummary };
}
