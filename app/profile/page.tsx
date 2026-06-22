"use client";

import { useState } from "react";
import { ArrowLeft, Bell, Moon, Shield, SlidersHorizontal, UserRound } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageTransition } from "@/components/ui/PageTransition";
import { profile } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const settings = [
  { label: "Evening reminders", icon: Bell },
  { label: "Dim sleep surfaces", icon: Moon },
  { label: "Mindful data summary", icon: Shield },
];

export default function ProfilePage() {
  const [enabled, setEnabled] = useState(["Evening reminders", "Mindful data summary"]);
  const toggle = (label: string) => setEnabled((items) => items.includes(label) ? items.filter((item) => item !== label) : [...items, label]);

  return (
    <AppShell>
      <PageTransition className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10">
        <Button href="/dashboard" variant="ghost"><ArrowLeft className="h-4 w-4" /> Back to dashboard</Button>
        <div className="mt-6 grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
          <GlassCard className="p-7">
            <div className="grid h-20 w-20 place-items-center rounded-[2rem] bg-aurora/20 text-aurora"><UserRound className="h-9 w-9" /></div>
            <h1 className="mt-6 font-display text-6xl leading-none text-white">{profile.name}</h1>
            <p className="mt-3 text-white/60">{profile.email}</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/[0.06] p-4"><p className="text-sm text-white/60">Plan</p><p className="font-semibold text-white">{profile.plan}</p></div>
              <div className="rounded-2xl bg-white/[0.06] p-4"><p className="text-sm text-white/60">Goal</p><p className="font-semibold text-white">{profile.primaryGoal}</p></div>
            </div>
            <Button href="/pricing" className="mt-6 w-full" variant="secondary">Manage plan</Button>
          </GlassCard>
          <GlassCard className="p-7">
            <div className="flex items-center gap-3"><SlidersHorizontal className="h-6 w-6 text-aurora" /><h2 className="font-display text-4xl text-white">Preferences</h2></div>
            <div className="mt-6 space-y-4">
              {settings.map((setting) => {
                const Icon = setting.icon;
                const active = enabled.includes(setting.label);
                return (
                  <button key={setting.label} onClick={() => toggle(setting.label)} className="flex w-full items-center justify-between rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-4 text-left transition hover:bg-white/10">
                    <span className="flex items-center gap-3 text-white"><Icon className="h-5 w-5 text-aurora" />{setting.label}</span>
                    <span className={cn("h-7 w-12 rounded-full p-1 transition", active ? "bg-aurora" : "bg-white/20")}><span className={cn("block h-5 w-5 rounded-full bg-ink transition", active && "translate-x-5")} /></span>
                  </button>
                );
              })}
            </div>
          </GlassCard>
        </div>
      </PageTransition>
    </AppShell>
  );
}
