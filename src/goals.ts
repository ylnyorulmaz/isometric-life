// İlk adımlar (etkileşimli onboarding) ve günlük hedefin saf durumu.
import { keys, meters, type Need } from "./needs.ts";

export type OnboardingState = {
  walk: boolean;
  run: boolean;
  interact: boolean;
  switched: boolean;
  done: boolean;
};

export const emptyOnboarding = (): OnboardingState => ({
  walk: false,
  run: false,
  interact: false,
  switched: false,
  done: false,
});

export function readOnboarding(value: unknown): OnboardingState {
  const saved =
    typeof value === "object" && value !== null
      ? (value as Record<string, unknown>)
      : {};
  const state: OnboardingState = {
    walk: saved.walk === true,
    run: saved.run === true,
    interact: saved.interact === true,
    switched: saved.switched === true,
    done: saved.done === true,
  };
  if (state.done)
    return {
      walk: true,
      run: true,
      interact: true,
      switched: true,
      done: true,
    };
  return state;
}

export type OnboardingStep = "walk" | "run" | "interact" | "switch" | "done";

// Tek kişilik evde "diğer karaktere geç" adımı atlanır.
export function onboardingStep(
  state: OnboardingState,
  peopleCount = 2,
): OnboardingStep {
  if (state.done) return "done";
  if (!state.walk) return "walk";
  if (!state.run) return "run";
  if (!state.interact) return "interact";
  if (!state.switched && peopleCount > 1) return "switch";
  return "done";
}

export function onboardingDone(state: OnboardingState, peopleCount = 2) {
  return (
    state.walk &&
    state.run &&
    state.interact &&
    (state.switched || peopleCount <= 1)
  );
}

export type DailyState = {
  day: number;
  raised: Need[];
  social: number;
  placed: number;
};

export const DAILY_GOAL = { raised: 3, social: 1, placed: 1 } as const;

// Gün sıfır tabanlıdır: Gün 1 için day = 0.
export function emptyDaily(day = 0): DailyState {
  return {
    day: Math.max(0, Math.floor(day)),
    raised: [],
    social: 0,
    placed: 0,
  };
}

export function readDaily(value: unknown, day: number): DailyState {
  const empty = emptyDaily(day);
  if (typeof value !== "object" || value === null) return empty;
  const saved = value as Record<string, unknown>;
  if (saved.day !== day) return empty;
  const list = Array.isArray(saved.raised) ? saved.raised : [];
  const count = (n: unknown) =>
    typeof n === "number" && Number.isFinite(n)
      ? Math.max(0, Math.floor(n))
      : 0;
  return {
    day,
    raised: keys.filter((k) => list.includes(k)),
    social: count(saved.social),
    placed: count(saved.placed),
  };
}

export function markRaised(
  daily: DailyState,
  needs: readonly Need[],
): DailyState {
  const raised = [...daily.raised];
  for (const k of needs)
    if (keys.includes(k) && !raised.includes(k)) raised.push(k);
  return { ...daily, raised };
}

export function dailyProgress(daily: DailyState) {
  const raised = Math.min(DAILY_GOAL.raised, daily.raised.length);
  const social = Math.min(DAILY_GOAL.social, Math.max(0, daily.social));
  const placed = Math.min(DAILY_GOAL.placed, Math.max(0, daily.placed));
  return {
    raised,
    social,
    placed,
    done:
      raised >= DAILY_GOAL.raised &&
      social >= DAILY_GOAL.social &&
      placed >= DAILY_GOAL.placed,
  };
}

export type CriticalEntry = { name: string; needs: Need[] };
export type DaySummaryData = {
  day: number;
  daily: DailyState;
  critical: CriticalEntry[];
  residents?: number;
  moments?: string[];
  stories?: { text: string; done: boolean }[];
};

export const summaryTitle = (day: number) => "Gün " + (day + 1) + " bitti";

export function summaryLines(data: DaySummaryData) {
  const p = dailyProgress(data.daily);
  const lines: { text: string; done: boolean }[] = [
    {
      text: "İhtiyaç yükselt · " + p.raised + "/" + DAILY_GOAL.raised,
      done: p.raised >= DAILY_GOAL.raised,
    },
    {
      text: "Sosyal etkileşim · " + p.social + "/" + DAILY_GOAL.social,
      done: p.social >= DAILY_GOAL.social,
    },
    {
      text: "Eşya yerleştir · " + p.placed + "/" + DAILY_GOAL.placed,
      done: p.placed >= DAILY_GOAL.placed,
    },
  ];
  if (data.residents === 1) lines.splice(1, 1);
  if (data.stories?.length) lines.unshift(...data.stories);
  const critical = data.critical.filter((entry) => entry.needs.length);
  if (critical.length)
    for (const entry of critical)
      lines.push({
        text:
          entry.name +
          " · " +
          entry.needs.map((k) => meters[k].label).join(", ") +
          " kritik",
        done: false,
      });
  else lines.push({ text: "Kritik ihtiyaç yok", done: true });
  return lines;
}
