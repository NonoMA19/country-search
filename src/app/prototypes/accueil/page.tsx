import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lock, ShieldCheck } from "lucide-react";
import Logo from "@/components/Logo";
import Illustration from "../_composants/Image";

export const metadata: Metadata = { title: "A. Accueil" };

// Prototype A (brief 6.3, 6.4 et 16) : un outil d'abord. Titre, phrase et bouton à gauche ; trois étapes illustrées à droite.
// Pas de liste de pays. Les trois images ne sont pas encore produites : emplacements nommés (20.5).
// Un fond pâle par étape (intensité intermédiaire, la seule gardée).
const FONDS = ["var(--violet-doux)", "var(--menthe-doux)", "var(--corail-doux)"];
const ETAPES = [
  { image: "scenes/accueil-profil", titre: "Comprendre ton profil", texte: "Des questions visuelles sur ton travail, ta vie, tes limites. Pas de bonne réponse.", alt: "comprendre ton profil" },
  { image: "scenes/accueil-destinations", titre: "Découvrir tes destinations", texte: "Ton top 3 parmi 38 pays, avec deux mesures : il te ressemble, il t’est accessible.", alt: "découvrir tes destinations" },
  { image: "scenes/accueil-depart", titre: "Préparer ton départ", texte: "Ta porte d’entrée (Europe, PVT, VIE, visa), ses conditions et les liens officiels datés.", alt: "préparer ton départ" },
];

function Bouton() {
  return (
    <div>
      <Link href="/quiz" className="btn-principal w-full sm:w-auto lg:min-w-72">
        Trouver mon pays <ArrowRight aria-hidden="true" className="h-5 w-5" />
      </Link>
      <p className="t-second mt-3 flex items-center gap-1.5">
        <Lock aria-hidden="true" className="h-4 w-4 shrink-0" /> Environ 8 minutes, sans compte. Tes réponses restent dans ton navigateur.
      </p>
    </div>
  );
}

export default function Accueil() {
  return (
    <div className="anim-ecran">
      <header>
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-3 lg:px-8 lg:py-5">
          <Logo href="/prototypes" nom="Orizo, retour aux prototypes" />
          <nav aria-label="Navigation principale">
            <Link href="/methode" className="t-label inline-flex min-h-11 items-center rounded-xl px-3 hover:bg-(--violet-doux)">Comment on calcule</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1240px] px-5 pb-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:pt-10 lg:pb-20">
        {/* Gauche : promesse et action. Le bouton vient juste sous le paragraphe, sur téléphone comme sur ordinateur. */}
        <section aria-labelledby="titre" className="pt-4 lg:col-span-5 lg:pt-0">
          <div>
            <p className="t-label text-(--violet)">Gratuit · open source · sans compte</p>
            <h1 id="titre" className="t-h1 mt-3 lg:text-[3.25rem] lg:leading-[1.05]">
              Trouve le pays où partir <span className="mot-cle">travailler</span>.
            </h1>
            <p className="mt-4 max-w-[34rem] text-lg leading-relaxed">
              Orizo classe 38 pays selon ce qui compte pour toi, puis te dit s’ils te sont vraiment accessibles : visa, âge, budget, langue.
            </p>
            <div className="mt-6 lg:mt-8"><Bouton /></div>
          </div>
          <div className="hidden lg:block">
            <ul className="t-second mt-10 space-y-2 border-t border-(--bord) pt-5">
              <li className="flex gap-2"><ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 translate-y-0.5 text-(--succes)" /> Chaque score est expliqué. Chaque information a sa source et sa date.</li>
              <li className="flex gap-2"><ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 translate-y-0.5 text-(--succes)" /> Visas et impôts : ce n’est pas un conseil juridique.</li>
            </ul>
          </div>
        </section>

        {/* Droite : le parcours en trois étapes. Téléphone : cartes en ligne (image à gauche) ; ordinateur : trois colonnes. */}
        <section aria-labelledby="titre-etapes" className="mt-10 lg:col-span-7 lg:mt-0">
          <h2 id="titre-etapes" className="t-h3">Comment ça marche</h2>
          <ol className="mt-4 grid gap-3 lg:mt-5 lg:grid-cols-3 lg:gap-4">
            {ETAPES.map((e, i) => (
              <li key={e.image} className="surface overflow-hidden" style={{ background: FONDS[i] }}>
                <div className="flex gap-4 p-3 lg:flex-col lg:gap-0 lg:p-0">
                  <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl bg-(--canvas) lg:w-full lg:rounded-none">
                    <Illustration nom={e.image} alt={e.alt} sizes="(min-width: 1024px) 260px, 112px" />
                  </div>
                  <div className="min-w-0 self-center lg:p-5">
                    <p className="flex items-center gap-2">
                      <span aria-hidden="true" className="t-chiffre inline-flex h-7 w-7 items-center justify-center rounded-full border border-(--encre) bg-(--blanc) text-sm">{i + 1}</span>
                      <span className="sr-only">Étape {i + 1} : </span>
                      <span className="text-[1.0625rem] leading-snug font-bold">{e.titre}</span>
                    </p>
                    <p className="t-corps mt-1.5 text-[0.9375rem] leading-snug lg:mt-2">{e.texte}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <ul className="t-second mt-6 space-y-2 lg:hidden">
            <li className="flex gap-2"><ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 translate-y-0.5 text-(--succes)" /> Chaque score est expliqué. Chaque information a sa source et sa date.</li>
            <li className="flex gap-2"><ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 translate-y-0.5 text-(--succes)" /> Visas et impôts : ce n’est pas un conseil juridique.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
