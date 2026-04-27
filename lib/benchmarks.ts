import type { Positionierung } from "@/types";

export interface Benchmark {
  monatsbeitrag: number;
  auslastung: number;
  conversion: number;
  zusatzProMitglied: number;
  powerUserAnteil: number;
}

export const BENCHMARKS: Record<Positionierung, Benchmark> = {
  premium: {
    monatsbeitrag: 119,
    auslastung: 72,
    conversion: 38,
    zusatzProMitglied: 28,
    powerUserAnteil: 0.18,
  },
  mittel: {
    monatsbeitrag: 79,
    auslastung: 65,
    conversion: 32,
    zusatzProMitglied: 18,
    powerUserAnteil: 0.15,
  },
  budget: {
    monatsbeitrag: 55,
    auslastung: 58,
    conversion: 28,
    zusatzProMitglied: 9,
    powerUserAnteil: 0.12,
  },
};

export const POSITION_LABEL: Record<Positionierung, string> = {
  premium: "Premium",
  mittel: "Mittel",
  budget: "Budget",
};

export function getBenchmark(positionierung: Positionierung): Benchmark {
  return BENCHMARKS[positionierung];
}
