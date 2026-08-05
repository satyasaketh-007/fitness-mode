import { useCallback, useEffect, useMemo, useState } from "react";
import { BADGES, WORKOUTS, totalSets, workoutForDayIndex } from "./fitpulse-data";

const STORAGE_KEY = "fitpulse-state-v1";

export type FitPulseState = {
  sets: Record<string, Record<string, number>>;
  water: Record<string, number>;
  completedDays: Record<string, string>;
  xp: number;
  reminders: boolean;
  waterGoal: number;
  bodyWeight: number;
};

const EMPTY: FitPulseState = {
  sets: {},
  water: {},
  completedDays: {},
  xp: 0,
  reminders: false,
  waterGoal: 3500,
  bodyWeight: 70,
};

export function dateKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function read(): FitPulseState {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? { ...EMPTY, ...(JSON.parse(raw) as FitPulseState) } : EMPTY;
  } catch {
    return EMPTY;
  }
}

/** Streak counting backwards from today, allowing 1 freeze (missed day) per calendar month. */
export function computeStreak(completedDays: Record<string, string>) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let streak = 0;
  const freezeUsed = new Set<string>();
  const cursor = new Date(today);

  // Today not being done yet shouldn't kill the streak.
  if (!completedDays[dateKey(cursor)]) cursor.setDate(cursor.getDate() - 1);

  for (let i = 0; i < 400; i++) {
    const key = dateKey(cursor);
    if (completedDays[key]) {
      streak++;
    } else {
      const monthKey = key.slice(0, 7);
      if (!freezeUsed.has(monthKey) && streak > 0) {
        freezeUsed.add(monthKey);
      } else {
        break;
      }
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  return { streak, frozenMonths: [...freezeUsed] };
}

export function useFitPulse() {
  const [state, setState] = useState<FitPulseState>(EMPTY);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(read());
    setHydrated(true);
  }, []);

  // Sync state across browser tabs/windows by listening to storage events.
  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (e.key !== STORAGE_KEY) return;
      try {
        const next = e.newValue
          ? ({ ...EMPTY, ...(JSON.parse(e.newValue) as FitPulseState) } as FitPulseState)
          : EMPTY;
        setState(next);
      } catch {
        // ignore parse errors
      }
    }
    if (typeof window !== "undefined") window.addEventListener("storage", onStorage);
    return () => {
      if (typeof window !== "undefined") window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  const setSetCount = useCallback((date: string, exerciseId: string, count: number) => {
    setState((prev) => ({
      ...prev,
      sets: { ...prev.sets, [date]: { ...(prev.sets[date] ?? {}), [exerciseId]: count } },
    }));
  }, []);

  const resetDay = useCallback((date: string) => {
    setState((prev) => {
      const sets = { ...prev.sets };
      delete sets[date];
      const completedDays = { ...prev.completedDays };
      const wasComplete = Boolean(completedDays[date]);
      delete completedDays[date];
      return { ...prev, sets, completedDays, xp: Math.max(0, prev.xp - (wasComplete ? 100 : 0)) };
    });
  }, []);

  const completeDay = useCallback((date: string, title: string) => {
    setState((prev) => {
      if (prev.completedDays[date]) return prev;
      return {
        ...prev,
        completedDays: { ...prev.completedDays, [date]: title },
        xp: prev.xp + 100,
      };
    });
  }, []);

  const addWater = useCallback((date: string, ml: number) => {
    setState((prev) => ({
      ...prev,
      water: { ...prev.water, [date]: Math.max(0, (prev.water[date] ?? 0) + ml) },
    }));
  }, []);

  const setReminders = useCallback((value: boolean) => {
    setState((prev) => ({ ...prev, reminders: value }));
  }, []);

  const setBodyWeight = useCallback((value: number) => {
    setState((prev) => ({ ...prev, bodyWeight: value }));
  }, []);

  const streakInfo = useMemo(() => computeStreak(state.completedDays), [state.completedDays]);

  const byTitle = useMemo(() => {
    const map: Record<string, number> = {};
    for (const title of Object.values(state.completedDays)) map[title] = (map[title] ?? 0) + 1;
    return map;
  }, [state.completedDays]);

  const workouts = Object.keys(state.completedDays).length;

  const badges = useMemo(
    () =>
      BADGES.map((b) => ({
        ...b,
        unlocked: b.requirement({ workouts, streak: streakInfo.streak, xp: state.xp, byTitle }),
      })),
    [workouts, streakInfo.streak, state.xp, byTitle],
  );

  const level = Math.floor(state.xp / 500) + 1;
  const xpIntoLevel = state.xp % 500;

  return {
    state,
    hydrated,
    setSetCount,
    resetDay,
    completeDay,
    addWater,
    setReminders,
    setBodyWeight,
    streak: streakInfo.streak,
    frozenMonths: streakInfo.frozenMonths,
    workouts,
    badges,
    level,
    xpIntoLevel,
    byTitle,
  };
}

export function dayProgress(state: FitPulseState, date: string, dayIndex: number) {
  const workout = workoutForDayIndex(dayIndex);
  const done = Object.entries(state.sets[date] ?? {}).reduce((sum, [id, count]) => {
    const ex = workout.exercises.find((e) => e.id === id);
    return ex ? sum + Math.min(count, ex.sets) : sum;
  }, 0);
  const total = totalSets(workout);
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}

export const WEEK_LABELS = ["S", "M", "T", "W", "T", "F", "S"];
export const ALL_WORKOUTS = WORKOUTS;
