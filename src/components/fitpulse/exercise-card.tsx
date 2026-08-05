import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import type { Exercise } from "@/lib/Exercise";
import { exerciseImage } from "@/lib/fitpulse-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function ExerciseCard({
  exercise,
  completedSets,
  onToggleSet,
  onReset,
}: {
  exercise: Exercise;
  completedSets: number;
  onToggleSet: (nextCount: number, completedNow: boolean) => void;
  onReset: () => void;
}) {
  const [imgOk, setImgOk] = useState(true);
  const done = completedSets >= exercise.sets;

  return (
    <article
      className={cn(
        "group glass-card overflow-hidden rounded-2xl shadow-card transition-all duration-300 hover:-translate-y-1",
        done && "shadow-glow-accent",
      )}
    >
      <div className="relative h-40 overflow-hidden">
        {imgOk ? (
          <img
            src={exercise.imageSrc}
            alt={`${exercise.name} exercise demonstration`}
            loading="lazy"
            onError={() => setImgOk(false)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="bg-neon h-full w-full opacity-40" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold leading-tight">{exercise.name}</h3>
            <p className="text-xs font-medium text-primary">{exercise.target}</p>
          </div>
          {done ? (
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Check className="size-4" />
            </span>
          ) : null}
        </div>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
          <span>Mark set complete</span>
          <span>
            {Math.min(completedSets, exercise.sets)} / {exercise.sets}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {Array.from({ length: exercise.sets }).map((_, i) => {
            const checked = i < completedSets;
            return (
              <button
                key={i}
                type="button"
                aria-label={`Set ${i + 1} of ${exercise.name}`}
                aria-pressed={checked}
                onClick={() => onToggleSet(checked ? i : i + 1, !checked)}
                className={cn(
                  "flex size-11 items-center justify-center rounded-xl border text-sm font-semibold transition-all",
                  checked
                    ? "border-transparent bg-accent text-accent-foreground shadow-glow-accent"
                    : "border-border bg-secondary/50 text-muted-foreground hover:border-primary hover:text-foreground",
                )}
              >
                {checked ? <Check className="size-4" /> : i + 1}
              </button>
            );
          })}
          {completedSets > 0 ? (
            <Button variant="ghost" size="icon" aria-label="Reset sets" onClick={onReset}>
              <RotateCcw />
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
