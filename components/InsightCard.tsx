import type { Insight } from "@/lib/types";

export function InsightCard({ insight }: { insight: Insight }) {
  return (
    <div className="rounded-[1.7rem] border border-white/10 bg-white/[0.06] p-5">
      <div className="h-2 w-16 rounded-full" style={{ backgroundColor: insight.accent }} />
      <p className="mt-5 text-sm text-white/60">{insight.label}</p>
      <p className="mt-2 font-display text-4xl text-white">{insight.value}</p>
      <p className="mt-2 text-sm text-aurora/75">{insight.trend}</p>
    </div>
  );
}
