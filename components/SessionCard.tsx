"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, Headphones, Radio } from "lucide-react";
import type { Session } from "@/lib/types";

export function SessionCard({ session, compact = false }: { session: Session; compact?: boolean }) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
      <Link href={`/sessions/${session.id}`} className="group block h-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.07] shadow-card backdrop-blur-2xl transition hover:border-white/20">
        <div className={compact ? "p-4" : "p-5"}>
          <div className="relative overflow-hidden rounded-[1.5rem] p-5" style={{ background: session.hero }}>
            <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full border border-white/20" />
            <div className="absolute bottom-4 right-4 flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-xl">
              <Radio className="h-6 w-6 text-white" />
            </div>
            <span className="rounded-full border border-white/20 bg-black/20 px-3 py-1 text-xs font-semibold text-white/100">{session.category}</span>
            <div className="mt-16 max-w-[15rem]">
              <h3 className="font-display text-2xl leading-tight text-white">{session.title}</h3>
              <p className="mt-2 text-sm text-white/70">{session.subtitle}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm text-white/60">
            <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4" />{session.duration}</span>
            <span className="inline-flex items-center gap-2"><Headphones className="h-4 w-4" />{session.level}</span>
          </div>
          {!compact && (
            <div className="mt-4 flex flex-wrap gap-2">
              {session.moodTags.map((tag) => (
                <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/60">{tag}</span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
