import { Fragment, type ReactNode } from "react";
import { AvecDefinitions } from "@/components/Definition";

// Un texte court balisé à la main : ** autour d'un passage le met en gras ; les mots du glossaire (PVT, VIE…) reçoivent
// leur infobulle. Utilisé par la consigne et le cadre explicatif. Aucune autre syntaxe : pas de HTML dans le contenu.
export function LigneRiche({ texte }: { texte: string }) {
  const morceaux = texte.split(/\*\*(.+?)\*\*/g);
  return <>{morceaux.map((m, i) => (i % 2 ? <strong key={i}>{m}</strong> : <Fragment key={i}><AvecDefinitions texte={m} /></Fragment>))}</>;
}

// Une idée par ligne : chaque ligne du texte (séparées par \n) devient un bloc.
export function LignesRiches({ texte }: { texte: string }): ReactNode {
  return texte.split("\n").filter(Boolean).map((l, i) => <span key={i}><LigneRiche texte={l} /></span>);
}
