import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Beef, Droplets, Leaf, Moon, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SUPPLEMENTS, type Supplement } from "@/lib/fitpulse-data";
import { cn } from "@/lib/utils";

const SUPP_IMAGE_STYLES: Record<string, string> = {
  isolate: "from-red-600 via-red-500 to-amber-400",
  concentrate: "from-sky-600 via-blue-500 to-cyan-400",
  nitrotech: "from-slate-800 via-slate-700 to-slate-600",
  casein: "from-indigo-800 via-violet-700 to-fuchsia-600",
  massgainer: "from-rose-700 via-red-500 to-orange-400",
  plant: "from-emerald-700 via-lime-600 to-emerald-400",
};

export const Route = createFileRoute("/nutrition")({
  head: () => ({
    meta: [
      { title: "Nutrition & Protein Guide — FitPulse" },
      {
        name: "description",
        content:
          "High-protein diet targets, vegetarian protein sources, hydration and sleep guidance, plus a full protein supplement breakdown.",
      },
      { property: "og:title", content: "Nutrition & Protein Guide — FitPulse" },
      {
        property: "og:description",
        content:
          "Protein targets, veg sources and a whey, casein, mass gainer and plant protein breakdown.",
      },
    ],
  }),
  component: NutritionPage,
});

const VEG_SOURCES = ["Dal", "Paneer", "Milk", "Curd", "Soy chunks", "Tofu", "Chickpeas", "Beans"];

function goalClass(goal: Supplement["goal"]) {
  if (goal === "Weight gain / bulking") return "bg-streak/20 text-streak";
  if (goal === "Weight loss / cutting") return "bg-primary/20 text-primary";
  return "bg-accent/20 text-accent";
}

function NutritionPage() {
  const [weight, setWeight] = useState(70);
  const [active, setActive] = useState<Supplement | null>(null);

  const low = (weight * 1.6).toFixed(0);
  const high = (weight * 2.2).toFixed(0);

  return (
    <main className="mx-auto max-w-6xl px-4 pb-20">
      <section className="bg-hero -mx-4 px-4 py-10">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">
          Nutrition & <span className="text-neon">Diet</span>
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Training builds the stimulus — food, water and sleep build the muscle. Dial in your daily
          protein target and pick the right supplement for your goal.
        </p>
      </section>

      <section className="glass-card mb-8 rounded-[2rem] border border-primary/15 bg-card/95 p-6 shadow-glow">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-white">
          <Beef className="size-5 text-primary" /> Daily Protein Calculator
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Target 1.6–2.2 g of protein per kg of body weight, spread across 4–5 feedings.
        </p>
        <div className="mt-5 flex flex-wrap items-end gap-6">
          <label className="text-sm">
            <span className="mb-1 block text-muted-foreground">Body weight (kg)</span>
            <Input
              type="number"
              min={30}
              max={200}
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value) || 0)}
              className="w-32 bg-secondary/50"
            />
          </label>
          <div>
            <p className="font-display text-3xl font-bold text-neon">
              {low}–{high} g
            </p>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              Protein per day
            </p>
          </div>
        </div>
      </section>

      <div className="mb-10 grid gap-5 md:grid-cols-3">
        <GuidelineCard
          icon={<Leaf className="size-5 text-accent" />}
          title="Vegetarian Sources"
          body="Rotate these daily to cover your full amino acid profile."
        >
          <div className="mt-3 flex flex-wrap gap-2">
            {VEG_SOURCES.map((s) => (
              <span
                key={s}
                className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs"
              >
                {s}
              </span>
            ))}
          </div>
        </GuidelineCard>
        <GuidelineCard
          icon={<Droplets className="size-5 text-primary" />}
          title="Hydration"
          body="3–4 litres of water daily. Non-negotiable when using performance supplements like Creatine or Nitro-Tech — creatine pulls water into muscle cells."
        />
        <GuidelineCard
          icon={<Moon className="size-5 text-streak" />}
          title="Recovery Sleep"
          body="7.5–9 hours per night. Muscle protein synthesis and growth hormone release peak during deep sleep."
        />
      </div>

      <section>
        <h2 className="mb-1 font-display text-2xl font-bold">Protein Shake Types</h2>
        <p className="mb-5 text-sm text-muted-foreground">
          What each shake actually does, and whether it suits weight gain or weight loss. Tap a card
          for the full breakdown.
        </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SUPPLEMENTS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(s)}
              className="glass-card group overflow-hidden rounded-3xl border border-primary/15 bg-card/95 text-left shadow-glow transition-transform hover:-translate-y-1"
            >
              <div className="relative aspect-[3/2] overflow-hidden rounded-t-3xl">
                <img
                  src={s.imageSrc}
                  alt={`${s.name} protein shake`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-70 transition-opacity duration-500 group-hover:opacity-60",
                    SUPP_IMAGE_STYLES[s.id],
                  )}
                />
                <span
                  className={cn(
                    "absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur",
                    goalClass(s.goal),
                  )}
                >
                  {s.goal}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-white">{s.name}</h3>
                <p className="mt-1 text-xs text-primary">
                  {s.protein} · {s.calories}
                </p>
                <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{s.use}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-1 font-display text-2xl font-bold">Quick Comparison</h2>
        <p className="mb-5 text-sm text-muted-foreground">
          Side-by-side view of protein content, goal and timing.
        </p>

        <div className="glass-card hidden overflow-hidden rounded-3xl border border-primary/15 shadow-glow md:block">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Supplement</TableHead>
                <TableHead>Goal</TableHead>
                <TableHead>Protein content</TableHead>
                <TableHead>Calories</TableHead>
                <TableHead className="text-right">Timing</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {SUPPLEMENTS.map((s) => (
                <TableRow
                  key={s.name}
                  onClick={() => setActive(s)}
                  className="cursor-pointer border-border/60 hover:bg-primary/5"
                >
                  <TableCell className="font-semibold">
                    <span className="flex items-center gap-2">
                      <span
                        className={cn(
                          "size-2 rounded-full",
                          s.accent === "primary" && "bg-primary",
                          s.accent === "accent" && "bg-accent",
                          s.accent === "streak" && "bg-streak",
                        )}
                      />
                      {s.name}
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{s.goal}</TableCell>
                  <TableCell className="text-primary">{s.protein}</TableCell>
                  <TableCell className="text-muted-foreground">{s.calories}</TableCell>
                  <TableCell className="text-right text-muted-foreground">{s.timing}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="grid gap-3 md:hidden">
          {SUPPLEMENTS.map((s) => (
            <div key={s.id} className="glass-card rounded-2xl p-4 text-sm shadow-card">
              <p className="font-display font-bold">{s.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {s.goal} · {s.protein} · {s.calories}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Dialog open={Boolean(active)} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-h-[85vh] max-w-md overflow-y-auto border-border bg-card">
          {active ? (
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl">
              <img src={active.imageSrc} alt={active.name} className="h-full w-full object-cover" />
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-70",
                  SUPP_IMAGE_STYLES[active.id],
                )}
              />
            </div>
          ) : null}
          <DialogTitle className="font-display text-xl">{active?.name}</DialogTitle>
          <DialogDescription className="text-muted-foreground">{active?.use}</DialogDescription>
          <dl className="mt-2 space-y-3 text-sm">
            <Row label="Goal" value={active?.goal} />
            <Row label="Protein content" value={active?.protein} />
            <Row label="Calories" value={active?.calories} />
            <Row label="Absorption" value={active?.absorption} />
            <Row label="Serving" value={active?.serving} />
            <Row label="Best for" value={active?.bestFor} />
            <Row label="Timing" value={active?.timing} />
            <Row label="Skip it if" value={active?.avoidIf} />
          </dl>
          <p className="mt-2 flex items-start gap-2 rounded-xl border border-primary/30 bg-primary/10 p-3 text-xs text-primary">
            <Info className="mt-0.5 size-4 shrink-0" />
            Supplements top up your diet — hit whole-food protein first, and keep water at 3–4
            L/day.
          </p>
          <Button variant="soft" onClick={() => setActive(null)}>
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </main>
  );
}

function Row({ label, value }: { label: string; value?: string | undefined }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border/60 pb-2">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}

function GuidelineCard({
  icon,
  title,
  body,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  children?: React.ReactNode;
}) {
  return (
    <article className="glass-card rounded-2xl p-6 shadow-card">
      <span className="mb-3 flex size-10 items-center justify-center rounded-xl bg-secondary">
        {icon}
      </span>
      <h3 className="font-display text-lg font-bold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{body}</p>
      {children}
    </article>
  );
}
