import { ArrowRight, Mail, Music2 } from "lucide-react";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { LogoMark } from "@/components/ui/LogoMark";
import { PageTransition } from "@/components/ui/PageTransition";

export default function SignInPage() {
  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <AmbientBackground />
      <div className="mx-auto flex max-w-6xl items-center justify-between"><LogoMark /><Button href="/sign-up" variant="secondary">Sign up</Button></div>
      <PageTransition className="mx-auto grid max-w-6xl items-center gap-10 py-16 lg:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-aurora/75">Welcome back</p>
          <h1 className="mt-5 font-display text-6xl leading-none text-white">Return to your rhythm.</h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-white/60">This visual sign-in flow lets the prototype continue into the product dashboard.</p>
        </div>
        <GlassCard className="p-7">
          <div className="mb-8 grid h-16 w-16 place-items-center rounded-3xl bg-aurora/20 text-aurora"><Music2 className="h-7 w-7" /></div>
          <label className="text-sm text-white/60">Email</label>
          <div className="mt-2 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-white/75"><Mail className="h-4 w-4" /> maya@resonance.example</div>
          <label className="mt-5 block text-sm text-white/60">Password</label>
          <div className="mt-2 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-white/75">••••••••••••</div>
          <Button href="/dashboard" className="mt-8 w-full" size="lg">Continue <ArrowRight className="h-5 w-5" /></Button>
          <p className="mt-5 text-center text-sm text-white/50">Authentication is represented visually for demo flow.</p>
        </GlassCard>
      </PageTransition>
    </div>
  );
}
