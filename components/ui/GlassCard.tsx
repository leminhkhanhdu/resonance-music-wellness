import { cn } from "@/lib/utils";

export function GlassCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("rounded-[2rem] border border-white/10 bg-white/[0.07] p-5 shadow-card backdrop-blur-2xl", className)}>
      {children}
    </div>
  );
}
