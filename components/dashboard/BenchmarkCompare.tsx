"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { POSITION_LABEL } from "@/lib/benchmarks";
import { formatPercentSigned } from "@/lib/format";
import type { BenchmarkComparison, Positionierung } from "@/types";

interface Props {
  benchmarks: BenchmarkComparison[];
  positionierung: Positionierung;
}

function unitLabel(unit: BenchmarkComparison["unit"]): string {
  return unit === "pts" ? "" : unit;
}

export function BenchmarkCompare({ benchmarks, positionierung }: Props) {
  return (
    <Card variant="default" padding="lg" className="h-full">
      <CardHeader
        title="Benchmark-Vergleich"
        description={`Du vs. Markt — Segment ${POSITION_LABEL[positionierung]}`}
      />
      <div className="flex flex-col gap-5">
        {benchmarks.map((b, i) => {
          const better =
            b.diffPercent > 1 ? "up" : b.diffPercent < -1 ? "down" : "flat";
          // For all metrics here, higher is better
          const max = Math.max(b.ist, b.benchmark) * 1.15 || 1;
          const istPct = (b.ist / max) * 100;
          const benchPct = (b.benchmark / max) * 100;

          const tone =
            better === "up"
              ? "text-success"
              : better === "down"
                ? "text-danger"
                : "text-text-dim";
          const Icon =
            better === "up" ? ArrowUp : better === "down" ? ArrowDown : Minus;

          return (
            <div key={b.key}>
              <div className="flex items-center justify-between mb-2">
                <div className="text-[13px] text-text font-medium">
                  {b.label}
                </div>
                <div className={`text-[12px] font-medium tabular ${tone} flex items-center gap-1`}>
                  <Icon className="w-3 h-3" />
                  {formatPercentSigned(b.diffPercent)}
                </div>
              </div>

              <div className="relative h-7 rounded-md bg-white/[0.03] border border-white/[0.06] overflow-hidden">
                {/* Benchmark bar (lighter) */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${benchPct}%` }}
                  transition={{ duration: 0.7, delay: 0.05 * i, ease: [0.2, 0.8, 0.2, 1] }}
                  className="absolute left-0 top-0 bottom-0 bg-white/[0.07] border-r border-white/10"
                />
                {/* Your bar (gradient) */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${istPct}%` }}
                  transition={{ duration: 0.8, delay: 0.05 * i + 0.1, ease: [0.2, 0.8, 0.2, 1] }}
                  className="absolute left-0 top-0 bottom-0 bg-[linear-gradient(135deg,#6366F1,#8B5CF6)] rounded-r-md"
                />
                {/* Tick at benchmark */}
                <div
                  className="absolute top-0 bottom-0 w-px bg-white/40"
                  style={{ left: `${benchPct}%` }}
                />
              </div>

              <div className="flex items-center justify-between mt-1.5 text-[11px] text-text-dim tabular">
                <span>
                  Du:{" "}
                  <span className="text-text font-medium">
                    {b.ist}
                    {unitLabel(b.unit)}
                  </span>
                </span>
                <span>
                  Benchmark:{" "}
                  <span className="text-text-muted">
                    {b.benchmark}
                    {unitLabel(b.unit)}
                  </span>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
