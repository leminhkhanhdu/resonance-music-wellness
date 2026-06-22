import { CreditCard } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PricingCards } from "@/components/PricingCards";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageTransition } from "@/components/ui/PageTransition";

export default function PricingPage() {
  return (
    <AppShell>
      <PageTransition className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <GlassCard className="mb-6 p-7">
          <CreditCard className="h-10 w-10 text-gold" />
          <p className="mt-8 text-sm uppercase tracking-[0.35em] text-gold/100">Subscription</p>
          <h1 className="mt-4 max-w-4xl font-display text-6xl leading-none text-white">Choose the plan that matches your wellness rhythm.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">Plan selection is interactive for prototype review and returns to the dashboard after selection.</p>
        </GlassCard>
        <PricingCards />
      </PageTransition>
    </AppShell>
  );
}
