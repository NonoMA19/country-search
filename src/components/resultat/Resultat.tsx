"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { mouvementReduit } from "@/lib/animation";
import { ArrowUp, CircleAlert, RotateCcw, Sparkles } from "lucide-react";
import Drapeau from "@/components/Drapeau";
import EffacerReponses from "@/components/EffacerReponses";
import Chargement from "@/components/Chargement";
import Pastille from "@/components/Pastille";
import SceneVille from "@/components/SceneVille";
import PiedDePage from "@/components/PiedDePage";
import SyntheseProfil from "@/components/SyntheseProfil";
import Departage, { type EtatDepartage } from "@/components/resultat/Departage";
import BadgePorte from "@/components/resultat/BadgePorte";
import BlocVie from "@/components/resultat/BlocVie";
import FaceAFace from "@/components/resultat/FaceAFace";
import FichePays from "@/components/resultat/FichePays";
import Podium from "@/components/resultat/Podium";
import { ECART_EX_AEQUO } from "@/config";
import { doubleNationalite } from "@/lib/donnees";
import { uneFois } from "@/lib/clic";
import { ecrire, recommencer, useSession } from "@/lib/memoire";
import {
  LIBELLE_BADGE, avecQui, calculer, effetsActifs, groupesEgalite, lignesTop, paysSurprise, surprisePriorites, surpriseRepli,
  type Ligne, type Surprise,
} from "@/lib/moteur";
import { styleTeinte } from "@/lib/illustrations";
import { accord, trouverPays } from "@/lib/pays";
import { prochainAffiner, questionnaireFini, resultatProvisoire } from "@/lib/parcours";
import { portraitComplet } from "@/lib/portrait";
import { syntheseProfil } from "@/lib/profil";

// Le pays surprise. Quand un seul de tes choix le fait reculer, un bouton le remonte ; sinon, « Voir sa fiche ».
function CarteSurprise({ s, remonter, voir }: { s: Surprise; remonter: () => void; voir: () => void }) {
  const p = s.ligne.pays;
  const Le = p.le.charAt(0).toUpperCase() + p.le.slice(1);
  return (
    <article data-scene="" className="rounded-carte-grande border border-violet bg-blanc lg:grid lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
      <SceneVille pays={p} className="aspect-2/1 rounded-t-[17px] lg:aspect-auto lg:min-h-64 lg:rounded-l-[17px] lg:rounded-tr-none" sizes="(min-width: 1024px) 480px, (min-width: 672px) 600px, 100vw" />
      <div className="relative z-1 -mt-5 rounded-carte-grande bg-blanc p-4 sm:p-6 lg:mt-0">
      <div className="flex items-center gap-3">
        <Drapeau iso2={p.iso2} className="h-8 w-12" />
        <h3 className="min-w-0 text-xl font-bold break-words">{p.nom}</h3>
      </div>
      <p className="mt-3 text-lg leading-snug font-medium">{s.phrase}</p>
      {s.priorites && (
        <ul className="mt-2 flex flex-wrap gap-2" aria-label="Les priorités où il va dans ton sens">
          {s.priorites.map((x) => <li key={x} className="rounded-full bg-violet-doux px-3 py-1 text-sm font-medium">✓ {x}</li>)}
        </ul>
      )}
      <p className="mt-2 text-encre-douce">{Le} te {accord(p, "correspond", "correspondent")} à <span className="tabular-nums">{Math.round(s.score)}{"\u00a0"}%</span>.</p>
      {s.argent && <p className="mt-2 flex items-start gap-2 text-sm font-medium"><CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-encre-douce" /><span>{s.argent}</span></p>}
      <div className="mt-4 flex flex-wrap gap-3">
        {s.cause === "priorites" || s.cause === "repli" ? (
          <button type="button" onClick={voir} className="btn-principal px-4">Voir sa fiche</button>
        ) : (
          <button type="button" onClick={remonter} className="btn-principal px-4">
            <ArrowUp aria-hidden="true" className="h-5 w-5" /> Le remonter
          </button>
        )}
        <Link href={`/pays/${p.id}`} className="btn-secondaire px-4">Ouvrir le dossier</Link>
      </div>
      </div>
    </article>
  );
}

// « Moins adaptés pour toi » : une seule phrase par raison, en tête de groupe.
// « Fermé à ton âge » regroupe les pays, la porte de chacun reste écrite sous son nom.
const FERME = "Fermé à ton âge pour un PVT.";
function groupesEcart(lignes: Ligne[]) {
  const groupes = new Map<string, { ligne: Ligne; detail: string | null }[]>();
  for (const l of lignes) {
    const raison = l.ecart?.startsWith(FERME) ? FERME : (l.ecart ?? "");
    const detail = raison === FERME ? (l.ecart ?? "").slice(FERME.length).trim() || null : null;
    groupes.set(raison, [...(groupes.get(raison) ?? []), { ligne: l, detail }]);
  }
  return [...groupes].map(([raison, l]) => ({ raison, lignes: l }));
}

function LignePays({ ligne, rang, egalite, action, raison }: { ligne: Ligne; rang?: number; egalite?: string | null; action?: React.ReactNode; raison?: string | null }) {
  return (
    <li className="rounded-2xl border border-bord bg-blanc p-3">
      <div className="flex items-center gap-3">
        {rang !== undefined && <span className="w-6 text-sm font-semibold text-encre-douce tabular-nums">{rang}</span>}
        <Drapeau iso2={ligne.pays.iso2} className="h-5 w-7.5" />
        <Link href={`/pays/${ligne.pays.id}`} className="inline-flex min-h-11 min-w-0 flex-1 items-center font-medium break-words underline-offset-2 hover:underline">{ligne.pays.nom}</Link>
        {ligne.peuDeDonnees && !ligne.manquePrincipal.length ? (
          <span className="min-w-0 text-right text-sm text-encre-douce">pas assez de données</span>
        ) : (
          <span className="font-semibold whitespace-nowrap tabular-nums">{Math.round(ligne.score)} %</span>
        )}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 pl-9">
        <BadgePorte badge={ligne.porte.badge} petit />
        {egalite && <span className="text-xs text-encre-douce">{egalite}</span>}
      </div>
      {raison !== undefined ? raison && <p className="mt-2 pl-9 text-sm text-encre-douce">{raison}</p> : ligne.ecart && <p className="mt-2 pl-9 text-sm text-encre-douce">{ligne.ecart}</p>}
      {ligne.manquePrincipal.length > 0 && <p className="mt-2 pl-9 text-sm text-encre-douce">Donnée manquante{ligne.manquePrincipal.length > 1 ? "s" : ""}{"\u00a0"}: {ligne.manquePrincipal.join(", ")}. Elle porte sur un de tes 3 premiers critères : ce pays ne peut pas entrer dans ton top 3 tant qu’elle n’est pas vérifiée.</p>}
      {ligne.peuDeDonnees && !ligne.manquePrincipal.length && <p className="mt-2 pl-9 text-sm text-encre-douce">Trop peu de données vérifiées pour ce pays sur ce qui compte pour toi : on n’affiche pas de pourcentage.</p>}
      {action && <div className="mt-2 pl-9">{action}</div>}
    </li>
  );
}

// Un pays choisi dans la liste, mais sans assez de données pour une fiche : sa ligne, avec la raison.
const LigneSeule = ({ ligne, rang }: { ligne: Ligne; rang: number }) => <ul><LignePays ligne={ligne} rang={rang} /></ul>;

// Ordinateur : le classement à gauche, une ligne par pays ; un clic affiche sa fiche à droite.
function ListeClassement({ lignes, top, choisi, choisir }: { lignes: Ligne[]; top: Ligne[]; choisi: string | undefined; choisir: (id: string) => void }) {
  return (
    <nav aria-labelledby="titre-classement" className="hidden lg:sticky lg:top-6 lg:block">
      <h3 id="titre-classement" className="text-sm font-semibold tracking-wide text-encre-douce uppercase">Ton classement</h3>
      <ol className="mt-3 max-h-[calc(100dvh-8rem)] space-y-1 overflow-y-auto rounded-2xl border border-bord bg-blanc p-2">
        {lignes.map((l, i) => {
          const actif = l.pays.id === choisi;
          return (
            <li key={l.pays.id}>
              {i === top.length && top.length > 0 && <p className="mx-2 mt-2 mb-1 border-t border-bord pt-2 text-xs font-medium text-encre-douce">La suite du classement</p>}
              <button type="button" onClick={() => choisir(l.pays.id)} aria-current={actif ? "true" : undefined}
                className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-violet ${actif ? "bg-violet-doux font-semibold" : "hover:bg-canvas"}`}>
                <span className="w-5 text-right text-sm text-encre-douce tabular-nums">{i + 1}</span>
                <Drapeau iso2={l.pays.iso2} className="h-4 w-6" />
                <span className="min-w-0 flex-1 truncate">{l.pays.nom}</span>
                <span className="text-sm whitespace-nowrap text-encre-douce tabular-nums">{l.peuDeDonnees ? "—" : `${Math.round(l.score)} %`}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default function Resultat() {
  const session = useSession();
  const router = useRouter();
  const [departage, setDepartage] = useState<EtatDepartage | null>(null);
  // Le pays dont la fiche est affichée (par défaut, ton n° 1).
  const [choisi, setChoisi] = useState<string | null>(null);
  const charge = session !== null;
  useEffect(() => {
    if (!charge) return;
    // À l'arrivée, le focus va sur le titre : un lecteur d'écran annonce la page.
    document.getElementById("titre-resultat")?.focus({ preventScroll: true });
  }, [charge]);
  if (!session) return <Chargement />;

  const { etat } = session;
  if (!questionnaireFini(etat)) {
    return (
      <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-10">
        <h1 className="text-2xl font-semibold">Pas encore de résultat</h1>
        <p className="mt-2 text-encre-douce">Fais d’abord le quiz : il ne prend que quelques minutes.</p>
        <Link href="/quiz" className="btn-principal mt-6 px-8">Commencer le quiz</Link>
      </main>
    );
  }

  const maj = (s: Partial<typeof session>) => ecrire({ ...session, ...s });
  const seulementOuvertes = session.ouvertes;
  const setSeulementOuvertes = (v: boolean) => maj({ ouvertes: v });
  // Un double clic sur « Le remonter » ne remonte qu’un seul pays (garde de 400 ms, comme dans le quiz).
  const remonter = (id: string) => uneFois(() => { if (!etat.remontes.includes(id)) maj({ etat: { ...etat, remontes: [...etat.remontes, id] } }); });

  const lignes = calculer(etat);
  const tous = lignes.filter((l) => !l.ecart);
  const principaux = seulementOuvertes ? tous.filter((l) => l.porte.badge === "ouverte") : tous;
  const ecartes = lignes.filter((l) => l.ecart);
  const top = principaux.filter((l) => !l.peuDeDonnees).slice(0, 3);
  const suite = principaux.filter((l) => !top.includes(l));
  // Le pays surprise, presque toujours : d'abord celui qui colle à tes priorités hors de ta carte, sinon celui qu'un seul
  // choix fait reculer, sinon un pays bien classé hors de ta carte, où vivent peu de Français (surpriseRepli).
  const brute = surprisePriorites(etat, principaux, top) ?? paysSurprise(etat, lignes, top) ?? surpriseRepli(etat, principaux, top);
  const surprise = brute && (!seulementOuvertes || brute.ligne.porte.badge === "ouverte") ? brute : null;
  // « Pour toi » et « À savoir » : jamais deux pays avec exactement la même phrase.
  const phrases = lignesTop(top, etat);
  const encoreDesDilemmes = prochainAffiner(etat) !== null;
  const affiner = () => { ecrire({ ...session, etape: { t: "affiner" } }); router.push("/quiz"); };
  const cas = doubleNationalite.cas.find((c) => c.id === etat.profil["nationalite-laquelle"]);
  const paysCas = cas ? trouverPays(cas.pays) : undefined;
  // Tu n'as répondu à rien qui compte pour le classement.
  const rienRepondu = effetsActifs(etat).length === 0;
  const revoirQuestion = (id: string) => { ecrire({ ...session, etape: { t: "revoir", id } }); router.push("/quiz"); };
  const rangDe = (l: Ligne) => principaux.indexOf(l);
  // Peu de réponses : on le dit, au lieu d'afficher « Très bonne piste » (et parfois 100 %) sur trop peu d'éléments.
  const provisoire = resultatProvisoire(etat);
  // Une longue chaîne d'égalités : une seule phrase au-dessus de la liste, plutôt que « À égalité avec… » sur chaque ligne.
  const groupes = groupesEgalite(principaux);
  const tailleGroupe = (k: number) => (groupes[k] < 0 ? 1 : groupes.filter((g) => g === groupes[k]).length);
  const grandGroupe = (k: number) => tailleGroupe(k) >= 6;
  // La fiche affichée, une seule à la fois : par défaut ton n° 1.
  const idChoisi = choisi && principaux.some((l) => l.pays.id === choisi) ? choisi : top[0]?.pays.id;
  const ligneChoisie = principaux.find((l) => l.pays.id === idChoisi);
  // « aller » : depuis le bas de la page (pays surprise, pays suivant), on remonte jusqu'à la fiche.
  const choisir = (id: string, aller = false) => {
    setChoisi(id);
    requestAnimationFrame(() => {
      const fiche = document.getElementById("fiche-choisie");
      if (!fiche || (!aller && fiche.getBoundingClientRect().top >= 0)) return;
      // Dans la liste, tout de suite : la fiche a changé, et une remontée douce encore en cours ferait ignorer la suivante.
      fiche.scrollIntoView({ block: "start", behavior: aller && !mouvementReduit() ? "smooth" : "instant" });
    });
  };
  // Au téléphone, en bas d'une fiche : passer au pays suivant du top 3.
  const suivant = ligneChoisie && top.includes(ligneChoisie) ? (top[top.indexOf(ligneChoisie) + 1] ?? null) : null;
  const portraitTexte = portraitComplet(etat);

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 sm:px-5 lg:max-w-6xl lg:px-8 lg:py-10">
      {/* La page prend la lumière du pays affiché. */}
      <div aria-hidden="true" className="ambiance" style={styleTeinte(rienRepondu ? undefined : idChoisi)} />
      <h1 id="titre-resultat" tabIndex={-1} className="text-3xl font-bold tracking-tight outline-none sm:text-4xl">Ton résultat</h1>
      {!rienRepondu && <p className="mt-1.5 text-lg leading-snug sm:text-xl">{portraitTexte.titre}. <a href="#ton-portrait" className="text-base font-medium whitespace-nowrap text-violet underline">Voir mon portrait</a></p>}

      {provisoire && !rienRepondu && (
        <p role="status" className="mt-4 rounded-2xl border border-bord bg-blanc p-4"><strong>Résultat provisoire.</strong> Tu as répondu à peu de questions, le classement peut encore changer. <button type="button" onClick={affiner} className="inline-flex min-h-11 items-center font-medium text-violet underline">Répondre à plus de questions</button></p>
      )}

      {rienRepondu ? (
        <div className="mt-5 rounded-2xl border border-bord bg-blanc p-4">
          <p className="font-medium">Tu as passé toutes les questions qui comptent pour le classement : on ne peut pas encore classer les pays pour toi.</p>
          <p className="mt-3 font-semibold">Réponds au moins à ces 3 questions, celles qui comptent le plus :</p>
          <div className="mt-2 grid gap-2 lg:flex lg:flex-wrap">
            {[["envies", "Tes critères"], ["objectif", "Ton projet"], ["valeurs", "Tes valeurs"]].map(([id, nom]) => (
              <button key={id} type="button" onClick={() => revoirQuestion(id)} className="btn-secondaire justify-start px-4 text-left">{nom}</button>
            ))}
          </div>
        </div>
      ) : (
        <>
          <section aria-labelledby="titre-top">
            <h2 id="titre-top" className="sr-only">Ton top 3</h2>
            {top.length > 0 ? <Podium top={top} choisi={idChoisi} choisir={choisir} /> : <p className="mt-5 text-encre-douce">Aucun pays ne correspond avec ce filtre. Décoche-le pour tout revoir.</p>}
          </section>
          <div className="mt-5 lg:mt-8 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-start lg:gap-7">
            <ListeClassement lignes={principaux} top={top} choisi={idChoisi} choisir={choisir} />
            <div id="fiche-choisie" className="min-w-0 scroll-mt-4">
              <p className="sr-only" aria-live="polite">{choisi && ligneChoisie ? `Fiche affichée : ${ligneChoisie.pays.nom}.` : ""}</p>
              {ligneChoisie && !ligneChoisie.peuDeDonnees && (
                <FichePays key={ligneChoisie.pays.id} ligne={ligneChoisie} rang={rangDe(ligneChoisie) + 1} egalite={avecQui(principaux, rangDe(ligneChoisie))} etat={etat}
                  points={phrases.get(ligneChoisie.pays.id) ?? lignesTop([ligneChoisie], etat).get(ligneChoisie.pays.id)!} provisoire={provisoire}
                  suivant={suivant} voirSuivant={() => suivant && choisir(suivant.pays.id, true)} />
              )}
              {ligneChoisie?.peuDeDonnees && <LigneSeule ligne={ligneChoisie} rang={rangDe(ligneChoisie) + 1} />}
            </div>
          </div>

          <FaceAFace top={top} etat={etat} />
          {top.length >= 2 && (departage !== null || top[0].score - top[1].score <= ECART_EX_AEQUO) && (
            <Departage etat={etat} top={top} lignes={lignes} etatDep={departage} setEtatDep={setDepartage} ecrireEtat={(e) => maj({ etat: e })} />
          )}
        </>
      )}

      {surprise && !rienRepondu && (
        <section aria-labelledby="titre-surprise" className="mt-8 rounded-carte-grande border-2 border-dashed border-violet bg-violet-doux/40 p-4 sm:p-6">
          <h2 id="titre-surprise" className="flex items-center gap-2 text-xl font-semibold"><Sparkles aria-hidden="true" className="h-5 w-5 text-violet" /> Le pays surprise</h2>
          <p className="mt-1 text-sm text-encre-douce">{surprise.cause === "priorites" || surprise.cause === "repli" ? "Un pays auquel tu n’avais peut-être pas pensé, hors de ton top 3." : "Un pays qu’un seul de tes choix fait reculer, alors que sans ce choix il serait ton n° 1 ou ton n° 2."}</p>
          <div className="mt-4"><CarteSurprise s={surprise} remonter={() => remonter(surprise.ligne.pays.id)} voir={() => choisir(surprise.ligne.pays.id, true)} /></div>
        </section>
      )}

      <section id="ton-portrait" aria-labelledby="titre-portrait" className="mt-10 scroll-mt-4">
        <h2 id="titre-portrait" className="text-2xl font-bold tracking-tight">Ton portrait</h2>
        <div className="mt-3"><SyntheseProfil blocs={syntheseProfil(etat)} portrait={portraitTexte} modifier={revoirQuestion} compact /></div>
      </section>

      <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-8">
      {etat.profil.objectif === "stage-vie" && !rienRepondu && <BlocVie etat={etat} top={top} />}

      {etat.profil.nationalite === "oui" && (
        <section aria-labelledby="titre-double" className="mt-10">
          <h2 id="titre-double" className="text-xl font-semibold">Ta double nationalité</h2>
          <div className="mt-3 rounded-carte-grande border border-bord bg-blanc p-5">
            {cas ? (
              <>
                <p className="font-semibold">{cas.titre}</p>
                <p className="mt-1">
                  {cas.texte}
                  <Pastille preuve={{ type: cas.type, titre: cas.titre, texte: cas.texte, source: cas.source, lien: cas.lien, verifieLe: cas.verifieLe, licence: cas.licence }} />
                </p>
                <p className="mt-2 text-sm text-encre-douce">
                  {cas.acces && paysCas ? `Le badge pour ${paysCas.le} en tient compte : « ${LIBELLE_BADGE.nationalite} ». Son pourcentage, lui, ne change pas. ` : "Ton classement ne change pas. "}
                  {`${doubleNationalite.autresPays} `}
                  {doubleNationalite.avertissement}
                </p>
              </>
            ) : (
              <p>{typeof etat.profil["nationalite-laquelle-code"] === "string" && `Ta nationalité : ${new Intl.DisplayNames(["fr"], { type: "region" }).of(etat.profil["nationalite-laquelle-code"])}. `}{doubleNationalite.autre}</p>
            )}
          </div>
        </section>
      )}

      </div>

      {!rienRepondu || ecartes.length > 0 ? <section aria-labelledby="titre-tous" className="mt-10">
        <h2 id="titre-tous" className="text-2xl font-bold tracking-tight">Tous les pays</h2>
        {!rienRepondu && (
          <label className="mt-3 flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border border-bord bg-blanc px-4 py-2">
            <input type="checkbox" checked={seulementOuvertes} onChange={(e) => setSeulementOuvertes(e.target.checked)} className="h-5 w-5 shrink-0 accent-violet" aria-describedby="aide-ouvertes" />
            <span className="min-w-0">
              <span className="block font-medium">Montrer seulement les portes ouvertes</span>
              <span id="aide-ouvertes" className="block text-sm text-encre-douce">Ton top 3 et la liste de tous les pays se mettent à jour.</span>
            </span>
          </label>
        )}
        {!rienRepondu && suite.length > 0 && <details className="mt-3 lg:hidden">
          <summary className="flex min-h-12 cursor-pointer items-center rounded-2xl border border-bord bg-blanc px-4 font-medium">Voir la suite du classement ({suite.length} pays)</summary>
          {suite.some((l) => grandGroupe(rangDe(l))) && <p className="mt-3 text-sm text-encre-douce">Beaucoup de ces pays sont à 5 points ou moins les uns des autres : leur ordre compte peu. Réponds à plus de questions pour les départager.</p>}
          <ol className="mt-3 space-y-2">
            {suite.map((l) => <LignePays key={l.pays.id} ligne={l} rang={rangDe(l) + 1} egalite={l.peuDeDonnees || grandGroupe(rangDe(l)) ? null : avecQui(principaux, rangDe(l), (k) => k >= top.length)} />)}
          </ol>
        </details>}
        {ecartes.length > 0 && (
          <div className="mt-6">
            <h3 className="font-semibold">Fermés par la loi pour ton projet</h3>
            <p className="mt-1 text-sm text-encre-douce">Ce n’est pas une préférence : la règle du visa ne permet pas ton projet ici, à ton âge. Ces pays restent visibles, avec l’autre porte possible.</p>
            {groupesEcart(ecartes).map((g) => (
              <div key={g.raison} className="mt-4">
                <p className="font-medium">{g.raison}</p>
                <ul className="mt-2 grid gap-2 lg:grid-cols-2 xl:grid-cols-3">
                  {g.lignes.map(({ ligne: l, detail }) => <LignePays key={l.pays.id} ligne={l} raison={detail} />)}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section> : null}

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center">
        {encoreDesDilemmes ? (
          <button type="button" onClick={affiner} className="btn-secondaire px-3 lg:px-6"><span className="min-w-0">Continuer pour affiner</span></button>
        ) : (
          <p className="flex min-h-14 items-center text-sm text-encre-douce">Tu as répondu à tous les dilemmes utiles : ton classement ne peut plus s’affiner.</p>
        )}
        <button type="button" onClick={() => { recommencer(); router.push("/quiz"); }} className="btn-secondaire px-3 lg:px-6">
          <RotateCcw aria-hidden="true" className="hidden h-5 w-5 shrink-0 min-[240px]:block" /> <span className="min-w-0">Recommencer</span>
        </button>
      </div>

      <p className="mt-10 text-sm text-encre-douce">Le pourcentage combine « Il te ressemble » (tes goûts face aux données) et « Il t’est accessible » (visa, budget, tes limites). Deux pays à 5 points ou moins sont à égalité. C’est un indicateur, pas une vérité. <Link href="/methode" className="text-violet underline">Comment on calcule</Link></p>
      <p className="mt-3 text-sm text-encre-douce">Tes réponses restent dans ton navigateur, sur cet appareil, même si tu fermes l’onglet : rien n’est envoyé, pas de compte, pas de cookie.</p>
      <EffacerReponses className="mt-1" apres={() => router.push("/")} />
      <PiedDePage liens={[{ href: "/methode", texte: "Comment on calcule" }]} />
    </main>
  );
}
