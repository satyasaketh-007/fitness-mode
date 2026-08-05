import { Award, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

export function BadgeGrid({
  badges,
}: {
  badges: { id: string; name: string; description: string; unlocked: boolean }[];
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {badges.map((b) => (
        <div
          key={b.id}
          className={cn(
            "glass-card rounded-2xl p-4 transition-all",
            b.unlocked ? "shadow-glow" : "opacity-60",
          )}
        >
          <div
            className={cn(
              "mb-3 flex size-10 items-center justify-center rounded-xl",
              b.unlocked ? "bg-neon text-primary-foreground" : "bg-secondary text-muted-foreground",
            )}
          >
            {b.unlocked ? <Award className="size-5" /> : <Lock className="size-4" />}
          </div>
          <h4 className="font-display text-sm font-bold">{b.name}</h4>
          <p className="mt-1 text-xs text-muted-foreground">{b.description}</p>
        </div>
      ))}
    </div>
  );
}
