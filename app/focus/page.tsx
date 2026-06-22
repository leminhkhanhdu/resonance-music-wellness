import { ArrowRight, BellOff, Brain, TimerReset } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { AudioWaveform } from "@/components/AudioWaveform";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageTransition } from "@/components/ui/PageTransition";
import { sessions } from "@/lib/mock-data";

export default function FocusModePage() {
  const session = sessions.find((item) => item.id === "deep-work-current") ?? sessions[0];

  return (
    <AppShell>
      <PageTransition className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10">
        <GlassCard className="overflow-hidden p-4">
          <div className="rounded-[2rem] p-7 sm:p-10" style={{ background: session.hero }}>
            <div className="grid gap-8 lg:grid-cols-[1fr_.8fr] lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-white/60">Focus mode</p>
                <h1 className="mt-4 font-display text-6xl leading-none text-white">Protect a 32-minute deep work window.</h1>
                <p className="mt-5 max-w-xl text-lg leading-8 text-white/70">A quiet pulse, fewer visible distractions, and a single next action help attention settle.</p>
                <Button href={`/player/${session.id}`} className="mt-8">Start focus session <ArrowRight className="h-5 w-5" /></Button>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-ink/30 p-6 backdrop-blur-xl">
                <div className="text-center font-display text-7xl text-white">32:00</div>
                <AudioWaveform accent={session.accent} />
              </div>
            </div>
          </div>
        </GlassCard>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[{ title: "Noise softened", icon: BellOff }, { title: "One task visible", icon: Brain }, { title: "Reset ready", icon: TimerReset }].map((item) => {
            const Icon = item.icon;
            return <div key={item.title} className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5"><Icon className="h-6 w-6 text-aurora" /><p className="mt-4 font-semibold text-white">{item.title}</p><p className="mt-2 text-sm text-white/60">Designed to keep energy calm rather than urgent.</p></div>;
          })}
        </div>
      </PageTransition>
    </AppShell>
  );
}
