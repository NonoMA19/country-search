import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import BoutonCommencer from "@/components/BoutonCommencer";
import FondCarte from "@/components/FondCarte";
import { Logotype } from "@/components/Logo";
import Definition from "@/components/Definition";
import PiedDePage from "@/components/PiedDePage";
import { europe } from "@/lib/donnees";
import { FAMILLES, NOM_FAMILLE, pays, paysParFamille } from "@/lib/pays";

export const metadata: Metadata = {
  title: "Orizo : choisis le pays où partir travailler",
  description:
    `Un quiz gratuit, sans compte, pour classer ${pays.length} pays selon ce qui compte pour toi. Chaque score est expliqué, chaque information a sa source.`,
};

// Refonte, bloc 9 : le logotype en très grand, centré, avec une courte description, sur un fond violet doux et la carte du
// monde en pointillés ; le bouton suit l'état enregistré (BoutonCommencer : Trouver mon pays, ou Reprendre et Recommencer).
// Les 38 pays et leurs 3 familles passent sous le haut de page, repliés sous « Voir les 38 pays ».
export default function Accueil() {
  return (
    <main className="w-full flex-1">
      <section aria-labelledby="titre-accueil" className="relative isolate overflow-hidden px-5 pt-16 pb-14 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
        <FondCarte />
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <h1 id="titre-accueil" className="pb-[0.15em]">
            <Logotype className="text-7xl sm:text-8xl lg:text-9xl" barre="-bottom-[0.08em]" />
            <span className="sr-only">Orizo</span>
          </h1>
          <p className="mt-6 text-xl leading-snug font-semibold sm:text-2xl">Trouve le pays où partir travailler, parmi {pays.length}{"\u00a0"}pays.</p>
          <p className="mt-2 text-lg leading-snug">Tu obtiens ton <strong>top 3</strong> et ta porte d’entrée : Europe sans visa, <Definition cle="pvt" /> ou visa de travail.</p>
          <div className="mt-8 flex w-full flex-col items-center">
            <BoutonCommencer centre />
          </div>
          <p className="mt-4 text-sm text-encre-douce">
            Environ 8 minutes, sans compte. <Link href="/methode" className="text-violet underline">Comment on calcule</Link>
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-2xl px-5 pb-10 lg:max-w-4xl lg:px-8">
        <details className="group rounded-carte-grande border border-bord bg-blanc">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-3 px-5 font-semibold sm:px-8">
            <span>Voir les {pays.length} pays</span>
            <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <section className="px-5 pb-6 sm:px-8 sm:pb-8" aria-labelledby="titre-pays">
            <h2 id="titre-pays" className="text-xl font-semibold">
              {pays.length} pays, 3 familles
            </h2>

            {FAMILLES.map((famille) => (
              <div key={famille} className="mt-6">
                <h3 className="text-sm font-semibold tracking-wide text-encre-douce uppercase">
                  {NOM_FAMILLE[famille]}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {paysParFamille(famille).map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/pays/${p.id}`}
                        className="inline-flex min-h-11 items-center rounded-full border border-bord bg-blanc px-4 text-sm hover:border-violet"
                      >
                        {p.nom}
                        {p.ficheComplete && (
                          <span className="ml-1 text-violet">
                            <span aria-hidden="true">★</span>
                            <span className="sr-only"> (fiche détaillée à venir en priorité)</span>
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
                {famille === "Europe sans visa" && <p className="mt-2 text-sm text-encre-douce">{europe.court}</p>}
              </div>
            ))}
            <p className="mt-4 text-sm text-encre-douce">
              ★ = fiche détaillée à venir en priorité. Pour l’instant, chaque page
              pays réunit les données vérifiées et les liens officiels.
            </p>
          </section>
        </details>

        <p className="mt-6 text-encre-douce">
          Chaque score est expliqué, chaque information a sa source et sa date de vérification.
        </p>
        <PiedDePage liens={[{ href: "/methode", texte: "Comment on calcule" }]} />
        <p className="mt-2 text-sm text-encre-douce">
          Projet gratuit, sans publicité, en construction. Son code est ouvert
          (open source) : tout le monde peut le lire et le réutiliser.
        </p>
      </div>
    </main>
  );
}
