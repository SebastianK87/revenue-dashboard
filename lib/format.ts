const eurFormatter = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const eurFormatterDecimal = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const numberFormatter = new Intl.NumberFormat("de-DE", {
  maximumFractionDigits: 0,
});

const numberFormatterDecimal = new Intl.NumberFormat("de-DE", {
  maximumFractionDigits: 1,
});

const percentFormatter = new Intl.NumberFormat("de-DE", {
  style: "percent",
  maximumFractionDigits: 0,
});

export function formatEur(value: number): string {
  if (!Number.isFinite(value)) return "€ 0";
  return eurFormatter.format(Math.round(value));
}

export function formatEurDecimal(value: number): string {
  if (!Number.isFinite(value)) return "€ 0,00";
  return eurFormatterDecimal.format(value);
}

export function formatEurSigned(value: number): string {
  const sign = value < 0 ? "−" : value > 0 ? "+" : "";
  return `${sign}${formatEur(Math.abs(value))}`;
}

export function formatNumber(value: number): string {
  if (!Number.isFinite(value)) return "0";
  return numberFormatter.format(Math.round(value));
}

export function formatNumberDecimal(value: number): string {
  if (!Number.isFinite(value)) return "0";
  return numberFormatterDecimal.format(value);
}

export function formatPercent(value: number): string {
  if (!Number.isFinite(value)) return "0 %";
  return percentFormatter.format(value / 100);
}

export function formatPercentSigned(value: number): string {
  const sign = value < 0 ? "−" : value > 0 ? "+" : "";
  return `${sign}${Math.abs(Math.round(value))} %`;
}
