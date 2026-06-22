"use client";

import { Activity, Brain, Check, Cloud, Heart, Leaf, Moon, Music, Sparkles, Target, Waves, Zap } from "lucide-react";
import type { Choice } from "@/lib/types";
import { cn } from "@/lib/utils";

const icons = { Activity, Brain, Cloud, Heart, Leaf, Moon, Music, Sparkles, Target, Waves, Zap };

type ChoiceGridProps = {
  choices: Choice[];
  selected: string[];
  onToggle: (title: string) => void;
};

export function ChoiceGrid({ choices, selected, onToggle }: ChoiceGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {choices.map((choice) => {
        const Icon = icons[choice.icon as keyof typeof icons] ?? Sparkles;
        const active = selected.includes(choice.title);
        return (
          <button
            key={choice.title}
            onClick={() => onToggle(choice.title)}
            className={cn(
              "group rounded-[1.75rem] border p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-aurora/30 hover:bg-white/10",
              active ? "border-aurora/60 bg-aurora/10 shadow-glow" : "border-white/10 bg-white/[0.06]",
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-aurora">
                <Icon className="h-5 w-5" />
              </span>
              <span className={cn("grid h-7 w-7 place-items-center rounded-full border", active ? "border-aurora bg-aurora text-ink" : "border-white/20 text-transparent") }>
                <Check className="h-4 w-4" />
              </span>
            </div>
            <h3 className="mt-5 font-display text-2xl text-white">{choice.title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/60">{choice.detail}</p>
          </button>
        );
      })}
    </div>
  );
}
