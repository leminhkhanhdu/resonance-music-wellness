import { ArrowRight, Moon, Stars, Waves } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageTransition } from "@/components/ui/PageTransition";
import { sessions } from "@/lib/mock-data";

export default function SleepModePage() {
  const session = sessions.find((item) => item.id === "moonlit-drift") ?? sessions[0];

  return (
    <AppShell>
      <PageTransition className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10">
        <section className="grid gap-6 lg:grid-cols-[1fr_.75fr]">
          <GlassCard className="p-7">
            <Moon className="h-10 w-10 text-lilac" />
            <p className="mt-8 text-sm uppercase tracking-[0.35em] text-lilac/100">Sleep mode</p>
            <h1 className="mt-4 font-display text-6xl leading-none text-white">Let the day get quieter before you do.</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/70">The sleep experience simplifies choices and favors slow sound, dim surfaces, and a repeatable bedtime cue.</p>
            <Button href={`/player/${session.id}`} className="mt-8">Begin wind-down <ArrowRight className="h-5 w-5" /></Button>
          </GlassCard>
          <GlassCard className="p-7">
            <p className="font-display text-4xl text-white">Tonight</p>
            <div className="mt-6 space-y-4">
              {["Lower brightness", "Start Moonlit Drift", "Reflect on one release"].map((item, index) => <div key={item} className="flex items-center gap-4 rounded-2xl bg-white/[0.06] p-4"><span className="grid h-9 w-9 place-items-center rounded-full bg-lilac/20 text-lilac">{index + 1}</span><span className="text-white/70">{item}</span></div>)}
            </div>
          </GlassCard>
        </section>
        <section className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5"><Stars className="h-6 w-6 text-lilac" /><p className="mt-4 font-semibold text-white">Nightly consistency</p><p className="mt-2 text-sm text-white/60">Six sleep sessions finished this week.</p></div>
          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5"><Waves className="h-6 w-6 text-lilac" /><p className="mt-4 font-semibold text-white">Gentle transition</p><p className="mt-2 text-sm text-white/60">Average mood settles within 14 minutes.</p></div>
        </section>
      </PageTransition>
    </AppShell>
  );
}
