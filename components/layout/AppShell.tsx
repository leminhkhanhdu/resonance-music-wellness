"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, CalendarDays, CreditCard, Headphones, Home, Moon, Settings, Sparkles, Target, UserRound } from "lucide-react";
import { AmbientBackground } from "./AmbientBackground";
import { LogoMark } from "@/components/ui/LogoMark";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/sessions", label: "Sessions", icon: Headphones },
  { href: "/routine", label: "Routine", icon: CalendarDays },
  { href: "/mood", label: "Mood", icon: Sparkles },
  { href: "/progress", label: "Progress", icon: BarChart3 },
  { href: "/profile", label: "Profile", icon: UserRound },
  { href: "/pricing", label: "Plans", icon: CreditCard },
];

const quickItems = [
  { href: "/focus", label: "Focus", icon: Target },
  { href: "/sleep", label: "Sleep", icon: Moon },
  { href: "/profile", label: "Settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const primaryNav = navItems.slice(0, 5);

  return (
    <div className="min-h-screen">
      <AmbientBackground />
      <aside className="fixed left-0 top-0 z-20 hidden h-screen w-72 border-r border-white/10 bg-ink/60 p-6 backdrop-blur-2xl lg:block">
        <LogoMark href="/dashboard" />
        <nav className="mt-10 space-y-2">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href === "/sessions" && pathname.startsWith("/sessions"));
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white",
                  active && "bg-white/10 text-white shadow-glow",
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-6 left-6 right-6 rounded-[1.7rem] border border-aurora/20 bg-aurora/10 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-aurora/75">Today</p>
          <p className="mt-2 text-sm text-white/100">One focus block and one wind-down session keep your rhythm intact.</p>
        </div>
      </aside>
      <header className="sticky top-0 z-20 border-b border-white/10 bg-ink/70 px-4 py-4 backdrop-blur-2xl lg:hidden">
        <div className="flex items-center justify-between">
          <LogoMark href="/dashboard" />
          <Link href="/profile" className="rounded-full border border-white/20 bg-white/10 p-3 text-white/100">
            <UserRound className="h-4 w-4" />
          </Link>
        </div>
      </header>
      <main className="pb-28 lg:ml-72 lg:pb-0">{children}</main>
      <nav className="fixed bottom-3 left-3 right-3 z-30 grid grid-cols-5 gap-1 rounded-[1.6rem] border border-white/10 bg-ink/100 p-2 shadow-card backdrop-blur-2xl lg:hidden">
        {primaryNav.map((item) => {
          const active = pathname === item.href || (item.href === "/sessions" && pathname.startsWith("/sessions"));
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className={cn("grid place-items-center gap-1 rounded-2xl px-2 py-2 text-[11px] text-white/60", active && "bg-white/10 text-white")}>
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function QuickLinks() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {quickItems.map((item) => {
        const Icon = item.icon;
        return (
          <Link key={item.href} href={item.href} className="group rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-4 transition hover:-translate-y-1 hover:border-aurora/30 hover:bg-white/10">
            <Icon className="h-5 w-5 text-aurora" />
            <p className="mt-3 font-semibold text-white">{item.label} mode</p>
            <p className="mt-1 text-sm text-white/60">Tune the interface to this moment.</p>
          </Link>
        );
      })}
    </div>
  );
}
