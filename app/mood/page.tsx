"use client";

import { useState } from "react";
import { ArrowRight, SmilePlus } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { SessionCard } from "@/components/SessionCard";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageTransition } from "@/components/ui/PageTransition";
import { sessions } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const moods = [
  { label: "Clear", emoji: "✦", note: "Ready for meaningful work" },
  { label: "Heavy", emoji: "☁", note: "Need emotional softness" },
  { label: "Restless", emoji: "≈", note: "Seeking ground and direction" },
  { label: "Tender", emoji: "♡", note: "Careful, warm support" },
  { label: "Tired", emoji: "◑", note: "Low light and slower pace" },
];

export default function MoodPage() {
  const [selected, setSelected] = useState("Restless");
  const recommended = selected === "Tired" ? sessions[2] : selected === "Clear" ? sessions[0] : sessions[1];

  return (
    <AppShell>
      <PageTransition className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <GlassCard className="p-7">
            <SmilePlus className="h-10 w-10 text-coral" />
            <p className="mt-8 text-sm uppercase tracking-[0.35em] text-coral/100">Mood check-in</p>
            <h1 className="mt-4 font-display text-6xl leading-none text-white">Name the moment. Let the sound meet it.</h1>
            <p className="mt-5 text-lg leading-8 text-white/70">Mood selection is local to this prototype and immediately updates the recommended session card.</p>
          </GlassCard>
          <div className="grid gap-4 sm:grid-cols-2">
            {moods.map((mood) => (
              <button key={mood.label} onClick={() => setSelected(mood.label)} className={cn("rounded-[1.7rem] border p-5 text-left transition hover:-translate-y-1", selected === mood.label ? "border-coral bg-coral/20 shadow-card" : "border-white/10 bg-white/[0.06] hover:bg-white/10")}>
                <span className="text-4xl">{mood.emoji}</span>
                <p className="mt-4 font-display text-3xl text-white">{mood.label}</p>
                <p className="mt-2 text-sm text-white/60">{mood.note}</p>
              </button>
            ))}
          </div>
        </div>
        <section className="mt-8 grid gap-6 lg:grid-cols-[.8fr_1fr] lg:items-start">
          <GlassCard className="p-6">
            <h2 className="font-display text-4xl text-white">Recommended after check-in</h2>
            <p className="mt-3 text-white/60">{selected} energy pairs well with a session that lowers friction and supports the next transition.</p>
            <Button href={`/player/${recommended.id}`} className="mt-6">Open player <ArrowRight className="h-5 w-5" /></Button>
          </GlassCard>
          <SessionCard session={recommended} />
        </section>
      </PageTransition>
    </AppShell>
  );
}
