"use client";

import { NumberInput } from "@/components/ui/NumberInput";
import { Slider } from "@/components/ui/Slider";
import { WizardShell } from "@/components/wizard/WizardShell";
import { useStore } from "@/lib/store";

export function Step2Auslastung() {
  const { kurseProWoche, plaetzeProKurs, auslastung } = useStore(
    (s) => s.inputs,
  );
  const setInput = useStore((s) => s.setInput);

  const kapazitaet = kurseProWoche * plaetzeProKurs;
  const valid = kurseProWoche >= 5 && plaetzeProKurs >= 5;

  return (
    <WizardShell
      step={2}
      title="Wie sieht es mit Kursen & Auslastung aus?"
      subtitle="Diese Werte zeigen, wie viel Umsatz pro Woche möglich wäre — und wie viel davon real ankommt."
      canProceed={valid}
    >
      <div className="flex flex-col gap-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <NumberInput
            label="Kurse pro Woche"
            value={kurseProWoche}
            onChange={(v) => setInput("kurseProWoche", v)}
            min={5}
            max={100}
            step={1}
            suffix="Kurse"
            valid={kurseProWoche >= 5}
          />

          <NumberInput
            label="Plätze pro Kurs"
            value={plaetzeProKurs}
            onChange={(v) => setInput("plaetzeProKurs", v)}
            min={5}
            max={30}
            step={1}
            suffix="Plätze"
            valid={plaetzeProKurs >= 5}
          />
        </div>

        <Slider
          label="Durchschnittliche Auslastung"
          value={auslastung}
          onChange={(v) => setInput("auslastung", v)}
          min={20}
          max={100}
          suffix=" %"
          hint="Wie viele Plätze pro Kurs sind im Schnitt belegt?"
        />

        <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-4 py-3 flex items-center justify-between">
          <span className="text-[12px] uppercase tracking-[0.12em] text-text-dim">
            Wöchentliche Kapazität
          </span>
          <span className="text-[18px] font-semibold tabular text-text">
            {kapazitaet.toLocaleString("de-DE")} Plätze
          </span>
        </div>
      </div>
    </WizardShell>
  );
}
