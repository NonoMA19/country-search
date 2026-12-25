import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

// Un volet fermé : le détail, pour qui le veut.
export default function Volet({ titre, sous, children }: { titre: string; sous?: string; children: ReactNode }) {
  return (
    <details className="group rounded-2xl border border-bord bg-blanc">
      <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-3 px-4 py-2">
        <span className="min-w-0"><span className="block font-semibold">{titre}</span>{sous && <span className="block text-sm text-encre-douce">{sous}</span>}</span>
        <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <div className="px-4 pb-4">{children}</div>
    </details>
  );
}
