import Drapeau from "@/components/Drapeau";
import Emoji from "@/components/Emoji";
import Signe from "@/components/Signe";
import { TON } from "@/components/resultat/Tuiles";
import { prioritesPays } from "@/lib/apercu";
import type { Etat, Ligne } from "@/lib/moteur";

// Tes priorités face à tes 3 pays, d'un seul coup d'œil : une ligne par priorité, une case par pays.
export default function FaceAFace({ top, etat }: { top: Ligne[]; etat: Etat }) {
  const colonnes = top.map((l) => ({ l, prios: prioritesPays(l, etat) }));
  const lignes = colonnes[0]?.prios ?? [];
  if (!lignes.length || top.length < 2) return null;
  // Ce que mesure la ligne (« de vol », « brut par an… »), dit une fois pour les trois pays.
  const unite = (id: string) => colonnes.map(({ prios }) => prios.find((y) => y.id === id)?.unite).find(Boolean);
  return (
    <section aria-labelledby="titre-face" className="mt-10">
      <h2 id="titre-face" className="text-2xl font-bold tracking-tight">Tes priorités, pays par pays</h2>
      <table className="mt-4 w-full table-fixed border-separate border-spacing-x-1.5 border-spacing-y-0 sm:border-spacing-x-2.5">
        <thead>
          <tr>
            {colonnes.map(({ l }) => (
              <th key={l.pays.id} scope="col" className="pb-1 align-bottom text-sm leading-tight font-bold sm:text-base">
                <Drapeau iso2={l.pays.iso2} className="mx-auto mb-1.5 h-5 w-7.5" /><span className="break-words">{l.pays.nom}</span>
              </th>
            ))}
          </tr>
        </thead>
        {lignes.map((x, i) => (
          <tbody key={x.id}>
            <tr>
              <th scope="colgroup" colSpan={colonnes.length} className="pt-4 pb-1.5 text-left">
                <span className="flex items-center gap-2 text-sm font-semibold">{x.emoji && <Emoji nom={x.emoji} className="h-5 w-5" />} <span className="min-w-0">{i + 1}. {x.nom}{unite(x.id) && <span className="block font-normal text-encre-douce">{unite(x.id)}</span>}</span></span>
              </th>
            </tr>
            <tr>
              {colonnes.map(({ l, prios }) => {
                const c = prios.find((y) => y.id === x.id);
                const ton = TON[c?.avis ?? "inconnu"];
                return (
                  <td key={l.pays.id} className={`rounded-xl px-1.5 py-2.5 text-center align-middle ${ton.fond}`}>
                    <Signe ton={ton.signe} className={`mx-auto h-5 w-5 ${ton.texte}`} />
                    <span className="sr-only">{ton.mot} : </span>
                    <span className={`mt-1 block leading-tight font-bold break-words ${(c?.valeur ?? "").length > 11 ? "text-xs sm:text-sm" : "text-base sm:text-lg"}`}>{c?.valeur ?? "Pas de donnée"}</span>
                  </td>
                );
              })}
            </tr>
          </tbody>
        ))}
      </table>
    </section>
  );
}
