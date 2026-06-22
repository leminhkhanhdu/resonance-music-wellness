import { ArrowRight, Headphones, Heart, Moon, Target } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { OnboardingShell } from "@/components/layout/OnboardingShell";

const moments = [
  { label: "Focus", detail: "Deep work with calm energy", icon: Target },
  { label: "Relax", detail: "Slow down after intensity", icon: Heart },
  { label: "Sleep", detail: "Dim the day with ritual", icon: Moon },
];

export default function OnboardingWelcomePage() {
  return (
    <OnboardingShell step={1} eyebrow="Personal sound path" title="Let Resonance learn what your day needs.">
      <div className="grid gap-5 lg:grid-cols-[1fr_.75fr]">
        <GlassCard className="p-7">
          <Headphones className="h-10 w-10 text-aurora" />
          <p className="mt-8 max-w-2xl text-xl leading-8 text-white/70">Answer three quick questions to shape a calm, high-touch wellness experience with tailored sessions and routines.</p>
          <Button href="/onboarding/mood" size="lg" className="mt-8">Begin check-in <ArrowRight className="h-5 w-5" /></Button>
        </GlassCard>
        <div className="grid gap-4">
          {moments.map((moment) => {
            const Icon = moment.icon;
            return (
              <div key={moment.label} className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5">
                <Icon className="h-6 w-6 text-aurora" />
                <p className="mt-4 font-display text-2xl text-white">{moment.label}</p>
                <p className="mt-1 text-sm text-white/60">{moment.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </OnboardingShell>
  );
}
