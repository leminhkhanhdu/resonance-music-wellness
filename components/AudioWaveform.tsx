"use client";

import { motion } from "framer-motion";

const bars = [28, 42, 70, 52, 86, 36, 62, 94, 46, 78, 58, 88, 34, 66, 44, 74, 96, 54, 82, 40, 68, 50, 90, 60, 38, 76, 48, 84, 56, 72];

export function AudioWaveform({ accent = "#83F7CE" }: { accent?: string }) {
  return (
    <div className="wave-mask flex h-28 items-center justify-center gap-1.5 overflow-hidden">
      {bars.map((height, index) => (
        <motion.span
          key={`${height}-${index}`}
          className="w-1.5 rounded-full bg-white/30"
          style={{ height, backgroundColor: index % 4 === 0 ? accent : "rgba(255,255,255,.34)" }}
          animate={{ scaleY: [0.55, 1, 0.65] }}
          transition={{ duration: 1.4 + (index % 5) * 0.14, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
