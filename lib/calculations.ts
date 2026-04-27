import { getBenchmark } from "@/lib/benchmarks";
import { computeRecommendations } from "@/lib/recommendations";
import { computeScore } from "@/lib/scoring";
import { computeSegmentation } from "@/lib/segments";
import type {
  AnalysisResult,
  BenchmarkComparison,
  RevenueLossItem,
  WizardInputs,
} from "@/types";

const WEEKS_PER_MONTH = 4.33;
const WEEKS_PER_YEAR = 52;

// Pure helper
const max0 = (n: number) => Math.max(0, n);

export function analyze(inputs: WizardInputs): AnalysisResult {
  const benchmark = getBenchmark(inputs.positionierung);

  // ─────────── Grundlagen ───────────
  const gesamtumsatzMonat =
    inputs.mitglieder * inputs.monatsbeitrag + inputs.zusatzumsatz;
  const gesamtumsatzJahr = gesamtumsatzMonat * 12;
  const umsatzProKundeJahr =
    inputs.mitglieder > 0 ? gesamtumsatzJahr / inputs.mitglieder : 0;

  // ─────────── Kapazität ───────────
  const wochenKapazitaet = inputs.kurseProWoche * inputs.plaetzeProKurs;
  const genutzteKapazitaet = wochenKapazitaet * (inputs.auslastung / 100);
  const ungenutzteKapazitaet = wochenKapazitaet - genutzteKapazitaet;

  // ─────────── Kosten ───────────
  const kursStundenProMonat = inputs.kurseProWoche * WEEKS_PER_MONTH;
  const kostenProStundeFix =
    kursStundenProMonat > 0 ? inputs.fixkosten / kursStundenProMonat : 0;
  const kostenProStunde = inputs.trainerkosten + kostenProStundeFix;
  const ausgelastetePlaetze = Math.max(
    1,
    inputs.plaetzeProKurs * (inputs.auslastung / 100),
  );
  const kostenProTeilnahme = kostenProStunde / ausgelastetePlaetze;

  // ─────────── Verluste (€/Jahr) ───────────
  const verlustPricing =
    max0(benchmark.monatsbeitrag - inputs.monatsbeitrag) *
    inputs.mitglieder *
    12;

  // 40 % der ungenutzten Kapazität gilt als deckungsbeitragsfähige Lücke
  const verlustAuslastung =
    ungenutzteKapazitaet * (kostenProTeilnahme * 0.4) * WEEKS_PER_MONTH * 12;

  // Conversion-Verlust: angenommene Leads = 25 % der Mitgliederzahl pro Jahr
  const angenommeneLeads = inputs.mitglieder * 0.25;
  const verlustConversion =
    (max0(benchmark.conversion - inputs.conversion) / 100) *
    angenommeneLeads *
    inputs.monatsbeitrag *
    12 *
    0.5; // halbjährliche Bindung

  const zusatzProMitgliedAktuell =
    inputs.mitglieder > 0 ? inputs.zusatzumsatz / inputs.mitglieder : 0;
  const verlustZusatz =
    max0(benchmark.zusatzProMitglied - zusatzProMitgliedAktuell) *
    inputs.mitglieder *
    12;

  // Power User Verlust: angenommen Branchen-Power-Anteil
  const powerUserAnteil = benchmark.powerUserAnteil;
  const verlustPowerUser =
    inputs.mitglieder * powerUserAnteil * (kostenProTeilnahme * 6) * 12;

  const losses: RevenueLossItem[] = [
    { key: "pricing", label: "Pricing", amount: Math.round(verlustPricing) },
    {
      key: "auslastung",
      label: "Ungenutzte Kapazität",
      amount: Math.round(verlustAuslastung),
    },
    {
      key: "conversion",
      label: "Conversion",
      amount: Math.round(verlustConversion),
    },
    {
      key: "zusatz",
      label: "Zusatzumsatz",
      amount: Math.round(verlustZusatz),
    },
    {
      key: "powerUser",
      label: "Power User",
      amount: Math.round(verlustPowerUser),
    },
  ];

  const verlustGesamt = losses.reduce((sum, l) => sum + l.amount, 0);
  const umsatzpotenzial = Math.round(verlustGesamt * 0.6);

  // ─────────── Score ───────────
  const score = computeScore({
    inputs,
    benchmark,
    zusatzProMitgliedAktuell,
    powerUserAnteilSchaetzung: powerUserAnteil,
  });

  // ─────────── Segmentation ───────────
  const segmentation = computeSegmentation({
    inputs,
    benchmark,
    kostenProTeilnahme,
  });

  // ─────────── Benchmark-Vergleiche ───────────
  const safeDiff = (ist: number, bench: number) =>
    bench === 0 ? 0 : ((ist - bench) / bench) * 100;

  const benchmarks: BenchmarkComparison[] = [
    {
      key: "monatsbeitrag",
      label: "Monatsbeitrag",
      ist: inputs.monatsbeitrag,
      benchmark: benchmark.monatsbeitrag,
      unit: "€",
      diffPercent: safeDiff(inputs.monatsbeitrag, benchmark.monatsbeitrag),
    },
    {
      key: "auslastung",
      label: "Auslastung",
      ist: inputs.auslastung,
      benchmark: benchmark.auslastung,
      unit: "%",
      diffPercent: safeDiff(inputs.auslastung, benchmark.auslastung),
    },
    {
      key: "conversion",
      label: "Conversion",
      ist: inputs.conversion,
      benchmark: benchmark.conversion,
      unit: "%",
      diffPercent: safeDiff(inputs.conversion, benchmark.conversion),
    },
    {
      key: "zusatzProMitglied",
      label: "Zusatzumsatz / Mitglied",
      ist: Math.round(zusatzProMitgliedAktuell),
      benchmark: benchmark.zusatzProMitglied,
      unit: "€",
      diffPercent: safeDiff(
        zusatzProMitgliedAktuell,
        benchmark.zusatzProMitglied,
      ),
    },
    {
      key: "score",
      label: "Gesamt-Score",
      ist: score.total,
      benchmark: 80,
      unit: "pts",
      diffPercent: safeDiff(score.total, 80),
    },
  ];

  // ─────────── Recommendations ───────────
  const recommendations = computeRecommendations({
    inputs,
    benchmark,
    losses,
    score,
    segmentation,
    kostenProTeilnahme,
    zusatzProMitgliedAktuell,
  });

  return {
    gesamtumsatzMonat: Math.round(gesamtumsatzMonat),
    gesamtumsatzJahr: Math.round(gesamtumsatzJahr),
    umsatzProKundeJahr: Math.round(umsatzProKundeJahr),
    wochenKapazitaet: Math.round(wochenKapazitaet),
    genutzteKapazitaet: Math.round(genutzteKapazitaet),
    ungenutzteKapazitaet: Math.round(ungenutzteKapazitaet),
    kostenProStunde: Math.round(kostenProStunde * 100) / 100,
    kostenProTeilnahme: Math.round(kostenProTeilnahme * 100) / 100,
    losses,
    verlustGesamt,
    umsatzpotenzial,
    score,
    segmentation,
    benchmarks,
    recommendations,
  };
}

// Exported helpers
export { WEEKS_PER_MONTH, WEEKS_PER_YEAR };
