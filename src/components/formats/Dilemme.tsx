"use client";

import type { Dilemme as TDilemme, Scene } from "@/lib/donnees";
import { LIBELLE_ECHELLE, REPONSES_ECHELLE, sceneDe } from "@/lib/moteur";
import CadreExplicatif from "@/components/CadreExplicatif";
import Emoji from "@/components/Emoji";
import { explicationDe } from "@/lib/explications";
import { BOUTON_DISCRET, FOCUS, PlusMoins, PourquoiEcran, type PropsFormat } from "./commun";

// Un dilemme : une scène, puis ses options. Chaque option montre son avantage et son prix.
// Dilemme en échelle : les deux options côte à côte (A à gauche, B à droite), puis 4 réponses.
// explication : le mode d'emploi de l'échelle, la première fois qu'elle apparaît (src/lib/explications.ts).
export function CarteDilemme({ dilemme, scene, repond, titreId = "titre-ecran", choisie, passer = "Passer", niveau = "h1", explication }: {
  dilemme: TDilemme; scene: Scene; repond: (r: string) => void; titreId?: string; choisie?: string; passer?: string; niveau?: "h1" | "h3"; explication?: string | null;
}) {
  const lettres = ["A", "B", "C"];
  const Titre = niveau;
  return (
    <>
      <p className="pastille pastille-theme self-start">{dilemme.theme}</p>
      <Titre id={titreId} tabIndex={-1} className="mt-1 text-2xl leading-snug font-semibold break-words outline-none">{scene.titre}</Titre>
      <p className="mt-2 text-lg leading-snug">{scene.texte}</p>
      {explication && <CadreExplicatif texte={explication} className="mt-3" />}
      <PourquoiEcran id={dilemme.id} aide={dilemme.aide} />
      {/* Place prévue pour une illustration, la même au-dessus des deux options (refonte, bloc 3). Aucune n'est définie pour l'instant. */}
      {scene.illustration && <div className="mt-4 flex justify-center"><Emoji nom={scene.illustration} className="h-20 w-20" /></div>}
      {dilemme.echelle ? (
        <>
          <div className="mt-5 grid grid-cols-2 gap-2">
            {scene.options.map((o, i) => (
              <div key={i} className="surface min-w-0 p-3">
                <span aria-hidden="true" className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-canvas text-sm font-semibold text-encre-douce">{lettres[i]}</span>
                <span className="sr-only">Option {lettres[i]} : </span>
                <span className="mt-1.5 block text-base leading-snug font-medium break-words">{o.texte}</span>
                <PlusMoins plus={o.plus} moins={o.moins} />
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-4 gap-1.5" role="group" aria-labelledby={titreId}>
            {REPONSES_ECHELLE.map((r) => (
              <button key={r} type="button" data-option data-reponse={r} onClick={() => repond(r)} aria-pressed={choisie !== undefined ? choisie === r : undefined}
                className={`carte-reponse min-h-14 items-center justify-center px-1 text-center text-sm leading-tight font-semibold ${FOCUS}`}>
                {LIBELLE_ECHELLE[r]}
              </button>
            ))}
          </div>
          {!explication && <p className="mt-2 text-sm text-encre-douce">« Plutôt » compte deux fois plus que « Un peu ».</p>}
        </>
      ) : (
        <div className="mt-5 space-y-3" role="group" aria-labelledby={titreId}>
          {dilemme.options.map((opt, i) => {
            const o = scene.options[i];
            return (
              <button key={opt.id} type="button" data-option data-reponse={opt.id} onClick={() => repond(opt.id)} aria-pressed={choisie !== undefined ? choisie === opt.id : undefined}
                className={`carte-reponse min-h-16 w-full flex-row items-start gap-3 px-4 py-3 ${FOCUS}`}>
                <span aria-hidden="true" className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-canvas text-sm font-semibold text-encre-douce">{lettres[i]}</span>
                <span className="min-w-0">
                  <span className="block text-lg leading-snug font-medium break-words">{o.texte}</span>
                  <PlusMoins plus={o.plus} moins={o.moins} />
                </span>
              </button>
            );
          })}
        </div>
      )}
      {scene.exemple && <p className="mt-3 text-xs text-encre-douce">Les montants et les durées sont des exemples, pas les chiffres d’un pays.</p>}
      <button type="button" onClick={() => repond("passer")} className={`${BOUTON_DISCRET} mt-2 lg:mt-4 lg:self-start ${FOCUS}`}>{passer}</button>
    </>
  );
}


// Le format « Dilemme » : une scène tirée parmi 3, avec 2 options (ou 4 positions graduées).
export default function Dilemme({ element: el, etat, valeur, repondre, passer, libellePasser, titreId }: PropsFormat<TDilemme>) {
  return <CarteDilemme dilemme={el} scene={sceneDe(el, etat)} repond={(r) => (r === "passer" ? passer() : repondre(r))} choisie={typeof valeur === "string" ? valeur : undefined} passer={libellePasser} titreId={titreId} explication={explicationDe(el, etat)} />;
}
