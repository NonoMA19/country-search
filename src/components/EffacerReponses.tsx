"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { effacerTout } from "@/lib/memoire";

// « Effacer mes réponses » : tout ce que le site garde dans ton navigateur disparaît (réponses, résultat, scènes vues).
// Deux temps pour éviter un toucher par erreur : le bouton, puis « Oui, tout effacer ». « apres » : ce qu'on fait ensuite.
export default function EffacerReponses({ apres, className = "" }: { apres?: () => void; className?: string }) {
  const [confirmer, setConfirmer] = useState(false);
  const [fait, setFait] = useState(false);
  if (fait) return <p role="status" className={`text-sm font-semibold text-succes ${className}`}>Tes réponses sont effacées de ce navigateur.</p>;
  if (!confirmer) {
    return (
      <button type="button" onClick={() => setConfirmer(true)} className={`btn-discret -ml-4 ${className}`}>
        <Trash2 aria-hidden="true" className="h-4 w-4" /> Effacer mes réponses
      </button>
    );
  }
  return (
    <div role="group" aria-labelledby="effacer-question" className={`surface p-4 ${className}`}>
      <p id="effacer-question" className="font-semibold">Effacer toutes tes réponses de ce navigateur ?</p>
      <p className="t-second mt-1">Ton portrait et ton résultat disparaissent aussi. On ne peut pas revenir en arrière.</p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        {/* Le focus va sur « Annuler » : le choix le plus prudent. */}
        <button type="button" autoFocus onClick={() => setConfirmer(false)} className="btn-secondaire min-h-11 px-4">Annuler</button>
        <button type="button" onClick={() => { effacerTout(); setFait(true); apres?.(); }} className="btn-secondaire min-h-11 border-erreur px-4 text-erreur hover:border-erreur hover:bg-erreur-doux">
          <Trash2 aria-hidden="true" className="h-4 w-4" /> Oui, tout effacer
        </button>
      </div>
    </div>
  );
}
