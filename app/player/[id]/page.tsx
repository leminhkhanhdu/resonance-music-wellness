import { ArrowLeft, Clock, Headphones } from "lucide-react";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { AudioWaveform } from "@/components/AudioWaveform";
import { PlayerControls } from "@/components/PlayerControls";
import { SessionCard } from "@/components/SessionCard";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageTransition } from "@/components/ui/PageTransition";
import { sessions } from "@/lib/mock-data";

export function generateStaticParams() {
  return sessions.map((session) => ({ id: session.id }));
}

export default async function PlayerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = sessions.find((item) => item.id === id);
  if (!session) notFound();
  const related = sessions.filter((item) => session.relatedIds.includes(item.id)).slice(0, 2);

  return (
    <AppShell>
      <PageTransition className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10">
        <Button href={`/sessions/${session.id}`} variant="ghost"><ArrowLeft className="h-4 w-4" /> Back to detail</Button>
        <GlassCard className="mt-6 overflow-hidden p-4">
          <div className="rounded-[2rem] p-6 sm:p-10" style={{ background: session.hero }}>
            <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-white/60">Now playing</p>
                <h1 className="mt-4 font-display text-6xl leading-none text-white">{session.title}</h1>
                <p className="mt-4 max-w-lg text-lg leading-8 text-white/70">{session.subtitle}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {session.moodTags.map((tag) => <span key={tag} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm text-white/75">{tag}</span>)}
                </div>
                <div className="mt-8 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-black/20 p-4"><Clock className="h-5 w-5 text-aurora" /><p className="mt-2 text-sm text-white/60">Duration</p><p className="font-semibold text-white">{session.duration}</p></div>
                  <div className="rounded-2xl bg-black/20 p-4"><Headphones className="h-5 w-5 text-aurora" /><p className="mt-2 text-sm text-white/60">Mode</p><p className="font-semibold text-white">{session.category}</p></div>
                </div>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-ink/30 p-5 backdrop-blur-2xl">
                <AudioWaveform accent={session.accent} />
                <PlayerControls session={session} />
              </div>
            </div>
          </div>
        </GlassCard>
        <section className="mt-8">
          <h2 className="font-display text-4xl text-white">Keep listening</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {related.map((item) => <SessionCard key={item.id} session={item} compact />)}
          </div>
        </section>
      </PageTransition>
    </AppShell>
  );
}
