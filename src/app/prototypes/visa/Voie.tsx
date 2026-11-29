"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

// Une voie d'entrée : la carte résumée (mêmes champs dans le même ordre pour chaque voie), puis la fiche détaillée,
// dépliée sur demande (section 12 : expansion contrôlée, 220 ms).
export default function Voie({ resume, detail, nom }: { resume: ReactNode; detail: ReactNode; nom: string }) {
  const [ouvert, setOuvert] = useState(false);
  const id = useId();
  return (
    <article className="surface flex flex-col overflow-hidden">
      {resume}
      <div className="mt-auto border-t border-(--bord)">
        <button type="button" aria-expanded={ouvert} aria-controls={id} onClick={() => setOuvert(!ouvert)}
          className="flex min-h-13 w-full items-center justify-between gap-2 px-5 font-semibold text-(--violet) hover:bg-(--violet-doux)">
          {ouvert ? "Masquer le détail" : "Voir le détail"}<span className="sr-only"> : {nom}</span>
          <ChevronDown aria-hidden="true" className={`h-5 w-5 transition-transform duration-200 ${ouvert ? "rotate-180" : ""}`} />
        </button>
        <div id={id} className="depliable" data-ouvert={ouvert} inert={!ouvert}>
          <div><div className="border-t border-(--bord) p-5">{detail}</div></div>
        </div>
      </div>
    </article>
  );
}
