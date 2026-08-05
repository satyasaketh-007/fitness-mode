import { Droplets, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "./progress-ring";

export function WaterTracker({
  current,
  goal,
  onAdd,
}: {
  current: number;
  goal: number;
  onAdd: (ml: number) => void;
}) {
  const pct = Math.round((current / goal) * 100);
  return (
    <section className="glass-card flex flex-col items-center gap-4 rounded-2xl p-6 shadow-card sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <ProgressRing
          value={pct}
          size={104}
          stroke={9}
          tone="primary"
          label={`${(current / 1000).toFixed(1)}L`}
          sublabel="today"
        />
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold">
            <Droplets className="size-4 text-primary" /> Water Intake
          </h3>
          <p className="max-w-56 text-sm text-muted-foreground">
            Goal {(goal / 1000).toFixed(1)}L — critical when using creatine or Nitro-Tech.
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button variant="soft" onClick={() => onAdd(250)}>
          <Plus /> 250 ml
        </Button>
        <Button variant="neon" onClick={() => onAdd(500)}>
          <Plus /> 500 ml
        </Button>
        {current > 0 ? (
          <Button variant="ghost" onClick={() => onAdd(-250)}>
            Undo
          </Button>
        ) : null}
      </div>
    </section>
  );
}
