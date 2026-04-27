export type Tarifstruktur = "1" | "2" | "3plus" | "flat";

export type Positionierung = "premium" | "mittel" | "budget";

export type ProbeArt = "kostenlos" | "bezahlt";

export type Angebot =
  | "10er-karte"
  | "2-wochen-test"
  | "30-tage-money-back"
  | "schnupperkurs";

export interface WizardInputs {
  // Step 1 — Basis
  mitglieder: number;
  monatsbeitrag: number;
  tarifstruktur: Tarifstruktur;

  // Step 2 — Auslastung
  kurseProWoche: number;
  plaetzeProKurs: number;
  auslastung: number; // 0–100

  // Step 3 — Finanzen
  trainerkosten: number; // €/h
  fixkosten: number; // €/Monat
  zusatzumsatz: number; // €/Monat

  // Step 4 — Lead-to-Sale
  probetraining: boolean;
  probeArt: ProbeArt;
  conversion: number; // 0–100
  followUp: boolean;
  angebote: Angebot[];

  // Step 5 — Standort
  ort: string;
  positionierung: Positionierung;
  wettbewerber: number;
}

export type Difficulty = "easy" | "medium" | "hard";

export type RecommendationCategory =
  | "pricing"
  | "capacity"
  | "conversion"
  | "upsell"
  | "segmentation";

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  impactEur: number;
  difficulty: Difficulty;
  timeframe: string;
  category: RecommendationCategory;
}

export interface RevenueLossItem {
  key: "pricing" | "auslastung" | "conversion" | "zusatz" | "powerUser";
  label: string;
  amount: number;
}

export interface SegmentationResult {
  wenig: { count: number; percent: number };
  durchschnitt: { count: number; percent: number };
  power: { count: number; percent: number };
  insight: string;
  upsidePower: number;
}

export interface BenchmarkComparison {
  key: "monatsbeitrag" | "auslastung" | "conversion" | "zusatzProMitglied" | "score";
  label: string;
  ist: number;
  benchmark: number;
  unit: "€" | "%" | "pts";
  diffPercent: number;
}

export interface ScoreBreakdown {
  total: number; // 0–100
  preis: number;
  auslastung: number;
  conversion: number;
  nutzung: number;
  zusatzumsatz: number;
  rating: "kritisch" | "verbesserungswuerdig" | "gut" | "exzellent";
  ratingColor: "danger" | "warning" | "yellow" | "success";
}

export interface AnalysisResult {
  // Grundlagen
  gesamtumsatzMonat: number;
  gesamtumsatzJahr: number;
  umsatzProKundeJahr: number;

  // Kapazität
  wochenKapazitaet: number;
  genutzteKapazitaet: number;
  ungenutzteKapazitaet: number;

  // Kosten
  kostenProStunde: number;
  kostenProTeilnahme: number;

  // Verluste
  losses: RevenueLossItem[];
  verlustGesamt: number;
  umsatzpotenzial: number;

  // Score
  score: ScoreBreakdown;

  // Segmentation
  segmentation: SegmentationResult;

  // Benchmarks
  benchmarks: BenchmarkComparison[];

  // Recommendations
  recommendations: Recommendation[];
}
