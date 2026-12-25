"use client";

import Link from "next/link";
import { useState, ViewTransition, type ReactNode } from "react";
import { ArrowRight, ChevronDown, Download, FolderOpen } from "lucide-react";
import { ErreurPdf } from "@/components/BoutonDossier";
import Drapeau from "@/components/Drapeau";
import Pastille from "@/components/Pastille";
import SceneVille from "@/components/SceneVille";
import Signe from "@/components/Signe";
import BadgePorte from "@/components/resultat/BadgePorte";
import Compteur from "@/components/resultat/Compteur";
import { BadgeFiabilite, FicheFaisabilite, VisaCourt } from "@/components/resultat/Faisabilite";
import TuileChiffre, { GroupeTuiles } from "@/components/resultat/Tuiles";
import { prioritesPays, tuilesPays } from "@/lib/apercu";
import { mesures } from "@/lib/donnees";
import {
  CATEGORIES, LIBELLE_ACCES, aplatir, budgetDe, complementMesure, faisabilite, verdict, visaSimple,
  type Etat, type Ligne, type PointsPays,
} from "@/lib/moteur";
import { telechargerDossier } from "@/lib/pdf";
import { portrait } from "@/lib/portrait";

// Combien de chiffres en vue avant « Tous les chiffres » : l'essentiel, pas l'inventaire.
const MAX_BON = 4, MAX_GENE = 2;

// Un chiffre clé en haut de la fiche : le nombre en gros, une barre, un mot.
function Cle({ nom, children, part, mot }: { nom: string; children: ReactNode; part: number; mot: string }) {
  return (
    <li className="flex min-w-0 flex-col rounded-2xl border border-bord p-3">
      <p className="text-xs leading-tight font-semibold text-encre-douce sm:text-sm">{nom}</p>
      <p className="mt-auto pt-2 text-[1.625rem] leading-none font-extrabold tracking-tight sm:text-4xl">{children}</p>
      <span aria-hidden="true" className="mt-2.5 block h-2 overflow-hidden rounded-full bg-bord"><span className="jauge block h-full rounded-full bg-violet" style={{ width: `${part * 100}%` }} /></span>
      <p className="mt-1.5 text-xs leading-tight text-encre-douce">{mot}</p>
    </li>
  );
}

function Volet({ titre, sous, children }: { titre: string; sous?: string; children: ReactNode }) {
  return (
    <details className="group rounded-2xl border border-bord bg-blanc">
      <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-3 px-4 py-2">
        <span className="min-w-0"><span className="block font-semibold">{titre}</span>{sous && <span className="block text-sm text-encre-douce">{sous}</span>}</span>
        <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <div className="px-4 pb-4">{children}</div>
    </details>
  );
}

export default function FichePays({ ligne, rang, egalite, etat, points, provisoire, suivant, voirSuivant }: {
  ligne: Ligne; rang: number; egalite: string | null; etat: Etat; points: PointsPays; provisoire: boolean;
  suivant: Ligne | null; voirSuivant: () => void;
}) {
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState(false);
  const { porte, pays: p } = ligne;
  const visa = visaSimple(p, etat.profil);
  const fais = faisabilite(p, etat.profil, budgetDe(etat));
  const tuiles = tuilesPays(ligne, etat);
  // En vue : une seule tuile par priorité (le vol, pas aussi le décalage) ; le reste est dans « Tous les chiffres ».
  const vues = tuiles.filter((t, i) => !t.rang || tuiles.findIndex((x) => x.rang === t.rang) === i);
  const bons = vues.filter((t) => t.avis === "bon"), genes = vues.filter((t) => t.avis === "attention");
  // Une de tes priorités peut être ni bonne ni mauvaise ici : on le dit, au lieu de la taire.
  const moyens = vues.filter((t) => t.avis === "moyen" && t.rang);
  const prios = prioritesPays(ligne, etat);
  const tenues = prios.filter((x) => x.avis === "bon").length;
  const complement = tuiles.some((t) => t.mesure === "salaire") ? complementMesure(p.id, "salaire") : null;
  const vie = tuiles.some((t) => t.mesure === "indemnite-vie") ? complementMesure(p.id, "indemnite-vie") : null;

  const pdf = async () => {
    setEnCours(true);
    setErreur(false);
    try {
      await telechargerDossier({ pays: p, ligne, ...aplatir(points), alertes: porte.alertes, portrait: portrait(etat).map((x) => x.texte) });
    } catch {
      setErreur(true);
    } finally {
      setEnCours(false);
    }
  };

  return (
    <article data-scene="" className="rounded-carte-grande border border-bord bg-blanc shadow-sm">
      <ViewTransition name={`ville-${p.id}`} share="ville" default="none">
        <SceneVille pays={p} tour avance className="aspect-3/2 rounded-t-[17px] sm:aspect-2/1" sizes="(min-width: 1024px) 800px, (min-width: 672px) 640px, 100vw">
          {/* Toucher l'image ouvre aussi le dossier ; au clavier et au lecteur d'écran, le bouton du bas suffit. */}
          <Link href={`/pays/${p.id}`} tabIndex={-1} aria-hidden="true" data-ouvrir="" className="absolute inset-0 z-1" />
          <p className="scene-etiquette pointer-events-none top-4 left-4 tabular-nums">N° {rang}</p>
        </SceneVille>
      </ViewTransition>
      <div className="cascade relative z-1 -mt-5 rounded-carte-grande bg-blanc p-4 sm:p-6">
        <div className="flex items-center gap-3">
          <Drapeau iso2={p.iso2} className="h-9 w-13.5" />
          <div className="min-w-0 flex-1">
            <h3 className="text-2xl leading-tight font-bold break-words sm:text-3xl">{p.nom}</h3>
            <p className="font-semibold text-violet">{provisoire ? "Résultat provisoire" : verdict(Math.round(ligne.score))}{egalite && <span className="font-normal text-encre-douce"> · {egalite}</span>}</p>
          </div>
        </div>

        <ul className={`mt-4 grid gap-2 sm:gap-3 ${prios.length ? "grid-cols-3" : "grid-cols-2"}`} aria-label={`${p.nom} en bref`}>
          <Cle nom="Il te ressemble" part={ligne.ressemble / 100} mot="Tes goûts"><Compteur valeur={Math.round(ligne.ressemble)} suite={"\u00a0%"} /></Cle>
          <Cle nom="Il t’est accessible" part={ligne.acces / 100} mot={LIBELLE_ACCES(ligne.acces)}><Compteur valeur={Math.round(ligne.acces)} suite={"\u00a0%"} /></Cle>
          {prios.length > 0 && <Cle nom="Tes priorités" part={tenues / prios.length} mot={tenues > 1 ? "respectées" : "respectée"}><Compteur valeur={tenues} /><span className="text-lg font-bold text-encre-douce sm:text-xl">{"\u00a0"}sur{"\u00a0"}{prios.length}</span></Cle>}
        </ul>

        <div className="mt-7 grid gap-7 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] xl:gap-5 xl:[&>section:last-child>ul]:grid-cols-1">
          <GroupeTuiles titre="Fait pour toi" avis="bon" tuiles={bons.slice(0, MAX_BON)} pays={p.nom} vide="Aucune de tes réponses ne le met vraiment en avant : il est là faute de mieux." />
          <GroupeTuiles titre="Peut te gêner" avis="attention" tuiles={genes.slice(0, MAX_GENE)} pays={p.nom} vide="Rien ne va contre tes réponses." />
        </div>
        {moyens.length > 0 && <div className="mt-7"><GroupeTuiles titre="Entre les deux" avis="moyen" tuiles={moyens} pays={p.nom} vide="" /></div>}

        <section className="mt-7">
          <h4 className="text-lg font-bold">Peux-tu y aller ?</h4>
          <div className="mt-3 rounded-2xl bg-canvas p-4">
            <BadgePorte badge={porte.badge} />
            <p className="mt-2 font-medium">{porte.phrase}<Pastille preuve={porte.preuve} pays={p.nom} contexte={`la porte d’entrée (${porte.nom})`} /></p>
            {ligne.obstacles.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {ligne.obstacles.map((o) => <li key={o.texte} className="flex items-start gap-2 text-sm leading-snug"><Signe ton="attention" className="mt-0.5 h-4 w-4 text-attention" /><span className="min-w-0">{o.texte}</span></li>)}
              </ul>
            )}
          </div>
        </section>

        <div className="mt-4 space-y-2.5">
          <Volet titre="Les conditions et ton visa" sous={visa?.nom}>
            <FicheFaisabilite f={fais} />
            {ligne.accesAVerifier.map((t) => <p key={t} className="mt-3 text-sm text-encre-douce">{t} Rien n’est retiré pour ça.</p>)}
            {visa && <VisaCourt v={visa.lien?.url === fais.etape?.url ? { ...visa, lien: null } : visa} paysId={p.id} />}
          </Volet>
          <Volet titre="Tous les chiffres" sous={`${tuiles.length} données, avec leur source`}>
            {CATEGORIES.map((c) => {
              const liste = tuiles.filter((t) => t.categorie === c.id);
              return liste.length > 0 && (
                <section key={c.id} className="mt-4 first:mt-0">
                  <h5 className="font-semibold">{c.nom}</h5>
                  <ul className="mt-2 grid grid-cols-2 gap-2 max-[340px]:grid-cols-1 sm:grid-cols-3">{liste.map((t) => <TuileChiffre key={t.mesure} t={t} pays={p.nom} petite />)}</ul>
                </section>
              );
            })}
            {[complement, vie].filter(Boolean).map((t) => <p key={t} className="mt-3 text-sm text-encre-douce">{t}</p>)}
            <BadgeFiabilite f={ligne.fiabilite} paysId={p.id} />
            {ligne.neutres.length > 0 && <p className="mt-2 text-sm text-encre-douce">Compté à 50 % faute de donnée vérifiée : {ligne.neutres.map((m) => mesures[m]?.court ?? m).join(", ")}.</p>}
            {ligne.manquantes.length > 0 && <p className="mt-2 text-sm text-encre-douce">À vérifier, donc pas compté : {ligne.manquantes.map((m) => mesures[m]?.court ?? m).join(", ")}.</p>}
          </Volet>
        </div>
        {/* Des données manquent : on le dit sans attendre que la personne ouvre un volet. */}
        {ligne.fiabilite.niveau !== "complete" && (
          <p className="mt-3 flex items-start gap-2 text-sm text-encre-douce"><Signe ton="neutre" className="mt-0.5 h-4 w-4" /><span className="min-w-0">Données partielles : {ligne.fiabilite.disponibles} de tes {ligne.fiabilite.total} critères ont une valeur pour ce pays.</span></p>
        )}

        <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
          <Link href={`/pays/${p.id}`} className="btn-principal min-w-0 px-5"><FolderOpen aria-hidden="true" className="h-5 w-5" /> Ouvrir le dossier</Link>
          <button type="button" onClick={pdf} disabled={enCours} className="btn-secondaire min-w-0 px-5"><Download aria-hidden="true" className="h-5 w-5" /> {enCours ? "Préparation…" : "Télécharger le PDF"}</button>
          {suivant && <button type="button" onClick={voirSuivant} className="btn-discret min-w-0 text-violet sm:ml-auto lg:hidden">Voir {suivant.pays.le} <ArrowRight aria-hidden="true" className="h-4 w-4" /></button>}
        </div>
        <ErreurPdf visible={erreur} />
      </div>
    </article>
  );
}
