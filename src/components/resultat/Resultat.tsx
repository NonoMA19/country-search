"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, ViewTransition, type ReactNode } from "react";
import { DUREE_REVELATION, useFlip } from "@/lib/animation";
import { ArrowUp, BadgeCheck, ChevronDown, CircleAlert, DoorOpen, Download, FileCheck, FolderOpen, Hourglass, Lock, RotateCcw, Sparkles } from "lucide-react";
import { AvecDefinitions } from "@/components/Definition";
import Drapeau from "@/components/Drapeau";
import EffacerReponses from "@/components/EffacerReponses";
import { ErreurPdf } from "@/components/BoutonDossier";
import Chargement from "@/components/Chargement";
import Pastille from "@/components/Pastille";
import SceneVille from "@/components/SceneVille";
import Signe from "@/components/Signe";
import PiedDePage from "@/components/PiedDePage";
import SyntheseProfil from "@/components/SyntheseProfil";
import Departage, { type EtatDepartage } from "@/components/resultat/Departage";
import BlocVie from "@/components/resultat/BlocVie";
import { BadgeFiabilite, FicheFaisabilite, VisaCourt } from "@/components/resultat/Faisabilite";
import { ECART_EX_AEQUO } from "@/config";
import { doubleNationalite, mesures, notes, preuveMesure, type Preuve } from "@/lib/donnees";
import { uneFois } from "@/lib/clic";
import { ecrire, recommencer, useSession } from "@/lib/memoire";
import {
  CATEGORIES, complementMesure, groupesEgalite, LIBELLE_BADGE, aplatir, avecQui, budgetDe, calculer, effetsActifs,
  faisabilite, lignesTop, paysSurprise, surprisePriorites, surpriseRepli, visaSimple, valeurFrance, valeurLisible, verdict, LIBELLE_ACCES,
  type Badge, type Budget, type Etat, type Ligne, type PointsPays, type Surprise,
} from "@/lib/moteur";
import { styleTeinte } from "@/lib/illustrations";
import { accord, trouverPays } from "@/lib/pays";
import { telechargerDossier } from "@/lib/pdf";
import { prochainAffiner, questionnaireFini, resultatProvisoire } from "@/lib/parcours";
import { portrait, portraitComplet } from "@/lib/portrait";
import { syntheseProfil } from "@/lib/profil";

// Refonte, bloc 8 : vert = porte ouverte pour toi, orange = conditions ou difficile, rouge = fermée (bloquant).
// Chaque badge garde son icône et son libellé : la couleur n'est jamais seule.
const STYLE_BADGE: Record<Badge, string> = {
  nationalite: "border border-succes-vif bg-succes-doux text-succes",
  ouverte: "border border-succes-vif bg-succes-doux text-succes",
  conditions: "border border-attention-vif bg-attention-doux text-attention",
  difficile: "border border-attention-vif bg-attention-doux text-attention",
  fermee: "border border-erreur-vif bg-erreur-doux text-erreur",
};
const ICONE_BADGE = { nationalite: BadgeCheck, ouverte: DoorOpen, conditions: FileCheck, difficile: Hourglass, fermee: Lock };

export function BadgePorte({ badge, petit = false }: { badge: Badge; petit?: boolean }) {
  const I = ICONE_BADGE[badge];
  return (
    <span className={`inline-flex max-w-full items-center gap-1.5 rounded-full font-semibold ${petit ? "px-2 py-0.5 text-xs" : "px-3 py-1.5 text-sm"} ${STYLE_BADGE[badge]}`}>
      <I aria-hidden="true" className={petit ? "h-3.5 w-3.5" : "h-4 w-4"} />
      <span className="min-w-0">{LIBELLE_BADGE[badge]}</span>
    </span>
  );
}

function Affirmation({ texte, preuve, pays, icone }: { texte: string; preuve: Preuve | null; pays: string; icone?: "pour" | "contre" }) {
  return (
    <li className="flex items-start gap-2 leading-snug">
      {icone === "pour" && <Signe ton="bon" className="mt-0.5 h-4.5 w-4.5 text-succes" />}
      {icone === "contre" && <Signe ton="attention" className="mt-0.5 h-4.5 w-4.5 text-attention" />}
      <span className="min-w-0">
        {icone && <span className="sr-only">{icone === "pour" ? "Point fort : " : "Point faible : "}</span>}
        {texte}
        {preuve && <Pastille preuve={preuve} pays={pays} contexte={preuve.titre} />}
      </span>
    </li>
  );
}

// « Pour toi » et « À savoir », regroupés : Travailler, Vivre, Culture au travail.
// Une catégorie n'apparaît que si elle a quelque chose à dire.
function PointsParCategorie({ points, pays }: { points: PointsPays; pays: string }) {
  const actives = CATEGORIES.filter((c) => points[c.id].pour.length || points[c.id].savoir);
  if (actives.length === 0) return <p className="mt-5 text-encre-douce">Aucune de tes réponses ne le met vraiment en avant : il est là faute de mieux.</p>;
  return (
    <div className="mt-5 space-y-4">
      {actives.map((c) => (
        <section key={c.id}>
          <h4 className="font-semibold">{c.nom}</h4>
          <ul className="mt-1.5 space-y-1.5">
            {points[c.id].pour.map((a) => <Affirmation key={a.mesure} texte={a.texte} preuve={a.preuve} pays={pays} icone="pour" />)}
            {points[c.id].savoir && <Affirmation texte={points[c.id].savoir!.texte} preuve={points[c.id].savoir!.preuve} pays={pays} icone="contre" />}
          </ul>
        </section>
      ))}
    </div>
  );
}

// « Voir le détail » : chaque critère qui compte pour toi, avec la vraie valeur et un mot (jamais un pourcentage).
function Mesures({ ligne, etat }: { ligne: Ligne; etat: Etat }) {
  const vus = new Set<string>();
  const details = ligne.details
    .filter((d) => !d.neutre && !vus.has(d.mesure) && (vus.add(d.mesure), true))
    .sort((a, b) => Number(b.origine.startsWith("envie:")) - Number(a.origine.startsWith("envie:")) || b.poids - a.poids);
  return (
    <ul className="mt-2 divide-y divide-bord">
      {details.map((d) => {
        const v = valeurLisible(ligne.pays.id, d.mesure, etat.profil);
        const m = mesures[d.mesure];
        const france = v?.valeur ? valeurFrance(d.mesure, notes[ligne.pays.id]?.[d.mesure]?.annee) : null;
        return (
          <li key={d.mesure} className="py-2">
            <p className="text-sm text-encre-douce">{m?.court ?? m?.nom}</p>
            <p className="font-medium">
              {v?.valeur && <><AvecDefinitions texte={v.valeur} /> · </>}{v?.mot}
              <Pastille preuve={preuveMesure(ligne.pays.id, d.mesure)} pays={ligne.pays.nom} contexte={m?.court ?? d.mesure} />
            </p>
            {france && <p className="text-sm text-encre-douce">{france}</p>}
            {complementMesure(ligne.pays.id, d.mesure) && <p className="text-sm text-encre-douce">{complementMesure(ligne.pays.id, d.mesure)}</p>}
          </li>
        );
      })}
    </ul>
  );
}

// Les deux mesures d'un pays : « Il te ressemble » (tes goûts) et « Il t'est accessible » (porte d'entrée, budget, durée,
// famille, tes limites). Le classement les combine (voir /methode#deux-mesures). Les obstacles sont dits en mots.
function DeuxMesures({ ligne }: { ligne: Ligne }) {
  const barre = (v: number) => (
    <span aria-hidden="true" className="mt-1 block h-2 overflow-hidden rounded-full bg-bord"><span className="jauge block h-full rounded-full bg-violet" style={{ width: `${Math.round(v)}%` }} /></span>
  );
  return (
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      <div className="rounded-2xl border border-bord p-3">
        <p className="flex items-baseline justify-between gap-2"><span className="font-semibold">Il te ressemble</span><span className="font-semibold tabular-nums">{Math.round(ligne.ressemble)}{"\u00a0"}%</span></p>
        {barre(ligne.ressemble)}
        <p className="mt-1 text-sm text-encre-douce">Tes critères et tes réponses, face aux données du pays.</p>
      </div>
      <div className="rounded-2xl border border-bord p-3">
        <p className="flex items-baseline justify-between gap-2"><span className="font-semibold">Il t’est accessible</span><span className="font-semibold tabular-nums">{Math.round(ligne.acces)}{"\u00a0"}%</span></p>
        {barre(ligne.acces)}
        <p className="mt-1 text-sm text-encre-douce">{LIBELLE_ACCES(ligne.acces)}{ligne.obstacles.length ? "\u00a0:" : ", sans obstacle pour ton profil."}</p>
        {ligne.obstacles.length > 0 && <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm">{ligne.obstacles.map((o) => <li key={o.texte}>{o.texte}</li>)}</ul>}
        {ligne.accesAVerifier.map((t) => <p key={t} className="mt-1 text-sm text-encre-douce">{t} Rien n’est retiré pour ça.</p>)}
      </div>
    </div>
  );
}

function CartePays({ ligne, rang, egalite, etat, points, budget, provisoire = false, avance = false }: { ligne: Ligne; rang: number; egalite: string | null; etat: Etat; points: PointsPays; budget: Budget | null; provisoire?: boolean; avance?: boolean }) {
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState(false);
  const score = Math.round(ligne.score);
  const { porte, pays: p } = ligne;
  const alertes = porte.alertes;
  const visa = visaSimple(p, etat.profil);
  const fais = faisabilite(p, etat.profil, budget);

  const pdf = async () => {
    setEnCours(true);
    setErreur(false);
    try {
      await telechargerDossier({ pays: p, ligne, ...aplatir(points), alertes, portrait: portrait(etat).map((x) => x.texte) });
    } catch {
      setErreur(true);
    } finally {
      setEnCours(false);
    }
  };

  return (
    <article data-scene="" className="rounded-carte-grande border border-bord bg-blanc shadow-sm">
      <ViewTransition name={`ville-${p.id}`} share="ville" default="none">
        <SceneVille pays={p} tour avance={avance} className="aspect-3/2 rounded-t-[17px] sm:aspect-2/1" sizes="(min-width: 1024px) 740px, (min-width: 672px) 640px, 100vw">
          {/* Toucher l'image ouvre aussi le dossier ; au clavier et au lecteur d'écran, le bouton du bas suffit. */}
          <Link href={`/pays/${p.id}`} tabIndex={-1} aria-hidden="true" data-ouvrir="" className="absolute inset-0 z-1" />
          <p className="scene-etiquette pointer-events-none top-4 left-4 tabular-nums">N° {rang}</p>
        </SceneVille>
      </ViewTransition>
      <div className="cascade relative z-1 -mt-5 rounded-carte-grande bg-blanc p-4 sm:p-6">
      <div className="flex items-start gap-4">
        <Drapeau iso2={p.iso2} className="mt-1 h-10 w-15" />
        <div className="min-w-0 flex-1">
          <h3 className="text-2xl leading-tight font-bold break-words sm:text-3xl">{p.nom}</h3>
          {egalite && <p className="text-sm font-medium text-encre-douce">{egalite}</p>}
          <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
            <span className="text-xl font-semibold text-violet">{provisoire ? "Résultat provisoire" : verdict(score)}</span>
            <span className="text-base font-medium whitespace-nowrap text-encre-douce tabular-nums">{score}{" "}%</span>
          </p>
        </div>
      </div>
      <DeuxMesures ligne={ligne} />
      <BadgeFiabilite f={ligne.fiabilite} paysId={ligne.pays.id} />

      <PointsParCategorie points={points} pays={p.nom} />

      <section className="mt-5 rounded-2xl bg-canvas p-4">
        <h4 className="sr-only">Faisabilité</h4>
        <BadgePorte badge={porte.badge} />
        <p className="mt-2 font-medium">
          {porte.phrase}
          <Pastille preuve={porte.preuve} pays={p.nom} contexte={`la porte d’entrée (${porte.nom})`} />
        </p>
        <FicheFaisabilite f={fais} />
      </section>
      {visa && <VisaCourt v={visa.lien?.url === fais.etape?.url ? { ...visa, lien: null } : visa} paysId={p.id} />}

      <details className="group mt-5 rounded-2xl border border-bord">
        <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-2 px-4 font-semibold">
          <span>Voir le détail</span>
          <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
        </summary>
        <div className="px-4 pb-4">
          <section className="mt-1">
            <h4 className="font-semibold">Chiffres clés</h4>
            <Mesures ligne={ligne} etat={etat} />
            {ligne.neutres.length > 0 && (
              <p className="mt-2 text-sm text-encre-douce">Compté à 50 % faute de donnée vérifiée : {ligne.neutres.map((m) => mesures[m]?.court ?? m).join(", ")}.</p>
            )}
            {ligne.manquantes.length > 0 && (
              <p className="mt-2 text-sm text-encre-douce">À vérifier, donc pas compté : {ligne.manquantes.map((m) => mesures[m]?.court ?? m).join(", ")}.</p>
            )}
          </section>
        </div>
      </details>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap">
        <Link href={`/pays/${p.id}`} className="btn-principal min-w-0 px-3 break-words lg:px-6">
          <FolderOpen aria-hidden="true" className="h-5 w-5" /> Ouvrir le dossier
        </Link>
        <button type="button" onClick={pdf} disabled={enCours} className="btn-secondaire min-w-0 px-3 break-words lg:px-6">
          <Download aria-hidden="true" className="h-5 w-5" /> {enCours ? "Préparation…" : "Télécharger le PDF"}
        </button>
      </div>
      <ErreurPdf visible={erreur} />
      </div>
    </article>
  );
}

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

// Le top 3 : quand un curseur « Et si… ? » change l'ordre, les cartes glissent vers leur nouvelle place.
function Glissement({ cle, children }: { cle: string; children: ReactNode }) {
  const ref = useFlip<HTMLDivElement>(cle);
  return <div ref={ref} className="mt-4 space-y-5 lg:mt-0 lg:space-y-0">{children}</div>;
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
  // Révélation du n°1 : seulement au premier affichage de la page.
  const [arrivee, setArrivee] = useState(true);
  // Ordinateur : le pays dont la fiche est affichée à droite (par défaut, ton n° 1).
  const [choisi, setChoisi] = useState<string | null>(null);
  const charge = session !== null;
  useEffect(() => {
    if (!charge) return;
    // À l'arrivée, le focus va sur le titre : un lecteur d'écran annonce la page.
    document.getElementById("titre-resultat")?.focus({ preventScroll: true });
    const t = setTimeout(() => setArrivee(false), DUREE_REVELATION + 100);
    return () => clearTimeout(t);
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
  // Ordinateur : la fiche affichée. Un pays hors du top 3 a ses phrases « Pour toi » et « À savoir » calculées à part.
  const idChoisi = choisi && principaux.some((l) => l.pays.id === choisi) ? choisi : top[0]?.pays.id;
  const ligneChoisie = principaux.find((l) => l.pays.id === idChoisi);
  const choisieHorsTop = ligneChoisie && !top.includes(ligneChoisie) && !ligneChoisie.peuDeDonnees ? ligneChoisie : null;
  const choisir = (id: string) => {
    setChoisi(id);
    requestAnimationFrame(() => {
      const fiche = document.getElementById("fiche-choisie");
      if (fiche && fiche.getBoundingClientRect().top < 0) fiche.scrollIntoView({ block: "start" });
    });
  };

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 sm:px-5 lg:max-w-6xl lg:px-8 lg:py-10">
      {/* La page prend la lumière du pays affiché (le n° 1 au téléphone, le pays choisi sur ordinateur). */}
      <div aria-hidden="true" className="ambiance" style={styleTeinte(rienRepondu ? undefined : idChoisi)} />
      <h1 id="titre-resultat" tabIndex={-1} className="text-3xl font-bold tracking-tight outline-none">Ton résultat</h1>
      <p className="mt-2 text-encre-douce">
        Le pourcentage combine « Il te ressemble » (tes goûts face aux données) et « Il t’est accessible » (visa, budget, tes limites). C’est un indicateur, pas une vérité.{" "}
        <Link href="/methode" className="text-violet underline">Comment on calcule</Link>
      </p>

      {provisoire && !rienRepondu && (
        <p role="status" className="mt-4 rounded-2xl border border-bord bg-blanc p-4 font-medium">Résultat provisoire : tu as répondu à peu de questions. Le classement peut encore beaucoup changer. <button type="button" onClick={affiner} className="inline-flex min-h-11 items-center text-violet underline">Répondre à plus de questions</button></p>
      )}
      <details open className="group mt-5 rounded-carte-grande border border-bord bg-canvas">
        <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-2 px-4 font-semibold">
          <span>Ton portrait</span>
          <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
        </summary>
        <div className="px-4 pb-4">
          <SyntheseProfil blocs={syntheseProfil(etat)} portrait={portraitComplet(etat)} modifier={revoirQuestion} compact />
        </div>
      </details>

      <section aria-labelledby="titre-top" className="mt-6 lg:mt-8">
        <h2 id="titre-top" className="text-xl font-semibold lg:sr-only">Ton top 3</h2>
        <div className="lg:mt-0 lg:grid lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start lg:gap-8">
        {!rienRepondu && <ListeClassement lignes={principaux} top={top} choisi={idChoisi} choisir={choisir} />}
        <div id="fiche-choisie" className="min-w-0 scroll-mt-4">
        <p className="sr-only" aria-live="polite">{choisi && ligneChoisie ? `Fiche affichée : ${ligneChoisie.pays.nom}.` : ""}</p>
        <Glissement cle={top.map((l) => l.pays.id).join(",")}>
          {rienRepondu ? (
            <div className="rounded-2xl border border-bord bg-blanc p-4">
              <p className="font-medium">Tu as passé toutes les questions qui comptent pour le classement : on ne peut pas encore classer les pays pour toi.</p>
              <p className="mt-3 font-semibold">Réponds au moins à ces 3 questions, celles qui comptent le plus :</p>
              <div className="mt-2 grid gap-2 lg:flex lg:flex-wrap">
                {[["envies", "Tes critères"], ["objectif", "Ton projet"], ["valeurs", "Tes valeurs"]].map(([id, nom]) => (
                  <button key={id} type="button" onClick={() => revoirQuestion(id)} className="btn-secondaire justify-start px-4 text-left">{nom}</button>
                ))}
              </div>
            </div>
          ) : (
            top.map((l, i) => (
              // Téléphone et tablette : les 3 cartes l'une sous l'autre. Ordinateur : seulement celle du pays choisi à gauche.
              <div key={l.pays.id} data-flip={l.pays.id} className={`${i === 0 && arrivee ? "revelation" : ""} ${l.pays.id === idChoisi ? "" : "lg:hidden"}`}>
                <CartePays ligne={l} rang={i + 1} egalite={avecQui(principaux, rangDe(l))} etat={etat} points={phrases.get(l.pays.id)!} budget={budgetDe(etat)} provisoire={provisoire} avance />
              </div>
            ))
          )}
          {!rienRepondu && top.length === 0 && <p className="text-encre-douce">Aucun pays ne correspond avec ce filtre. Décoche-le pour tout revoir.</p>}
        </Glissement>
        {choisieHorsTop && !rienRepondu && (
          <div className="hidden lg:block">
            <CartePays key={choisieHorsTop.pays.id} ligne={choisieHorsTop} rang={rangDe(choisieHorsTop) + 1} egalite={avecQui(principaux, rangDe(choisieHorsTop))} etat={etat} points={lignesTop([choisieHorsTop], etat).get(choisieHorsTop.pays.id)!} budget={budgetDe(etat)} provisoire={provisoire} />
          </div>
        )}
        {!rienRepondu && top.some((l) => avecQui(principaux, rangDe(l))) && (
          <p className="mt-3 text-sm text-encre-douce">Deux pays voisins à 5 points d’écart ou moins sont considérés à égalité. C’est un indicateur, pas une vérité.</p>
        )}
        {!rienRepondu && top.length >= 2 && (departage !== null || top[0].score - top[1].score <= ECART_EX_AEQUO) && (
          <Departage etat={etat} top={top} lignes={lignes} etatDep={departage} setEtatDep={setDepartage} ecrireEtat={(e) => maj({ etat: e })} />
        )}
        {/* Sous le top 3, au-dessus de la liste complète : le filtre agit sur les deux, et le dit. */}
        {!rienRepondu && (
          <label className="mt-5 flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border border-bord bg-blanc px-4 py-2">
            <input type="checkbox" checked={seulementOuvertes} onChange={(e) => setSeulementOuvertes(e.target.checked)} className="h-5 w-5 shrink-0 accent-violet" aria-describedby="aide-ouvertes" />
            <span className="min-w-0">
              <span className="block font-medium">Montrer seulement les portes ouvertes</span>
              <span id="aide-ouvertes" className="block text-sm text-encre-douce">Ton top 3 et la liste de tous les pays se mettent à jour.</span>
            </span>
          </label>
        )}
        </div>
        </div>
      </section>

      {surprise && !rienRepondu && (
        <section aria-labelledby="titre-surprise" className="mt-8 rounded-carte-grande border-2 border-dashed border-violet bg-violet-doux/40 p-4 sm:p-6">
          <h2 id="titre-surprise" className="flex items-center gap-2 text-xl font-semibold"><Sparkles aria-hidden="true" className="h-5 w-5 text-violet" /> Le pays surprise</h2>
          <p className="mt-1 text-sm text-encre-douce">{surprise.cause === "priorites" || surprise.cause === "repli" ? "Un pays auquel tu n’avais peut-être pas pensé, hors de ton top 3." : "Un pays qu’un seul de tes choix fait reculer, alors que sans ce choix il serait ton n° 1 ou ton n° 2."}</p>
          <div className="mt-4"><CarteSurprise s={surprise} remonter={() => remonter(surprise.ligne.pays.id)} voir={() => choisir(surprise.ligne.pays.id)} /></div>
        </section>
      )}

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

      {(!rienRepondu && suite.length > 0) || ecartes.length > 0 ? <section aria-labelledby="titre-tous" className="mt-10">
        <h2 id="titre-tous" className="text-xl font-semibold">Tous les pays</h2>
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

      <p className="mt-10 text-sm text-encre-douce">Tes réponses restent dans ton navigateur, sur cet appareil, même si tu fermes l’onglet : rien n’est envoyé, pas de compte, pas de cookie.</p>
      <EffacerReponses className="mt-1" apres={() => router.push("/")} />
      <PiedDePage liens={[{ href: "/methode", texte: "Comment on calcule" }]} />
    </main>
  );
}
