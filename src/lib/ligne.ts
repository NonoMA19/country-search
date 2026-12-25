"use client";

import { useSession } from "./memoire";
import { calculer, type Etat, type Ligne } from "./moteur";
import { questionnaireFini } from "./parcours";

// Le classement de ce quiz, calculé une seule fois même si dix blocs de la page le demandent.
const vus = new WeakMap<Etat, Ligne[]>();
const lignesDe = (etat: Etat) => {
  const deja = vus.get(etat);
  if (deja) return deja;
  const lignes = calculer(etat);
  vus.set(etat, lignes);
  return lignes;
};

// Tes réponses et la ligne d'un pays dans ton classement. « ligne » reste null tant que le quiz n'est pas fini.
export function useLigne(paysId: string): { etat: Etat | null; ligne: Ligne | null } {
  const session = useSession();
  const etat = session?.etat ?? null;
  const ligne = etat && questionnaireFini(etat) ? (lignesDe(etat).find((l) => l.pays.id === paysId) ?? null) : null;
  return { etat, ligne };
}
