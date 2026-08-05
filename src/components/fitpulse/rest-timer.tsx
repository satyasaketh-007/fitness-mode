import { useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "./progress-ring";

export function RestTimerModal({
  open,
  duration = 45,
  exerciseName,
  onClose,
}: {
  open: boolean;
  duration?: number;
  exerciseName?: string | undefined;
  onClose: () => void;
}) {
  const [remaining, setRemaining] = useState(duration);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!open) return;
    setRemaining(duration);
    intervalRef.current = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [open, duration]);

  const pct = ((duration - remaining) / duration) * 100;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-sm border-border bg-card text-center">
        <DialogTitle className="font-display text-xl">Rest & Recover</DialogTitle>
        <DialogDescription className="text-muted-foreground">
          {exerciseName ? `Set logged — ${exerciseName}` : "Set logged"}. Breathe, then go again.
        </DialogDescription>
        <div className="flex justify-center py-4">
          <ProgressRing
            value={pct}
            size={168}
            stroke={12}
            tone={remaining === 0 ? "accent" : "primary"}
            label={remaining === 0 ? "GO" : `${remaining}s`}
            sublabel={remaining === 0 ? "Rest done" : "Rest timer"}
          />
        </div>
        <div className="flex justify-center gap-2">
          <Button variant="secondary" onClick={onClose}>
            Skip rest
          </Button>
          <Button variant="neon" onClick={onClose} disabled={remaining > 0}>
            Next set
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
