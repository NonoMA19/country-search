// Contraste des couleurs de la direction artistique (brief docs/DA.md, sections 4.2, 13, 20.7 et 21), pour tout le site.
// 1. Part des couleurs du brief (marque fixe) et des versions foncées proposées en 20.7.
// 2. Pour chaque couleur ajustable, baisse sa luminosité (teinte et saturation gardées) jusqu'à ce que
//    chaque paire où elle sert passe : 4,5:1 pour du texte, 3:1 pour une icône ou un trait.
// 3. Écrit src/app/tokens.css (les couleurs de tout le site, lues par globals.css et les prototypes),
//    src/app/prototypes/contrastes.json (lu par /prototypes/systeme) et docs/prototypes/contrastes.md.
// Usage : npm run contraste
import fs from "node:fs";

// ---------- Couleurs de départ ----------
// « fixe » : couleur de marque du brief, jamais modifiée. Les autres partent de la valeur du brief et peuvent foncer.
const C = {
  violet: { hex: "#5B4BDB", fixe: true, nom: "Violet Orizo", role: "Action principale : boutons, sélection, liens, focus, progression" },
  menthe: { hex: "#2EC4A0", fixe: true, nom: "Menthe", role: "Catégorie « Vivre » (repère vif) ; illustrations" },
  corail: { hex: "#FF7A59", fixe: true, nom: "Corail", role: "Catégorie « Culture au travail » (repère vif) ; illustrations" },
  jaune: { hex: "#F3CA61", fixe: true, nom: "Jaune solaire", role: "Mot mis en avant ; illustrations" },
  bleu: { hex: "#B8DCEC", fixe: true, nom: "Bleu clair", role: "Mobilité et visas (repère vif) ; illustrations" },
  encre: { hex: "#2A2350", fixe: true, nom: "Encre", role: "Titres et texte courant" },
  canvas: { hex: "#F7F7F3", fixe: true, nom: "Blanc cassé", role: "Fond de page" },
  blanc: { hex: "#FFFFFF", fixe: true, nom: "Blanc", role: "Surfaces : cartes, champs, panneaux" },
  "violet-doux": { hex: "#EEEAFE", fixe: true, nom: "Violet pâle", role: "Fond sélectionné, catégorie « Travailler », mise en avant" },
  "menthe-doux": { hex: "#E3F7F1", fixe: true, nom: "Menthe pâle", role: "Fond pâle « Vivre »" },
  "corail-doux": { hex: "#FFF0EA", fixe: true, nom: "Corail pâle", role: "Fond pâle « Culture au travail »" },
  "jaune-doux": { hex: "#FFF6D8", fixe: true, nom: "Jaune pâle", role: "Fond pâle (réserve)" },
  "bleu-doux": { hex: "#EAF3F8", fixe: true, nom: "Bleu pâle", role: "Fond pâle mobilité, piste de la jauge d’accès" },
  // Versions foncées (20.7) : icônes, traits et textes.
  "violet-fonce": { hex: "#4A3BC4", fixe: true, nom: "Violet foncé (survol du bouton)", role: "Survol et appui du bouton principal" },
  "menthe-fonce": { hex: "#1B7A64", nom: "Menthe foncée", role: "Texte et icône « Vivre »" },
  "corail-fonce": { hex: "#B8432A", nom: "Corail foncé", role: "Texte et icône « Culture au travail »" },
  "jaune-fonce": { hex: "#8A6508", nom: "Jaune foncé", role: "Texte et icône sur jaune (réserve, aucun usage aujourd’hui)" },
  "bleu-fonce": { hex: "#26739A", nom: "Bleu foncé", role: "Texte et icône mobilité, jauge d’accès" },
  // Texte secondaire et survol : ajoutés au brief, validés le 29 novembre (section 21).
  "encre-douce": { hex: "#615C80", fixe: true, nom: "Encre douce (texte secondaire)", role: "Texte secondaire : sources, dates, descriptions" },
  // Couleurs sémantiques (refonte de présentation, bloc 0) : vert = bon pour toi, orange = attention, rouge = bloquant.
  // Trois tons par sens, d'une même teinte vive (harmonisée avec le violet) :
  // « -vif » pour les aplats, jauges, icônes et bordures (3:1 au moins), et le texte large et gras en blanc dessus ;
  // le ton sans suffixe pour le texte courant (4,5:1) ; « -doux » pour les fonds pâles. Jamais la couleur seule : toujours un libellé et une forme.
  "succes-vif": { hex: "#12B76A", nom: "Vert vif (bon pour toi)", role: "Aplat, jauge, icône ✓ ; texte large en blanc dessus" },
  "attention-vif": { hex: "#F97316", nom: "Orange vif (attention)", role: "Aplat, jauge, icône ! ; texte large en blanc dessus" },
  "erreur-vif": { hex: "#F04438", nom: "Rouge vif (bloquant)", role: "Aplat, jauge, icône ⛔ ; texte large en blanc dessus" },
  succes: { hex: "#12B76A", nom: "Vert (texte)", role: "Texte d'un statut positif, toujours avec un libellé" },
  attention: { hex: "#F97316", nom: "Orange (texte)", role: "Texte d'un statut « attention »" },
  erreur: { hex: "#F04438", nom: "Rouge (texte)", role: "Texte d'un statut bloquant ou d'une erreur de champ" },
  "succes-doux": { hex: "#E6F7EE", fixe: true, nom: "Vert pâle", role: "Fond du statut positif" },
  "attention-doux": { hex: "#FEF1DE", fixe: true, nom: "Orange pâle", role: "Fond du statut « attention »" },
  "erreur-doux": { hex: "#FEEBE9", fixe: true, nom: "Rouge pâle", role: "Fond du statut bloquant" },
  // Bordure standard : décorative (la carte se reconnaît à son contenu), pas soumise au 3:1.
  bord: { hex: "#E4E1EE", fixe: true, nom: "Bordure gris-lavande", role: "Bordure des cartes (décorative)" },
  // Bordure des champs et des listes : c'est leur seul contour, elle doit atteindre 3:1 (WCAG 1.4.11). Part d'un gris-lavande clair.
  "bord-champ": { hex: "#B4B0C8", nom: "Bordure de champ", role: "Contour des champs et des listes déroulantes" },
};

// ---------- Paires réellement utilisées (prototypes et vrai site) ----------
// [premier plan, fond, "texte" | "trait", où]
const FONDS_CLAIRS = ["blanc", "canvas"];
const P = [];
const ajoute = (avant, fonds, sorte, ou) => fonds.forEach((f) => P.push([avant, f, sorte, ou]));
ajoute("encre", ["blanc", "canvas", "violet-doux", "menthe-doux", "corail-doux", "jaune-doux", "bleu-doux"], "texte", "titres et texte courant");
ajoute("encre-douce", ["blanc", "canvas", "violet-doux"], "texte", "texte secondaire, sources, dates");
ajoute("blanc", ["violet", "violet-fonce"], "texte", "bouton principal (repos, survol)");
ajoute("violet", ["blanc", "canvas", "violet-doux"], "texte", "liens, libellé « Sélectionné »");
for (const c of ["menthe", "corail", "bleu"]) {
  ajoute(`${c}-fonce`, [...FONDS_CLAIRS, `${c}-doux`], "texte", "repère de catégorie (texte de la pastille)");
}
for (const s of ["succes", "attention", "erreur"]) ajoute(s, [...FONDS_CLAIRS, `${s}-doux`], "texte", "statut avec libellé");
ajoute("violet", ["blanc", "canvas", "violet-doux"], "trait", "bordure sélectionnée, anneau de focus, coche, barre de progression");
for (const c of ["menthe", "corail", "bleu"]) ajoute(`${c}-fonce`, FONDS_CLAIRS, "trait", "icône de catégorie");
ajoute("bord-champ", FONDS_CLAIRS, "trait", "contour d'un champ ou d'une liste");
ajoute("erreur", ["blanc"], "trait", "contour d'un champ en erreur");
// Paires du vrai site (lot 1) en plus de celles des prototypes.
ajoute("encre", ["bord"], "texte", "bouton désactivé (site)");
ajoute("blanc", ["encre"], "texte", "badge « porte difficile » (résultat)");
ajoute("violet", ["bord"], "trait", "barre de progression, thermomètre, jauges sur leur piste (site)");
ajoute("encre-douce", ["canvas"], "trait", "repère du milieu des jauges du départage (site)");
// Couleurs vives : aplats, jauges, icônes et bordures (3:1), et texte large et gras en blanc dessus (3:1, WCAG 1.4.3).
for (const s of ["succes-vif", "attention-vif", "erreur-vif"]) {
  ajoute(s, [...FONDS_CLAIRS, s.replace("-vif", "-doux")], "trait", "icône, bordure, jauge (bon, attention, bloquant)");
  ajoute("blanc", [s], "trait", "texte large et gras en blanc sur l'aplat (boutons des limites)");
}
// Décors du seuil de température : l'encre reste lisible sur chaque teinte.
ajoute("encre", ["bleu-doux", "bord", "menthe-doux", "jaune-doux", "corail-doux"], "texte", "décor des seuils (site)");
// Les couleurs vives du brief en icône ou trait : contrôle seulement (elles restent réservées aux illustrations et aux aplats).
const CONTROLES = [["jaune-fonce", "blanc"], ["jaune-fonce", "jaune-doux"], ["encre", "menthe"], ["encre", "corail"], ["encre", "jaune"], ["menthe", "blanc"], ["corail", "blanc"], ["jaune", "blanc"], ["bleu", "blanc"], ["menthe", "canvas"], ["corail", "canvas"], ["jaune", "canvas"], ["bleu", "canvas"], ["blanc", "corail"], ["blanc", "menthe"], ["bord", "blanc"]];

// ---------- Calcul (WCAG 2.2) ----------
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const lum = (h) => { const [r, g, b] = rgb(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
function versHsl(h) {
  const [r, g, b] = rgb(h); const max = Math.max(r, g, b), min = Math.min(r, g, b); const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min; const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const hue = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [hue / 6, s, l];
}
function versHex([h, s, l]) {
  const f = (n) => { const k = (n + h * 12) % 12; const a = s * Math.min(l, 1 - l); return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
  return "#" + [f(0), f(8), f(4)].map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
}
const seuil = (sorte) => (sorte === "texte" ? 4.5 : 3);

// ---------- Ajustement ----------
const depart = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, v.hex]));
const final = { ...depart };
for (const [cle, def] of Object.entries(C)) {
  if (def.fixe) continue;
  const paires = P.filter((p) => p[0] === cle || p[1] === cle);
  const passe = () => paires.every(([a, f, s]) => ratio(final[a], final[f]) >= seuil(s));
  const hsl = versHsl(final[cle]);
  // Fond foncé (bouton) : le texte blanc passe en fonçant aussi. Dans tous les cas on fonce par pas de 0,5 %.
  while (!passe() && hsl[2] > 0.05) { hsl[2] -= 0.005; final[cle] = versHex(hsl); }
}

// ---------- Rapport ----------
const f2 = (x) => x.toFixed(2).replace(".", ",");
const lignes = P.map(([a, f, s, ou]) => ({ a, f, s, ou, r: ratio(final[a], final[f]), r0: ratio(depart[a], depart[f]) }));
const echecs = lignes.filter((l) => l.r < seuil(l.s));
const md = [
  "# Contrastes de la direction artistique (prototypes et site)",
  "",
  "Généré par `npm run contraste` (`scripts/contraste.mjs`). Formule WCAG 2.2. Seuils : 4,5:1 pour le texte, 3:1 pour les icônes et les traits qui portent une information.",
  "Les couleurs de marque du brief ne bougent pas. Les versions foncées et le texte secondaire foncent, teinte gardée, jusqu'à passer partout où ils servent.",
  "",
  "## Valeurs finales",
  "",
  "| Token | Couleur | Départ (brief) | Final | Ajusté |",
  "|---|---|---|---|---|",
  ...Object.entries(C).map(([k, v]) => `| \`--${k}\` | ${v.nom} | ${depart[k]} | ${final[k]} | ${depart[k] !== final[k] ? "oui" : ""} |`),
  "",
  "## Paires utilisées",
  "",
  "| Premier plan | Fond | Usage | Seuil | Avant | Après | |",
  "|---|---|---|---|---|---|---|",
  ...lignes.map((l) => `| ${l.a} ${final[l.a]} | ${l.f} ${final[l.f]} | ${l.ou} | ${seuil(l.s) === 3 ? "3:1" : "4,5:1"} | ${f2(l.r0)} | ${f2(l.r)} | ${l.r >= seuil(l.s) ? "✓" : "✗"} |`),
  "",
  "## Contrôles : couleurs vives du brief hors texte",
  "",
  "Elles restent réservées aux illustrations, aux aplats et aux décors. Jamais en texte ni en icône seule.",
  "",
  "| Premier plan | Fond | Ratio | Icône ou trait (3:1) | Texte (4,5:1) |",
  "|---|---|---|---|---|",
  ...CONTROLES.map(([a, f]) => { const r = ratio(final[a], final[f]); return `| ${a} ${final[a]} | ${f} ${final[f]} | ${f2(r)} | ${r >= 3 ? "✓" : "✗"} | ${r >= 4.5 ? "✓" : "✗"} |`; }),
  "",
];
fs.mkdirSync("docs/prototypes", { recursive: true });
fs.writeFileSync("docs/prototypes/contrastes.md", md.join("\n"));

const css = [
  "/* Généré par npm run contraste (scripts/contraste.mjs). Ne pas modifier à la main. */",
  "/* Couleurs de la direction artistique (docs/DA.md, sections 13, 20.7 et 21), pour tout le site et les prototypes. */",
  "/* Utilisées par globals.css (@theme : bg-violet, text-encre-douce…) et par les prototypes (var(--violet)…). */",
  ":root {",
  ...Object.keys(C).map((k) => `  --${k}: ${final[k]};`),
  "}",
  "",
].join("\n");
fs.writeFileSync("src/app/tokens.css", css);

// Pour la page système : chaque couleur, son rôle et ses ratios dans les paires où elle sert.
const json = {
  _: "Généré par npm run contraste (scripts/contraste.mjs). Ne pas modifier à la main.",
  couleurs: Object.entries(C).map(([k, v]) => ({ token: k, nom: v.nom, role: v.role, hex: final[k], ajuste: depart[k] !== final[k] })),
  paires: lignes.map((l) => ({ avant: l.a, fond: l.f, usage: l.ou, seuil: seuil(l.s), ratio: Math.round(l.r * 100) / 100 })),
  controles: CONTROLES.map(([a, f]) => ({ avant: a, fond: f, ratio: Math.round(ratio(final[a], final[f]) * 100) / 100 })),
};
fs.writeFileSync("src/app/prototypes/contrastes.json", JSON.stringify(json, null, 2) + "\n");

console.log(Object.keys(C).filter((k) => depart[k] !== final[k]).map((k) => `${k} ${depart[k]} → ${final[k]}`).join("\n") || "Aucun ajustement.");
console.log(echecs.length ? `${echecs.length} paire(s) encore sous le seuil.` : `${lignes.length} paires : toutes passent.`);
