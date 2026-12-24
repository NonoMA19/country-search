// L'essentiel d'un pays en quelques chiffres, pour la page résultat : une valeur courte à lire en gros, un mot, et le tri
// entre « ce qui est fait pour toi » et « ce qui peut te gêner ». Aucun nouveau calcul : tout vient du détail du classement.
import { MESURES_ESSENTIELLES } from "@/config";
import { mesures, notes, notesFrance, quiz } from "./donnees";
import {
  ACCORD_A_SAVOIR, ACCORD_ARGUMENT, categorieDe, enviesDe, mesureSecteur, noteEffective, origineQuiParle, preferenceDe, preuveDe, valeurLisible,
  type Categorie, type Detail, type Etat, type Ligne,
} from "./moteur";
import type { Preuve } from "./donnees";
import type { Profil } from "./elements";

export type Chiffre = { grand: string; petit: string };
export type Avis = "bon" | "moyen" | "attention" | "inconnu";
export type Tuile = {
  mesure: string;
  nom: string; // « Heures de travail »
  chiffre: Chiffre | null; // « 35,1 h » et « par semaine » ; null : pas de nombre qui parle, le mot suffit
  mot: string; // « Semaines courtes »
  niveau: number | null; // de 1 à 5, seulement si « plus » veut dire « mieux »
  repere: { part: number; france: number; texte: string } | null; // la valeur et celle de la France sur une même échelle (0 à 1)
  rang: number | null; // « Ta priorité n° 2 »
  prefere: string | null; // « Tu préférais… », quand le pays va dans l'autre sens
  avis: Avis;
  categorie: Categorie;
  preuve: Preuve;
};

const PETITS: Record<string, string> = {
  emploi: "de chômage chez les jeunes",
  salaire: "brut par an, à prix égaux",
  francais: "Français pour 100 000 habitants",
};
// Des notes « sur 1 » qui ne disent rien en gros : on garde le mot.
const SANS_NOMBRE = new Set(["expression", "egalite-genre"]);

// « 6,1 % de chômage » → « 6,1 % » en gros, le reste en petit.
export function decouper(mesure: string, valeur: string | null, brut: unknown): Chiffre | null {
  if (!valeur || SANS_NOMBRE.has(mesure)) return null;
  if (mesure === "prix" && typeof brut === "number") {
    const d = Math.round(brut - 100);
    return d === 0 ? { grand: "Pareil", petit: "que les prix en France" } : { grand: `${d > 0 ? "+" : "−"}${Math.abs(d)}\u00a0%`, petit: d > 0 ? "plus cher qu’en France" : "moins cher qu’en France" };
  }
  const x = valeur.match(/^([−-]?[\d\u00a0\u202f ,]*\d(?:er|e)?)[\s\u00a0]*(%|\$|€|h(?=\s|$)|°C)?[\s\u00a0]*(.*)$/);
  if (!x) return null;
  const note = x[3].match(/^sur (\d+)$/);
  if (note) return { grand: `${x[1]}/${note[1]}`, petit: "" };
  return { grand: x[2] ? `${x[1].trim()}\u00a0${x[2]}` : x[1].trim(), petit: PETITS[mesure] ?? x[3] };
}

const nombre = (v: unknown): v is number => typeof v === "number" && v >= 0;
function repereFrance(paysId: string, mesure: string, texte: string | undefined): Tuile["repere"] {
  const v = notes[paysId]?.[mesure]?.valeur, n = notesFrance[mesure];
  if (mesure === "prix" || mesure === "soleil" || SANS_NOMBRE.has(mesure) || !texte || n?.statut !== "verifie" || !nombre(v) || !nombre(n.valeur)) return null;
  const max = Math.max(v, n.valeur) * 1.12;
  return max > 0 ? { part: v / max, france: n.valeur / max, texte } : null;
}
function chiffreFrance(mesure: string): string | undefined {
  const m = mesures[mesure], v = notesFrance[mesure]?.valeur;
  if (!m?.affichage || typeof v !== "number") return undefined;
  const texte = m.affichage.replace("{v}", v.toLocaleString("fr-FR", { maximumFractionDigits: m.decimales ?? 0 }).replace(/\u202f/g, "\u00a0"));
  return decouper(mesure, texte, v)?.grand;
}

const avisDe = (accord: number): Avis => (accord >= ACCORD_ARGUMENT ? "bon" : accord <= ACCORD_A_SAVOIR ? "attention" : "moyen");

function tuile(l: Ligne, mesure: string, avis: Avis, etat: Etat, d?: Detail): Tuile | null {
  const v = valeurLisible(l.pays.id, mesure, etat.profil);
  const m = mesures[mesure];
  if (!v || !m) return null;
  const envie = d?.origine.startsWith("envie:") ? enviesDe(etat).indexOf(d.origine.slice(6)) : -1;
  const pref = d && avis === "attention" ? preferenceDe(d, etat) : undefined;
  return {
    mesure, nom: m.court ?? m.nom, mot: v.mot, avis,
    chiffre: decouper(mesure, v.valeur, notes[l.pays.id]?.[mesure]?.valeur),
    niveau: d?.sens === "position" ? null : noteEffective(l.pays.id, mesure, etat.profil),
    repere: repereFrance(l.pays.id, mesure, chiffreFrance(mesure)),
    rang: envie >= 0 ? envie + 1 : null,
    prefere: pref ? `Tu préférais ${pref}` : null,
    categorie: categorieDe(mesure),
    preuve: preuveDe(l.pays.id, mesure, etat.profil),
  };
}

// Toutes les tuiles d'un pays : tes priorités d'abord, puis les sujets essentiels pour tout le monde (salaire, coût de la
// vie, sécurité, langue de travail), puis le reste par importance. Une seule par mesure (la plus importante gagne).
export function tuilesPays(l: Ligne, etat: Etat): Tuile[] {
  const vues = new Set<string>();
  const poids = (d: Detail) => d.poids * (Math.abs(d.accord - 0.5) + 0.5);
  const res: Tuile[] = [];
  const envie = (d: Detail) => (d.origine.startsWith("envie:") ? 2 : MESURES_ESSENTIELLES.includes(d.mesure) ? 1 : 0);
  for (const d of l.details.filter((x) => !x.neutre && origineQuiParle(x)).sort((a, b) => envie(b) - envie(a) || poids(b) - poids(a))) {
    if (vues.has(d.mesure)) continue;
    vues.add(d.mesure);
    const t = tuile(l, d.mesure, avisDe(d.accord), etat, d);
    if (t) res.push(t);
  }
  // Ton secteur : toujours montré quand il est connu, même s'il ne compte pas dans ton classement.
  const ms = mesureSecteur(etat.profil);
  const note = ms ? noteEffective(l.pays.id, ms, etat.profil) : null;
  if (ms && note !== null && !vues.has(ms)) {
    const t = tuile(l, ms, note >= 4 ? "bon" : note <= 2 ? "attention" : "moyen", etat);
    if (t) res.push(t);
  }
  return res;
}

export type Priorite = { id: string; nom: string; emoji?: string; avis: Avis; valeur: string | null; unite: string | null };
// Tes critères face à ce pays : respecté, en partie, non. Un critère sans aucune donnée pays n'est pas compté.
export function prioritesPays(l: Ligne, etat: Etat): Priorite[] {
  return enviesDe(etat).flatMap((id): Priorite[] => {
    const e = quiz.envies.find((x) => x.id === id);
    const d = l.details.filter((x) => x.origine === `envie:${id}`);
    if (!e || !d.length) return [];
    const surs = d.filter((x) => !x.neutre).sort((a, b) => b.poids - a.poids);
    if (!surs.length) return [{ id, nom: e.label, emoji: e.emoji, avis: "inconnu" as const, valeur: null, unite: null }];
    const total = surs.reduce((s, x) => s + x.poids, 0);
    const accord = surs.reduce((s, x) => s + x.accord * x.poids, 0) / total;
    return [{ id, nom: e.label, emoji: e.emoji, avis: avisDe(accord), ...valeurCourte(l.pays.id, surs[0].mesure, etat.profil) }];
  });
}
function valeurCourte(paysId: string, mesure: string, profil: Profil): { valeur: string | null; unite: string | null } {
  const v = valeurLisible(paysId, mesure, profil);
  const c = v && decouper(mesure, v.valeur, notes[paysId]?.[mesure]?.valeur);
  // Le prix dit « plus cher » ou « moins cher » selon le pays : l'unité commune est la France.
  return { valeur: c?.grand ?? v?.mot ?? null, unite: c ? (mesure === "prix" ? "par rapport à la France" : c.petit || mesures[mesure]?.court || null) : null };
}
