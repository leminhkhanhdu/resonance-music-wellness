import { CalendarDays, CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { RoutineTimeline } from "@/components/RoutineTimeline";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageTransition } from "@/components/ui/PageTransition";

export default function RoutinePage() {
  return (
    <AppShell>
      <PageTransition className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
          <GlassCard className="p-7">
            <CalendarDays className="h-10 w-10 text-aurora" />
            <p className="mt-8 text-sm uppercase tracking-[0.35em] text-aurora/75">Daily routine</p>
            <h1 className="mt-4 font-display text-6xl leading-none text-white">A day of sound, paced gently.</h1>
            <p className="mt-5 text-lg leading-8 text-white/70">The routine blends intention, concentration, reset, and rest into a cohesive rhythm.</p>
            <Button href="/mood" className="mt-8">Add mood check-in</Button>
          </GlassCard>
          <GlassCard className="p-5">
            <RoutineTimeline />
          </GlassCard>
        </div>
        <section className="mt-8 grid gap-4 md:grid-cols-3">
          {["Morning intention complete", "Focus block in progress", "Sleep ritual queued"].map((item) => (
            <div key={item} className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5"><CheckCircle2 className="h-6 w-6 text-aurora" /><p className="mt-4 font-semibold text-white">{item}</p><p className="mt-2 text-sm text-white/60">Your routine is on track without feeling rigid.</p></div>
          ))}
        </section>
      </PageTransition>
    </AppShell>
  );
}
