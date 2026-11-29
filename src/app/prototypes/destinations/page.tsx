import type { Metadata } from "next";
import { visaSimple } from "@/lib/moteur";
import { pays } from "@/lib/pays";
import Grille, { type Destination } from "./Grille";

export const metadata: Metadata = { title: "C. Destinations" };

// Prototype C (brief 8.1 et 21) : les 38 vrais pays de content/pays.json.
// Sans quiz : la ville et la porte d'entrée, sans aucun pourcentage. La porte vient du vrai moteur (visaSimple),
// lue sans profil : ce qui vaut pour tout passeport français, sans condition d'âge ni de budget.
export default function PageDestinations() {
  const destinations: Destination[] = pays.map((p) => ({ id: p.id, nom: p.nom, ville: p.ville, famille: p.famille, porte: visaSimple(p, {}) }));
  return <Grille destinations={destinations} />;
}
