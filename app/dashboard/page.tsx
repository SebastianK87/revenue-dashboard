"use client";

import { motion } from "framer-motion";
import {
  Award,
  Coins,
  Lightbulb,
  Printer,
  RefreshCw,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { BenchmarkCompare } from "@/components/dashboard/BenchmarkCompare";
import { CapacityHeatmap } from "@/components/dashboard/CapacityHeatmap";
import { HeroLossMetric } from "@/components/dashboard/HeroLossMetric";
import { KPICard } from "@/components/dashboard/KPICard";
import { RecommendationCard } from "@/components/dashboard/RecommendationCard";
import { RevenueLossBreakdown } from "@/components/dashboard/RevenueLossBreakdown";
import { SegmentationDonut } from "@/components/dashboard/SegmentationDonut";
import { POSITION_LABEL } from "@/lib/benchmarks";
import { useAnalysis } from "@/lib/useAnalysis";
import { useStore } from "@/lib/store";

export default function DashboardPage() {
  const router = useRouter();
  const inputs = useStore((s) => s.inputs);
  const reset = useStore((s) => s.reset);
  const analysis = useAnalysis();

  // Avoid hydration mismatch from persisted store
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) {
    return (
      <div className="min-h-screen grid place-items-center text-text-muted">
        <div className="text-[14px]">Analyse wird vorbereitet …</div>
      </div>
    );
  }

  const handleReset = () => {
    reset();
    router.push("/");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen pb-20 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="no-print max-w-[1280px] mx-auto pt-6 pb-8 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-lg bg-[linear-gradient(135deg,#6366F1_0%,#8B5CF6_100%)] grid place-items-center text-white font-semibold text-[13px] shadow-[0_8px_20px_-8px_rgba(99,102,241,0.6)]">
            R
          </div>
          <span className="text-[14px] font-semibold tracking-[-0.01em] text-text group-hover:text-text-muted transition-colors">
            Revenue Intelligence
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-[12px] text-text-dim hidden md:inline">
            {inputs.ort ? `${inputs.ort} · ` : ""}
            Segment {POSITION_LABEL[inputs.positionierung]}
          </span>
          <button
            type="button"
            onClick={handlePrint}
            className="sm:hidden h-9 w-9 grid place-items-center rounded-[10px] text-text-muted hover:text-text hover:bg-white/[0.04] transition-all"
            aria-label="Als PDF speichern"
          >
            <Printer className="w-4 h-4" />
          </button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handlePrint}
            leftIcon={<Printer className="w-3.5 h-3.5" />}
            className="hidden sm:inline-flex"
          >
            Als PDF speichern
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleReset}
            leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
          >
            <span className="hidden sm:inline">Analyse neu starten</span>
            <span className="sm:hidden">Neu starten</span>
          </Button>
        </div>
      </header>

      <div className="max-w-[1280px] mx-auto flex flex-col gap-6">
        {/* HERO */}
        <HeroLossMetric analysis={analysis} />

        {/* KPI GRID */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            label="Aktueller Jahresumsatz"
            value={analysis.gesamtumsatzJahr}
            tone="neutral"
            icon={<Coins className="w-4 h-4" />}
            delay={0.0}
            hint={`pro Mitglied: € ${analysis.umsatzProKundeJahr.toLocaleString("de-DE")}`}
          />
          <KPICard
            label="Verlorener Umsatz"
            value={analysis.verlustGesamt}
            tone="danger"
            icon={<TrendingDown className="w-4 h-4" />}
            delay={0.06}
            prefix="−"
            hint="vs. Markt-Benchmark"
          />
          <KPICard
            label="Realistisches Potenzial"
            value={analysis.umsatzpotenzial}
            tone="success"
            icon={<TrendingUp className="w-4 h-4" />}
            delay={0.12}
            prefix="+"
            hint="in 12 Monaten erreichbar"
          />
          <KPICard
            label="Score"
            value={analysis.score.total}
            tone={
              analysis.score.ratingColor === "danger"
                ? "danger"
                : analysis.score.ratingColor === "warning"
                  ? "warning"
                  : analysis.score.ratingColor === "yellow"
                    ? "yellow"
                    : "success"
            }
            icon={<Award className="w-4 h-4" />}
            delay={0.18}
            format={(n) => Math.round(n).toString()}
            suffix="/ 100"
            hint={ratingHint(analysis.score.rating)}
          />
        </section>

        {/* ANALYSIS GRID */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RevenueLossBreakdown
            losses={analysis.losses}
            total={analysis.verlustGesamt}
          />
          <SegmentationDonut data={analysis.segmentation} />
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BenchmarkCompare
            benchmarks={analysis.benchmarks}
            positionierung={inputs.positionierung}
          />
          <CapacityHeatmap
            wochenKapazitaet={analysis.wochenKapazitaet}
            genutzteKapazitaet={analysis.genutzteKapazitaet}
            ungenutzteKapazitaet={analysis.ungenutzteKapazitaet}
            auslastung={inputs.auslastung}
          />
        </section>

        {/* RECOMMENDATIONS */}
        <section className="mt-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-end justify-between gap-4 mb-5"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/30 text-[11px] uppercase tracking-[0.14em] font-semibold text-primary mb-2">
                <Lightbulb className="w-3 h-3" />
                Empfehlungen
              </div>
              <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-text">
                Top {analysis.recommendations.length} Maßnahmen — sortiert nach € Impact
              </h2>
              <p className="text-[14px] text-text-muted mt-1">
                Konkret, handlungsorientiert, mit erwartetem Mehrumsatz pro Jahr.
              </p>
            </div>
          </motion.div>

          {analysis.recommendations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {analysis.recommendations.map((rec, i) => (
                <RecommendationCard
                  key={rec.id}
                  rec={rec}
                  rank={i + 1}
                  delay={0.06 * i}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-success/5 border border-success/20 p-8 text-center">
              <Sparkles className="w-6 h-6 text-success mx-auto mb-3" />
              <h3 className="text-[18px] font-semibold text-text mb-1">
                Du läufst nahezu optimal.
              </h3>
              <p className="text-[14px] text-text-muted">
                Deine Werte liegen über den Branchen-Benchmarks. Fokus jetzt auf
                Skalierung und Differenzierung.
              </p>
            </div>
          )}
        </section>

        {/* FOOTER CTA */}
        <section className="no-print mt-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-[18px] font-semibold text-text">
              Bereit, diese Hebel zu ziehen?
            </h3>
            <p className="text-[13px] text-text-muted mt-1">
              Analyse erneut durchspielen oder als PDF an dein Team weiterleiten.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="md"
              onClick={handlePrint}
              leftIcon={<Printer className="w-4 h-4" />}
            >
              Als PDF speichern
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={handleReset}
              leftIcon={<RefreshCw className="w-4 h-4" />}
            >
              Analyse neu starten
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}

function ratingHint(rating: "kritisch" | "verbesserungswuerdig" | "gut" | "exzellent") {
  switch (rating) {
    case "kritisch":
      return "Dringender Handlungsbedarf";
    case "verbesserungswuerdig":
      return "Gutes Potenzial nach oben";
    case "gut":
      return "Solide aufgestellt";
    case "exzellent":
      return "Erstklassiges Setup";
  }
}
