"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { CircleAlert, CircleCheck, DoorOpen, ExternalLink, X } from "lucide-react";
import { useSession } from "@/lib/memoire";
import { calculer, LIBELLE_ACCES, type VisaSimple } from "@/lib/moteur";
import { questionnaireFini } from "@/lib/parcours";
import Illustration from "../_composants/Image";
import Logo from "@/components/Logo";

export type Destination = { id: string; nom: string; ville: string; famille: string; porte: VisaSimple | null };
type Mesures = { ressemble: number | null; acces: number; libelleAcces: string; obstacles: string[]; rang: number | null };

const FAMILLES = ["Europe sans visa", "PVT", "Visa de travail"] as const;

// Réorganisation (section 12 : 250 à 350 ms) avec les transitions de vue du navigateur, sauf « moins de mouvement ».
function enDouceur(maj: () => void) {
  const doc = document as Document & { startViewTransition?: (f: () => void) => unknown };
  if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return maj();
  doc.startViewTransition(() => flushSync(maj));
}

function Jauge({ nom, valeur, classe, detail }: { nom: string; valeur: number | null; classe?: string; detail?: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <p className="font-semibold">{nom}</p>
        <p className="t-chiffre text-2xl">{valeur === null ? "—" : `${valeur} %`}</p>
      </div>
      <div className={`jauge mt-2 ${classe ?? ""}`} aria-hidden="true"><span className="anim-jauge" style={{ width: `${valeur ?? 0}%` }} /></div>
      {detail}
    </div>
  );
}

export default function Grille({ destinations }: { destinations: Destination[] }) {
  const session = useSession();
  // Avec quiz : les mesures viennent du vrai moteur, à partir des réponses gardées dans ce navigateur (rien n'est envoyé).
  const mesures = useMemo(() => {
    if (!session || !questionnaireFini(session.etat)) return null;
    const lignes = calculer(session.etat);
    const classables = lignes.filter((l) => !l.ecart && !l.peuDeDonnees);
    return new Map<string, Mesures>(lignes.map((l) => {
      const i = classables.indexOf(l);
      return [l.pays.id, { ressemble: l.sansDonnees ? null : Math.round(l.ressemble), acces: l.acces, libelleAcces: LIBELLE_ACCES(l.acces), obstacles: l.obstacles.map((o) => o.texte), rang: i < 0 ? null : i + 1 }];
    }));
  }, [session]);
  const avecQuiz = mesures !== null;

  const [famille, setFamille] = useState<string>("toutes");
  const [triChoisi, setTri] = useState<"nom" | "classement">("nom");
  const tri = avecQuiz ? triChoisi : "nom"; // « Ton classement » n'existe que si le quiz est fait.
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
    .sort((a, b) => (tri === "nom" ? a.nom.localeCompare(b.nom, "fr") : (mesures?.get(a.id)?.rang ?? 99) - (mesures?.get(b.id)?.rang ?? 99)));

  const ouvrir = (d: Destination, e: React.MouseEvent<HTMLElement>) => { declencheur.current = e.currentTarget; setOuvert(d); };
  const fermer = () => { setOuvert(null); declencheur.current?.focus(); };
  const m = ouvert ? mesures?.get(ouvert.id) : undefined;

  return (
    <div className="anim-ecran">
      <header className="border-b border-(--bord) bg-(--blanc)">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-2 lg:px-8 lg:py-3">
          <Logo href="/prototypes" nom="Orizo, retour aux prototypes" />
          <nav aria-label="Navigation principale" className="hidden gap-1 lg:flex">
            <Link href="/prototypes/accueil" className="t-label inline-flex min-h-11 items-center rounded-xl px-3 hover:bg-(--violet-doux)">Accueil</Link>
            <Link href="/prototypes/destinations" aria-current="page" className="t-label inline-flex min-h-11 items-center rounded-xl px-3 underline decoration-(--violet) decoration-2 underline-offset-8">Explorer</Link>
            <Link href="/quiz" className="t-label inline-flex min-h-11 items-center rounded-xl px-3 hover:bg-(--violet-doux)">Faire le quiz</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1240px] px-5 pt-6 pb-16 lg:px-8 lg:pt-10">
        <h1 className="t-h1">Explorer les destinations</h1>
        <p className="mt-2 max-w-2xl text-lg">
          38 pays où partir travailler, selon la façon d’y entrer.
          {!avecQuiz && <> <Link href="/quiz" className="lien">Fais le quiz</Link> pour voir lesquels te ressemblent.</>}
        </p>

        {/* Filtres : un vrai critère documenté (la porte d'entrée), puis le tri. */}
        <div className="mt-6 flex flex-col gap-3 lg:mt-8 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filtrer par porte d’entrée" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:px-0">
            {(["toutes", ...FAMILLES] as const).map((f) => {
              const n = f === "toutes" ? destinations.length : destinations.filter((d) => d.famille === f).length;
              const actif = famille === f;
              return (
                <button key={f} type="button" aria-pressed={actif} onClick={() => enDouceur(() => setFamille(f))}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-4 text-[0.9375rem] font-semibold transition-colors duration-150 ${actif ? "border-(--encre) bg-(--encre) text-(--blanc)" : "border-(--bord) bg-(--blanc) hover:border-(--violet)"}`}>
                  {f === "toutes" ? "Toutes" : f} <span className="t-chiffre font-normal opacity-80">{n}</span>
                </button>
              );
            })}
          </div>
          <label className="t-second flex items-center gap-2">
            Trier par
            <select value={tri} onChange={(e) => { const v = e.target.value as "nom" | "classement"; enDouceur(() => setTri(v)); }}
              className="min-h-11 rounded-xl border border-(--bord-champ) bg-(--blanc) px-3 font-semibold text-(--encre)">
              <option value="nom">Ordre alphabétique</option>
              {avecQuiz && <option value="classement">Ton classement</option>}
            </select>
          </label>
        </div>

        <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-3 lg:mt-6 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-8">
          {liste.map((d) => {
            const r = mesures?.get(d.id)?.ressemble;
            return (
              <li key={d.id} style={{ viewTransitionName: `carte-${d.id}` }}>
                <button type="button" onClick={(e) => ouvrir(d, e)} className="group block w-full rounded-2xl text-left" aria-haspopup="dialog">
                  <span className="relative block aspect-[3/2] overflow-hidden rounded-[14px] bg-(--canvas) lg:rounded-2xl">
                    <span className="absolute inset-0 transition-transform duration-200 ease-out group-hover:scale-[1.03]">
                      <Illustration nom={`pays/${d.id}`} alt={`${d.nom}, ${d.ville}`} sizes="(min-width: 1024px) 290px, (min-width: 768px) 30vw, 45vw" />
                    </span>
                  </span>
                  <span className="mt-2.5 block text-[1.0625rem] leading-tight font-bold lg:text-lg">{d.nom}</span>
                  {/* Sans quiz : la ville et la porte d'entrée. Avec quiz : en plus, « Il te ressemble » seulement (décision 2). */}
                  <span className="t-second block">{d.ville} · {d.famille}</span>
                  {avecQuiz && (
                    <span className="mt-1 block text-[0.9375rem]">
                      {r === null || r === undefined ? <span className="t-second">Données insuffisantes</span> : <>Il te ressemble <span className="t-chiffre">{r}{" "}%</span></>}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </main>

      {/* Aperçu de fiche : panneau à droite sur ordinateur, feuille du bas sur téléphone. Échap ferme (dialogue natif).
          L'accès (« Il t'est accessible », niveau et détail) n'apparaît qu'ici, et seulement si le quiz est fait. */}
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
              <p className="t-second mt-1">{ouvert.ville} · {ouvert.famille}{m?.rang ? ` · n° ${m.rang} de ton classement` : ""}</p>

              {m && (
                <div className="mt-5 space-y-5">
                  <Jauge nom="Il te ressemble" valeur={m.ressemble} detail={<p className="t-second mt-1.5">Tes goûts face aux données du pays.</p>} />
                  <Jauge nom="Il t’est accessible" valeur={m.acces} classe="jauge-acces" detail={
                    <>
                      <p className={`mt-1.5 flex items-center gap-1.5 text-[0.9375rem] font-semibold ${m.acces >= 90 ? "text-(--succes)" : "text-(--attention)"}`}>
                        {m.acces >= 90 ? <CircleCheck aria-hidden="true" className="h-4 w-4" /> : <CircleAlert aria-hidden="true" className="h-4 w-4" />}{m.libelleAcces}
                      </p>
                      {m.obstacles.length > 0 && (
                        <ul className="t-second mt-1.5 space-y-1">{m.obstacles.map((o) => <li key={o} className="flex gap-1.5"><DoorOpen aria-hidden="true" className="h-4 w-4 shrink-0 translate-y-0.5" />{o}</li>)}</ul>
                      )}
                    </>
                  } />
                </div>
              )}

              {ouvert.porte && (
                <div className="surface mt-5 p-4">
                  <p className="t-label text-(--encre-douce)">Porte d’entrée</p>
                  <p className="mt-1 font-semibold">{ouvert.porte.nom}</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">{ouvert.porte.points.map((p) => <li key={p} className="rounded-full bg-(--canvas) px-2.5 py-1 text-sm">{p}</li>)}</ul>
                  {ouvert.porte.lien && (
                    <a href={ouvert.porte.lien.url} target="_blank" rel="noopener noreferrer" className="lien mt-3 inline-flex min-h-11 items-center gap-1.5">Site officiel ({new URL(ouvert.porte.lien.url).hostname.replace(/^www\./, "")})<ExternalLink aria-hidden="true" className="h-4 w-4" /></a>
                  )}
                </div>
              )}
              {!m && <p className="t-second mt-4 rounded-xl bg-(--canvas) p-3">Fais le quiz pour savoir si ce pays te ressemble et s’il t’est accessible (âge, budget, langue).</p>}

              <div className="mt-6 flex flex-col gap-2">
                {ouvert.id === "japon"
                  ? <Link href="/prototypes/resultat" className="btn-principal">Voir la fiche</Link>
                  : <span className="btn-secondaire" aria-disabled="true">Fiche à venir dans le prototype</span>}
                {!m && <Link href="/quiz" className="btn-secondaire">Faire le quiz</Link>}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
