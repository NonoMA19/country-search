"use client";

import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import Drapeau from "@/components/Drapeau";
import type { BlindTest as TBlind } from "@/lib/donnees";
import { cartesBlind, paysBlind, type FaitBlind } from "@/lib/blind";
import { pays } from "@/lib/pays";
import { Actions, BOUTON_PLEIN, EnTete, FOCUS, type PropsFormat } from "./commun";

const LETTRES = ["A", "B", "C", "D"];
// Du rouge (défavorable pour toi) au vert (favorable), selon la note de 1 à 5. Thèmes de goût : violet neutre.
// Les tokens foncés de la DA : 3:1 au moins sur la piste et sur blanc (npm run contraste) ; la valeur est aussi écrite à côté.
const COULEUR_NOTE = ["bg-erreur", "bg-corail-fonce", "bg-attention", "bg-menthe-fonce", "bg-succes"];

function Jauge({ f }: { f: FaitBlind }) {
  const n = f.note ?? 0;
  return (
    <li aria-label={`${f.theme} : ${f.valeur}`} className="leading-snug">
      <span aria-hidden="true" className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-semibold tracking-wide text-encre-douce uppercase">{f.theme}</span>
        <span className="min-w-0 truncate text-right text-xs text-encre-douce">{f.valeur}</span>
      </span>
      <span aria-hidden="true" className="mt-1 block h-2.5 overflow-hidden rounded-full bg-bord">
        <span className={`block h-full rounded-full ${f.universel ? (n ? COULEUR_NOTE[n - 1] : "") : "bg-violet"}`} style={{ width: `${(n / 5) * 100}%` }} />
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
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-8 rounded-full" style={{ background: "linear-gradient(90deg, var(--erreur), var(--attention), var(--succes))" }} />du moins bon au meilleur pour toi</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-8 rounded-full bg-violet" />une affaire de goût</span>
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {cartes.map((c, i) => {
          const actif = choix === c.pays;
          const p = pays.find((x) => x.id === c.pays)!;
          return (
            <button key={c.pays} type="button" data-option aria-pressed={actif} disabled={!!choix && !actif} onClick={() => setChoix(c.pays)}
              className={`rounded-2xl border-2 p-3 text-left transition-colors disabled:opacity-60 ${actif ? "border-violet bg-violet-doux" : "border-bord bg-blanc hover:border-violet"} ${FOCUS}`}>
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
      {choix && <p role="status" className="mt-4 rounded-2xl bg-canvas px-4 py-3">C’était {pays.find((x) => x.id === choix)?.le}. Les pays qui lui ressemblent passent un peu devant.</p>}
      <Actions passer={passer} libellePasser={libellePasser}>
        <button type="button" disabled={!choix} data-valider onClick={() => choix && repondre({ choix, faits: faits.join(","), pays: cartes.map((c) => c.pays).join(",") })} className={BOUTON_PLEIN}>
          {choix ? "Continuer" : "Choisis un pays"}
        </button>
        {choix && <button type="button" onClick={() => setChoix(null)} className={`min-h-11 w-full rounded-2xl text-base font-medium text-violet underline lg:w-auto ${FOCUS}`}>Changer de choix</button>}
      </Actions>
    </>
  );
}
