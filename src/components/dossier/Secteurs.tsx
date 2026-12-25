"use client";

import Emoji from "@/components/Emoji";
import Pastille from "@/components/Pastille";
import Volet from "@/components/Volet";
import { mesures, notes, preuveMesure, trouverElement } from "@/lib/donnees";
import { useLigne } from "@/lib/ligne";
import { mesureSecteur, paysCouverts } from "@/lib/moteur";

// Les secteurs qui pèsent le plus dans l'emploi du pays, et le tien s'il est connu. Les autres sont dans un volet.
const MAX = 4;

type Secteur = { id: string; nom: string; emoji?: string; note: number | null; rapport: number; mot: string };
function Liste({ liste, mien, paysId, nom }: { liste: Secteur[]; mien: string | null; paysId: string; nom: string }) {
  return (
    <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
      {liste.map((s) => (
        <li key={s.id} className={`flex items-center gap-3 rounded-2xl border p-3 ${s.id === mien ? "border-violet bg-violet-doux" : "border-bord bg-blanc"}`}>
          {s.emoji && <Emoji nom={s.emoji} className="h-9 w-9" />}
          <span className="min-w-0 flex-1 leading-snug">
            {s.id === mien && <span className="block text-xs font-semibold text-violet">Ton secteur</span>}
            <span className="block font-semibold">{s.nom}</span>
            <span className="block text-sm text-encre-douce">{s.mot}</span>
          </span>
          <Pastille compacte preuve={preuveMesure(paysId, s.id)} pays={nom} contexte={s.nom} />
        </li>
      ))}
    </ul>
  );
}

export default function Secteurs({ paysId, nom }: { paysId: string; nom: string }) {
  const { etat } = useLigne(paysId);
  const el = trouverElement("secteur");
  const tous = (el?.type === "choix-cartes" ? el.options : []).flatMap((o) => {
    const m = mesures[`secteur-${o.id}`];
    if (!m || paysCouverts(m.id) === 0) return [];
    const n = notes[paysId]?.[m.id];
    const note = n?.statut === "verifie" ? n.note : null;
    // Combien de fois la médiane des pays du site : ce qui fait qu'un secteur est fort ici, au-delà de sa taille.
    const rapport = note !== null && typeof n?.valeur === "number" && n.mediane ? n.valeur / n.mediane : 0;
    return [{ id: m.id, nom: o.label, emoji: o.emoji, note, rapport, mot: note === null ? "À vérifier" : (m.etiquettes ?? m.mots)[note - 1] }];
  }).sort((a, b) => (b.note ?? 0) - (a.note ?? 0) || b.rapport - a.rapport);
  if (!tous.length) return null;
  if (tous.every((s) => s.note === null)) return <p className="mt-2 text-sm text-encre-douce">À vérifier : pas encore de donnée comparable pour ce pays.<Pastille compacte preuve={preuveMesure(paysId, tous[0].id)} pays={nom} contexte="les secteurs" /></p>;
  const mien = etat ? mesureSecteur(etat.profil) : null;
  const forts = tous.filter((s) => (s.note ?? 0) >= 4 && s.id !== mien).slice(0, mien ? MAX - 1 : MAX);
  const vus = [...tous.filter((s) => s.id === mien), ...forts];
  const reste = tous.filter((s) => !vus.includes(s));
  return (
    <>
      <p className="mt-1 text-sm text-encre-douce">Leur part dans l’emploi, comparée aux autres pays du site. Ce n’est pas le nombre d’offres.</p>
      {vus.length > 0 ? <Liste liste={vus} mien={mien} paysId={paysId} nom={nom} /> : <p className="mt-3">Aucun secteur ne sort nettement du lot ici.</p>}
      {reste.length > 0 && <div className="mt-3"><Volet titre="Les autres secteurs" sous={`${reste.length} secteurs`}><Liste liste={reste} mien={mien} paysId={paysId} nom={nom} /></Volet></div>}
    </>
  );
}
