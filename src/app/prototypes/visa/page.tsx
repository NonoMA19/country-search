import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { CircleAlert, CircleCheck, CircleHelp, ExternalLink, Info, Minus } from "lucide-react";
import donnees from "../donnees.json";
import Logo from "../_composants/Logo";
import Voie from "./Voie";

export const metadata: Metadata = { title: "Aperçu de la fiche visa : Japon" };

// Aperçu de la fiche visa (brief 10 et 16) pour le Japon. Tout vient de content/portes.json, lu par le vrai moteur
// (src/app/prototypes/donnees.json). Délais, documents et charge administrative ne sont pas dans les données : « à compléter ».
const j = donnees.japon;
const pvt = j.portes.find((p) => p.type === "pvt")!;
const travail = j.portes.find((p) => p.type === "visa-travail")!;
const dateFr = (iso?: string | null) => (iso ? new Date(iso + "T12:00:00Z").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : null);
const src = (id?: string | null) => (id ? (j.sources as Record<string, { nom: string; url: string | null }>)[id] : undefined);

type Ton = "ok" | "attention" | "non" | "neutre";
const ICONE = { ok: CircleCheck, attention: CircleAlert, non: CircleAlert, neutre: Minus };
function Statut({ ton, children }: { ton: Ton; children: ReactNode }) {
  const I = ICONE[ton];
  return <span className={`statut statut-${ton}`}><I aria-hidden="true" className="h-4 w-4 shrink-0" />{children}</span>;
}
function Ligne({ nom, children, note }: { nom: string; children: ReactNode; note?: ReactNode }) {
  return (
    <div className="py-3 first:pt-0 last:pb-0">
      <dt className="t-label text-(--encre-douce)">{nom}</dt>
      <dd className="mt-1.5">{children}{note && <p className="t-second mt-1">{note}</p>}</dd>
    </div>
  );
}
function Source({ id, lien, verifieLe, datePage }: { id?: string | null; lien?: string | null; verifieLe?: string | null; datePage?: string | null }) {
  const s = src(id);
  return (
    <p className="t-second mt-3">
      Source : {s ? <a href={lien ?? s.url ?? "#"} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-(--encre)">{s.nom}</a> : "à compléter"}
      {datePage && <> · page mise à jour le {dateFr(datePage)}</>}
      {verifieLe ? <> · vérifié le {dateFr(verifieLe)}</> : <> · date à compléter</>}
    </p>
  );
}
function Officiel({ url, nom }: { url: string; nom: string }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="btn-secondaire mt-4 w-full justify-between text-left text-base">
      <span className="min-w-0"><span className="t-label block text-(--encre-douce)">Site officiel</span>{nom}</span>
      <ExternalLink aria-hidden="true" className="h-5 w-5 shrink-0" />
    </a>
  );
}
const phrases = (t: string) => t.split(/(?<=\.)\s+/).filter(Boolean);
const ACOMPLETER = <Statut ton="neutre">À compléter</Statut>;

export default function Visa() {
  const s = j.situation;
  const d = travail.detail!;
  const presence = j.viePresence;
  const vie = j.vieRegle;
  return (
    <div className="anim-ecran">
      <header className="entete border-b border-(--bord) bg-(--blanc)">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-2 lg:px-8 lg:py-3">
          <Logo />
          <Link href="/prototypes/resultat" className="t-label inline-flex min-h-11 items-center rounded-xl px-3 hover:bg-(--violet-doux)">Retour au Japon</Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1240px] px-5 pt-6 pb-16 lg:px-8 lg:pt-10">
        <span className="pastille cat-mobilite">Mobilité</span>
        <h1 className="t-h1 mt-3">Partir travailler au Japon</h1>
        <p className="mt-2 max-w-2xl text-lg">Trois voies d’entrée. Pour chacune : si tu sembles éligible, si un employeur est nécessaire, et ce qui reste à vérifier.</p>

        {/* Ta situation : ce que le moteur sait du profil (les visas se lisent à partir d'elle). */}
        <section aria-labelledby="t-situation" className="mt-6">
          <h2 id="t-situation" className="sr-only">Ta situation</h2>
          <ul className="flex flex-wrap gap-2">
            <li className="surface px-3 py-2 text-[0.9375rem]"><span className="t-second">Passeport </span><span className="font-semibold">français</span>{s.nationalite === "non" && <span className="t-second"> · pas d’autre nationalité</span>}</li>
            <li className="surface px-3 py-2 text-[0.9375rem]"><span className="t-second">Âge </span><span className="t-chiffre">{s.age ? s.age.replace("-", " à ") + " ans" : "à compléter"}</span></li>
            <li className="surface px-3 py-2 text-[0.9375rem]"><span className="t-second">Budget de départ </span><span className="t-chiffre">{s.budget ? `${s.budget.toLocaleString("fr-FR")} €` : "à compléter"}</span></li>
            <li className="surface px-3 py-2 text-[0.9375rem]"><span className="t-second">Projet </span><span className="font-semibold">{s.objectif && s.objectif !== "inconnu" ? s.objectif : "pas précisé"}</span></li>
          </ul>
          <p className="t-second mt-2 flex gap-2"><Info aria-hidden="true" className="h-4 w-4 shrink-0 translate-y-0.5" /> Profil type « {donnees.profil.split(" : ")[0]} » (aperçu, pas ta situation).</p>
        </section>

        <div className="mt-8 grid gap-5 lg:grid-cols-3 lg:items-start">
          {/* 1. PVT */}
          <Voie nom={pvt.nom} resume={
            <div className="p-5">
              <p className="t-label text-(--encre-douce)">Voie 1</p>
              <h2 className="t-h3 mt-1">{pvt.nom}</h2>
              <dl className="mt-4 divide-y divide-(--bord)">
                <Ligne nom="Éligibilité">
                  <Statut ton={j.faisabilite.aRemplir.length ? "attention" : "ok"}>{j.faisabilite.aRemplir.length ? "À confirmer" : "Conditions remplies d’après tes réponses"}</Statut>
                  <ul className="t-second mt-1.5 space-y-0.5">{j.faisabilite.remplies.map((r) => <li key={r}>{r}</li>)}</ul>
                </Ligne>
                <Ligne nom="Employeur nécessaire" note="Règle d’Orizo pour tous les PVT, à confirmer sur la page officielle.">
                  <Statut ton="ok">Non</Statut>
                </Ligne>
                <Ligne nom="Charge administrative" note="Pas encore de méthode pour l’estimer.">
                  <Statut ton="neutre">Non évaluée</Statut>
                </Ligne>
                <Ligne nom="Délais publiés">{ACOMPLETER}</Ligne>
                <Ligne nom="Calendrier">
                  <Statut ton="attention">À vérifier</Statut>
                  <p className="t-second mt-1">{pvt.saison?.texte}</p>
                </Ligne>
              </dl>
            </div>
          } detail={
            <>
              <h3 className="font-semibold">Conditions</h3>
              <ul className="mt-2 space-y-1.5">{phrases(pvt.texte).map((p) => <li key={p} className="flex gap-2"><CircleCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-(--bleu-fonce)" />{p}</li>)}</ul>
              <h3 className="mt-5 font-semibold">Documents à fournir</h3>
              <p className="mt-1">{ACOMPLETER} <span className="t-second">La liste n’est pas encore dans les données.</span></p>
              <Source id={pvt.source} lien={pvt.lien} verifieLe={pvt.verifieLe} datePage={pvt.datePage} />
              {pvt.saison && <Source id={pvt.saison.source} lien={pvt.saison.lien} verifieLe={pvt.saison.verifieLe} />}
              {j.faisabilite.etape && (
                <>
                  <h3 className="mt-5 font-semibold">Prochaine étape</h3>
                  <Officiel url={j.faisabilite.etape.url} nom={j.faisabilite.etape.nom} />
                </>
              )}
            </>
          } />

          {/* 2. Visa de travail */}
          <Voie nom={d.nom} resume={
            <div className="p-5">
              <p className="t-label text-(--encre-douce)">Voie 2</p>
              <h2 className="t-h3 mt-1">Visa de travail</h2>
              <p className="t-second mt-1">{d.nom}</p>
              <dl className="mt-4 divide-y divide-(--bord)">
                <Ligne nom="Éligibilité" note={d.experience}>
                  <Statut ton="attention">À confirmer</Statut>
                </Ligne>
                <Ligne nom="Employeur nécessaire">
                  <Statut ton="attention">Oui</Statut>
                  <p className="t-second mt-1">{(j.libelleLie as Record<string, string | null>)[d.lieEmployeur] ?? "Lien avec l’employeur à vérifier"}.</p>
                </Ligne>
                <Ligne nom="Charge administrative" note="Pas encore de méthode pour l’estimer.">
                  <Statut ton="neutre">Non évaluée</Statut>
                </Ligne>
                <Ligne nom="Délais publiés">{ACOMPLETER}</Ligne>
              </dl>
            </div>
          } detail={
            <>
              {d.jeuneDiplome && <p className="statut-attention rounded-xl p-3 text-[0.9375rem]"><CircleAlert aria-hidden="true" className="mr-1.5 inline h-4 w-4 -translate-y-px" />{d.jeuneDiplome}</p>}
              <h3 className="mt-4 font-semibold">Conditions</h3>
              <ul className="mt-2 space-y-1.5">{d.conditions.map((c) => <li key={c} className="flex gap-2"><CircleCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-(--bleu-fonce)" />{c}</li>)}</ul>
              <h3 className="mt-5 font-semibold">Documents à fournir</h3>
              <p className="mt-1">{ACOMPLETER} <span className="t-second">Le certificat d’éligibilité (COE) est cité dans les conditions ; la liste complète n’est pas dans les données.</span></p>
              <p className="t-second mt-3">{travail.texte}</p>
              <Source id={d.source} lien={d.liens[0]?.url} verifieLe={d.verifieLe} />
              <Source id={travail.source} lien={travail.lien} verifieLe={travail.verifieLe} />
              <h3 className="mt-5 font-semibold">Prochaine étape</h3>
              {d.liens[0] && <Officiel url={d.liens[0].url} nom={d.liens[0].libelle} />}
            </>
          } />

          {/* 3. VIE */}
          <Voie nom="VIE" resume={
            <div className="p-5">
              <p className="t-label text-(--encre-douce)">Voie 3</p>
              <h2 className="t-h3 mt-1">VIE (volontariat international en entreprise)</h2>
              <dl className="mt-4 divide-y divide-(--bord)">
                <Ligne nom="Éligibilité" note="Moins de 28 ans à la candidature.">
                  {j.vieAgeOk === null ? <Statut ton="neutre">Âge inconnu</Statut> : j.vieAgeOk ? <Statut ton="ok">Âge compatible d’après tes réponses</Statut> : <Statut ton="non">Âge dépassé</Statut>}
                </Ligne>
                <Ligne nom="Employeur nécessaire" note="Il faut décrocher une mission auprès d’une entreprise.">
                  <Statut ton="attention">Oui</Statut>
                </Ligne>
                <Ligne nom="Charge administrative" note="Pas encore de méthode pour l’estimer.">
                  <Statut ton="neutre">Non évaluée</Statut>
                </Ligne>
                <Ligne nom="Indemnité" note={j.rappelVie}>
                  <span className="t-chiffre">{j.vie ?? "à compléter"}</span>
                </Ligne>
              </dl>
            </div>
          } detail={
            <>
              {presence && <p>{presence.texte}</p>}
              {presence && <Source id={presence.source} lien={presence.lien} verifieLe={presence.verifieLe} />}
              <h3 className="mt-5 font-semibold">Conditions</h3>
              <ul className="mt-2 space-y-1.5">{phrases(vie.texte).map((p) => <li key={p} className="flex gap-2"><CircleCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-(--bleu-fonce)" />{p}</li>)}</ul>
              <p className="t-second mt-3">Source : <a href={vie.lien} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{vie.source ?? "à compléter"}</a>{vie.verifieLe ? ` · vérifié le ${vie.verifieLe}` : " · date à compléter"}</p>
              <h3 className="mt-5 font-semibold">Délais et documents</h3>
              <p className="mt-1">{ACOMPLETER}</p>
            </>
          } />
        </div>

        <p className="t-second mt-10 flex gap-2 border-t border-(--bord) pt-5"><CircleHelp aria-hidden="true" className="h-4 w-4 shrink-0 translate-y-0.5" /> Ce n’est pas un conseil juridique. Les règles changent : vérifie toujours sur le site officiel avant de faire une démarche.</p>
      </main>
    </div>
  );
}
