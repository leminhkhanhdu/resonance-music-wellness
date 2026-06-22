import { ArrowRight, BarChart3, Headphones, Moon, Sparkles, Waves } from "lucide-react";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { AudioWaveform } from "@/components/AudioWaveform";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { LogoMark } from "@/components/ui/LogoMark";
import { PageTransition } from "@/components/ui/PageTransition";
import { sessions } from "@/lib/mock-data";

const features = [
  { title: "Mood-based recommendations", detail: "Sessions adapt to the emotional state users bring into each day.", icon: Sparkles },
  { title: "Guided sound routines", detail: "Morning clarity, afternoon resets, and sleep rituals feel cohesive.", icon: Waves },
  { title: "Progress that feels human", detail: "Insights highlight patterns in focus, rest, and emotional balance.", icon: BarChart3 },
];

export default function LandingPage() {
  const heroSession = sessions[0];

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <AmbientBackground />
      <header className="mx-auto flex max-w-7xl items-center justify-between">
        <LogoMark />
        <nav className="flex items-center gap-3">
          <Button href="/sign-in" variant="ghost">Sign in</Button>
          <Button href="/sign-up" className="hidden sm:inline-flex">Start free</Button>
        </nav>
      </header>
      <PageTransition className="mx-auto max-w-7xl">
        <section className="grid min-h-[78vh] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/[0.07] px-4 py-2 text-sm text-white/70 backdrop-blur-xl">
              Music wellness for modern nervous systems
            </div>
            <h1 className="max-w-4xl font-display text-6xl leading-[0.92] tracking-tight text-white sm:text-7xl lg:text-8xl">
              Tune your day with sound that understands your mood.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">
              Resonance blends guided sound sessions, thoughtful routines, and emotional check-ins to help users focus, relax, sleep, and feel balanced.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href="/sign-up" size="lg">Explore prototype <ArrowRight className="h-5 w-5" /></Button>
              <Button href="/sessions" size="lg" variant="secondary">Preview sessions</Button>
            </div>
          </div>
          <GlassCard className="relative overflow-hidden p-4">
            <div className="rounded-[1.7rem] p-6" style={{ background: heroSession.hero }}>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-black/20 px-3 py-1 text-xs font-semibold text-white/100">Live session UI</span>
                <Headphones className="h-6 w-6 text-white/75" />
              </div>
              <div className="mt-24">
                <p className="text-sm text-white/60">Recommended now</p>
                <h2 className="mt-2 font-display text-5xl leading-none text-white">{heroSession.title}</h2>
                <p className="mt-3 max-w-sm text-white/70">{heroSession.subtitle}</p>
              </div>
              <AudioWaveform accent={heroSession.accent} />
              <div className="mt-4 grid grid-cols-3 gap-3">
                {heroSession.moodTags.map((tag) => (
                  <div key={tag} className="rounded-2xl border border-white/10 bg-white/10 p-3 text-center text-sm text-white/70">{tag}</div>
                ))}
              </div>
            </div>
          </GlassCard>
        </section>
        <section className="grid gap-4 pb-16 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <GlassCard key={feature.title} className="p-6 transition hover:-translate-y-1 hover:border-aurora/30">
                <Icon className="h-7 w-7 text-aurora" />
                <h3 className="mt-6 font-display text-3xl text-white">{feature.title}</h3>
                <p className="mt-3 leading-7 text-white/60">{feature.detail}</p>
              </GlassCard>
            );
          })}
        </section>
      </PageTransition>
    </div>
  );
}
