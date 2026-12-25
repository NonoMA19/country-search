import { ExternalLink } from "lucide-react";
import { dateFr } from "@/lib/donnees";
import type { LienUtile } from "@/lib/liens";

// Les liens vérifiés d'une étape, rangés dans l'onglet où ils servent. Une ligne par site : son nom et à quoi il sert.
export default function Liens({ titre, liens }: { titre: string; liens: LienUtile[] }) {
  if (!liens.length) return null;
  // Deux liens au même titre (les associations de Français) : le nom du site les distingue.
  const nomDe = (l: LienUtile) => (liens.filter((x) => x.titre === l.titre).length > 1 ? l.site : l.titre);
  return (
    <section className="mt-8 first:mt-0">
      <h3 className="text-xl font-bold">{titre}</h3>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {liens.map((l) => (
          <li key={l.id}>
            <a href={l.url} target="_blank" rel="noopener noreferrer" className="flex h-full min-h-14 items-center gap-3 rounded-2xl border border-bord bg-blanc px-4 py-3 hover:border-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet">
              <span className="min-w-0 flex-1">
                <span className="block leading-snug font-semibold break-words text-violet">{nomDe(l)}</span>
                <span className="mt-0.5 block text-sm leading-snug">{l.role}</span>
                <span className="mt-1 block text-xs text-encre-douce">{l.site !== nomDe(l) && `${l.site} · `}vérifié le {dateFr(l.verifieLe)}</span>
              </span>
              <ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0 text-encre-douce" />
              <span className="sr-only"> (s’ouvre dans un nouvel onglet)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
