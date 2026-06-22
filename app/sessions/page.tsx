"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { SessionCard } from "@/components/SessionCard";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageTransition } from "@/components/ui/PageTransition";
import { sessions } from "@/lib/mock-data";

const filters = ["All", "Focus", "Relax", "Sleep", "Balance", "Saved"];

export default function SessionsPage() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? sessions : filter === "Saved" ? sessions.filter((session) => session.progress > 95) : sessions.filter((session) => session.category === filter);

  return (
    <AppShell>
      <PageTransition className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-aurora/75">Recommended sessions</p>
            <h1 className="mt-4 font-display text-6xl leading-none text-white">Find the right sound for this moment.</h1>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] px-4 py-3 text-white/60">
            <Search className="h-4 w-4" />
            Mood, session, or goal
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button key={item} onClick={() => setFilter(item)} className={`rounded-full border px-4 py-2 text-sm transition ${filter === item ? "border-aurora bg-aurora text-ink" : "border-white/10 bg-white/[0.06] text-white/70 hover:bg-white/10"}`}>{item}</button>
          ))}
        </div>
        {filtered.length ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((session) => <SessionCard key={session.id} session={session} />)}
          </div>
        ) : (
          <GlassCard className="mt-8 grid min-h-[18rem] place-items-center text-center">
            <div>
              <h2 className="font-display text-4xl text-white">No saved sessions yet.</h2>
              <p className="mt-3 max-w-md text-white/60">Open a session detail page and use it as your next favorite during the demo path.</p>
              <Button className="mt-6" onClick={() => setFilter("All")}>Browse all sessions</Button>
            </div>
          </GlassCard>
        )}
      </PageTransition>
    </AppShell>
  );
}
