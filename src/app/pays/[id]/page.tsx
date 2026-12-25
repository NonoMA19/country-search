import { ViewTransition } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BoutonDossier from "@/components/BoutonDossier";
import Drapeau from "@/components/Drapeau";
import Onglets from "@/components/Onglets";
import PiedDePage from "@/components/PiedDePage";
import SceneVille from "@/components/SceneVille";
import Volet from "@/components/Volet";
import Chiffres from "@/components/dossier/Chiffres";
import EnBref from "@/components/dossier/EnBref";
import Liens from "@/components/dossier/Liens";
import Porte, { NoteSecurite, PorteVie } from "@/components/dossier/Porte";
import PourToi from "@/components/dossier/PourToi";
import Retour from "@/components/dossier/Retour";
import Secteurs from "@/components/dossier/Secteurs";
import StyleTravail from "@/components/dossier/StyleTravail";
import { Climat, Reste, Villes } from "@/components/dossier/Vie";
import { DOSSIER } from "@/lib/apercu";
import { mentionInformelle, portes } from "@/lib/donnees";
import { chargerDossier } from "@/lib/dossiers";
import { styleTeinte } from "@/lib/illustrations";
import { liensParEtape, type EtapeLien } from "@/lib/liens";
import { NOM_FAMILLE, pays, trouverPays } from "@/lib/pays";

export function generateStaticParams() {
  return pays.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = trouverPays((await params).id);
  if (!p) return { title: "Pays introuvable | Orizo" };
  return {
    title: `${p.nom} | Orizo`,
    description: `Travailler ${p.en} : porte d’entrée (${p.famille}), emploi, salaires, coût de la vie, climat et liens officiels, chaque donnée avec sa source.`,
  };
}

const Titre = ({ children, premier = false }: { children: React.ReactNode; premier?: boolean }) => <h3 className={`text-xl font-bold ${premier ? "" : "mt-8"}`}>{children}</h3>;

export default async function PagePays({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = trouverPays(id);
  if (!p) notFound();
  const groupes = liensParEtape(await chargerDossier(p.id), p.id);
  const liens = (e: EtapeLien) => groupes.find((g) => g.etape.id === e)?.liens ?? [];
  const lesPortes = portes(p.id);
  const informelle = mentionInformelle(p.id);

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-4 sm:py-8 lg:max-w-6xl lg:px-8 lg:py-10">
      <Retour paysId={p.id} />
      <div aria-hidden="true" className="ambiance" style={styleTeinte(p.id)} />
      <ViewTransition name={`ville-${p.id}`} share="ville" default="none">
        <SceneVille pays={p} tour immediat className="mt-2 aspect-3/2 rounded-carte-grande sm:aspect-2/1 lg:aspect-9/4" sizes="(min-width: 1152px) 1088px, 100vw" />
      </ViewTransition>
      <header className="relative z-1 mx-3 -mt-5 flex items-center gap-4 rounded-carte-grande border border-bord bg-blanc p-4 shadow-douce sm:mx-6 sm:p-5">
        <Drapeau iso2={p.iso2} className="h-10 w-15 sm:h-12 sm:w-18" />
        <div className="min-w-0">
          <h1 className="text-3xl font-bold tracking-tight break-words sm:text-4xl">{p.nom}</h1>
          <p className="text-sm font-medium text-encre-douce max-sm:hidden">{NOM_FAMILLE[p.famille]}</p>
        </div>
      </header>

      <EnBref paysId={p.id} nom={p.nom} />

      {/* Sans JavaScript, les onglets ne répondent pas : tout est affiché à la suite.
          Couche « theme » : un « !important » y passe avant celui de Tailwind sur [hidden]. */}
      <noscript><style>{"@layer theme{[role=tabpanel][hidden]{display:block!important}}"}</style></noscript>
      <h2 className="sr-only">Le dossier en quatre parties</h2>
      <div className="mt-4 sm:mt-6">
        <Onglets ancres etiquette={`Le dossier : ${p.nom}`} onglets={[
          { id: "partir", nom: "Partir", categorie: "cat-mobilite", contenu: (
            <>
              <Titre premier>Et pour toi ?</Titre>
              <PourToi paysId={p.id} />
              <NoteSecurite liste={lesPortes} nom={p.nom} />
              <Titre>Les portes d’entrée</Titre>
              <ul className="mt-3 grid gap-3 lg:grid-cols-2">
                {lesPortes.map((b) => <Porte key={b.type} b={b} paysId={p.id} nom={p.nom} />)}
                <PorteVie paysId={p.id} nom={p.nom} />
              </ul>
              <Liens titre="Les sites officiels" liens={liens("visa")} />
            </>
          ) },
          { id: "travailler", nom: "Travailler", categorie: "cat-travail", contenu: (
            <>
              <Titre premier>L’emploi en chiffres</Titre>
              <Chiffres paysId={p.id} nom={p.nom} liste={DOSSIER.travail} />
              <Reste paysId={p.id} />
              {informelle && <div className="mt-3"><Volet titre="Attention aux emplois sans contrat" sous="Ce que le chiffre du chômage ne dit pas"><p className="text-sm">{informelle}</p></Volet></div>}
              <Titre>Comment on y travaille</Titre>
              <StyleTravail paysId={p.id} nom={p.nom} />
              <Titre>Les secteurs forts</Titre>
              <Secteurs paysId={p.id} nom={p.nom} />
              <Liens titre="Trouver un emploi" liens={liens("emploi")} />
            </>
          ) },
          { id: "vivre", nom: "Vivre", categorie: "cat-vivre", contenu: (
            <>
              <Titre premier>Le quotidien en chiffres</Titre>
              <Chiffres paysId={p.id} nom={p.nom} liste={DOSSIER.quotidien} />
              <Titre>Le cadre de vie</Titre>
              <div className="mt-3 grid gap-3 lg:grid-cols-2">
                <Climat paysId={p.id} nom={p.nom} ville={p.ville} />
                <Villes paysId={p.id} nom={p.nom} />
              </div>
              <div className="mt-3">
                <Volet titre="Valeurs, libertés et environnement" sous={`${DOSSIER.valeurs.length} mesures internationales`}><Chiffres paysId={p.id} nom={p.nom} liste={DOSSIER.valeurs} /></Volet>
              </div>
            </>
          ) },
          { id: "installer", nom: "S’installer", categorie: "cat-culture", contenu: (
            <>
              <Liens titre="Te loger" liens={liens("logement")} />
              <Liens titre="Les contacts utiles sur place" liens={liens("installer")} />
              <p className="mt-4 rounded-2xl border border-dashed border-bord-champ p-4 text-sm text-encre-douce">
                <span className="font-semibold text-encre">Pas encore ici : </span>banque, carte SIM et logement. {p.ficheComplete ? "★ Ce pays fait partie des premiers à recevoir sa fiche détaillée." : "On préfère ne rien écrire tant que ce n’est pas vérifié."}
              </p>
            </>
          ) },
        ]} />
      </div>

      <section className="mt-10 rounded-carte-grande bg-violet-doux p-5 lg:flex lg:items-center lg:justify-between lg:gap-6">
        <div>
          <h2 className="text-lg font-bold">Garder ce dossier</h2>
          <p className="mt-1 text-sm">Un PDF créé sur ton appareil : rien n’est envoyé.</p>
        </div>
        <div className="mt-4 lg:mt-0"><BoutonDossier paysId={p.id} /></div>
      </section>

      <PiedDePage liens={[{ href: "/methode", texte: "Comment on calcule" }, { href: "/quiz", texte: "Faire le quiz" }]} />
    </main>
  );
}
