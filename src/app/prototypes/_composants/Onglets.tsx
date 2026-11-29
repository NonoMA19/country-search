"use client";

import { useRef, useState, type ReactNode } from "react";

// Onglets accessibles (flèches gauche et droite, Début, Fin). La couleur de catégorie est un petit repère (20.7, point 2) :
// une pastille et le soulignement de l'onglet actif, jamais un fond plein.
export type Onglet = { id: string; nom: string; categorie: string; compte?: number; contenu: ReactNode };

export default function Onglets({ onglets, etiquette }: { onglets: Onglet[]; etiquette: string }) {
  const [actif, setActif] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const aller = (i: number) => { const n = (i + onglets.length) % onglets.length; setActif(n); refs.current[n]?.focus(); };
  return (
    <div>
      <div role="tablist" aria-label={etiquette} className="-mx-5 flex gap-1 overflow-x-auto border-b border-(--bord) px-5 lg:mx-0 lg:px-0"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); aller(actif + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); aller(actif - 1); }
          if (e.key === "Home") { e.preventDefault(); aller(0); }
          if (e.key === "End") { e.preventDefault(); aller(onglets.length - 1); }
        }}>
        {onglets.map((o, i) => (
          <button key={o.id} ref={(el) => { refs.current[i] = el; }} role="tab" type="button" id={`onglet-${o.id}`} aria-selected={i === actif} aria-controls={`panneau-${o.id}`} tabIndex={i === actif ? 0 : -1}
            onClick={() => setActif(i)}
            className={`${o.categorie} relative inline-flex min-h-12 shrink-0 items-center gap-2 px-3 font-semibold transition-colors duration-150 ${i === actif ? "text-(--encre)" : "text-(--encre-douce) hover:text-(--encre)"}`}>
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-(--pastille-vif) ring-1 ring-(--pastille-fonce)" />
            {o.nom}
            {o.compte !== undefined && <span className="t-chiffre rounded-full bg-(--canvas) px-1.5 text-sm text-(--encre-douce)">{o.compte}</span>}
            <span aria-hidden="true" className={`absolute inset-x-2 -bottom-px h-[3px] rounded-full bg-(--pastille-fonce) transition-opacity duration-200 ${i === actif ? "opacity-100" : "opacity-0"}`} />
          </button>
        ))}
      </div>
      {onglets.map((o, i) => (
        <div key={o.id} role="tabpanel" id={`panneau-${o.id}`} aria-labelledby={`onglet-${o.id}`} hidden={i !== actif} tabIndex={0} className="anim-fond pt-4 outline-none">
          {o.contenu}
        </div>
      ))}
    </div>
  );
}
