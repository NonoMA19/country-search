import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleAlert, CircleCheck, DoorOpen, FileDown, Info, Scale, ShieldCheck } from "lucide-react";
import donnees from "../donnees.json";
import Illustration from "../_composants/Image";
import Logo from "@/components/Logo";
import Onglets from "@/components/Onglets";

export const metadata: Metadata = { title: "Aperçu du résultat : Japon" };

// Aperçu du résultat (brief 9.2 et 16) pour le Japon. Tout vient de src/app/prototypes/donnees.json, écrit par le vrai moteur
// (npm run prototypes). Une donnée absente s'affiche « à compléter », jamais un chiffre inventé.
const j = donnees.japon;
const CAT: Record<string, string> = { travailler: "cat-travail", vivre: "cat-vivre", culture: "cat-culture" };
const NIVEAU: Record<string, string> = { "donnee-ouverte": "Donnée ouverte", officiel: "Officiel", temoignages: "Témoignages", "notre-avis": "Notre avis", "a-verifier": "À vérifier" };
type Point = { texte: string; type: string; source: string | null; lien: string | null; verifieLe: string | null; annee: string | null };

function Source({ p }: { p: Point }) {
  return (
    <p className="t-second mt-1">
      {NIVEAU[p.type] ?? p.type}
      {p.source && <> · {p.lien ? <a href={p.lien} className="underline underline-offset-2 hover:text-(--encre)" rel="noopener noreferrer" target="_blank">{p.source.split(",")[0]}</a> : p.source.split(",")[0]}</>}
      {p.annee && <> · donnée {p.annee}</>}
      {p.verifieLe ? <> · vérifié le {p.verifieLe}</> : <> · date à compléter</>}
    </p>
  );
}

function Mesures() {
  return (
    <div className="surface surface-ombre overflow-hidden">
      <div className="mise-en-avant p-5">
        <p className="t-label">Score du classement</p>
        <p className="mt-1 flex items-baseline gap-3"><span className="t-chiffre text-5xl font-extrabold">{j.score}{" "}%</span><span className="text-lg font-semibold">{j.verdict}</span></p>
        <p className="t-second mt-2">« Il te ressemble », réduit un peu quand l’accès est plus difficile.</p>
      </div>
      <div className="space-y-5 p-5">
        <div>
          <div className="flex items-baseline justify-between"><p className="font-semibold">Il te ressemble</p><p className="t-chiffre text-2xl">{j.ressemble}{" "}%</p></div>
          <div className="jauge mt-2" aria-hidden="true"><span className="anim-jauge" style={{ width: `${j.ressemble}%` }} /></div>
          <p className="t-second mt-1.5">Tes goûts face aux données du pays.</p>
        </div>
        <div>
          <div className="flex items-baseline justify-between"><p className="font-semibold">Il t’est accessible</p><p className="t-chiffre text-2xl">{j.acces}{" "}%</p></div>
          <div className="jauge jauge-acces mt-2" aria-hidden="true"><span className="anim-jauge" style={{ width: `${j.acces}%` }} /></div>
          <p className="mt-1.5 flex items-center gap-1.5 text-[0.9375rem] font-semibold text-(--succes)"><CircleCheck aria-hidden="true" className="h-4 w-4" /> {j.libelleAcces}</p>
          {j.obstacles.length > 0 && (
            <ul className="t-second mt-1.5 space-y-1">
              {j.obstacles.map((o) => <li key={o.texte} className="flex gap-1.5"><DoorOpen aria-hidden="true" className="h-4 w-4 shrink-0 translate-y-0.5" />{o.texte}</li>)}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function Actions() {
  return (
    <div className="flex flex-col gap-2">
      <Link href="/prototypes/visa" className="btn-principal">Voir les voies d’entrée <ArrowRight aria-hidden="true" className="h-5 w-5" /></Link>
      <span className="btn-secondaire" aria-disabled="true"><Scale aria-hidden="true" className="h-5 w-5" /> Comparer avec {j.top3[0].nom} · à venir</span>
      <span className="btn-secondaire" aria-disabled="true"><FileDown aria-hidden="true" className="h-5 w-5" /> Télécharger le PDF · à venir</span>
    </div>
  );
}

export default function Resultat() {
  const onglets = j.categories.map((c) => ({
    id: c.id, nom: c.nom, categorie: CAT[c.id], compte: c.pour.length + (c.savoir ? 1 : 0),
    contenu: c.pour.length === 0 && !c.savoir
      ? <p className="t-second rounded-xl bg-(--canvas) p-4">Aucun point marquant sur ce thème d’après tes réponses.</p>
      : (
        <ul className="space-y-4">
          {c.pour.map((p) => (
            <li key={p.texte} className="flex gap-3"><CircleCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-(--succes)" /><div><p><span className="sr-only">Point fort : </span>{p.texte}</p><Source p={p} /></div></li>
          ))}
          {c.savoir && (
            <li className="flex gap-3"><CircleAlert aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-(--attention)" /><div><p><span className="font-semibold text-(--attention)">À savoir : </span>{c.savoir.texte}</p><Source p={c.savoir as Point} /></div></li>
          )}
        </ul>
      ),
  }));

  return (
    <div className="anim-ecran">
      <header className="border-b border-(--bord) bg-(--blanc)">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-2 lg:px-8 lg:py-3">
          <Logo href="/prototypes" nom="Orizo, retour aux prototypes" />
          <Link href="/prototypes/destinations" className="t-label inline-flex min-h-11 items-center rounded-xl px-3 hover:bg-(--violet-doux)">Toutes les destinations</Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1240px] px-5 pt-5 pb-16 lg:px-8 lg:pt-8">
        <p className="t-second flex gap-2"><Info aria-hidden="true" className="h-4 w-4 shrink-0 translate-y-0.5" /> Aperçu calculé par le moteur pour le profil type « {donnees.profil} ». Ce n’est pas ton résultat.</p>

        <div className="mt-5 lg:grid lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-(--canvas) lg:aspect-[21/9]">
              <Illustration nom="pays/japon" alt="Tokyo vu d’une colline : la tour de Tokyo et le mont Fuji" sizes="(min-width: 1024px) 780px, 100vw" priorite />
              <span className="t-label absolute top-3 left-3 rounded-full bg-(--blanc) px-3 py-1.5 shadow-sm">N° {j.rang} de ton classement</span>
            </div>
            <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="t-h1">Japon</h1>
                <p className="t-second mt-1 text-base">Tokyo · PVT ou visa de travail · VIE possible</p>
              </div>
            </div>

            <div className="mt-6 lg:hidden"><Mesures /></div>

            <section aria-labelledby="t-pourquoi" className="mt-10">
              <h2 id="t-pourquoi" className="t-h2">Pourquoi le Japon ressort</h2>
              <p className="t-second mt-1">Points forts et points de vigilance, thème par thème. Chaque phrase a sa source.</p>
              <div className="mt-4"><Onglets onglets={onglets} etiquette="Thèmes" /></div>
            </section>

            <section aria-labelledby="t-porte" className="mt-10">
              <h2 id="t-porte" className="t-h2">Ta porte d’entrée</h2>
              <div className="surface mt-4 p-5 cat-mobilite">
                <span className="pastille">Mobilité</span>
                <p className="t-h3 mt-3">{j.visaSimple?.nom ?? "à compléter"}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {(j.visaSimple?.points ?? []).map((p) => <li key={p} className="rounded-full bg-(--canvas) px-3 py-1 text-[0.9375rem]">{p}</li>)}
                </ul>
                <Link href="/prototypes/visa" className="lien mt-4 inline-flex min-h-11 items-center">Toutes les voies d’entrée au Japon</Link>
              </div>
            </section>

            <section aria-labelledby="t-fiab" className="mt-10">
              <h2 id="t-fiab" className="t-h2">Fiabilité des données</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="surface p-5">
                  <p className="flex items-center gap-2 font-semibold"><ShieldCheck aria-hidden="true" className="h-5 w-5 text-(--succes)" /> Tes critères</p>
                  <p className="mt-1"><span className="t-chiffre">{j.fiabilite.disponibles}</span> sur <span className="t-chiffre">{j.fiabilite.total}</span> ont une valeur vérifiée pour ce pays.</p>
                </div>
                <div className="surface p-5">
                  <p className="font-semibold">Toutes les mesures du pays</p>
                  <p className="mt-1"><span className="t-chiffre">{j.completude.disponibles}</span> sur <span className="t-chiffre">{j.completude.total}</span> (<span className="t-chiffre">{Math.round(j.completude.part * 100)}{" "}%</span>). Les autres sont « à vérifier » et ne comptent jamais.</p>
                </div>
              </div>
            </section>

            <section aria-labelledby="t-depart" className="mt-10">
              <h2 id="t-depart" className="t-h2">Préparer ton départ</h2>
              <p className="surface t-second mt-4 border-dashed p-5">Checklist Jour J (J-90 à J+30) : à compléter. Elle n’existe pas encore dans le site.</p>
            </section>

            <div className="mt-8 lg:hidden"><Actions /></div>
          </div>

          {/* Ordinateur : un panneau latéral collé, avec les deux mesures, les actions et le top 3. */}
          <aside className="hidden lg:col-span-4 lg:block" aria-label="Mesures et actions">
            <div className="sticky top-6 space-y-5">
              <Mesures />
              <Actions />
              <div className="surface p-5">
                <p className="t-label">Ton top 3</p>
                <ol className="mt-3 space-y-2">
                  {j.top3.map((p, i) => (
                    <li key={p.id} className={`flex items-center justify-between rounded-xl px-3 py-2 ${p.id === "japon" ? "bg-(--violet-doux) font-semibold" : ""}`}>
                      <span><span className="t-chiffre mr-2 text-(--encre-douce)">{i + 1}</span>{p.nom}</span>
                      <span className="t-chiffre">{p.score}{" "}%</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </aside>
        </div>
        <p className="t-second mt-12 border-t border-(--bord) pt-5">Les informations sur les visas et les impôts ne constituent pas un conseil juridique. Vérifie toujours auprès des sources officielles.</p>
      </main>
    </div>
  );
}
