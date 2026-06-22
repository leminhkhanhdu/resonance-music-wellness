import { ArrowRight, CheckCircle2, Clock, Headphones, Heart, Radio } from "lucide-react";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { AudioWaveform } from "@/components/AudioWaveform";
import { SessionCard } from "@/components/SessionCard";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageTransition } from "@/components/ui/PageTransition";
import { sessions } from "@/lib/mock-data";

export function generateStaticParams() {
  return sessions.map((session) => ({ id: session.id }));
}

export default async function SessionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = sessions.find((item) => item.id === id);
  if (!session) notFound();
  const related = sessions.filter((item) => session.relatedIds.includes(item.id));

  return (
    <AppShell>
      <PageTransition className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_.78fr]">
          <GlassCard className="overflow-hidden p-4">
            <div className="rounded-[1.8rem] p-7" style={{ background: session.hero }}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full border border-white/20 bg-black/25 px-4 py-2 text-sm text-white/100">{session.category} · {session.level}</span>
                <button className="rounded-full border border-white/20 bg-white/10 p-3 text-white/100 transition hover:bg-white/20" aria-label="Save session"><Heart className="h-5 w-5" /></button>
              </div>
              <div className="mt-24 max-w-2xl">
                <p className="text-sm uppercase tracking-[0.35em] text-white/60">Session detail</p>
                <h1 className="mt-4 font-display text-6xl leading-none text-white">{session.title}</h1>
                <p className="mt-5 text-lg leading-8 text-white/70">{session.description}</p>
              </div>
              <AudioWaveform accent={session.accent} />
            </div>
          </GlassCard>
          <div className="space-y-5">
            <GlassCard className="p-6">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-white/[0.06] p-4"><Clock className="mx-auto h-5 w-5 text-aurora" /><p className="mt-2 text-sm text-white/60">Length</p><p className="font-semibold text-white">{session.duration}</p></div>
                <div className="rounded-2xl bg-white/[0.06] p-4"><Radio className="mx-auto h-5 w-5 text-aurora" /><p className="mt-2 text-sm text-white/60">Tempo</p><p className="font-semibold text-white">{session.bpm} bpm</p></div>
                <div className="rounded-2xl bg-white/[0.06] p-4"><Headphones className="mx-auto h-5 w-5 text-aurora" /><p className="mt-2 text-sm text-white/60">Level</p><p className="font-semibold text-white">{session.level}</p></div>
              </div>
              <Button href={`/player/${session.id}`} className="mt-6 w-full" size="lg">Open player <ArrowRight className="h-5 w-5" /></Button>
            </GlassCard>
            <GlassCard className="p-6">
              <h2 className="font-display text-3xl text-white">Why it helps</h2>
              <div className="mt-5 space-y-3">
                {session.benefits.map((benefit) => (
                  <div key={benefit} className="flex gap-3 rounded-2xl bg-white/[0.06] p-3 text-sm text-white/70"><CheckCircle2 className="h-5 w-5 shrink-0 text-aurora" />{benefit}</div>
                ))}
              </div>
              <h3 className="mt-6 text-sm uppercase tracking-[0.3em] text-white/50">Sound palette</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {session.instruments.map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-sm text-white/60">{item}</span>)}
              </div>
            </GlassCard>
          </div>
        </div>
        <section className="mt-10">
          <h2 className="font-display text-4xl text-white">Related sessions</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {related.map((item) => <SessionCard key={item.id} session={item} compact />)}
          </div>
        </section>
      </PageTransition>
    </AppShell>
  );
}
