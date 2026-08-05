import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Check, Snowflake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { dateKey } from "@/lib/fitpulse-store";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function HabitCalendar({ completedDays }: { completedDays: Record<string, string> }) {
  const today = new Date();
  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() });

  const cells = useMemo(() => {
    const first = new Date(view.year, view.month, 1);
    const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
    const lead = first.getDay();
    const out: (Date | null)[] = Array.from({ length: lead }, () => null);
    for (let d = 1; d <= daysInMonth; d++) out.push(new Date(view.year, view.month, d));
    return out;
  }, [view]);

  const monthPrefix = `${view.year}-${String(view.month + 1).padStart(2, "0")}`;
  const monthDone = Object.keys(completedDays).filter((k) => k.startsWith(monthPrefix)).length;

  // First missed past day of the month is visualised as the streak freeze.
  const freezeKey = useMemo(() => {
    for (const cell of cells) {
      if (!cell || cell > today) continue;
      const key = dateKey(cell);
      if (!completedDays[key]) return key;
    }
    return null;
  }, [cells, completedDays, today]);

  const shift = (delta: number) => {
    const d = new Date(view.year, view.month + delta, 1);
    setView({ year: d.getFullYear(), month: d.getMonth() });
  };

  return (
    <section className="glass-card rounded-2xl p-5 shadow-card">
      <header className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-display text-lg font-bold">
            {MONTHS[view.month]} {view.year}
          </h3>
          <p className="text-xs text-muted-foreground">{monthDone} workouts logged this month</p>
        </div>
        <div className="flex gap-1">
          <Button variant="soft" size="icon" aria-label="Previous month" onClick={() => shift(-1)}>
            <ChevronLeft />
          </Button>
          <Button variant="soft" size="icon" aria-label="Next month" onClick={() => shift(1)}>
            <ChevronRight />
          </Button>
        </div>
      </header>

      <div className="mb-2 grid grid-cols-7 gap-1 text-center text-[0.65rem] uppercase tracking-widest text-muted-foreground">
        {LABELS.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((cell, i) => {
          if (!cell) return <span key={`e${i}`} />;
          const key = dateKey(cell);
          const isToday = key === dateKey(today);
          const done = Boolean(completedDays[key]);
          const future = cell > today && !isToday;
          const frozen = key === freezeKey && !done;

          return (
            <div
              key={key}
              title={done ? `${completedDays[key]} completed` : frozen ? "Streak freeze used" : key}
              className={cn(
                "relative flex aspect-square flex-col items-center justify-center rounded-xl border text-sm transition-all",
                done && "border-transparent bg-accent/20 text-accent shadow-glow-accent",
                !done && !frozen && "border-border bg-secondary/40 text-muted-foreground",
                frozen && "border-primary/40 bg-primary/10 text-primary",
                future && "opacity-45",
                isToday && "ring-2 ring-primary",
              )}
            >
              <span className="font-semibold">{cell.getDate()}</span>
              {done ? <Check className="size-3.5" /> : null}
              {frozen ? <Snowflake className="size-3.5" /> : null}
            </div>
          );
        })}
      </div>

      <footer className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-md bg-accent/60" /> Completed
        </span>
        <span className="flex items-center gap-1.5">
          <Snowflake className="size-3 text-primary" /> Streak freeze (1 / month)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-md ring-2 ring-primary" /> Today
        </span>
      </footer>
    </section>
  );
}
