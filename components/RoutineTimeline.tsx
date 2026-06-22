import Link from "next/link";
import { CheckCircle2, Circle, PlayCircle } from "lucide-react";
import { routineSteps } from "@/lib/mock-data";

export function RoutineTimeline() {
  return (
    <div className="space-y-4">
      {routineSteps.map((step) => {
        const Icon = step.state === "done" ? CheckCircle2 : step.state === "active" ? PlayCircle : Circle;
        return (
          <Link key={`${step.time}-${step.title}`} href={`/sessions/${step.sessionId}`} className="group grid gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-4 transition hover:border-aurora/25 hover:bg-white/10 sm:grid-cols-[7rem_1fr_auto] sm:items-center">
            <p className="text-sm font-semibold text-white/60">{step.time}</p>
            <div>
              <p className="font-semibold text-white">{step.title}</p>
              <p className="mt-1 text-sm text-white/60">{step.detail}</p>
            </div>
            <Icon className="h-6 w-6 text-aurora" />
          </Link>
        );
      })}
    </div>
  );
}
