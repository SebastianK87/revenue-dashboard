"use client";

import { NumberInput } from "@/components/ui/NumberInput";
import { WizardShell } from "@/components/wizard/WizardShell";
import { useStore } from "@/lib/store";

export function Step3Finanzen() {
  const { trainerkosten, fixkosten, zusatzumsatz } = useStore((s) => s.inputs);
  const setInput = useStore((s) => s.setInput);

  const valid = trainerkosten >= 15;

  return (
    <WizardShell
      step={3}
      title="Wie sehen deine Kosten & Zusatzumsätze aus?"
      subtitle="Mit diesen Werten ermitteln wir Stundenkosten und versteckte Renditelücken."
      canProceed={valid}
    >
      <div className="flex flex-col gap-5">
        <NumberInput
          label="Trainerkosten pro Stunde"
          value={trainerkosten}
          onChange={(v) => setInput("trainerkosten", v)}
          min={15}
          max={80}
          step={1}
          prefix="€"
          suffix="/ h"
          valid={trainerkosten >= 15}
          hint="Brutto-Kosten pro Trainer-Kursstunde."
        />

        <NumberInput
          label="Fixkosten pro Monat (optional)"
          value={fixkosten}
          onChange={(v) => setInput("fixkosten", v)}
          min={1000}
          max={50000}
          step={500}
          prefix="€"
          suffix="/ Monat"
          hint="Miete, Versicherungen, Software, Marketing, Verwaltung."
        />

        <NumberInput
          label="Zusatzumsatz pro Monat (optional)"
          value={zusatzumsatz}
          onChange={(v) => setInput("zusatzumsatz", v)}
          min={0}
          max={20000}
          step={100}
          prefix="€"
          suffix="/ Monat"
          hint="Workshops, Privatstunden, Events, Shop, Bar."
        />
      </div>
    </WizardShell>
  );
}
