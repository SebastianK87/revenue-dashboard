import { formatEur, formatNumber } from "@/lib/format";
import type { Benchmark } from "@/lib/benchmarks";
import type { SegmentationResult, WizardInputs } from "@/types";

interface SegmentContext {
  inputs: WizardInputs;
  benchmark: Benchmark;
  kostenProTeilnahme: number;
}

// Branchenverteilung — wenn keine konkreten Daten vorliegen
export const SEGMENT_DEFAULT_DISTRIBUTION = {
  wenig: 0.45,
  durchschnitt: 0.4,
  power: 0.15,
};

export function computeSegmentation(ctx: SegmentContext): SegmentationResult {
  const { inputs, benchmark, kostenProTeilnahme } = ctx;

  const dist = SEGMENT_DEFAULT_DISTRIBUTION;
  // Power-User-Anteil leicht an Benchmark koppeln, aber gedeckelt zwischen 12 % und 22 %
  const powerAnteil = Math.min(0.22, Math.max(0.12, benchmark.powerUserAnteil));
  const wenigAnteil = dist.wenig;
  const durchAnteil = 1 - powerAnteil - wenigAnteil;

  const wenigCount = Math.round(inputs.mitglieder * wenigAnteil);
  const durchCount = Math.round(inputs.mitglieder * durchAnteil);
  const powerCount = inputs.mitglieder - wenigCount - durchCount;

  // Zusätzliche Trainerkosten pro Power User: 6 zusätzliche Besuche/Monat * 12 Monate
  const zusatzKostenProPowerUser = kostenProTeilnahme * 6 * 12;
  const upsidePower = Math.max(0, powerCount * zusatzKostenProPowerUser);

  // Premium Unlimited: +30 € * Power User * 12
  const premiumUpside = powerCount * 30 * 12;

  const insight =
    `Deine ${formatNumber(powerCount)} Power User verursachen ` +
    `~${formatEur(upsidePower)} zusätzliche Trainerkosten — bei gleichem Beitrag. ` +
    `Ein Premium Unlimited Tarif (+€30) würde deinen Jahresumsatz um ` +
    `${formatEur(premiumUpside)} steigern.`;

  return {
    wenig: { count: wenigCount, percent: Math.round(wenigAnteil * 100) },
    durchschnitt: {
      count: durchCount,
      percent: Math.round(durchAnteil * 100),
    },
    power: { count: powerCount, percent: Math.round(powerAnteil * 100) },
    insight,
    upsidePower,
  };
}
