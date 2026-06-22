import { BarChart3, CalendarCheck, TrendingUp } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { InsightCard } from "@/components/InsightCard";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageTransition } from "@/components/ui/PageTransition";
import { insights } from "@/lib/mock-data";

const bars = [42, 68, 55, 84, 72, 96, 64];
const days = ["M", "T", "W", "T", "F", "S", "S"];

export default function ProgressPage() {
  return (
    <AppShell>
      <PageTransition className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_.85fr]">
          <GlassCard className="p-7">
            <BarChart3 className="h-10 w-10 text-aurora" />
            <p className="mt-8 text-sm uppercase tracking-[0.35em] text-aurora/75">Progress insights</p>
            <h1 className="mt-4 font-display text-6xl leading-none text-white">Notice what sound is changing.</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/70">Insights focus on patterns users can feel: consistency, emotional lift, and more spacious work blocks.</p>
          </GlassCard>
          <GlassCard className="p-7">
            <div className="flex items-center justify-between"><p className="font-display text-4xl text-white">Weekly balance</p><TrendingUp className="h-7 w-7 text-aurora" /></div>
            <div className="mt-8 flex h-48 items-end gap-3">
              {bars.map((value, index) => <div key={`${days[index]}-${value}`} className="flex flex-1 flex-col items-center gap-3"><div className="w-full rounded-t-2xl bg-aurora/70" style={{ height: `${value}%` }} /><span className="text-sm text-white/60">{days[index]}</span></div>)}
            </div>
          </GlassCard>
        </div>
        <section className="mt-6 grid gap-4 md:grid-cols-4">
          {insights.map((insight) => <InsightCard key={insight.label} insight={insight} />)}
        </section>
        <GlassCard className="mt-8 p-6">
          <div className="flex items-center gap-3"><CalendarCheck className="h-6 w-6 text-aurora" /><h2 className="font-display text-3xl text-white">Routine consistency</h2></div>
          <div className="mt-5 grid grid-cols-7 gap-2">
            {Array.from({ length: 28 }).map((_, index) => <div key={index} className={`aspect-square rounded-xl ${index % 6 === 0 ? "bg-white/[0.06]" : "bg-aurora/25"}`} />)}
          </div>
          <p className="mt-4 text-sm text-white/60">Empty squares represent missed or lighter days; filled squares mark completed wellness moments.</p>
        </GlassCard>
      </PageTransition>
    </AppShell>
  );
}
