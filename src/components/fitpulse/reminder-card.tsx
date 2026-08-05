import { useEffect, useState } from "react";
import { Bell, BellOff } from "lucide-react";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const TIME_KEY = "fitpulse-reminder-time";
const SENT_KEY = "fitpulse-reminder-sent";

export function ReminderCard({
  enabled,
  onChange,
  workoutTitle,
}: {
  enabled: boolean;
  onChange: (value: boolean) => void;
  workoutTitle: string;
}) {
  const [time, setTime] = useState("18:00");
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "Notification" in window);
    const stored = window.localStorage.getItem(TIME_KEY);
    if (stored) setTime(stored);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(TIME_KEY, time);
  }, [time]);

  // Daily reminder scheduler: checks each minute while the app is open.
  useEffect(() => {
    if (!enabled || !supported) return;
    const tick = () => {
      const now = new Date();
      const stamp = `${now.toDateString()}-${time}`;
      const current = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      if (current !== time) return;
      if (window.localStorage.getItem(SENT_KEY) === stamp) return;
      window.localStorage.setItem(SENT_KEY, stamp);
      if (Notification.permission === "granted") {
        new Notification("FitPulse — time to train", {
          body: `Today's session: ${workoutTitle}. Let's keep the streak alive.`,
          icon: "/favicon.jpg",
        });
      }
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [enabled, supported, time, workoutTitle]);

  const toggle = async (value: boolean) => {
    if (!value) {
      onChange(false);
      return;
    }
    if (!supported) {
      toast.error("This browser doesn't support notifications.");
      return;
    }
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      toast.error("Notification permission denied — enable it in your browser settings.");
      return;
    }
    onChange(true);
    toast.success(`Daily reminder set for ${time}`);
  };

  const testNotification = () => {
    if (supported && Notification.permission === "granted") {
      new Notification("FitPulse test reminder", { body: `Today's session: ${workoutTitle}` });
    } else {
      toast.error("Enable reminders first.");
    }
  };

  return (
    <section className="glass-card flex flex-col gap-4 rounded-2xl p-6 shadow-card sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-primary">
          {enabled ? <Bell className="size-5" /> : <BellOff className="size-5" />}
        </span>
        <div>
          <h3 className="font-display text-lg font-bold">Daily Workout Reminder</h3>
          <p className="text-sm text-muted-foreground">
            Browser notification nudging you to train, every single day.
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          aria-label="Reminder time"
          className="w-32 bg-secondary/50"
        />
        <Button variant="soft" size="sm" onClick={testNotification}>
          Test
        </Button>
        <Switch checked={enabled} onCheckedChange={toggle} aria-label="Enable daily reminders" />
      </div>
    </section>
  );
}
