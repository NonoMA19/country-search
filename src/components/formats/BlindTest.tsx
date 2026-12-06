"use client";

import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import Drapeau from "@/components/Drapeau";
import Emoji from "@/components/Emoji";
import type { BlindTest as TBlind } from "@/lib/donnees";
import { cartesBlind, paysBlind, type FaitBlind } from "@/lib/blind";
import { pays } from "@/lib/pays";
import { Actions, BOUTON_DISCRET, BOUTON_PLEIN, EnTete, FOCUS, type PropsFormat } from "./commun";

const LETTRES = ["A", "B", "C", "D"];
// Refonte, bloc 5 : du rouge vif (défavorable pour toi) au vert vif (favorable), selon la note de 1 à 5, avec deux teintes
// intermédiaires (rouge orangé ; vert clair, car le mélange orange et vert donne un brun qui ne se lit pas). Thèmes de goût : violet (ni bon ni mauvais). Le mot écrit à droite dit toujours la même chose.
const COULEUR_NOTE = [
  "var(--erreur-vif)",
  "color-mix(in oklab, var(--erreur-vif), var(--attention-vif))",
  "var(--attention-vif)",
  "color-mix(in oklab, var(--succes-vif) 70%, var(--blanc))",
  "var(--succes-vif)",
];

function Jauge({ f }: { f: FaitBlind }) {
  const n = f.note ?? 0;
  return (
    <li aria-label={`${f.theme} : ${f.valeur}`} className="leading-snug">
      <span aria-hidden="true" className="flex items-center gap-2">
        <Emoji nom={f.emoji} className="h-5 w-5" />
        <span className="min-w-0 flex-1 text-xs font-semibold tracking-wide text-encre-douce uppercase">{f.theme}</span>
        <span className="shrink-0 text-right text-sm font-semibold whitespace-nowrap">{f.valeur}</span>
      </span>
      <span aria-hidden="true" className="mt-1 block h-2.5 overflow-hidden rounded-full bg-bord">
        <span className={`block h-full rounded-full ${f.universel ? "" : "bg-violet"}`} style={{ width: `${(n / 5) * 100}%`, ...(f.universel && n ? { background: COULEUR_NOTE[n - 1] } : {}) }} />
      </span>
    </li>
  );
}

// Trois pays sans leur nom, quatre faits chacun. Après le choix, les noms s'affichent ; « Continuer » enregistre.
export default function BlindTest({ element: el, etat, repondre, passer, libellePasser, titreId }: PropsFormat<TBlind>) {
  const cartes = useMemo(() => cartesBlind(el, etat), [el, etat]);
  const faits = useMemo(() => paysBlind(el, etat).mesures, [el, etat]);
  const [choix, setChoix] = useState<string | null>(null);
  if (cartes.length < 2) {
    return (
      <>
        <EnTete element={el} etat={etat} titreId={titreId} />
        <p className="mt-4">Pas assez de pays à comparer pour l’instant.</p>
        <Actions passer={passer} libellePasser={libellePasser} />
      </>
    );
  }
  return (
    <>
      <EnTete element={el} etat={etat} titreId={titreId} />
      <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-encre-douce" aria-hidden="true">
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-8 rounded-full" style={{ background: "linear-gradient(90deg, var(--erreur-vif), var(--attention-vif), var(--succes-vif))" }} />du rouge au vert : du moins bon au meilleur pour toi</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-8 rounded-full bg-violet" />une affaire de goût</span>
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {cartes.map((c, i) => {
          const actif = choix === c.pays;
          const p = pays.find((x) => x.id === c.pays)!;
          return (
            <button key={c.pays} type="button" data-option aria-pressed={actif} aria-disabled={(!!choix && !actif) || undefined} aria-describedby={choix && !actif ? `${el.id}-choisi` : undefined}
              onClick={() => { if (!choix) setChoix(c.pays); }}
              className={`carte-reponse p-3 ${FOCUS}`}>
              <span className="flex items-center gap-2 text-lg font-semibold">
                {choix ? <><Drapeau iso2={p.iso2} className="h-4 w-6" /> {p.nom}</> : `Pays ${LETTRES[i]}`}
                {actif && <Check aria-hidden="true" className="ml-auto h-5 w-5 text-violet" />}
              </span>
              <ul className="mt-3 space-y-2.5">
                {c.faits.slice(0, 4).map((f) => <Jauge key={f.mesure} f={f} />)}
              </ul>
            </button>
          );
        })}
      </div>
      {choix && <p id={`${el.id}-choisi`} role="status" className="mt-4 rounded-carte bg-blanc px-4 py-3 border border-bord">C’était {pays.find((x) => x.id === choix)?.le}. Les pays qui lui ressemblent passent un peu devant.</p>}
      <Actions passer={passer} libellePasser={libellePasser}>
        <button type="button" disabled={!choix} data-valider onClick={() => choix && repondre({ choix, faits: faits.join(","), pays: cartes.map((c) => c.pays).join(",") })} className={BOUTON_PLEIN}>
          {choix ? "Continuer" : "Choisis un pays"}
        </button>
        {choix && <button type="button" onClick={() => setChoix(null)} className={`${BOUTON_DISCRET} text-violet underline ${FOCUS}`}>Changer de choix</button>}
      </Actions>
    </>
  );
}
