"use client";

import Pastille from "@/components/Pastille";
import Signe from "@/components/Signe";
import { tuilesDossier } from "@/lib/apercu";
import { mesures, notes, preuveMesure } from "@/lib/donnees";
import { useLigne } from "@/lib/ligne";

// La culture au travail : cinq curseurs entre deux façons de faire, aucune n'est « la bonne ».
const AXES = [
  { mesure: "hierarchie", nom: "La hiérarchie", gauche: "Discrète", droite: "Marquée" },
  { mesure: "communication", nom: "Dire les choses", gauche: "Franchement", droite: "Avec des formes" },
  { mesure: "ponctualite", nom: "Les horaires", gauche: "Souples", droite: "Stricts" },
  { mesure: "decision", nom: "Qui décide", gauche: "Le chef", droite: "Le groupe" },
  { mesure: "pro-perso", nom: "Travail et vie privée", gauche: "Séparés", droite: "Mêlés" },
];

export default function StyleTravail({ paysId, nom }: { paysId: string; nom: string }) {
  const { etat, ligne } = useLigne(paysId);
  const tuiles = tuilesDossier(paysId, AXES.map((a) => a.mesure), etat, ligne);
  const connus = AXES.filter((a) => tuiles.some((t) => t.mesure === a.mesure));
  const manque = AXES.filter((a) => !connus.includes(a));
  if (!connus.length) return <p className="mt-2 text-sm text-encre-douce">À vérifier : pas encore de source fiable pour ce pays.</p>;
  return (
    <>
      <ul className="mt-3 grid gap-2.5 md:grid-cols-2 lg:grid-cols-3">
        {connus.map((a) => {
          const t = tuiles.find((x) => x.mesure === a.mesure)!;
          const note = notes[paysId][a.mesure].note as number;
          return (
            <li key={a.mesure} className="rounded-2xl border border-bord bg-blanc p-3.5">
              <div className="flex min-h-7 items-start justify-between gap-2">
                <p className="pt-1 text-xs leading-tight font-semibold text-encre-douce">{a.nom}</p>
                <Pastille compacte preuve={t.preuve} pays={nom} contexte={mesures[a.mesure].nom} />
              </div>
              <p className="text-lg leading-tight font-bold">{t.mot}</p>
              <div aria-hidden="true" className="relative mx-2 mt-4 h-1.5 rounded-full bg-encre/10">
                <span className="absolute top-1/2 h-4.5 w-4.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-blanc bg-corail-fonce shadow-douce" style={{ left: `${(note - 1) * 25}%` }} />
              </div>
              <p aria-hidden="true" className="mt-3 flex justify-between gap-2 text-xs text-encre-douce"><span>{a.gauche}</span><span>{a.droite}</span></p>
              {t.prefere && <p className="mt-2 flex items-start gap-1.5 text-sm leading-snug"><Signe ton="attention" className="mt-0.5 h-4 w-4 text-attention" /><span className="min-w-0">{t.prefere}.</span></p>}
            </li>
          );
        })}
      </ul>
      {manque.length > 0 && (
        <p className="mt-3 text-sm text-encre-douce">
          À vérifier : {manque.map((a) => <span key={a.mesure} className="mr-3 inline-flex items-center gap-1.5">{a.nom.toLowerCase()}<Pastille compacte preuve={preuveMesure(paysId, a.mesure)} pays={nom} contexte={mesures[a.mesure].nom} /></span>)}
        </p>
      )}
      <p className="mt-3 text-sm text-encre-douce">Des tendances, pas des règles : ton entreprise peut être très différente.</p>
    </>
  );
}
