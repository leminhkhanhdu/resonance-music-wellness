import { ArrowRight, HeartPulse } from "lucide-react";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { LogoMark } from "@/components/ui/LogoMark";
import { PageTransition } from "@/components/ui/PageTransition";

export default function SignUpPage() {
  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <AmbientBackground />
      <div className="mx-auto flex max-w-6xl items-center justify-between"><LogoMark /><Button href="/sign-in" variant="secondary">Sign in</Button></div>
      <PageTransition className="mx-auto grid max-w-6xl items-center gap-10 py-16 lg:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-coral/100">Begin gently</p>
          <h1 className="mt-5 font-display text-6xl leading-none text-white">Shape a wellness path around sound.</h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-white/60">A short onboarding sequence personalizes mood, goals, and music preferences with local prototype data.</p>
        </div>
        <GlassCard className="p-7">
          <div className="mb-8 grid h-16 w-16 place-items-center rounded-3xl bg-coral/20 text-coral"><HeartPulse className="h-7 w-7" /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="text-sm text-white/60">First name</label><div className="mt-2 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-white/75">Maya</div></div>
            <div><label className="text-sm text-white/60">Last name</label><div className="mt-2 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-white/75">Chen</div></div>
          </div>
          <label className="mt-5 block text-sm text-white/60">Email</label>
          <div className="mt-2 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-white/75">maya@resonance.example</div>
          <label className="mt-5 block text-sm text-white/60">Password</label>
          <div className="mt-2 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-white/75">••••••••••••</div>
          <Button href="/onboarding/welcome" className="mt-8 w-full" size="lg">Start onboarding <ArrowRight className="h-5 w-5" /></Button>
        </GlassCard>
      </PageTransition>
    </div>
  );
}
