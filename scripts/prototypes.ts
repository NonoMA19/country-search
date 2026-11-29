// Écrit src/app/prototypes/donnees.json : les vraies données que montrent les prototypes de direction artistique
// (/prototypes/destinations, /prototypes/resultat, /prototypes/visa). Rien n'est écrit à la main : le profil type
// « Karim » de scripts/profils.ts passe par le vrai moteur (comme dans npm run simulation), puis on garde ce qui s'affiche.
// Le moteur et content/ ne sont pas modifiés. Usage : npm run prototypes
import fs from "node:fs";
import { dateFr, phraseIndemniteVie, portes, RAPPEL_VIE, sources, vie, type Preuve } from "@/lib/donnees";
import { ageMax, aplatir, budgetDe, calculer, CATEGORIES, completudePays, faisabilite, LIBELLE_ACCES, LIBELLE_LIE, pointsPays, verdict, visaSimple } from "@/lib/moteur";
import { pays } from "@/lib/pays";
import { hasard, parcoursAuHasard } from "./hasard";
import { PROFILS_FIXES, repondeurFixe } from "./profils";

const PROFIL = PROFILS_FIXES.find((p) => p.nom.startsWith("c)"))!;
const etat = parcoursAuHasard(hasard(PROFIL.graine * 1000 + 7), { passer: 0, repondeur: repondeurFixe(PROFIL) });
const lignes = calculer(etat);
const classables = lignes.filter((l) => !l.ecart && !l.peuDeDonnees);
const rang = (id: string) => { const i = classables.findIndex((l) => l.pays.id === id); return i < 0 ? null : i + 1; };
const source = (p: Preuve) => ({ type: p.type, source: p.source, lien: p.page ?? p.lien, verifieLe: p.verifieLe ? dateFr(p.verifieLe) : null, annee: p.annee ?? null });

const japon = lignes.find((l) => l.pays.id === "japon")!;
const points = pointsPays(japon, etat);
const budget = budgetDe(etat);

const sortie = {
  _: "Généré par npm run prototypes (scripts/prototypes.ts). Ne pas modifier à la main.",
  genereLe: new Date().toISOString().slice(0, 10),
  profil: PROFIL.nom.replace(/^c\)\s*/, ""),
  ecrans: etat.ordre.length,
  destinations: pays.map((p) => {
    const l = lignes.find((x) => x.pays.id === p.id)!;
    return {
      id: p.id, nom: p.nom, ville: p.ville, famille: p.famille, zone: p.zone,
      ressemble: l.sansDonnees ? null : Math.round(l.ressemble), acces: l.acces, score: l.sansDonnees ? null : Math.round(l.score),
      libelleAcces: LIBELLE_ACCES(l.acces), rang: rang(p.id), ecart: l.ecart,
    };
  }),
  japon: {
    rang: rang("japon"),
    top3: classables.slice(0, 3).map((l) => ({ id: l.pays.id, nom: l.pays.nom, score: Math.round(l.score) })),
    score: Math.round(japon.score), ressemble: Math.round(japon.ressemble), acces: japon.acces,
    verdict: verdict(japon.score), libelleAcces: LIBELLE_ACCES(japon.acces),
    obstacles: japon.obstacles.map((o) => ({ texte: o.texte, points: o.points })),
    fiabilite: japon.fiabilite, completude: completudePays("japon"),
    categories: CATEGORIES.map((c) => ({
      id: c.id, nom: c.nom,
      pour: points[c.id].pour.map((x) => ({ texte: x.texte, ...source(x.preuve) })),
      savoir: points[c.id].savoir ? { texte: points[c.id].savoir!.texte, ...source(points[c.id].savoir!.preuve) } : null,
    })),
    nbPour: aplatir(points).pour.length,
    faisabilite: faisabilite(japon.pays, etat.profil, budget),
    visaSimple: visaSimple(japon.pays, etat.profil),
    portes: portes("japon"),
    vie: phraseIndemniteVie("japon"),
    viePresence: vie.presence?.japon ?? null,
    vieRegle: { texte: vie.texte, source: sources[vie.source ?? ""]?.nom ?? null, lien: vie.lien, verifieLe: vie.verifieLe ? dateFr(vie.verifieLe) : null },
    libelleLie: LIBELLE_LIE,
    rappelVie: RAPPEL_VIE,
    // La situation du profil type, telle que le moteur la lit.
    situation: { age: etat.profil.age ?? null, ageMax: ageMax(etat.profil), budget: budget?.min ?? null, objectif: etat.profil.objectif ?? null, nationalite: etat.reponses.nationalite ?? null },
    vieAgeOk: (() => { const a = ageMax(etat.profil); return a === null ? null : a <= vie.ageMaxCandidature; })(),
    // Les noms des sources citées par les portes du Japon (visa, PVT, VIE).
    sources: Object.fromEntries([...new Set([...portes("japon").flatMap((x) => [x.source, x.detail?.source, x.saison?.source]), vie.presence?.japon?.source].filter((x): x is string => !!x))].map((id) => [id, { nom: sources[id]?.nom ?? id, url: sources[id]?.url ?? null }])),
  },
};
fs.writeFileSync("src/app/prototypes/donnees.json", JSON.stringify(sortie, null, 2) + "\n");
console.log(`Profil : ${sortie.profil} (${sortie.ecrans} écrans). Japon : n° ${sortie.japon.rang}, ${sortie.japon.score} % (ressemble ${sortie.japon.ressemble} %, accessible ${sortie.japon.acces} %).`);
