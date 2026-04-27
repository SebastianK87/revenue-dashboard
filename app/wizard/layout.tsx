"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ProgressBar } from "@/components/wizard/ProgressBar";

const STEP_LABELS = [
  "Basis",
  "Auslastung",
  "Finanzen",
  "Lead-to-Sale",
  "Standort",
];

export default function WizardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const match = pathname.match(/\/wizard\/(\d+)/);
  const current = match ? Number(match[1]) : 1;
  const safeCurrent = Number.isFinite(current) && current >= 1 && current <= 5 ? current : 1;

  return (
    <div className="min-h-screen flex flex-col px-4 sm:px-6 lg:px-8">
      <header className="pt-6 pb-8">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between mb-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded-lg bg-[linear-gradient(135deg,#6366F1_0%,#8B5CF6_100%)] grid place-items-center text-white font-semibold text-[13px] shadow-[0_8px_20px_-8px_rgba(99,102,241,0.6)]">
              R
            </div>
            <span className="text-[14px] font-semibold tracking-[-0.01em] text-text group-hover:text-text-muted transition-colors">
              Revenue Intelligence
            </span>
          </Link>
          <span className="text-[12px] text-text-dim hidden sm:inline">
            ~ 90 Sek. bis zur Analyse
          </span>
        </div>
        <ProgressBar current={safeCurrent} total={5} labels={STEP_LABELS} />
      </header>

      <main className="flex-1 px-2">{children}</main>
    </div>
  );
}
