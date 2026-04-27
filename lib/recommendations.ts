import type { Benchmark } from "@/lib/benchmarks";
import { formatEur } from "@/lib/format";
import type {
  Recommendation,
  RevenueLossItem,
  ScoreBreakdown,
  SegmentationResult,
  WizardInputs,
} from "@/types";

interface RecContext {
  inputs: WizardInputs;
  benchmark: Benchmark;
  losses: RevenueLossItem[];
  score: ScoreBreakdown;
  segmentation: SegmentationResult;
  kostenProTeilnahme: number;
  zusatzProMitgliedAktuell: number;
}

export function computeRecommendations(ctx: RecContext): Recommendation[] {
  const {
    inputs,
    benchmark,
    losses,
    segmentation,
    kostenProTeilnahme,
    zusatzProMitgliedAktuell,
  } = ctx;

  const lossByKey = (key: RevenueLossItem["key"]) =>
    losses.find((l) => l.key === key)?.amount ?? 0;

  const recs: Recommendation[] = [];

  // 1) Preisanpassung — wenn Beitrag mehr als 5 % unter Benchmark
  const priceGap = benchmark.monatsbeitrag - inputs.monatsbeitrag;
  if (priceGap > benchmark.monatsbeitrag * 0.05) {
    const impact = lossByKey("pricing");
    if (impact > 0) {
      recs.push({
        id: "pricing",
        title: "Preisanpassung an Marktniveau",
        description:
          `Dein Monatsbeitrag liegt ${formatEur(priceGap)} unter dem Benchmark deines Segments. ` +
          `Eine schrittweise Anpassung (+€${Math.round(priceGap)}) bringt rund ${formatEur(impact)} ` +
          `Mehrumsatz pro Jahr — ohne Mehraufwand im Betrieb.`,
        impactEur: impact,
        difficulty: "easy",
        timeframe: "1–2 Wochen",
        category: "pricing",
      });
    }
  }

  // 2) Auslastung steigern — wenn unter 60 %
  if (inputs.auslastung < 60) {
    // Schätzung: +10 PP Auslastung schließt etwa die Hälfte der Auslastungs-Lücke
    const impact = Math.round(lossByKey("auslastung") * 0.5);
    if (impact > 0) {
      recs.push({
        id: "capacity",
        title: "Auslastung auf 70 % steigern",
        description:
          `Deine aktuelle Auslastung von ${inputs.auslastung} % lässt ` +
          `wöchentlich Plätze ungenutzt. Ein optimierter Kursmix in Stoßzeiten ` +
          `(Mo–Mi 18–21 Uhr) und gezielte Aktionen für Randzeiten heben die ` +
          `Auslastung typischerweise um +10 Prozentpunkte: +${formatEur(impact)} pro Jahr.`,
        impactEur: impact,
        difficulty: "medium",
        timeframe: "1 Monat",
        category: "capacity",
      });
    }
  }

  // 3) Premium Unlimited — Power User > 12 % UND nur 1 Tarif
  if (
    benchmark.powerUserAnteil > 0.12 &&
    inputs.tarifstruktur === "1" &&
    segmentation.power.count > 0
  ) {
    const impact = segmentation.power.count * 30 * 12;
    recs.push({
      id: "premium-unlimited",
      title: "Premium Unlimited Tarif einführen",
      description:
        `${segmentation.power.count} Power User trainieren überdurchschnittlich oft — ` +
        `zahlen aber denselben Beitrag wie alle anderen. Ein Premium-Tarif (+€30/Monat) ` +
        `mit unbegrenztem Zugang und 1 Workshop pro Quartal generiert ${formatEur(impact)} ` +
        `Mehrumsatz pro Jahr. Erfahrungswert: 60 % der Power User upgraden.`,
      impactEur: Math.round(impact * 0.6),
      difficulty: "easy",
      timeframe: "2 Wochen",
      category: "upsell",
    });
  }

  // 4) Zusatzumsatz — wenn unter Benchmark
  if (zusatzProMitgliedAktuell < benchmark.zusatzProMitglied) {
    const impact = lossByKey("zusatz");
    if (impact > 0) {
      recs.push({
        id: "events",
        title: "Event- & Workshop-Programm starten",
        description:
          `Im ${benchmark.zusatzProMitglied}-€-Benchmark deines Segments fehlen dir ` +
          `~${formatEur(benchmark.zusatzProMitglied - zusatzProMitgliedAktuell)}/Monat ` +
          `pro Mitglied. Eine quartalsweise Workshop-Reihe (Bachata-Special, Salsa-Bootcamp) ` +
          `plus saisonale Events können bis zu ${formatEur(impact)} pro Jahr generieren.`,
        impactEur: impact,
        difficulty: "medium",
        timeframe: "1 Monat",
        category: "upsell",
      });
    }
  }

  // 5) Limit-Tarif — Power User > 15 % UND keine differenzierte Tarifstruktur
  if (
    benchmark.powerUserAnteil >= 0.15 &&
    (inputs.tarifstruktur === "1" || inputs.tarifstruktur === "flat")
  ) {
    // Reduktion Trainerkosten = Verlust Power User * 0.35 (defensiv)
    const impact = Math.round(lossByKey("powerUser") * 0.35);
    if (impact > 5000) {
      recs.push({
        id: "limit-tariff",
        title: "Limit-Tarif (3×/Woche) einführen",
        description:
          `Ein günstigerer Limit-Tarif (z.B. -€10/Monat, max. 3 Besuche/Woche) ` +
          `verschiebt einen Teil deiner Wenig-Nutzer in ein passenderes Modell ` +
          `und reduziert Trainerkosten in Stoßzeiten um etwa ${formatEur(impact)} pro Jahr — ` +
          `bei stabiler Mitgliederzahl.`,
        impactEur: impact,
        difficulty: "medium",
        timeframe: "1 Monat",
        category: "segmentation",
      });
    }
  }

  // 6) Conversion verbessern — wenn unter Benchmark
  if (inputs.conversion < benchmark.conversion) {
    const impact = lossByKey("conversion");
    if (impact > 0) {
      recs.push({
        id: "conversion",
        title: "Strukturiertes Follow-up nach Probetraining",
        description:
          `Deine Conversion liegt bei ${inputs.conversion} % — Benchmark ` +
          `${benchmark.conversion} %. Ein 3-Touchpoint-Follow-up (Tag 1: Dankes-Mail, ` +
          `Tag 3: Anruf, Tag 7: Special Offer) hebt die Conversion typischerweise auf ` +
          `${benchmark.conversion} %: +${formatEur(impact)} pro Jahr.`,
        impactEur: impact,
        difficulty: "easy",
        timeframe: "2 Wochen",
        category: "conversion",
      });
    }
  }

  // 7) Wenn keine Probestunde existiert
  if (!inputs.probetraining) {
    const angenommenLeads = inputs.mitglieder * 0.25;
    const impact = Math.round(
      angenommenLeads * 0.2 * inputs.monatsbeitrag * 12 * 0.5,
    );
    if (impact > 0) {
      recs.push({
        id: "intro-trial",
        title: "Probetraining etablieren",
        description:
          `Aktuell hast du keinen klaren Einstiegspunkt für Interessenten. ` +
          `Ein bezahltes Probetraining (€15) bringt qualifizierte Leads und ` +
          `lässt sich auf den Erstmonat anrechnen: realistisches Potenzial ${formatEur(impact)} pro Jahr.`,
        impactEur: impact,
        difficulty: "easy",
        timeframe: "2 Wochen",
        category: "conversion",
      });
    }
  }

  // 8) Wenn Follow-up fehlt
  if (inputs.probetraining && !inputs.followUp && inputs.conversion >= benchmark.conversion) {
    const impact = Math.round(
      inputs.mitglieder * 0.25 * 0.05 * inputs.monatsbeitrag * 12 * 0.5,
    );
    if (impact > 2000) {
      recs.push({
        id: "follow-up",
        title: "Automatisiertes Follow-up einführen",
        description:
          `Du hast ein Probetraining, aber keinen strukturierten Follow-up-Prozess. ` +
          `Bereits ein einfaches E-Mail-Tool (3 Stufen) hebt die Conversion um ` +
          `~5 PP: zusätzlich +${formatEur(impact)} pro Jahr.`,
        impactEur: impact,
        difficulty: "easy",
        timeframe: "1 Woche",
        category: "conversion",
      });
    }
  }

  // Sortiere nach Impact, nimm Top 5 (mind. 3)
  recs.sort((a, b) => b.impactEur - a.impactEur);
  return recs.slice(0, 5);
}
