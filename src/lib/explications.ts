// Le cadre explicatif (refonte, bloc 0) : comment répondre à un format, dit en entier la première fois que ce format
// apparaît dans ton parcours, puis plus jamais (les écrans suivants du même format gardent seulement leur consigne).
// Rien ici ne change le calcul : c'est du texte d'interface.
import { trouverElement, type Element } from "./donnees";
import type { Etat } from "./moteur";

export type FamilleFormat = "classement" | "swipe" | "echelle" | "aveugle" | "limites";

export const EXPLICATIONS: Record<FamilleFormat, string> = {
  classement: "**Appuie sur une carte et glisse-la** vers le haut ou le bas.\nTu peux aussi utiliser les **flèches**.",
  swipe: "**Une carte à la fois.**\nTu peux aussi toucher les boutons ✕ et ✓ sous la carte.",
  echelle: "Choisis **A** ou **B**, puis la force de ton choix.\n« Plutôt » pèse **deux fois plus** que « Un peu ».",
  aveugle: "Les **noms sont cachés** : choisis sur ces repères seuls.\nUne barre **verte** veut dire « bon pour toi ». Une barre violette, une affaire de goût.",
  limites: "Dis si ça te gênerait.\nUne limite ne retire **aucun pays** : elle le rend **moins accessible** pour toi.",
};

export function familleDe(el: Element): FamilleFormat | null {
  switch (el.type) {
    case "classement": return "classement";
    case "swipe": return "swipe";
    case "blind-test": return "aveugle";
    // La distance en trois cartes illustrées n'a pas de boutons : elle a son propre encart (content/quiz.json).
    case "tri-limites": return el.cartes ? null : "limites";
    case "dilemme": return el.echelle ? "echelle" : null;
    default: return null;
  }
}

// Vrai si aucun élément de la même famille n'a été montré avant celui-ci dans ton parcours.
// Un élément déjà répondu (revu depuis le portrait) se compare aux éléments répondus avant lui.
export function premiereFois(el: Element, etat: Etat | undefined): boolean {
  const f = familleDe(el);
  if (!f) return false;
  if (!etat) return true;
  const i = etat.ordre.indexOf(el.id);
  const avant = i === -1 ? etat.ordre : etat.ordre.slice(0, i);
  return !avant.some((id) => { const e = trouverElement(id); return !!e && familleDe(e) === f; });
}

// Le texte du cadre pour cet écran, ou null.
export function explicationDe(el: Element, etat: Etat | undefined): string | null {
  const f = familleDe(el);
  return f && premiereFois(el, etat) ? EXPLICATIONS[f] : null;
}
