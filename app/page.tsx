"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Lightbulb,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/lib/store";

const FEATURES = [
  {
    icon: TrendingDown,
    title: "Verluste sichtbar machen",
    description:
      "Konkrete € Beträge — Pricing, Auslastung, Conversion und Zusatzumsatz.",
  },
  {
    icon: BarChart3,
    title: "Markt-Benchmarks",
    description:
      "Echter Vergleich mit deutschen Tanzschulen in deinem Segment.",
  },
  {
    icon: Lightbulb,
    title: "Konkrete Maßnahmen",
    description:
      "Top 5 Empfehlungen — sortiert nach € Impact, mit Schwierigkeit & Zeitrahmen.",
  },
];

const STATS = [
  { value: "5", label: "Schritte" },
  { value: "~ 90", label: "Sekunden" },
  { value: "12+", label: "Kennzahlen" },
];

export default function LandingPage() {
  const router = useRouter();
  const reset = useStore((s) => s.reset);
  const loadDemoData = useStore((s) => s.loadDemoData);

  const startAnalysis = () => {
    reset();
    router.push("/wizard/1");
  };

  const showDemo = () => {
    loadDemoData();
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col px-4 sm:px-6 lg:px-8">
      <header className="max-w-[1280px] w-full mx-auto pt-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[linear-gradient(135deg,#6366F1_0%,#8B5CF6_100%)] grid place-items-center text-white font-semibold text-[14px] shadow-[0_8px_20px_-8px_rgba(99,102,241,0.6)]">
            R
          </div>
          <span className="text-[15px] font-semibold tracking-[-0.01em] text-text">
            Revenue Intelligence
          </span>
        </Link>
        <nav className="hidden sm:flex items-center gap-2 text-[13px] text-text-muted">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-success/10 border border-success/20 text-success">
            <ShieldCheck className="w-3.5 h-3.5" />
            Keine Anmeldung erforderlich
          </span>
        </nav>
      </header>

      <section className="max-w-[1280px] w-full mx-auto flex-1 grid place-items-center py-16 sm:py-24">
        <div className="text-center max-w-[860px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[12px] text-text-muted mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            Für Inhaber von Tanzschulen
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-[40px] sm:text-[64px] lg:text-[76px] font-semibold tracking-[-0.04em] leading-[1.02] text-text"
          >
            Sieh in <span className="gradient-text-primary">90 Sekunden</span>,
            wo deine Tanzschule
            <br />
            <span className="text-text-muted">Umsatz verliert.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-6 text-[16px] sm:text-[18px] text-text-muted max-w-[620px] mx-auto leading-relaxed"
          >
            Beantworte 5 kurze Fragen — wir berechnen verlorenen Umsatz, vergleichen
            mit Markt-Benchmarks und liefern dir die Top-Maßnahmen mit konkretem €-Impact.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={startAnalysis}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Analyse starten
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={showDemo}
              leftIcon={<PlayCircle className="w-4 h-4" />}
            >
              Beispiel-Daten ansehen
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 flex items-center justify-center gap-8 sm:gap-12"
          >
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] tabular text-text">
                  {s.value}
                </div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-text-dim mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="max-w-[1280px] w-full mx-auto py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl p-6 hover:border-white/[0.16] transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 grid place-items-center mb-4">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-[16px] font-semibold text-text mb-1">
                  {f.title}
                </h3>
                <p className="text-[13px] text-text-muted leading-relaxed">
                  {f.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="max-w-[1280px] w-full mx-auto pb-16">
        <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-6 sm:p-8 grid sm:grid-cols-3 gap-6">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/15 text-primary grid place-items-center text-[13px] font-semibold tabular shrink-0">
              1
            </div>
            <div>
              <div className="text-[14px] font-semibold text-text mb-1 flex items-center gap-2">
                <Users className="w-4 h-4 text-text-muted" />
                Daten erfassen
              </div>
              <p className="text-[12px] text-text-muted leading-relaxed">
                5 kurze Schritte — Mitglieder, Auslastung, Finanzen, Lead-to-Sale, Standort.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/15 text-primary grid place-items-center text-[13px] font-semibold tabular shrink-0">
              2
            </div>
            <div>
              <div className="text-[14px] font-semibold text-text mb-1 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-text-muted" />
                Analyse berechnen
              </div>
              <p className="text-[12px] text-text-muted leading-relaxed">
                Verluste, Score & Benchmarks — automatisch im Hintergrund.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/15 text-primary grid place-items-center text-[13px] font-semibold tabular shrink-0">
              3
            </div>
            <div>
              <div className="text-[14px] font-semibold text-text mb-1 flex items-center gap-2">
                <Zap className="w-4 h-4 text-text-muted" />
                Maßnahmen umsetzen
              </div>
              <p className="text-[12px] text-text-muted leading-relaxed">
                Top 5 Hebel mit € Impact, Schwierigkeit und Zeitrahmen.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="max-w-[1280px] w-full mx-auto py-6 flex items-center justify-between text-[12px] text-text-dim border-t border-white/[0.06]">
        <span>Revenue Intelligence — Demo für Tanzschulen</span>
        <span className="flex items-center gap-1.5">
          <TrendingUp className="w-3.5 h-3.5 text-primary" />
          Bereit, deine Verluste zu finden?
        </span>
      </footer>
    </div>
  );
}
