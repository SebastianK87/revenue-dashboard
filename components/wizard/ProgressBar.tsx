"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  current: number; // 1..total
  total: number;
  labels?: string[];
}

export function ProgressBar({ current, total, labels }: ProgressBarProps) {
  return (
    <div className="w-full max-w-[640px] mx-auto">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[12px] uppercase tracking-[0.12em] font-medium text-text-muted">
          Schritt {current} / {total}
        </span>
        <span className="text-[12px] text-text-dim tabular">
          {Math.round((current / total) * 100)} %
        </span>
      </div>
      <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${total}, 1fr)` }}>
        {Array.from({ length: total }).map((_, i) => {
          const idx = i + 1;
          const isComplete = idx < current;
          const isCurrent = idx === current;
          return (
            <div
              key={i}
              className="h-1 rounded-full bg-white/[0.08] overflow-hidden relative"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{
                  scaleX: isComplete ? 1 : isCurrent ? 0.5 : 0,
                }}
                transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                style={{ originX: 0 }}
                className="absolute inset-0 bg-[linear-gradient(135deg,#6366F1_0%,#8B5CF6_100%)]"
              />
            </div>
          );
        })}
      </div>
      {labels ? (
        <div
          className="hidden sm:grid mt-3 gap-1.5 text-[11px] text-text-dim"
          style={{ gridTemplateColumns: `repeat(${total}, 1fr)` }}
        >
          {labels.map((l, i) => (
            <div
              key={l}
              className={[
                "text-center truncate",
                i + 1 <= current ? "text-text-muted" : "text-text-dim",
                i + 1 === current ? "text-text font-medium" : "",
              ].join(" ")}
            >
              {l}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
