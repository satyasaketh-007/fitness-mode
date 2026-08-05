import { createFileRoute } from "@tanstack/react-router";
import { Flame, Snowflake, Trophy, Zap } from "lucide-react";
import { HabitCalendar } from "@/components/fitpulse/habit-calendar";
import { BadgeGrid } from "@/components/fitpulse/badge-grid";
import { ProgressRing } from "@/components/fitpulse/progress-ring";
import { useFitPulse } from "@/lib/fitpulse-store";
import { WORKOUTS } from "@/lib/fitpulse-data";

export const Route = createFileRoute("/progress")({
  head: () => ({
    meta: [
      { title: "Progress & Streaks — FitPulse" },
      {
        name: "description",
        content:
          "Monthly habit calendar, current streak with a monthly streak freeze, total workouts, XP level and unlocked badges.",
      },
      { property: "og:title", content: "Progress & Streaks — FitPulse" },
      {
        property: "og:description",
        content: "Track your workout streak, XP level and badge unlocks in FitPulse.",
      },
    ],
  }),
  component: ProgressPage,
});

function ProgressPage() {
  const fp = useFitPulse();
  const unlocked = fp.badges.filter((b) => b.unlocked).length;

  return (
    <main className="mx-auto max-w-6xl px-4 pb-20">
      <section className="bg-hero -mx-4 rounded-b-[3rem] px-4 py-10">
        <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
          Your <span className="text-neon">Progress</span>
        </h1>
        <p className="mt-2 max-w-xl text-muted-foreground">
          Every completed session glows green. One missed day per month is covered by your streak
          freeze, so a single slip never resets your momentum.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={<Flame className="size-5 text-streak" />}
            value={`${fp.streak} days`}
            label="Current streak"
          />
          <StatCard
            icon={<Trophy className="size-5 text-accent" />}
            value={String(fp.workouts)}
            label="Total workouts"
          />
          <StatCard
            icon={<Zap className="size-5 text-primary" />}
            value={`${fp.state.xp} XP`}
            label={`Level ${fp.level}`}
          />
          <StatCard
            icon={<Snowflake className="size-5 text-primary" />}
            value={fp.frozenMonths.length ? "In use" : "Ready"}
            label="Streak freeze"
          />
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <HabitCalendar completedDays={fp.state.completedDays} />

        <div className="space-y-6">
          <section className="glass-card flex items-center gap-5 rounded-2xl p-6 shadow-card">
            <ProgressRing
              value={(fp.xpIntoLevel / 500) * 100}
              size={120}
              stroke={10}
              label={`L${fp.level}`}
              sublabel="level"
            />
            <div>
              <h3 className="font-display text-lg font-bold">XP Progress</h3>
              <p className="text-sm text-muted-foreground">
                {fp.xpIntoLevel} / 500 XP to level {fp.level + 1}. Each finished workout is +100 XP.
              </p>
            </div>
          </section>

          <section className="glass-card rounded-2xl p-6 shadow-card">
            <h3 className="mb-4 font-display text-lg font-bold">Split Breakdown</h3>
            <ul className="space-y-3">
              {WORKOUTS.filter((w) => w.dayIndex !== 0).map((w) => {
                const count = fp.byTitle[w.title] ?? 0;
                const pct = Math.min(100, count * 12.5);
                return (
                  <li key={w.title}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span>{w.title}</span>
                      <span className="text-muted-foreground">{count}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="bg-neon h-full rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="mb-4 font-display text-2xl font-bold">
          Badges{" "}
          <span className="text-muted-foreground text-base">
            ({unlocked}/{fp.badges.length})
          </span>
        </h2>
        <BadgeGrid badges={fp.badges} />
      </section>
    </main>
  );
}

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="glass-card flex items-center gap-3 rounded-2xl border border-primary/15 bg-card/95 p-5 shadow-glow">
      <span className="flex size-10 items-center justify-center rounded-xl bg-secondary/80 text-primary-foreground shadow-sm">
        {icon}
      </span>
      <div>
        <p className="font-display text-xl font-bold text-white">{value}</p>
        <p className="text-[0.65rem] uppercase tracking-widest text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
