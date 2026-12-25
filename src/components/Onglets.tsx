"use client";

import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";

// Onglets accessibles (flèches gauche et droite, Début, Fin), pour le site et les prototypes (classe .onglet de composants.css).
// La couleur de catégorie est un petit repère (20.7, point 2) : une pastille et le soulignement de l'onglet actif, jamais un fond plein.
// « ancres » : l'onglet ouvert suit l'adresse (/pays/japon#travailler). Un lien vers #travailler ouvre l'onglet et y descend ;
// la barre reste collée en haut de l'écran pendant la lecture.
export type Onglet = { id: string; nom: string; categorie: string; compte?: number; contenu: ReactNode };

const suivreAncre = (f: () => void) => { window.addEventListener("hashchange", f); return () => window.removeEventListener("hashchange", f); };

export default function Onglets({ onglets, etiquette, ancres = false }: { onglets: Onglet[]; etiquette: string; ancres?: boolean }) {
  const [choisi, setChoisi] = useState(0);
  const ancre = useSyncExternalStore(suivreAncre, () => window.location.hash.slice(1), () => "");
  const actif = ancres ? Math.max(0, onglets.findIndex((o) => o.id === ancre)) : choisi;
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const barre = useRef<HTMLDivElement>(null);
  const ouvrir = (i: number) => {
    if (!ancres) return setChoisi(i);
    window.history.replaceState(null, "", `#${onglets[i].id}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    // Au milieu d'un onglet : le suivant se lit depuis son début, pas depuis son milieu.
    if (barre.current && barre.current.getBoundingClientRect().top < 0) barre.current.scrollIntoView();
  };
  const aller = (i: number) => { const n = (i + onglets.length) % onglets.length; ouvrir(n); refs.current[n]?.focus({ preventScroll: ancres }); };
  return (
    <div ref={barre}>
      {ancres && onglets.map((o) => <span key={o.id} id={o.id} aria-hidden="true" className="block" />)}
      <div role="tablist" aria-label={etiquette}
        className={ancres
          ? "sticky top-0 z-10 -mx-5 grid grid-cols-4 border-y border-bord bg-blanc px-2 sm:flex sm:gap-1 sm:px-5 lg:mx-0 lg:rounded-b-2xl lg:border-x lg:px-3"
          : "-mx-5 flex gap-1 overflow-x-auto border-b border-bord px-5 lg:mx-0 lg:px-0"}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); aller(actif + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); aller(actif - 1); }
          if (e.key === "Home") { e.preventDefault(); aller(0); }
          if (e.key === "End") { e.preventDefault(); aller(onglets.length - 1); }
        }}>
        {onglets.map((o, i) => (
          <button key={o.id} ref={(el) => { refs.current[i] = el; }} role="tab" type="button" id={`onglet-${o.id}`} aria-selected={i === actif} aria-controls={`panneau-${o.id}`} tabIndex={i === actif ? 0 : -1}
            onClick={() => ouvrir(i)}
            className={`${o.categorie} onglet ${ancres ? "max-sm:justify-center max-sm:px-0.5 max-sm:text-sm max-[340px]:text-[13px]" : ""}`}>
            <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full bg-(--pastille-vif) ring-1 ring-(--pastille-fonce) ${ancres ? "max-sm:hidden" : ""}`} />
            {o.nom}
            {o.compte !== undefined && <span className="t-chiffre rounded-full bg-canvas px-1.5 text-sm text-encre-douce">{o.compte}</span>}
          </button>
        ))}
      </div>
      {onglets.map((o, i) => (
        <div key={o.id} role="tabpanel" id={`panneau-${o.id}`} aria-labelledby={`onglet-${o.id}`} hidden={i !== actif} tabIndex={0} className={`anim-fond outline-none ${ancres ? "pt-6" : "pt-4"}`}>
          {o.contenu}
        </div>
      ))}
    </div>
  );
}
