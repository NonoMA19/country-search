import Pastille from "@/components/Pastille";
import Signe, { type Ton } from "@/components/Signe";
import type { Avis, Tuile } from "@/lib/apercu";

// Une donnée = une tuile : la valeur en gros, le mot en gras, et le reste en petit. La source s'ouvre avec le ⓘ.
export const TON: Record<Avis, { signe: Ton; texte: string; mot: string; fond: string }> = {
  bon: { signe: "bon", texte: "text-succes", mot: "Bon pour toi", fond: "bg-succes-doux" },
  moyen: { signe: "moyen", texte: "text-violet", mot: "Moyen", fond: "bg-violet-doux" },
  attention: { signe: "attention", texte: "text-attention", mot: "Peut te gêner", fond: "bg-attention-doux" },
  inconnu: { signe: "neutre", texte: "text-encre-douce", mot: "Pas de donnée", fond: "bg-canvas" },
  info: { signe: "neutre", texte: "text-encre-douce", mot: "", fond: "bg-canvas" },
};
const BARRE: Record<Avis, string> = { bon: "bg-succes", moyen: "bg-violet", attention: "bg-attention", inconnu: "bg-bord-champ", info: "bg-violet" };

// « dossier » : le nom reste toujours en vue, et ton avis (si le quiz est fait) s'ajoute en une ligne. « texte » : la phrase
// de la source, pour une mesure qui se dit en mots (la langue, la santé) ; la tuile prend alors deux places.
export default function TuileChiffre({ t, pays, petite = false, dossier = false, texte = false, large = false }: { t: Tuile; pays: string; petite?: boolean; dossier?: boolean; texte?: boolean; large?: boolean }) {
  const phrase = texte ? t.preuve.texte : "";
  const mien = dossier && (t.rang || t.avis === "bon" || t.avis === "attention");
  return (
    <li className={`flex min-w-0 flex-col rounded-2xl p-3.5 ${phrase ? "col-span-2 max-[340px]:col-span-1" : large ? "min-[341px]:max-md:col-span-2" : ""} ${petite ? "border border-bord bg-blanc" : TON[t.avis].fond}`}>
      <div className="flex min-h-7 items-start justify-between gap-2">
        <p className="min-w-0 pt-1 text-xs leading-tight font-semibold text-encre-douce">{t.rang && !dossier ? `Ta priorité n°\u00a0${t.rang}` : t.nom}</p>
        <Pastille compacte preuve={t.preuve} pays={pays} contexte={t.nom} />
      </div>
      <p className={`mt-1 leading-none font-extrabold tracking-tight break-words ${t.chiffre ? (petite ? "text-2xl" : "text-[1.75rem] sm:text-[2rem]") : petite ? "text-lg leading-tight" : "text-xl leading-tight"}`}>{t.chiffre?.grand ?? t.mot}</p>
      {t.chiffre && <p className="mt-1.5 text-sm leading-snug font-semibold">{t.chiffre.petit || (t.rang && !dossier ? `${t.nom}\u00a0: ${t.mot.toLowerCase()}` : t.mot)}</p>}
      {phrase && <p className="mt-1.5 text-sm leading-snug">{phrase}</p>}
      {mien && (
        <p className={`mt-1.5 flex items-start gap-1 text-xs leading-tight font-semibold ${TON[t.avis].texte}`}>
          <Signe ton={TON[t.avis].signe} className="h-3.5 w-3.5" />
          <span className="min-w-0">{t.rang ? `Ta priorité n°\u00a0${t.rang}\u00a0: ${TON[t.avis].mot.toLowerCase()}` : TON[t.avis].mot}</span>
        </p>
      )}
      {t.prefere && <p className="mt-1.5 text-sm leading-snug">{t.prefere}.</p>}
      {/* La valeur et un trait pour la France, sur la même échelle ; à défaut de nombre, un niveau de 1 à 5. */}
      {t.repere ? (
        <div className="mt-auto pt-3">
          <div aria-hidden="true" className="relative h-2 rounded-full bg-encre/10">
            <span className={`jauge block h-full rounded-full ${BARRE[t.avis]}`} style={{ width: `${t.repere.part * 100}%` }} />
            <span className="absolute -top-1 h-4 w-0.5 -translate-x-1/2 rounded-full bg-encre" style={{ left: `${t.repere.france * 100}%` }} />
          </div>
          <p className="mt-1.5 text-xs text-encre-douce">▏France : <span className="font-semibold text-encre">{t.repere.texte}</span></p>
        </div>
      ) : !t.chiffre && t.niveau !== null ? (
        <p className="mt-auto flex gap-1 pt-3" role="img" aria-label={`${t.niveau} sur 5`}>
          {[1, 2, 3, 4, 5].map((n) => <span key={n} className={`h-2 flex-1 rounded-full ${n <= t.niveau! ? BARRE[t.avis] : "bg-encre/10"}`} />)}
        </p>
      ) : null}
    </li>
  );
}

// Un groupe de tuiles sous un titre : « Ce qui est fait pour toi », « Ce qui peut te gêner ».
export function GroupeTuiles({ titre, avis, tuiles, pays, vide }: { titre: string; avis: Avis; tuiles: Tuile[]; pays: string; vide: string }) {
  return (
    <section>
      <h4 className="flex items-center gap-2 text-lg font-bold"><Signe ton={TON[avis].signe} className={`h-6 w-6 ${TON[avis].texte}`} /> {titre}</h4>
      {tuiles.length ? (
        <ul className="mt-3 grid grid-cols-2 gap-2.5 max-[340px]:grid-cols-1">{tuiles.map((t) => <TuileChiffre key={t.mesure} t={t} pays={pays} />)}</ul>
      ) : (
        <p className="mt-2 text-encre-douce">{vide}</p>
      )}
    </section>
  );
}
