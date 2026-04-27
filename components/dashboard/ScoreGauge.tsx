"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { ScoreBreakdown } from "@/types";
import { ratingLabel } from "@/lib/scoring";

interface ScoreGaugeProps {
  score: ScoreBreakdown;
  size?: number;
}

const COLOR_BY_RATING: Record<ScoreBreakdown["ratingColor"], string> = {
  danger: "#EF4444",
  warning: "#F59E0B",
  yellow: "#FBBF24",
  success: "#10B981",
};

export function ScoreGauge({ score, size = 220 }: ScoreGaugeProps) {
  const stroke = 14;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  // Gauge is a 270° arc (3/4 of the full circle)
  const arcLength = circumference * 0.75;
  const targetOffset = arcLength * (1 - score.total / 100);
  const color = COLOR_BY_RATING[score.ratingColor];

  // Animate displayed number
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const dur = 1500;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(2, -10 * t);
      setShown(Math.round(score.total * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [score.total]);

  return (
    <div
      className="relative grid place-items-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-[225deg]"
        aria-hidden
      >
        <defs>
          <linearGradient id="score-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} stopOpacity="0.6" />
            <stop offset="100%" stopColor={color} stopOpacity="1" />
          </linearGradient>
        </defs>
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${arcLength} ${circumference}`}
        />
        {/* Progress */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#score-grad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          initial={{ strokeDasharray: `0 ${circumference}` }}
          animate={{
            strokeDasharray: `${arcLength - targetOffset} ${circumference}`,
          }}
          transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center px-4">
          <div className="text-[11px] uppercase tracking-[0.18em] text-text-dim mb-1">
            Score
          </div>
          <div
            className="text-[64px] font-semibold tracking-[-0.04em] tabular leading-none"
            style={{ color }}
          >
            {shown}
            <span className="text-text-dim text-[18px] font-medium ml-1">
              /100
            </span>
          </div>
          <div className="text-[12px] text-text-muted mt-1.5 whitespace-nowrap">
            {ratingLabel(score.rating)}
          </div>
        </div>
      </div>
    </div>
  );
}
