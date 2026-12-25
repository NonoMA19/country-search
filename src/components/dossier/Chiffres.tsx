"use client";

import Pastille from "@/components/Pastille";
import TuileChiffre from "@/components/resultat/Tuiles";
import { DOSSIER, tuilesDossier } from "@/lib/apercu";
import { mesures, preuveMesure } from "@/lib/donnees";
import { useLigne } from "@/lib/ligne";

// Les chiffres d'un onglet. DOSSIER.enMots : les mesures qui se disent avec une phrase (la langue, la santé), sur deux places.
// Les mesures sans donnée sûre sont citées à la fin, avec leur raison derrière le ⓘ : jamais cachées, jamais en gros.
export default function Chiffres({ paysId, nom, liste }: { paysId: string; nom: string; liste: string[] }) {
  const { etat, ligne } = useLigne(paysId);
  const tuiles = tuilesDossier(paysId, liste, etat, ligne);
  const manque = liste.filter((m) => !tuiles.some((t) => t.mesure === m));
  // Au téléphone (deux colonnes), un nombre impair de petites tuiles laisserait un trou : la dernière prend la ligne.
  const petites = tuiles.filter((t) => !DOSSIER.enMots.includes(t.mesure));
  const seule = petites.length % 2 ? petites[petites.length - 1] : null;
  return (
    <>
      <ul className="mt-3 grid grid-cols-2 gap-2.5 max-[340px]:grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
        {tuiles.map((t) => <TuileChiffre key={t.mesure} t={t} pays={nom} petite dossier texte={DOSSIER.enMots.includes(t.mesure)} large={t === seule} />)}
      </ul>
      {manque.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-encre-douce">
          <span>À vérifier :</span>
          {manque.map((m) => (
            <span key={m} className="inline-flex items-center gap-1.5">{mesures[m].court ?? mesures[m].nom}<Pastille compacte preuve={preuveMesure(paysId, m)} pays={nom} contexte={mesures[m].court ?? mesures[m].nom} /></span>
          ))}
        </div>
      )}
    </>
  );
}
