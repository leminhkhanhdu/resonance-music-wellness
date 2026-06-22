"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { plans } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function PricingCards() {
  const [selected, setSelected] = useState("Resonance Plus");

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {plans.map((plan) => {
        const active = selected === plan.name;
        return (
          <div
            key={plan.name}
            className={cn(
              "flex h-full flex-col rounded-[2rem] border p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/10",
              active ? "border-aurora/60 bg-aurora/10 shadow-glow" : "border-white/10 bg-white/[0.06]",
            )}
          >
            <button onClick={() => setSelected(plan.name)} className="flex flex-1 flex-col text-left">
              {plan.highlighted && <span className="mb-4 w-fit rounded-full bg-mist px-3 py-1 text-xs font-bold text-ink">Most loved</span>}
              <h3 className="font-display text-3xl text-white">{plan.name}</h3>
              <p className="mt-3 text-sm leading-6 text-white/60">{plan.summary}</p>
              <div className="mt-6 flex items-end gap-2">
                <span className="font-display text-5xl text-white">{plan.price}</span>
                <span className="pb-2 text-white/50">/ month</span>
              </div>
              <div className="my-6 h-px bg-white/10" />
              <ul className="space-y-3">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex gap-3 text-sm text-white/70">
                    <Check className="mt-0.5 h-4 w-4 text-aurora" />
                    {perk}
                  </li>
                ))}
              </ul>
            </button>
            <Button className="mt-8 w-full" variant={active ? "primary" : "secondary"} href="/dashboard">Select plan</Button>
          </div>
        );
      })}
    </div>
  );
}
