import type { Metadata } from "next";
import Link from "next/link";
import Logo from "./_composants/Logo";

export const metadata: Metadata = { title: "Prototypes de direction artistique" };

const PROTOTYPES = [
  ["accueil", "A. L’entrée Orizo", "Titre et bouton à gauche, trois étapes illustrées à droite. Aucune liste de pays."],
  ["question", "B. Une question illustrée", "« Ton décor au quotidien », ses 4 options et les cartes de réponse avec tous leurs états."],
  ["destinations", "C. Les destinations", "Les 38 pays en grille, un indicateur par carte, les deux mesures dans l’aperçu."],
  ["resultat", "Aperçu du résultat", "Le Japon pour un profil type, avec les vraies données du dépôt."],
  ["visa", "Aperçu de la fiche visa", "Les voies d’entrée au Japon : PVT, visa de travail, VIE."],
] as const;

export default function Index() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-10 lg:py-16">
      <Logo />
      <h1 className="t-h1 mt-8">Prototypes de direction artistique</h1>
      <p className="t-corps mt-3 max-w-prose">
        Étape 3 du brief (<code>docs/DA.md</code>, section 16). Pages isolées, non indexées, sans lien depuis le site.
        Chacune existe en trois intensités de couleur, avec la même structure : utilise le bandeau du haut ou <code>?intensite=1</code>, <code>2</code> ou <code>3</code>.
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
