"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ChoiceGrid } from "@/components/ChoiceGrid";
import { OnboardingShell } from "@/components/layout/OnboardingShell";
import { Button } from "@/components/ui/Button";
import { moodChoices } from "@/lib/mock-data";

export default function OnboardingMoodPage() {
  const [selected, setSelected] = useState(["Focused"]);
  const toggle = (title: string) => setSelected((items) => items.includes(title) ? items.filter((item) => item !== title) : [...items, title]);

  return (
    <OnboardingShell step={2} eyebrow="Current mood" title="What emotional tone should today support?">
      <ChoiceGrid choices={moodChoices} selected={selected} onToggle={toggle} />
      <div className="mt-8 flex flex-col justify-between gap-3 sm:flex-row">
        <Button href="/onboarding/welcome" variant="secondary">Back</Button>
        <Button href="/onboarding/goals">Continue <ArrowRight className="h-5 w-5" /></Button>
      </div>
    </OnboardingShell>
  );
}
