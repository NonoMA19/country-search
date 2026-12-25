import Pastille from "@/components/Pastille";
import { mesures, notes, preuveMesure } from "@/lib/donnees";
import { complementMesure } from "@/lib/moteur";

// Trois dessins pour lire une donnée d'un coup d'œil : l'année en températures, les villes et la nature, et ce qui reste
// sur 100 € de salaire.
const sur = (paysId: string, m: string) => { const n = notes[paysId]?.[m]; return n?.statut === "verifie" && n.note !== null ? n : null; };
const mot = (m: string, note: number) => (mesures[m].etiquettes ?? mesures[m].mots)[note - 1];

const MIN = -10, MAX = 40; // °C : toutes les villes de référence tiennent dans cette échelle
const place = (t: number) => ((Math.min(MAX, Math.max(MIN, t)) - MIN) / (MAX - MIN)) * 100;

export function Climat({ paysId, nom, ville }: { paysId: string; nom: string; ville: string }) {
  const h = sur(paysId, "hiver"), e = sur(paysId, "ete"), doux = sur(paysId, "doux"), soleil = sur(paysId, "soleil");
  if (typeof h?.valeur !== "number" || typeof e?.valeur !== "number") return null;
  const degres = (v: number) => `${Math.round(v).toString().replace("-", "−")}\u00a0°C`;
  return (
    <div className="rounded-carte-grande border border-bord bg-blanc p-4 sm:p-5">
      <h4 className="text-lg font-bold">Le climat à {ville}</h4>
      <div className="mt-3 flex items-end justify-between gap-3">
        {[{ m: "hiver", n: h, nom: "Mois le plus froid" }, { m: "ete", n: e, nom: "Mois le plus chaud" }].map((x, i) => (
          <div key={x.m} className={`min-w-0 ${i ? "text-right" : ""}`}>
            <p className="text-xs font-semibold text-encre-douce">{x.nom}</p>
            <p className="mt-1 text-3xl leading-none font-extrabold tracking-tight">{degres(x.n.valeur as number)}</p>
            <p className="mt-1.5 text-sm font-semibold">{mot(x.m, x.n.note as number)} <Pastille compacte preuve={preuveMesure(paysId, x.m)} pays={nom} contexte={mesures[x.m].nom} /></p>
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="mt-4">
        <div className="relative h-3 rounded-full bg-encre/10">
          <span className="absolute h-full min-w-3 rounded-full bg-linear-to-r from-bleu-fonce to-corail" style={{ left: `${place(h.valeur)}%`, right: `${100 - place(e.valeur)}%` }} />
        </div>
        <div className="relative mt-1.5 h-4 text-xs text-encre-douce">
          {[0, 10, 20, 30].map((t) => <span key={t} className="absolute -translate-x-1/2" style={{ left: `${place(t)}%` }}>{t}°</span>)}
        </div>
      </div>
      <ul className="mt-3 flex flex-wrap gap-2 text-sm">
        {doux && <li className="inline-flex items-center gap-1.5 rounded-full bg-canvas py-1 pr-1.5 pl-3 font-medium">{mot("doux", doux.note as number)}<Pastille compacte preuve={preuveMesure(paysId, "doux")} pays={nom} contexte={mesures.doux.nom} /></li>}
        {soleil && <li className="inline-flex items-center gap-1.5 rounded-full bg-canvas py-1 pr-1.5 pl-3 font-medium">{mot("soleil", soleil.note as number)}<Pastille compacte preuve={preuveMesure(paysId, "soleil")} pays={nom} contexte={mesures.soleil.nom} /></li>}
      </ul>
    </div>
  );
}

export function Villes({ paysId, nom }: { paysId: string; nom: string }) {
  const lignes = ["grande-ville", "ville-moyenne", "nature"].flatMap((m) => { const n = sur(paysId, m); return n ? [{ m, n }] : []; });
  return (
    <div className="rounded-carte-grande border border-bord bg-blanc p-4 sm:p-5">
      <h4 className="flex items-center justify-between gap-2 text-lg font-bold">Villes et nature<Pastille compacte preuve={preuveMesure(paysId, lignes[0]?.m ?? "grande-ville")} pays={nom} contexte="les villes et la nature" /></h4>
      {lignes.length ? (
        <>
          <ul className="mt-3 space-y-3">
            {lignes.map(({ m, n }) => (
              <li key={m}>
                <p className="font-semibold">{mot(m, n.note as number)}</p>
                <p className="mt-1.5 flex gap-1" role="img" aria-label={`${mesures[m].court ?? mesures[m].nom} : ${n.note} sur 5`}>{[1, 2, 3, 4, 5].map((k) => <span key={k} className={`h-2 flex-1 rounded-full ${k <= (n.note as number) ? "bg-menthe-fonce" : "bg-encre/10"}`} />)}</p>
              </li>
            ))}
          </ul>
          {lignes[0].n.texte && <p className="mt-4 text-sm leading-snug">{lignes[0].n.texte}</p>}
        </>
      ) : <p className="mt-2 text-sm text-encre-douce">À vérifier.</p>}
    </div>
  );
}

// « Sur 100 € bruts, il reste 63 € » : la part après impôts de l'OCDE, hors calcul.
export function Reste({ paysId }: { paysId: string }) {
  const r = notes[paysId]?.salaire?.resteSur100;
  if (typeof r !== "number") return <p className="mt-3 text-sm text-encre-douce">{complementMesure(paysId, "salaire")}</p>;
  return (
    <div className="mt-3 rounded-2xl border border-bord bg-blanc p-4">
      <p className="text-sm font-semibold text-encre-douce">Sur 100{"\u00a0"}€ bruts, il te reste environ</p>
      <div className="mt-1.5 flex items-center gap-4">
        <p className="text-4xl leading-none font-extrabold tracking-tight">{Math.round(r)}{"\u00a0"}€</p>
        <span aria-hidden="true" className="h-4 flex-1 overflow-hidden rounded-full bg-encre/10"><span className="jauge block h-full rounded-full bg-violet" style={{ width: `${r}%` }} /></span>
      </div>
      <p className="mt-2 text-xs text-encre-douce">Après impôt sur le revenu et cotisations, pour un célibataire au salaire moyen (OCDE, 2025).</p>
    </div>
  );
}
