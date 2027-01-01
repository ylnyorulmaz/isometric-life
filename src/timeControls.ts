import { formatClock, type Speed } from "./time.ts";
import { formatCalendarUi } from "./season.ts";
import type { WorldState } from "./world.ts";
export function timeControls({
  state,
  change,
  travel,
  setBuilding,
  worldState,
}: {
  state: () => {
    clock: number;
    speed: Speed;
    paused: boolean;
    building: boolean;
    sleeping: boolean;
  };
  change: (speed: Speed, paused: boolean) => void;
  travel: (delta: -1 | 1) => void;
  setBuilding: (active: boolean) => void;
  worldState: WorldState;
}) {
  // Oyun içi saat, takvim ve hız denetimleri.
  const clockText = document.querySelector<HTMLElement>("#clock")!,
    dayText = document.querySelector<HTMLElement>("#day")!,
    pace = document.querySelector<HTMLElement>("#pace")!,
    badge = document.querySelector<HTMLElement>("#pause-badge");
  const speedButtons = [
    ...document.querySelectorAll<HTMLButtonElement>("#speed button"),
  ];

  function syncSpeed() {
    const { speed, paused, sleeping, building } = state();
    for (const button of speedButtons) {
      const value = button.dataset.speed;
      const active =
        value === "pause" ? paused : !paused && Number(value) === speed;
      button.setAttribute("aria-pressed", String(active));
    }
    pace.textContent = building
      ? "inşaat — zaman durdu"
      : paused
        ? "duraklatıldı"
        : sleeping
          ? "uyurken zaman hızlandı"
          : "";
    if (badge) badge.hidden = !paused || building;
  }
  function setSpeed(next: Speed) {
    change(next, false);
    syncSpeed();
  }
  function togglePause() {
    const { speed, paused } = state();
    change(speed, !paused);
    syncSpeed();
  }
  for (const button of speedButtons)
    button.onclick = () => {
      const value = button.dataset.speed;
      if (value === "pause") togglePause();
      else setSpeed(Number(value) as Speed);
      button.blur();
    };
  window.addEventListener("keydown", (e) => {
    if (typeof e.key !== "string") return;
    const { building } = state();
    const target = e.target as HTMLElement | null;
    const typing =
      target?.isContentEditable ||
      /^(INPUT|TEXTAREA|SELECT)$/.test(target?.tagName ?? "") ||
      !!document.querySelector("dialog[open]");
    if (
      building &&
      (e.ctrlKey || e.metaKey) &&
      !typing &&
      ["z", "y"].includes(e.key.toLowerCase())
    ) {
      e.preventDefault();
      travel(e.shiftKey || e.key.toLowerCase() === "y" ? 1 : -1);
      return;
    }
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (typing) return;
    if (e.key === " ") {
      e.preventDefault();
      togglePause();
    } else if (["1", "2", "3", "5", "0"].includes(e.key))
      setSpeed(e.key === "0" ? 10 : (Number(e.key) as Speed));
    else if (e.key.toLowerCase() === "d") setBuilding(!building);
  });
  let shownClock = "";
  let shownDay = "";
  function showClock() {
    const { clock } = state();
    const { time } = formatClock(clock);
    const ui = formatCalendarUi(
      clock,
      worldState.calendarStart,
      time,
      worldState.timeZone,
    );
    if (ui.clockLine !== shownClock) {
      shownClock = ui.clockLine;
      clockText.textContent = ui.clockLine;
    }
    if (ui.dayLine !== shownDay) {
      shownDay = ui.dayLine;
      dayText.textContent = ui.dayLine;
    }
  }
  return { syncSpeed, showClock };
}
