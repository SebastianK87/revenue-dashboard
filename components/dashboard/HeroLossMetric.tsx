"use client";

import { motion } from "framer-motion";
import { TrendingDown, TrendingUp } from "lucide-react";
import { CountUp } from "@/components/ui/CountUp";
import { ScoreGauge } from "@/components/dashboard/ScoreGauge";
import { formatEur } from "@/lib/format";
import type { AnalysisResult } from "@/types";

export function HeroLossMetric({ analysis }: { analysis: AnalysisResult }) {
  return (
    <div className="rounded-3xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl px-6 sm:px-10 py-8 sm:py-12 print-card">
      <div className="grid lg:grid-cols-[1fr_auto] gap-10 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex items-center gap-2 text-[12px] uppercase tracking-[0.16em] font-medium text-danger/90 mb-4"
          >
            <TrendingDown className="w-3.5 h-3.5" />
            Verlorener Umsatz / Jahr
          </motion.div>

          <div className="flex items-baseline gap-3 flex-wrap">
            <span className="text-danger text-[24px] font-semibold tabular leading-none">
              −
            </span>
            <CountUp
              end={analysis.verlustGesamt}
              format={formatEur}
              duration={1500}
              className="text-[64px] sm:text-[88px] lg:text-[96px] font-semibold tracking-[-0.05em] leading-[0.95] text-danger"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="mt-5 flex items-center gap-3 flex-wrap"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 border border-success/30">
              <TrendingUp className="w-3.5 h-3.5 text-success" />
              <span className="text-[13px] text-success font-medium">
                Realistisches Potenzial:
              </span>
              <span className="text-[14px] text-success font-semibold tabular">
                +
                <CountUp
                  end={analysis.umsatzpotenzial}
                  format={formatEur}
                  duration={1800}
                />
              </span>
            </div>
            <span className="text-[13px] text-text-dim">
              in den nächsten 12 Monaten erreichbar
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6 }}
            className="mt-6 text-[15px] text-text-muted max-w-[560px] leading-relaxed"
          >
            Basierend auf deinen Eingaben verglichen mit deutschen Markt-Benchmarks
            für dein Segment. Verluste umfassen Pricing, ungenutzte Kapazität,
            Conversion und Zusatzumsätze.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
          className="justify-self-center"
        >
          <ScoreGauge score={analysis.score} size={220} />
        </motion.div>
      </div>
    </div>
  );
}
