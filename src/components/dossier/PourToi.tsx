"use client";

import Link from "next/link";
import LienOfficiel from "@/components/LienOfficiel";
import Pastille from "@/components/Pastille";
import Signe, { type Ton } from "@/components/Signe";
import Volet from "@/components/Volet";
import BadgePorte from "@/components/resultat/BadgePorte";
import { BadgeFiabilite, FicheFaisabilite } from "@/components/resultat/Faisabilite";
import { useLigne } from "@/lib/ligne";
import { budgetDe, faisabilite } from "@/lib/moteur";
import { trouverPays } from "@/lib/pays";

// « Et pour toi ? » : tes réponses face aux conditions du pays (lues dans ton navigateur, rien n'est envoyé).
// D'abord combien, puis la prochaine étape ; la liste des conditions est dans le volet.
const COULEUR: Record<string, string> = { bon: "bg-succes-doux text-succes", attention: "bg-attention-doux text-attention", neutre: "bg-canvas text-encre-douce" };
function Compte({ n, mot, ton }: { n: number; mot: string; ton: Ton }) {
  return (
    <li className={`rounded-2xl p-3 ${COULEUR[ton]}`}>
      <p className="flex items-center justify-between text-3xl leading-none font-extrabold">{n}<Signe ton={ton} className="h-5 w-5" /></p>
      <p className="mt-1.5 text-sm leading-tight font-semibold text-encre">{mot}</p>
    </li>
  );
}

export default function PourToi({ paysId }: { paysId: string }) {
  const { etat, ligne } = useLigne(paysId);
  const p = trouverPays(paysId);
  if (!p) return null;
  if (!etat?.profil.age) {
    return <p className="mt-3 rounded-2xl border border-dashed border-bord-champ p-4 text-sm"><Link href="/quiz" className="lien">Fais le quiz</Link> pour voir ici les conditions que tu remplis déjà : âge, budget, nationalité.</p>;
  }
  const f = faisabilite(p, etat.profil, budgetDe(etat));
  return (
    <div className="mt-3 rounded-carte-grande border border-bord bg-blanc p-4 sm:p-5">
      {ligne && (
        <>
          <BadgePorte badge={ligne.porte.badge} />
          <p className="mt-2 font-medium">{ligne.porte.phrase}<Pastille preuve={ligne.porte.preuve} pays={p.nom} contexte={`la porte d’entrée (${ligne.porte.nom})`} /></p>
        </>
      )}
      {ligne && ligne.obstacles.length > 0 && (
        <ul className="mt-3 space-y-1.5" aria-label="Ce qui rend l’accès plus difficile">
          {ligne.obstacles.map((o) => <li key={o.texte} className="flex items-start gap-2 text-sm leading-snug"><Signe ton="attention" className="mt-0.5 h-4 w-4 text-attention" /><span className="min-w-0">{o.texte}</span></li>)}
        </ul>
      )}
      <ul className="mt-3 grid grid-cols-3 gap-2" aria-label="Tes conditions">
        <Compte n={f.remplies.length} mot={f.remplies.length > 1 ? "remplies" : "remplie"} ton="bon" />
        <Compte n={f.aRemplir.length} mot="à remplir" ton="attention" />
        <Compte n={f.aVerifier.length} mot="à vérifier" ton="neutre" />
      </ul>
      {f.etape && (
        <div className="mt-4">
          <p className="font-semibold">Ta prochaine étape : {f.etape.texte.charAt(0).toLowerCase() + f.etape.texte.slice(1)}</p>
          <LienOfficiel url={f.etape.url} nom={f.etape.nom} />
        </div>
      )}
      <div className="mt-4">
        <Volet titre="Voir les conditions une par une">
          <FicheFaisabilite f={{ ...f, etape: null }} />
          {ligne && <BadgeFiabilite f={ligne.fiabilite} paysId={paysId} />}
        </Volet>
      </div>
    </div>
  );
}
