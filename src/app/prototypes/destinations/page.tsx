import type { Metadata } from "next";
import donnees from "../donnees.json";
import Grille, { type Destination } from "./Grille";

export const metadata: Metadata = { title: "C. Destinations" };

// Prototype C (brief 8.1, 16 et 20.7) : les 38 vrais pays de content/pays.json. Les indicateurs viennent du vrai moteur,
// pour un profil type (scripts/prototypes.ts) : sans profil, la carte n'en montrerait aucun.
export default function PageDestinations() {
  return <Grille destinations={donnees.destinations as Destination[]} profil={donnees.profil} genereLe={donnees.genereLe} />;
}
