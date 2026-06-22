import { ArrowRight, CalendarDays, Sparkles } from "lucide-react";
import { AppShell, QuickLinks } from "@/components/layout/AppShell";
import { InsightCard } from "@/components/InsightCard";
import { RoutineTimeline } from "@/components/RoutineTimeline";
import { SessionCard } from "@/components/SessionCard";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageTransition } from "@/components/ui/PageTransition";
import { insights, profile, sessions } from "@/lib/mock-data";

export default function DashboardPage() {
  const featured = sessions.slice(0, 3);

  return (
    <AppShell>
      <PageTransition className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <section className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <GlassCard className="overflow-hidden p-7">
            <p className="text-sm uppercase tracking-[0.35em] text-aurora/75">Daily rhythm</p>
            <h1 className="mt-5 max-w-2xl font-display text-6xl leading-none text-white">Good morning, {profile.name.split(" ")[0]}.</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/70">Your sound plan leans into focus early, a nervous-system reset in the afternoon, and a soft sleep landing tonight.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/sessions/deep-work-current">Start next session <ArrowRight className="h-5 w-5" /></Button>
              <Button href="/routine" variant="secondary"><CalendarDays className="h-5 w-5" /> View routine</Button>
            </div>
          </GlassCard>
          <GlassCard className="p-7">
            <div className="flex items-center justify-between">
              <div><p className="text-sm text-white/60">Current streak</p><p className="font-display text-6xl text-white">{profile.streak}</p></div>
              <div className="grid h-16 w-16 place-items-center rounded-3xl bg-aurora/20 text-aurora"><Sparkles className="h-7 w-7" /></div>
            </div>
            <div className="mt-8 h-3 rounded-full bg-white/10"><div className="h-full w-3/4 rounded-full bg-aurora" /></div>
            <p className="mt-4 text-sm text-white/60">Three more mindful days unlock a deeper weekly insight card.</p>
          </GlassCard>
        </section>
        <section className="mt-6 grid gap-4 md:grid-cols-4">
          {insights.map((insight) => <InsightCard key={insight.label} insight={insight} />)}
        </section>
        <section className="mt-10 grid gap-8 xl:grid-cols-[1fr_.85fr]">
          <div>
            <div className="mb-5 flex items-end justify-between gap-4">
              <div><p className="text-sm uppercase tracking-[0.3em] text-white/50">Recommended</p><h2 className="mt-2 font-display text-4xl text-white">Sessions for today</h2></div>
              <Button href="/sessions" variant="ghost">See all</Button>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {featured.map((session) => <SessionCard key={session.id} session={session} compact />)}
            </div>
          </div>
          <div>
            <div className="mb-5"><p className="text-sm uppercase tracking-[0.3em] text-white/50">Routine</p><h2 className="mt-2 font-display text-4xl text-white">Next milestones</h2></div>
            <RoutineTimeline />
          </div>
        </section>
        <section className="mt-10"><QuickLinks /></section>
      </PageTransition>
    </AppShell>
  );
}
