"use client";

import type { ReactNode } from "react";
import InfoBulle from "@/components/InfoBulle";
import { glossaire, type CleGlossaire } from "@/lib/donnees";

// Un mot du glossaire (PVT, VIE, PPA…) avec sa définition en infobulle (src/components/InfoBulle.tsx) :
// au survol ou au focus sur ordinateur, au toucher sur téléphone. Elle flotte au-dessus ou en dessous du mot.
export default function Definition({ cle, children }: { cle: CleGlossaire; children?: ReactNode }) {
  const g = glossaire[cle];
  return (
    <InfoBulle contenu={<><span className="font-semibold">{g.terme}{"\u00a0"}: </span>{g.definition}</>}>
      {children ?? g.terme}
      <span className="sr-only"> (définition)</span>
    </InfoBulle>
  );
}

// Met une définition sur la première apparition de chaque mot du glossaire dans un texte simple.
const MOTS: [RegExp, CleGlossaire][] = [
  [/\bPVT\b/, "pvt"], [/\bVIE\b/, "vie"], [/\bPM2,5\b/, "pm25"], [/\$ PPA\b/, "ppa"], [/pouvoir d’achat/, "ppa"], [/(note|indice) de la Banque mondiale/, "indice-bm"],
];
export function AvecDefinitions({ texte }: { texte: string }) {
  const morceaux: ReactNode[] = [];
  let reste = texte;
  const vus = new Set<CleGlossaire>();
  for (;;) {
    let premier: { i: number; mot: string; cle: CleGlossaire } | null = null;
    for (const [re, cle] of MOTS) {
      if (vus.has(cle)) continue;
      const m = re.exec(reste);
      if (m && (!premier || m.index < premier.i)) premier = { i: m.index, mot: m[0], cle };
    }
    if (!premier) break;
    vus.add(premier.cle);
    morceaux.push(reste.slice(0, premier.i), <Definition key={premier.cle} cle={premier.cle}>{premier.mot}</Definition>);
    reste = reste.slice(premier.i + premier.mot.length);
  }
  morceaux.push(reste);
  return <>{morceaux}</>;
}
