"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { DoorOpen, Info, X } from "lucide-react";
import Illustration from "../_composants/Image";
import Logo from "../_composants/Logo";

export type Destination = {
  id: string; nom: string; ville: string; famille: string; zone: string;
  ressemble: number | null; acces: number; score: number | null; libelleAcces: string; rang: number | null; ecart: string | null;
};

const FAMILLES = ["Europe sans visa", "PVT", "Visa de travail"] as const;
const COURT: Record<string, string> = { "Europe sans visa": "Europe sans visa", PVT: "PVT", "Visa de travail": "Visa de travail" };
const dateFr = (iso: string) => new Date(iso + "T12:00:00Z").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// Réorganisation (section 12 : 250 à 350 ms) avec les transitions de vue du navigateur, sauf « moins de mouvement ».
function enDouceur(maj: () => void) {
  const doc = document as Document & { startViewTransition?: (f: () => void) => unknown };
  if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return maj();
  doc.startViewTransition(() => flushSync(maj));
}

function Mesure({ nom, valeur, classe, detail }: { nom: string; valeur: number | null; classe?: string; detail?: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <p className="font-semibold">{nom}</p>
        <p className="t-chiffre text-2xl">{valeur === null ? "—" : `${valeur} %`}</p>
      </div>
      <div className={`jauge mt-2 ${classe ?? ""}`} aria-hidden="true"><span className="anim-jauge" style={{ width: `${valeur ?? 0}%` }} /></div>
      {detail && <p className="t-second mt-1.5">{detail}</p>}
    </div>
  );
}

export default function Grille({ destinations, profil, genereLe }: { destinations: Destination[]; profil: string; genereLe: string }) {
  const [famille, setFamille] = useState<string>("toutes");
  const [tri, setTri] = useState<"classement" | "nom">("classement");
  const [ouvert, setOuvert] = useState<Destination | null>(null);
  const dialogue = useRef<HTMLDialogElement>(null);
  const declencheur = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const d = dialogue.current;
    if (!d) return;
    if (ouvert && !d.open) d.showModal();
    if (!ouvert && d.open) d.close();
  }, [ouvert]);

  const liste = destinations
    .filter((d) => famille === "toutes" || d.famille === famille)
    .sort((a, b) => (tri === "nom" ? a.nom.localeCompare(b.nom, "fr") : (a.rang ?? 99) - (b.rang ?? 99)));

  const ouvrir = (d: Destination, e: React.MouseEvent<HTMLElement>) => { declencheur.current = e.currentTarget; setOuvert(d); };
  const fermer = () => { setOuvert(null); declencheur.current?.focus(); };

  return (
    <div className="anim-ecran">
      <header className="entete border-b border-(--bord) bg-(--blanc)">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-2 lg:px-8 lg:py-3">
          <Logo />
          <nav aria-label="Navigation principale" className="hidden gap-1 lg:flex">
            <Link href="/prototypes/accueil" className="t-label inline-flex min-h-11 items-center rounded-xl px-3 hover:bg-(--violet-doux)">Accueil</Link>
            <Link href="/prototypes/destinations" aria-current="page" className="t-label inline-flex min-h-11 items-center rounded-xl px-3 underline decoration-(--violet) decoration-2 underline-offset-8">Explorer</Link>
            <Link href="/prototypes/resultat" className="t-label inline-flex min-h-11 items-center rounded-xl px-3 hover:bg-(--violet-doux)">Mon résultat</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1240px] px-5 pt-6 pb-16 lg:px-8 lg:pt-10">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-8">
          <div>
            <h1 className="t-h1">Explorer les destinations</h1>
            <p className="mt-2 max-w-2xl text-lg">38 pays où partir travailler, selon la façon d’y entrer.</p>
          </div>
          <p className="t-second mt-3 flex max-w-md gap-2 rounded-xl border border-dashed border-(--bord) bg-(--blanc) p-3 lg:mt-0">
            <Info aria-hidden="true" className="h-4 w-4 shrink-0 translate-y-0.5" />
            <span>Exemple : « Il te ressemble » est calculé par le moteur pour le profil type « {profil.split(" : ")[0]} » (le {dateFr(genereLe)}). Ce n’est pas ton résultat.</span>
          </p>
        </div>

        {/* Filtres : de vrais critères documentés (la porte d'entrée), puis le tri. */}
        <div className="mt-6 flex flex-col gap-3 lg:mt-8 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filtrer par porte d’entrée" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:px-0">
            {(["toutes", ...FAMILLES] as const).map((f) => {
              const n = f === "toutes" ? destinations.length : destinations.filter((d) => d.famille === f).length;
              const actif = famille === f;
              return (
                <button key={f} type="button" aria-pressed={actif} onClick={() => enDouceur(() => setFamille(f))}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-4 text-[0.9375rem] font-semibold transition-colors duration-150 ${actif ? "border-(--encre) bg-(--encre) text-(--blanc)" : "border-(--bord) bg-(--blanc) hover:border-(--violet)"}`}>
                  {f === "toutes" ? "Toutes" : COURT[f]} <span className="t-chiffre font-normal opacity-80">{n}</span>
                </button>
              );
            })}
          </div>
          <label className="t-second flex items-center gap-2">
            Trier par
            <select value={tri} onChange={(e) => { const v = e.target.value as "classement" | "nom"; enDouceur(() => setTri(v)); }}
              className="min-h-11 rounded-xl border border-(--bord) bg-(--blanc) px-3 font-semibold text-(--encre)">
              <option value="classement">Classement du profil</option>
              <option value="nom">Ordre alphabétique</option>
            </select>
          </label>
        </div>

        <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-3 lg:mt-6 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-8">
          {liste.map((d) => (
            <li key={d.id} style={{ viewTransitionName: `carte-${d.id}` }}>
              <button type="button" onClick={(e) => ouvrir(d, e)} className="group block w-full rounded-2xl text-left" aria-haspopup="dialog">
                <span className="relative block aspect-[3/2] overflow-hidden rounded-[14px] bg-(--canvas) lg:rounded-2xl">
                  <span className="absolute inset-0 transition-transform duration-200 ease-out group-hover:scale-[1.03]">
                    <Illustration nom={`pays/${d.id}`} alt={`${d.nom}, ${d.ville}`} sizes="(min-width: 1024px) 290px, (min-width: 768px) 30vw, 45vw" />
                  </span>
                </span>
                <span className="mt-2.5 block text-[1.0625rem] leading-tight font-bold lg:text-lg">{d.nom}</span>
                <span className="t-second block">{d.ville} · {COURT[d.famille]}</span>
                {/* Un seul indicateur sur la carte (20.7, point 4) ; sur ordinateur, l'accès en mots s'ajoute. */}
                <span className="mt-1 block text-[0.9375rem]">
                  {d.ressemble === null ? <span className="t-second">Données insuffisantes</span> : <>Il te ressemble <span className="t-chiffre">{d.ressemble}{" "}%</span></>}
                </span>
                <span className="t-second mt-0.5 hidden items-center gap-1 lg:flex"><DoorOpen aria-hidden="true" className="h-4 w-4" /> {d.libelleAcces}</span>
              </button>
            </li>
          ))}
        </ul>
      </main>

      {/* Aperçu de fiche : panneau à droite sur ordinateur, feuille du bas sur téléphone. Échap ferme (dialogue natif). */}
      <dialog ref={dialogue} onClose={fermer} aria-labelledby="apercu-titre"
        className="apercu m-0 mt-auto max-h-[92vh] w-full max-w-none overflow-y-auto rounded-t-3xl bg-(--blanc) p-0 text-(--encre) backdrop:bg-[rgb(42_35_80/0.45)] lg:mt-0 lg:ml-auto lg:h-full lg:max-h-none lg:w-[440px] lg:rounded-none lg:rounded-l-3xl">
        {ouvert && (
          <div className="anim-apercu">
            <div className="relative aspect-[3/2] overflow-hidden bg-(--canvas)">
              <Illustration nom={`pays/${ouvert.id}`} alt={`${ouvert.nom}, ${ouvert.ville}`} sizes="440px" />
              <button type="button" onClick={() => setOuvert(null)} className="absolute top-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-(--blanc) shadow" aria-label="Fermer l’aperçu">
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
            <div className="p-5 lg:p-6">
              <h2 id="apercu-titre" className="t-h2">{ouvert.nom}</h2>
              <p className="t-second mt-1">{ouvert.ville} · {ouvert.famille}{ouvert.rang ? ` · n° ${ouvert.rang} du profil exemple` : ""}</p>
              <div className="mt-5 space-y-5">
                <Mesure nom="Il te ressemble" valeur={ouvert.ressemble} detail="Tes goûts face aux données du pays." />
                <Mesure nom="Il t’est accessible" valeur={ouvert.acces} classe="jauge-acces" detail={`${ouvert.libelleAcces}. Porte d’entrée, budget, âge, langue.`} />
              </div>
              <p className="t-second mt-5 rounded-xl bg-(--canvas) p-3">Deux mesures séparées : un pays peut te ressembler sans t’être facilement accessible.</p>
              <div className="mt-6 flex flex-col gap-2">
                {ouvert.id === "japon"
                  ? <Link href="/prototypes/resultat" className="btn-principal">Voir la fiche</Link>
                  : <span className="btn-secondaire" aria-disabled="true">Fiche à venir dans le prototype</span>}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
