"use client";

import { NumberInput } from "@/components/ui/NumberInput";
import { Select } from "@/components/ui/Select";
import { WizardShell } from "@/components/wizard/WizardShell";
import { useStore } from "@/lib/store";
import type { Tarifstruktur } from "@/types";

const TARIFE: { value: Tarifstruktur; label: string }[] = [
  { value: "1", label: "1 Tarif (alles inklusive)" },
  { value: "2", label: "2 Tarife (z.B. Basis + Plus)" },
  { value: "3plus", label: "3 oder mehr Tarife" },
  { value: "flat", label: "Flatrate (unbegrenzt für alle)" },
];

export function Step1Basis() {
  const { mitglieder, monatsbeitrag, tarifstruktur } = useStore((s) => s.inputs);
  const setInput = useStore((s) => s.setInput);

  const valid = mitglieder >= 10 && monatsbeitrag >= 30;

  return (
    <WizardShell
      step={1}
      title="Lass uns mit den Basisdaten starten"
      subtitle="Drei Angaben — wir errechnen daraus deinen aktuellen Jahresumsatz."
      canProceed={valid}
    >
      <div className="flex flex-col gap-5">
        <NumberInput
          label="Anzahl aktive Mitglieder"
          value={mitglieder}
          onChange={(v) => setInput("mitglieder", v)}
          min={10}
          max={2000}
          step={10}
          suffix="Mitglieder"
          valid={mitglieder >= 10}
          hint="Personen mit aktivem Vertrag oder Karte."
        />

        <NumberInput
          label="Durchschnittlicher Monatsbeitrag"
          value={monatsbeitrag}
          onChange={(v) => setInput("monatsbeitrag", v)}
          min={30}
          max={200}
          step={1}
          prefix="€"
          suffix="/ Monat"
          valid={monatsbeitrag >= 30}
          hint="Über alle Tarife gemittelt — netto pro Mitglied."
        />

        <Select
          label="Tarifstruktur"
          value={tarifstruktur}
          onChange={(v) => setInput("tarifstruktur", v)}
          options={TARIFE}
          hint="Mehrere Tarife helfen, unterschiedliche Nutzergruppen abzubilden."
        />

        <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-4 py-3 text-[13px] text-text-muted">
          <span className="text-text-dim">Aktueller Jahresumsatz: </span>
          <span className="text-text font-semibold tabular">
            €{" "}
            {(mitglieder * monatsbeitrag * 12).toLocaleString("de-DE", {
              maximumFractionDigits: 0,
            })}
          </span>
        </div>
      </div>
    </WizardShell>
  );
}
