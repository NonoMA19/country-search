"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import Emoji from "@/components/Emoji";
import type { Ambiances as TAmbiances } from "@/lib/donnees";
import { Actions, BOUTON_PLEIN, EnTete, FOCUS, Illustration, type PropsFormat } from "./commun";

// 4 cartes illustrées (images provisoires), 2 choix au plus. Au maximum, les autres cartes restent atteignables (aria-disabled) et disent pourquoi.
export default function Ambiances({ element: el, valeur, repondre, passer, libellePasser, titreId }: PropsFormat<TAmbiances>) {
  const [choisies, setChoisies] = useState<string[]>(Array.isArray(valeur) ? valeur : []);
  const plein = choisies.length >= el.max;
  const [refus, setRefus] = useState("");
  return (
    <>
      <EnTete element={el} titreId={titreId} />
      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4" role="group" aria-labelledby={titreId ?? "titre-ecran"}>
        {el.options.map((o) => {
          const actif = choisies.includes(o.id);
          return (
            <button key={o.id} type="button" data-option aria-pressed={actif} aria-disabled={(!actif && plein) || undefined} aria-labelledby={`${el.id}-${o.id}`} aria-describedby={`${el.id}-${o.id}-d`}
              onClick={() => {
                if (!actif && plein) { setRefus(`${el.max} au plus : retire une ambiance pour prendre « ${o.label} ».`); return; }
                setRefus("");
                setChoisies((c) => (actif ? c.filter((x) => x !== o.id) : [...c, o.id]));
              }}
              className={`carte-reponse gap-2 p-3 ${FOCUS}`}>
              {o.emoji
                ? <span aria-hidden="true" className="carte-visuel h-20 w-full rounded-xl"><Emoji nom={o.emoji} className="h-12 w-12" /></span>
                : <Illustration icone={o.icone} alt={`Image provisoire : ${o.label}`} />}
              <span id={`${el.id}-${o.id}`} className="block leading-snug font-semibold break-words hyphens-auto">{o.label}</span>
              <span id={`${el.id}-${o.id}-d`} className="carte-texte block text-sm leading-snug text-encre-douce">{o.phrase}</span>
              {actif && <Check aria-hidden="true" className="absolute top-2 right-2 h-5 w-5 text-violet" />}
            </button>
          );
        })}
      </div>
      <Actions passer={passer} libellePasser={libellePasser}>
        <p className="pb-1 text-center text-sm text-encre-douce lg:text-left" aria-live="polite">{refus || (plein ? `${el.max} choisies : c’est le maximum.` : `${choisies.length} sur ${el.max} au plus`)}</p>
        <button type="button" disabled={choisies.length === 0} onClick={() => repondre(choisies)} data-valider className={BOUTON_PLEIN}>Continuer</button>
      </Actions>
    </>
  );
}
