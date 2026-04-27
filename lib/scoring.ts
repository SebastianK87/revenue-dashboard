import type { Benchmark } from "@/lib/benchmarks";
import type { ScoreBreakdown, WizardInputs } from "@/types";

interface ScoreContext {
  inputs: WizardInputs;
  benchmark: Benchmark;
  zusatzProMitgliedAktuell: number; // €/Monat / Mitglied
  powerUserAnteilSchaetzung: number; // 0..1
}

const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, n));

export function computeScore(ctx: ScoreContext): ScoreBreakdown {
  const { inputs, benchmark } = ctx;

  // Preis (max 25): 25 wenn ≥ Benchmark, linear runter bis 0 bei -40 %
  const preisRatio = inputs.monatsbeitrag / benchmark.monatsbeitrag;
  let preis = 0;
  if (preisRatio >= 1) preis = 25;
  else if (preisRatio <= 0.6) preis = 0;
  else preis = ((preisRatio - 0.6) / 0.4) * 25;
  preis = clamp(preis, 0, 25);

  // Auslastung (max 25): (auslastung / 80) * 25, capped
  const auslastung = clamp((inputs.auslastung / 80) * 25, 0, 25);

  // Conversion (max 20): (conversion / benchmarkConv) * 20, capped
  const conversion = clamp(
    (inputs.conversion / benchmark.conversion) * 20,
    0,
    20,
  );

  // Nutzung (max 15): volle 15 wenn Tarifstruktur > 1 ODER PowerUser-Anteil < Benchmark
  const tarifeOk = inputs.tarifstruktur !== "1";
  const powerOk = ctx.powerUserAnteilSchaetzung < benchmark.powerUserAnteil;
  const nutzung = tarifeOk || powerOk ? 15 : 6;

  // Zusatzumsatz (max 15): (zusatzProMitglied / benchmarkZusatz) * 15, capped
  const zusatzumsatz = clamp(
    (ctx.zusatzProMitgliedAktuell / benchmark.zusatzProMitglied) * 15,
    0,
    15,
  );

  const total = Math.round(
    preis + auslastung + conversion + nutzung + zusatzumsatz,
  );

  let rating: ScoreBreakdown["rating"];
  let ratingColor: ScoreBreakdown["ratingColor"];
  if (total <= 40) {
    rating = "kritisch";
    ratingColor = "danger";
  } else if (total <= 60) {
    rating = "verbesserungswuerdig";
    ratingColor = "warning";
  } else if (total <= 80) {
    rating = "gut";
    ratingColor = "yellow";
  } else {
    rating = "exzellent";
    ratingColor = "success";
  }

  return {
    total,
    preis: Math.round(preis * 10) / 10,
    auslastung: Math.round(auslastung * 10) / 10,
    conversion: Math.round(conversion * 10) / 10,
    nutzung,
    zusatzumsatz: Math.round(zusatzumsatz * 10) / 10,
    rating,
    ratingColor,
  };
}

export function ratingLabel(rating: ScoreBreakdown["rating"]): string {
  switch (rating) {
    case "kritisch":
      return "Kritisch";
    case "verbesserungswuerdig":
      return "Verbesserungswürdig";
    case "gut":
      return "Gut";
    case "exzellent":
      return "Exzellent";
  }
}
