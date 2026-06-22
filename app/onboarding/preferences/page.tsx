"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ChoiceGrid } from "@/components/ChoiceGrid";
import { OnboardingShell } from "@/components/layout/OnboardingShell";
import { Button } from "@/components/ui/Button";
import { preferenceChoices } from "@/lib/mock-data";

export default function OnboardingPreferencesPage() {
  const [selected, setSelected] = useState(["Ambient textures", "Nature layers"]);
  const toggle = (title: string) => setSelected((items) => items.includes(title) ? items.filter((item) => item !== title) : [...items, title]);

  return (
    <OnboardingShell step={4} eyebrow="Sound palette" title="Select the textures that help you feel most at home.">
      <ChoiceGrid choices={preferenceChoices} selected={selected} onToggle={toggle} />
      <div className="mt-8 flex flex-col justify-between gap-3 sm:flex-row">
        <Button href="/onboarding/goals" variant="secondary">Back</Button>
        <Button href="/dashboard">Complete setup <ArrowRight className="h-5 w-5" /></Button>
      </div>
    </OnboardingShell>
  );
}
