"use client";

import Cle from "@/components/resultat/Cle";
import Compteur from "@/components/resultat/Compteur";
import { prioritesPays, tuilesDossier } from "@/lib/apercu";
import { portes } from "@/lib/donnees";
import { useLigne } from "@/lib/ligne";
import { LIBELLE_ACCES } from "@/lib/moteur";

// Le haut du dossier : tes trois chiffres (si le quiz est fait), puis le pays en six repères. Chaque repère ouvre son onglet,
// où se trouvent la source et le détail.
const REPERES = [
  { mesure: "salaire", nom: "Salaire moyen", onglet: "travailler" },
  { mesure: "emploi", nom: "Chômage des jeunes", onglet: "travailler", seul: true },
  { mesure: "prix", nom: "Coût de la vie", onglet: "vivre" },
  { mesure: "securite", nom: "Sécurité", onglet: "vivre", mot: true },
  { mesure: "vol", nom: "Depuis Paris", onglet: "vivre" },
];
// La porte la plus simple, en un mot : la première de la liste (l'Europe, puis le PVT, puis le visa de travail).
function entree(paysId: string): { grand: string; petit: string } {
  const p = portes(paysId)[0];
  if (p?.type === "ue") return { grand: "Sans visa", petit: "avec un passeport français" };
  if (p?.type === "pvt") return { grand: "PVT", petit: `jusqu’à ${p.ageMax}\u00a0ans` };
  return { grand: "Visa", petit: "avec un employeur trouvé avant" };
}

function Repere({ nom, grand, petit, onglet }: { nom: string; grand: string | null; petit: string; onglet: string }) {
  return (
    <li className="min-w-0">
      <a href={`#${onglet}`} className="flex h-full flex-col rounded-2xl border border-bord bg-blanc p-2.5 sm:p-3 hover:border-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet">
        <span className="text-xs leading-tight font-semibold text-encre-douce">{nom}</span>
        <span className={`mt-1.5 leading-none font-extrabold tracking-tight ${grand ? "text-xl sm:text-2xl" : "text-base text-encre-douce"}`}>{grand ?? "À vérifier"}</span>
        {petit && <span className="mt-1.5 text-xs leading-snug">{petit}</span>}
      </a>
    </li>
  );
}

export default function EnBref({ paysId, nom }: { paysId: string; nom: string }) {
  const { etat, ligne } = useLigne(paysId);
  const prios = etat && ligne ? prioritesPays(ligne, etat) : [];
  const tenues = prios.filter((x) => x.avis === "bon").length;
  const tuiles = tuilesDossier(paysId, REPERES.map((r) => r.mesure), null, null);
  const porte = entree(paysId);
  return (
    <section aria-labelledby="titre-bref" className="mt-4 sm:mt-6">
      <h2 id="titre-bref" className="sr-only">{nom} en bref</h2>
      {ligne && (
          <ul className={`grid gap-2 sm:gap-3 ${prios.length ? "grid-cols-3" : "grid-cols-2"}`} aria-label={`${nom} et toi`}>
            <Cle nom="Il te ressemble" part={ligne.ressemble / 100} mot="Tes goûts"><Compteur valeur={Math.round(ligne.ressemble)} suite={"\u00a0%"} /></Cle>
            <Cle nom="Il t’est accessible" part={ligne.acces / 100} mot={LIBELLE_ACCES(ligne.acces)}><Compteur valeur={Math.round(ligne.acces)} suite={"\u00a0%"} /></Cle>
            {prios.length > 0 && <Cle nom="Tes priorités" part={tenues / prios.length} mot={tenues > 1 ? "respectées" : "respectée"}><Compteur valeur={tenues} /><span className="text-lg font-bold text-encre-douce sm:text-xl">{"\u00a0"}sur{"\u00a0"}{prios.length}</span></Cle>}
          </ul>
      )}
      <ul className={`grid grid-cols-3 gap-2 max-[340px]:grid-cols-2 sm:gap-3 lg:grid-cols-6 ${ligne ? "mt-3" : ""}`} aria-label={`${nom} en six repères`}>
        <Repere nom="Pour entrer" {...porte} onglet="partir" />
        {REPERES.map((r) => {
          const t = tuiles.find((x) => x.mesure === r.mesure);
          const nombre = !r.mot && t?.chiffre;
          return <Repere key={r.mesure} nom={r.nom} grand={nombre ? nombre.grand : (t?.mot ?? null)} petit={nombre && !r.seul ? nombre.petit : ""} onglet={r.onglet} />;
        })}
      </ul>
    </section>
  );
}
