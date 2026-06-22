import { AmbientBackground } from "./AmbientBackground";
import { LogoMark } from "@/components/ui/LogoMark";
import { PageTransition } from "@/components/ui/PageTransition";

export function OnboardingShell({ step, title, eyebrow, children }: { step: number; title: string; eyebrow: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <AmbientBackground />
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <LogoMark />
        <div className="hidden text-sm text-white/60 sm:block">Step {step} of 4</div>
      </div>
      <PageTransition className="mx-auto mt-12 max-w-5xl">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.35em] text-aurora/75">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[0.95] tracking-tight text-white sm:text-6xl">{title}</h1>
          <div className="mt-8 grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="h-1.5 rounded-full bg-white/10">
                <div className="h-full rounded-full bg-aurora transition-all" style={{ width: item <= step ? "100%" : "0%" }} />
              </div>
            ))}
          </div>
        </div>
        {children}
      </PageTransition>
    </div>
  );
}
