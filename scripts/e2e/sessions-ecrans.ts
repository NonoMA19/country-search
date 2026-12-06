// Une session prête pour chaque écran du quiz : l'état juste avant que l'élément soit posé (rien n'est encore répondu sur
// cet écran). Plusieurs parcours au hasard (graines fixes) pour atteindre les écrans conditionnels (relances, VIE, famille…).
// Usage : node --import ./scripts/chargeur.mjs scripts/e2e/sessions-ecrans.ts sortie.json
import fs from "node:fs";
import { hasard, reponseAuHasard } from "../hasard";
import { quiz } from "@/lib/donnees";
import { PASSER } from "@/lib/elements";
import { ETAT_VIDE, etatDepart, repondre, type Etat } from "@/lib/moteur";
import { prochainElement } from "@/lib/parcours";
import { SESSION_VIDE } from "@/lib/memoire";

const ecrans: Record<string, unknown> = {};
let final: Etat | null = null;
// Des réponses forcées pour ouvrir les écrans conditionnels : [élément, réponse] tentés à tour de rôle.
const FORCES: Record<string, string[]> = {
  motivation: ["argent", "langue", "carriere", "aventure"],
  objectif: ["stage-vie", "aventure", "premier-poste", "carriere"],
  compagnie: ["couple", "famille", "seul"],
  nationalite: ["oui", "non"],
};
for (let g = 0; g < 24; g++) {
  const r = hasard(100 + g);
  let etat = etatDepart({ ...ETAT_VIDE, graine: 1000 + g });
  for (let n = 0; n < 90; n++) {
    const el = prochainElement(etat);
    if (!el) break;
    if (!ecrans[el.id]) ecrans[el.id] = { ...SESSION_VIDE, etat, chapitresVus: [1, 2, 3, 4, 5] };
    let v = el.id === "envies" ? ["salaire", "travail", "securite", "climat", "nature"] : reponseAuHasard(el, etat, r);
    const f = FORCES[el.id];
    if (f) { const id = f[g % f.length]; if (("options" in el ? (el.options as { id: string }[]) : []).some((o) => o.id === id)) v = id; }
    try { etat = repondre(etat, el.id, v); } catch { etat = repondre(etat, el.id, PASSER); }
  }
  if (!final && g === 0) final = etat;
}
const manquants = quiz.elements.map((e) => e.id).filter((id) => !ecrans[id]);
ecrans["_resultat"] = { ...SESSION_VIDE, etat: final, etape: { t: "portrait" }, chapitresVus: [1, 2, 3, 4, 5] };
ecrans["_intuition"] = { ...SESSION_VIDE, etat: final, etape: { t: "intuition" }, chapitresVus: [1, 2, 3, 4, 5] };
fs.writeFileSync(process.argv[2] ?? "ecrans.json", JSON.stringify(ecrans));
console.log(`${Object.keys(ecrans).length} sessions ; écrans jamais atteints : ${manquants.join(", ") || "aucun"}`);
