import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";

export const metadata: Metadata = { title: "Prototypes de direction artistique" };

const PROTOTYPES = [
  ["accueil", "A. L’entrée Orizo", "Titre et bouton à gauche, trois étapes illustrées à droite. Aucune liste de pays."],
  ["question", "B. Une question illustrée", "« Ton décor au quotidien », ses 4 options et les cartes de réponse avec tous leurs états."],
  ["destinations", "C. Les destinations", "Les 38 pays en grille, un indicateur par carte, les deux mesures dans l’aperçu."],
  ["resultat", "Aperçu du résultat", "Le Japon pour un profil type, avec les vraies données du dépôt."],
  ["visa", "Aperçu de la fiche visa", "Les voies d’entrée au Japon : PVT, visa de travail, VIE."],
  ["systeme", "Le système visuel", "Palette et contrastes, styles de texte, composants et leurs états, illustrations, grilles, animations."],
] as const;

export default function Index() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-10 lg:py-16">
      <Logo href="/prototypes" nom="Orizo, retour aux prototypes" />
      <h1 className="t-h1 mt-8">Prototypes de direction artistique</h1>
      <p className="t-corps mt-3 max-w-prose">
        Étapes 3 et 4 du brief (<code>docs/DA.md</code>, sections 16 et 21). Pages isolées, non indexées, sans lien depuis le site.
        Une seule intensité de couleur (l’intermédiaire) et un seul thème (clair), décidés le 29 novembre.
      </p>
      <ul className="mt-8 grid gap-3">
        {PROTOTYPES.map(([id, titre, texte]) => (
          <li key={id}>
            <Link href={`/prototypes/${id}`} className="surface block p-5 transition-colors hover:border-(--violet)">
              <span className="t-h3 block">{titre}</span>
              <span className="t-second mt-1 block">{texte}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
