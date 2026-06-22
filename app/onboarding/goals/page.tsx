"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ChoiceGrid } from "@/components/ChoiceGrid";
import { OnboardingShell } from "@/components/layout/OnboardingShell";
import { Button } from "@/components/ui/Button";
import { goalChoices } from "@/lib/mock-data";

export default function OnboardingGoalsPage() {
  const [selected, setSelected] = useState(["Sharper focus", "Better sleep"]);
  const toggle = (title: string) => setSelected((items) => items.includes(title) ? items.filter((item) => item !== title) : [...items, title]);

  return (
    <OnboardingShell step={3} eyebrow="Wellness goals" title="Choose the outcomes that matter most right now.">
      <ChoiceGrid choices={goalChoices} selected={selected} onToggle={toggle} />
      <div className="mt-8 flex flex-col justify-between gap-3 sm:flex-row">
        <Button href="/onboarding/mood" variant="secondary">Back</Button>
        <Button href="/onboarding/preferences">Continue <ArrowRight className="h-5 w-5" /></Button>
      </div>
    </OnboardingShell>
  );
}
