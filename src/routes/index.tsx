import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Flame, Trophy, Zap, Sparkles, Timer, Play, Pause, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/fitpulse/progress-ring";
import { ExerciseCard } from "@/components/fitpulse/exercise-card";
import { RestTimerModal } from "@/components/fitpulse/rest-timer";
import { WaterTracker } from "@/components/fitpulse/water-tracker";
import { ReminderCard } from "@/components/fitpulse/reminder-card";
import { WORKOUTS, totalSets, workoutForDayIndex } from "@/lib/fitpulse-data";
import { dateKey, dayProgress, useFitPulse } from "@/lib/fitpulse-store";
import { cn } from "@/lib/utils";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FitPulse — Today's Home Workout & Streak Tracker" },
      {
        name: "description",
        content:
          "Auto-selected daily home workout with set checkboxes, 45-second rest timer, water tracking and streak XP.",
      },
      { property: "og:title", content: "FitPulse — Today's Home Workout" },
      {
        property: "og:description",
        content: "Train at home with a 6-day split, rest timers, streaks and XP badges.",
      },
    ],
  }),
  component: TodayPage,
});

function StretchTimer() {
  const total = 18 * 60;
  const [remaining, setRemaining] = useState(total);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setRemaining((r) => (r <= 1 ? 0 : r - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");

  return (
    <section className="glass-card flex flex-col items-center gap-5 rounded-2xl p-6 shadow-card sm:flex-row sm:justify-between">
      <div className="flex items-center gap-5">
        <ProgressRing
          value={((total - remaining) / total) * 100}
          size={128}
          stroke={11}
          tone="accent"
          label={`${mm}:${ss}`}
          sublabel="stretch"
        />
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold">
            <Timer className="size-4 text-accent" /> Full-Body Stretch Timer
          </h3>
          <p className="max-w-sm text-sm text-muted-foreground">
            15–20 minute active recovery flow. Move slowly, breathe deep, hold each position without
            bouncing.
          </p>
        </div>
      </div>
      <div className="flex gap-2">
        <Button variant={running ? "soft" : "emerald"} onClick={() => setRunning((r) => !r)}>
          {running ? <Pause /> : <Play />}
          {running ? "Pause" : "Start"}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Reset stretch timer"
          onClick={() => {
            setRunning(false);
            setRemaining(total);
          }}
        >
          <RotateCcw />
        </Button>
      </div>
    </section>
  );
}

function TodayPage() {
  const fp = useFitPulse();
  const today = new Date();
  const todayKey = dateKey(today);
  const [selectedDay, setSelectedDay] = useState(today.getDay());
  const [rest, setRest] = useState<{ open: boolean; name?: string }>({ open: false });

  const workout = useMemo(() => workoutForDayIndex(selectedDay), [selectedDay]);
  const progress = dayProgress(fp.state, todayKey, selectedDay);
  const isRestDay = selectedDay === 0 || workout.exercises.length === 0;
  const daySets = fp.state.sets[todayKey] ?? {};

  const handleToggleSet = (
    exerciseId: string,
    name: string,
    nextCount: number,
    completedNow: boolean,
  ) => {
    fp.setSetCount(todayKey, exerciseId, nextCount);
    if (completedNow) setRest({ open: true, name });

    const projected = { ...daySets, [exerciseId]: nextCount };
    const done = workout.exercises.reduce(
      (sum, e) => sum + Math.min(projected[e.id] ?? 0, e.sets),
      0,
    );
    if (done >= totalSets(workout) && !fp.state.completedDays[todayKey]) {
      fp.completeDay(todayKey, workout.title);
      toast.success(`${workout.title} complete — +100 XP!`, {
        description: "Streak extended. Recovery and hydration next.",
      });
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 pb-20">
      <section className="bg-hero -mx-4 rounded-b-[3rem] px-4 py-10 sm:py-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-neon">
              <Sparkles className="size-3.5" /> {workout.day} · {workout.focus}
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              Today is <span className="text-neon">{workout.title}</span>
            </h1>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Your 6-day at-home split, auto-selected from the calendar. Tick sets as you go — the
              45-second rest timer fires automatically.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="glass-card flex items-center gap-3 rounded-2xl border border-primary/20 bg-card/90 px-4 py-4 shadow-glow">
                <Flame
                  className={cn(
                    "size-5 text-streak",
                    fp.streak > 0 && "animate-pulse-glow rounded-full",
                  )}
                />
                <div>
                  <p className="font-display text-xl font-bold">{fp.streak}-Day</p>
                  <p className="text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                    Current streak
                  </p>
                </div>
              </div>
              <div className="glass-card flex items-center gap-3 rounded-2xl border border-accent/20 bg-card/90 px-4 py-4 shadow-glow-accent">
                <Trophy className="size-5 text-accent" />
                <div>
                  <p className="font-display text-xl font-bold">{fp.workouts}</p>
                  <p className="text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                    Workouts done
                  </p>
                </div>
              </div>
              <div className="glass-card flex items-center gap-3 rounded-2xl border border-primary/20 bg-card/90 px-4 py-4 shadow-glow">
                <Zap className="size-5 text-primary" />
                <div>
                  <p className="font-display text-xl font-bold">{fp.state.xp} XP</p>
                  <p className="text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                    Level {fp.level}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card flex flex-col items-center gap-3 rounded-[2rem] border border-primary/15 bg-card/95 p-8 shadow-glow">
            <ProgressRing
              value={progress.pct}
              size={190}
              stroke={14}
              tone={progress.pct === 100 ? "accent" : "primary"}
              label={`${progress.pct}%`}
              sublabel={`${progress.done}/${progress.total} sets`}
            />
            <p className="text-sm text-muted-foreground">
              {progress.pct === 100 ? "Session complete. Outstanding." : "Session progress"}
            </p>
            {progress.done > 0 ? (
              <Button variant="ghost" size="sm" onClick={() => fp.resetDay(todayKey)}>
                <RotateCcw /> Reset today
              </Button>
            ) : null}
          </div>
        </div>
      </section>

      <nav className="mb-8 flex gap-2 overflow-x-auto pb-2">
        {[...WORKOUTS]
          .sort((a, b) => (a.dayIndex || 7) - (b.dayIndex || 7))
          .map((w) => (
            <button
              key={w.day}
              type="button"
              onClick={() => setSelectedDay(w.dayIndex)}
              className={cn(
                "min-w-32 shrink-0 rounded-2xl border px-4 py-3 text-left transition-all",
                selectedDay === w.dayIndex
                  ? "border-transparent bg-secondary shadow-glow"
                  : "border-border bg-card/50 hover:border-primary/60",
              )}
            >
              <p className="font-display text-sm font-bold">{w.day.slice(0, 3)}</p>
              <p className="text-xs text-muted-foreground">{w.title}</p>
            </button>
          ))}
      </nav>

      {selectedDay !== today.getDay() ? (
        <p className="mb-6 rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-primary">
          Viewing a swapped day. Sets you log still count toward today ({todayKey}).
        </p>
      ) : null}

      {isRestDay ? (
        <div className="mb-8 space-y-6">
          <StretchTimer />
        </div>
      ) : null}

      <h2 className="mb-4 font-display text-2xl font-bold">
        {isRestDay ? "Recovery Flow" : `${workout.title} Session`}
      </h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {workout.exercises.map((ex) => (
          <ExerciseCard
            key={ex.id}
            exercise={ex}
            completedSets={daySets[ex.id] ?? 0}
            onToggleSet={(next, completedNow) =>
              handleToggleSet(ex.id, ex.name, next, completedNow)
            }
            onReset={() => fp.setSetCount(todayKey, ex.id, 0)}
          />
        ))}
      </div>

      <div className="mt-10 grid gap-5">
        <WaterTracker
          current={fp.state.water[todayKey] ?? 0}
          goal={fp.state.waterGoal}
          onAdd={(ml) => fp.addWater(todayKey, ml)}
        />
        <ReminderCard
          enabled={fp.state.reminders}
          onChange={fp.setReminders}
          workoutTitle={workout.title}
        />
      </div>

      <RestTimerModal
        open={rest.open}
        duration={45}
        exerciseName={rest.name}
        onClose={() => setRest({ open: false })}
      />
    </main>
  );
}
