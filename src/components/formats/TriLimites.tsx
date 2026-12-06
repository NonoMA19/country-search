"use client";

import { useMemo, useState } from "react";
import type { CarteLimite, TriLimites as TTri } from "@/lib/donnees";
import { LIBELLE_LIMITE, REPONSES_LIMITE, type ReponseLimite } from "@/lib/elements";
import { situationsLimites } from "@/lib/parcours";
import Signe, { type Ton } from "@/components/Signe";
import { Actions, BOUTON_PLEIN, EnTete, FOCUS, type PropsFormat } from "./commun";

// Refonte, bloc 6 : vert « Aucun problème », orange « Je préfère éviter », rouge « Rédhibitoire », chacun avec sa forme.
const TON: Record<ReponseLimite, Ton> = { ok: "bon", eviter: "attention", redhibitoire: "bloquant" };

// Une mini-carte : l'Europe (au centre) et trois autres régions, plus ou moins allumées.
function Dessin({ dessin }: { dessin: CarteLimite["dessin"] }) {
  const loin = dessin === "monde" ? "fill-violet" : dessin === "europe-plus" ? "fill-violet/45" : "fill-bord";
  return (
    <svg viewBox="0 0 84 56" aria-hidden="true" className="h-14 w-21 shrink-0 rounded-xl bg-violet-doux">
      <rect x="34" y="12" width="18" height="16" rx="4" className="fill-violet" />
      <rect x="8" y="14" width="18" height="20" rx="4" className={dessin === "monde" ? "fill-violet" : "fill-bord"} />
      <rect x="58" y="14" width="20" height="22" rx="4" className={loin} />
      <rect x="36" y="34" width="12" height="14" rx="4" className={loin} />
    </svg>
  );
}

// La distance (prompt 8, maquette 3) : une seule situation, « Vivre hors d'Europe », en trois grandes cartes illustrées.
// Chaque carte est une phrase à la première personne ; la réponse enregistrée reste la même qu'avant.
function CartesIllustrees({ element: el, situation, valeur, repondre, passer, libellePasser, titreId, etat }: PropsFormat<TTri> & { situation: string }) {
  const depart = valeur && typeof valeur === "object" && !Array.isArray(valeur) ? (valeur as Record<string, ReponseLimite>)[situation] : undefined;
  const [choix, setChoix] = useState<ReponseLimite | undefined>(depart);
  const carte = el.cartes!.find((c) => c.reponse === choix);
  return (
    <>
      <EnTete element={el} etat={etat} titreId={titreId} />
      <div className="mt-5 grid gap-2.5" role="group" aria-labelledby={titreId ?? "titre-ecran"}>
        {el.cartes!.map((c) => {
          const actif = choix === c.reponse;
          return (
            <button key={c.reponse} type="button" data-option aria-pressed={actif} onClick={() => setChoix(c.reponse)}
              className={`carte-reponse grid min-h-20 grid-cols-[5.25rem_minmax(0,1fr)] items-center gap-3 p-2.5 ${FOCUS}`}>
              <Dessin dessin={c.dessin} />
              <span className="min-w-0">
                <span className="block font-semibold leading-snug">{c.titre}</span>
                <span className={`block text-sm leading-snug ${actif ? "text-encre" : "text-encre-douce"}`}>{c.texte}</span>
                <span className={`ton-${TON[c.reponse]} mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ton-texte)]`}>
                  <Signe ton={TON[c.reponse]} className="h-4 w-4" />{LIBELLE_LIMITE[c.reponse]}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-sm text-encre-douce" aria-live="polite">
        {carte ? (carte.reponse === "ok" ? "Rien ne change : tous les pays restent dans la course." : carte.reponse === "eviter" ? "Les pays hors d’Europe deviennent un peu moins accessibles pour toi." : "Les pays hors d’Europe deviennent beaucoup moins accessibles. Ils restent dans ta liste.") : ""}
      </p>
      <Actions passer={passer} libellePasser={libellePasser}>
        <button type="button" disabled={!choix} onClick={() => choix && repondre({ [situation]: choix })} data-valider className={BOUTON_PLEIN}>
          {choix ? "Continuer" : "Choisis une carte"}
        </button>
      </Actions>
    </>
  );
}

// Des situations, chacune classée en « Aucun problème », « Je préfère éviter » ou « Rédhibitoire » (des boutons, sans glisser).
export default function TriLimites(props: PropsFormat<TTri>) {
  const situations = useMemo(() => situationsLimites(props.element, props.etat), [props.element, props.etat]);
  if (props.element.cartes && situations.length === 1) return <CartesIllustrees {...props} situation={situations[0].id} />;
  return <TriBoutons {...props} />;
}

// Le titre de l'écran suit ce qui est vraiment demandé : une situation (« Des étés à plus de 29 °C : ça te va ? »),
// ou plusieurs (« Le travail : ces situations te vont-elles ? »). Le thème est la partie du titre avant les deux-points.
function titreLimites(titre: string, situations: { texte: string }[]): string {
  if (situations.length === 1) return `${situations[0].texte}\u00a0: ça te va\u00a0?`;
  const theme = titre.split(/\s*:/)[0].trim();
  return `${theme}\u00a0: ces situations te vont-elles\u00a0?`;
}

function TriBoutons({ element: el, etat, valeur, repondre, passer, libellePasser, titreId }: PropsFormat<TTri>) {
  const situations = useMemo(() => situationsLimites(el, etat), [el, etat]);
  const [choix, setChoix] = useState<Record<string, ReponseLimite>>(valeur && typeof valeur === "object" && !Array.isArray(valeur) ? (valeur as Record<string, ReponseLimite>) : {});
  const restantes = situations.filter((s) => !choix[s.id]).length;
  return (
    <>
      <EnTete element={el} etat={etat} titreId={titreId} titre={titreLimites(el.titre, situations)} />
      <ul className="mt-5 grid gap-4">
        {situations.map((s) => (
          <li key={s.id} className="surface p-4 sm:p-5">
            {/* Une seule situation : elle est déjà le titre de l'écran, on ne la répète pas à l'œil (elle reste pour le lecteur d'écran). */}
            <p id={`${el.id}-${s.id}`} className={situations.length === 1 ? "sr-only" : "mb-3 text-xl leading-snug font-semibold"}>{s.texte}</p>
            <div className="grid gap-2 sm:grid-cols-3" role="group" aria-labelledby={`${el.id}-${s.id}`}>
              {REPONSES_LIMITE.map((r) => (
                <button key={r} type="button" aria-pressed={choix[s.id] === r} onClick={() => setChoix({ ...choix, [s.id]: r })}
                  className={`bouton-limite ton-${TON[r]} ${FOCUS}`}>
                  <Signe ton={TON[r]} className="h-5 w-5" />{LIBELLE_LIMITE[r]}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <Actions passer={passer} libellePasser={libellePasser}>
        <p className="sr-only" aria-live="polite">{restantes ? `Encore ${restantes} à classer.` : "Tout est classé."}</p>
        <button type="button" disabled={restantes > 0} onClick={() => repondre(Object.fromEntries(situations.map((s) => [s.id, choix[s.id]])))} data-valider className={BOUTON_PLEIN}>
          {restantes ? `Encore ${restantes} à classer` : "Continuer"}
        </button>
      </Actions>
    </>
  );
}
