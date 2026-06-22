"use client";

import { useState } from "react";
import { Pause, Play, Repeat, Shuffle, SkipBack, SkipForward, Volume2 } from "lucide-react";
import type { Session } from "@/lib/types";

export function PlayerControls({ session }: { session: Session }) {
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(session.progress);

  return (
    <div className="rounded-[2rem] border border-white/10 bg-black/20 p-5 backdrop-blur-xl">
      <div className="flex items-center justify-between text-sm text-white/60">
        <span>12:18</span>
        <span>{session.duration}</span>
      </div>
      <input
        aria-label="Session progress"
        value={progress}
        onChange={(event) => setProgress(Number(event.target.value))}
        type="range"
        min="0"
        max="100"
        className="mt-3 h-2 w-full accent-aurora"
      />
      <div className="mt-6 flex items-center justify-center gap-4">
        <button className="rounded-full p-3 text-white/60 transition hover:bg-white/10 hover:text-white" aria-label="Shuffle"><Shuffle className="h-5 w-5" /></button>
        <button className="rounded-full p-3 text-white/70 transition hover:bg-white/10 hover:text-white" aria-label="Previous"><SkipBack className="h-5 w-5" /></button>
        <button onClick={() => setPlaying((value) => !value)} className="grid h-16 w-16 place-items-center rounded-full bg-mist text-ink shadow-glow transition hover:scale-105" aria-label="Toggle session">
          {playing ? <Pause className="h-7 w-7" /> : <Play className="h-7 w-7 translate-x-0.5" />}
        </button>
        <button className="rounded-full p-3 text-white/70 transition hover:bg-white/10 hover:text-white" aria-label="Next"><SkipForward className="h-5 w-5" /></button>
        <button className="rounded-full p-3 text-white/60 transition hover:bg-white/10 hover:text-white" aria-label="Repeat"><Repeat className="h-5 w-5" /></button>
      </div>
      <div className="mt-6 flex items-center gap-3 text-white/60">
        <Volume2 className="h-4 w-4" />
        <div className="h-1.5 flex-1 rounded-full bg-white/10"><div className="h-full w-2/3 rounded-full bg-white/50" /></div>
      </div>
    </div>
  );
}
