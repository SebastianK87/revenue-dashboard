# Revenue Intelligence — Dashboard für Tanzschulen

Eine produktionsreife Web-App, die Inhabern von Tanzschulen in unter
90 Sekunden zeigt, **wo Umsatz verloren geht (in €), warum, und was zu tun ist**.

Premium-Look im Stil von Apple / Stripe / Linear — Dark Theme, Glassmorphism,
animierte Charts, deutsche Zahlenformatierung durchgängig.

## Was die App tut

1. **5-Schritte-Wizard** sammelt Basisdaten (Mitglieder, Auslastung,
   Finanzen, Lead-to-Sale, Standort) — ein Schritt pro Bildschirm,
   inline-Validierung, Fortschrittsbalken.
2. **Deterministische Berechnungs-Engine** (`lib/calculations.ts`)
   ermittelt Verluste in fünf Kategorien — Pricing, Auslastung,
   Conversion, Zusatzumsatz, Power-User — gegen deutsche
   Markt-Benchmarks (`lib/benchmarks.ts`).
3. **Score (0–100)** über Preis, Auslastung, Conversion, Nutzung und
   Zusatzumsatz — animierte SVG-Gauge.
4. **Top 5 Empfehlungen** (`lib/recommendations.ts`) sortiert nach
   € Impact, mit Schwierigkeit und Zeitrahmen.
5. **Dashboard** mit Hero-Verlust-Metric, KPI-Grid, Verlust-Breakdown,
   User-Segmentierung, Benchmark-Vergleich, Auslastungs-Heatmap.

### Bildschirme

* **/** — Landing mit „Analyse starten“ und „Beispiel-Daten ansehen“.
* **/wizard/[1..5]** — der Wizard.
* **/dashboard** — die fertige Analyse.

Beim Klick auf „Beispiel-Daten ansehen“ werden vorbefüllte Werte einer
typischen Tanzschule (Berlin, 250 Mitglieder, 69 € Beitrag) geladen und
direkt das Dashboard angezeigt — ideal für Demos.

## Tech Stack

| Bereich          | Tool                                         |
| ---------------- | -------------------------------------------- |
| Framework        | Next.js 16 (App Router) + React 19           |
| Sprache          | TypeScript 5 (strict)                        |
| Styling          | Tailwind CSS 4 (CSS-basiertes `@theme`)      |
| Animation        | Framer Motion 12                             |
| Charts           | Recharts 3                                   |
| State            | Zustand 5 + `persist` (localStorage)         |
| Icons            | Lucide React                                 |
| Schrift          | Inter (via `next/font/google`)               |

Keine weiteren UI-Libraries — Buttons, Cards, Inputs, Slider, Toggle,
Select, NumberInput und CountUp sind eigene Komponenten unter
`components/ui/`.

## Setup

```bash
npm install
npm run dev
```

App läuft danach auf [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build
npm start
```

Der Build ist vollständig statisch — Landing, Wizard und Dashboard
werden als HTML pre-rendered, nur Interaktion und Berechnung passieren
clientseitig.

## Deployment auf Vercel

```bash
vercel --prod
```

Vercel erkennt Next.js automatisch — keine zusätzliche Konfiguration
nötig. Alternativ: Repository auf [vercel.com](https://vercel.com)
verknüpfen.

## Projektstruktur

```
revenue-dashboard/
├── app/
│   ├── layout.tsx               # Root Layout (Inter-Font, Dark)
│   ├── page.tsx                 # Landing
│   ├── globals.css              # Tailwind + Design Tokens
│   ├── wizard/
│   │   ├── layout.tsx           # ProgressBar + Container
│   │   └── [step]/page.tsx      # Dynamic Steps 1–5
│   └── dashboard/page.tsx       # Ergebnis-Dashboard
├── components/
│   ├── ui/                      # Button, Card, Input, NumberInput,
│   │                            # Slider, Toggle, Select, CountUp
│   ├── wizard/                  # WizardShell, ProgressBar, Step1..5
│   └── dashboard/               # HeroLossMetric, ScoreGauge,
│                                # KPICard, RevenueLossBreakdown,
│                                # BenchmarkCompare, SegmentationDonut,
│                                # CapacityHeatmap, RecommendationCard
├── lib/
│   ├── calculations.ts          # Pure Calculation Engine
│   ├── benchmarks.ts            # Deutsche Markt-Benchmarks
│   ├── scoring.ts               # 0–100 Score
│   ├── segments.ts              # User-Segmentierung
│   ├── recommendations.ts       # Empfehlungs-Engine
│   ├── format.ts                # de-DE Formatter (€ 12.345)
│   ├── store.ts                 # Zustand + localStorage persist
│   └── useAnalysis.ts           # Custom Hook
└── types/index.ts
```

## Customization

### Benchmarks anpassen

Alle Branchen-Werte sind zentral in
[`lib/benchmarks.ts`](lib/benchmarks.ts) definiert:

```ts
export const BENCHMARKS = {
  premium: { monatsbeitrag: 119, auslastung: 72, ... },
  mittel:  { monatsbeitrag: 79,  auslastung: 65, ... },
  budget:  { monatsbeitrag: 55,  auslastung: 58, ... },
};
```

### Eigene Empfehlungs-Regeln

Empfehlungen werden in
[`lib/recommendations.ts`](lib/recommendations.ts) generiert. Jede Regel
ist ein Block mit Bedingung → Empfehlung. Neue Regeln einfach anhängen
— sie werden automatisch nach € Impact sortiert.

### Branding

* Primärfarbe + Akzent: in `app/globals.css` unter `@theme`
  (`--color-primary`, `--color-violet`).
* Logo: das „R“ in der Topbar (`app/wizard/layout.tsx`,
  `app/page.tsx`, `app/dashboard/page.tsx`) — durch eigenes SVG ersetzen.
* Schrift: in `app/layout.tsx` Font-Import (aktuell Inter).

### Zahlenformat

`Intl.NumberFormat('de-DE', ...)` ist in `lib/format.ts` zentral —
einfach umstellen für andere Locales. Die Helper-Funktionen
(`formatEur`, `formatNumber`, `formatPercent`, …) werden
projektweit verwendet.

## Demo-Modus

Der Button **„Beispiel-Daten ansehen“** auf der Landing-Page füllt den
Store mit den Werten in
[`lib/store.ts → DEMO_INPUTS`](lib/store.ts) und navigiert direkt zum
Dashboard. Ergebnis: über €160 k jährlicher Verlust, Score 60 — ideal
um in Demos den vollen Funktionsumfang in einem Klick zu zeigen.
