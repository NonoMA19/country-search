import type { ReactNode } from "react";
import { GraduationCap, Info } from "lucide-react";
import CarteVisa from "@/components/CarteVisa";
import Pastille from "@/components/Pastille";
import Signe from "@/components/Signe";
import Volet from "@/components/Volet";
import { RAPPEL_VIE, dateFr, europe, notes, phraseIndemniteVie, preuveMesure, preuveNote, preuveSource, vie, type NoteSourcee, type PorteBrute } from "@/lib/donnees";
import { LIBELLE_LIE } from "@/lib/moteur";

// Une porte d'entrée (Europe, PVT, visa de travail, VIE) : les nombres à retenir en gros, l'alerte du moment, et les
// conditions complètes dans un volet.
type Fait = { grand: string; petit: string };
const nb = (n: number) => n.toLocaleString("fr-FR").replace(/\u202f/g, "\u00a0");

function Carte({ titre, preuve, faits, children }: { titre: string; preuve?: ReactNode; faits: Fait[]; children: ReactNode }) {
  return (
    <li className="flex min-w-0 flex-col rounded-carte-grande border border-bord bg-blanc p-4 sm:p-5">
      <h4 className="text-lg leading-snug font-bold">{titre}{preuve}</h4>
      {faits.length > 0 && (
        <ul className={`mt-3 grid gap-2 ${faits.length > 1 ? "grid-cols-2" : ""}`}>
          {faits.map((f) => (
            <li key={f.petit} className="min-w-0 rounded-2xl bg-bleu-doux p-3">
              <p className="text-2xl leading-none font-extrabold tracking-tight break-words">{f.grand}</p>
              <p className="mt-1.5 text-sm leading-tight">{f.petit}</p>
            </li>
          ))}
        </ul>
      )}
      {children}
    </li>
  );
}
const Alerte = ({ children }: { children: ReactNode }) => (
  <p className="mt-3 flex items-start gap-2 rounded-2xl bg-attention-doux p-3 text-sm leading-snug"><Signe ton="attention" className="mt-0.5 h-4 w-4 text-attention" /><span className="min-w-0">{children}</span></p>
);

// « Europe sans visa » : ce qui peut être demandé sur place, avec sa source.
function NoteEurope({ note, titre, pays }: { note: NoteSourcee; titre: string; pays: string }) {
  const texte = note.datePage ? `${note.texte} (page mise à jour le ${dateFr(note.datePage)})` : note.texte;
  return <p className="mt-2">{note.texte}<Pastille preuve={preuveSource(titre, texte, note.source, note.lien, note.verifieLe)} pays={pays} contexte={titre.toLowerCase()} /></p>;
}

// L'argent à montrer : en euros, sinon dans la monnaie du pays (« 4 200 dollars néo-zélandais »).
function fonds(b: PorteBrute): Fait {
  const f = b.fonds!;
  if (b.fondsAVerifier) return { grand: "À vérifier", petit: "d’économies à montrer" };
  if (f.euros) return { grand: `${nb(f.euros)}\u00a0€`, petit: "d’économies à montrer" };
  const x = f.texte.match(/^([\d\s\u00a0\u202f]*\d)\s*(dollars? [^\s(]+)/);
  return x ? { grand: x[1], petit: `${x[2]} à montrer` } : { grand: "À vérifier", petit: "d’économies à montrer" };
}

function faitsDe(b: PorteBrute): Fait[] {
  if (b.type === "ue") return [{ grand: "Sans visa", petit: "avec un passeport français" }];
  if (b.type === "pvt") {
    return [
      b.ageMax ? { grand: `${b.ageMax}\u00a0ans`, petit: "au plus, à la demande" } : null,
      b.quota ? { grand: nb(b.quota), petit: "places par an" } : { grand: "Sans quota", petit: "pas de limite de places" },
      b.dureeMois ? { grand: `${b.dureeMois}\u00a0mois`, petit: "sur place, au plus" } : null,
      b.fonds ? fonds(b) : null,
    ].filter((x) => x !== null);
  }
  if (b.type === "visa-travail") return [{ grand: "Un employeur", petit: "à trouver avant de partir" }];
  return [];
}

export default function Porte({ b, paysId, nom }: { b: PorteBrute; paysId: string; nom: string }) {
  const lie = b.detail && LIBELLE_LIE[b.detail.lieEmployeur];
  const jeunes = b.type === "visas-jeunes";
  return (
    <Carte titre={b.nom} faits={faitsDe(b)}
      preuve={!jeunes && <Pastille compacte preuve={preuveSource(b.nom, b.texte, b.statut === "verifie" ? b.source : null, b.lien, b.verifieLe)} pays={nom} contexte={b.nom} />}>
      {jeunes && <ul className="mt-2 space-y-1">{b.visas?.map((v) => <li key={v.nom} className="font-medium">{v.nom}</li>)}</ul>}
      {b.saison && (
        <Alerte>{b.saison.texte}<Pastille preuve={b.saison.statut === "a-verifier" ? preuveNote("Saison du PVT", b.saison) : preuveSource("Saison du PVT", `Phrase officielle : « ${b.saison.citation} » (page mise à jour le ${dateFr(b.saison.datePage)}).`, b.saison.source, b.saison.lien, b.saison.verifieLe)} pays={nom} contexte="la saison du PVT" /></Alerte>
      )}
      {b.invitationTexte && b.invitationSource && (
        <Alerte>{b.invitationTexte}<Pastille preuve={preuveSource("Invitation à présenter une demande", b.invitationTexte, b.invitationSource.source, b.invitationSource.lien, b.invitationSource.verifieLe)} pays={nom} contexte="l’invitation" /></Alerte>
      )}
      {[b.changement, b.jeunes].map((n) => n && <Alerte key={n.texte}>{n.texte}<Pastille preuve={preuveNote(b.nom, n)} pays={nom} contexte={b.nom} /></Alerte>)}
      {b.detail?.experience && (
        <p className="mt-3 flex items-start gap-2 text-sm leading-snug"><GraduationCap aria-hidden="true" className="h-5 w-5 shrink-0 text-violet" /><span className="min-w-0 font-medium">{b.detail.experience}</span></p>
      )}
      {lie && <p className="mt-3 w-fit rounded-full bg-canvas px-3 py-1 text-sm">{lie}</p>}
      <div className="mt-auto pt-4">
        <Volet titre={jeunes ? "Les conditions de chaque visa" : "Toutes les conditions"}>
          <p>{b.texte}</p>
          {(b.conditions ?? []).length > 0 && <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{b.conditions?.map((c) => <li key={c}>{c}</li>)}</ul>}
          {b.type === "ue" && (
            <>
              <p className="mt-2 text-sm text-encre-douce">{europe.texte}</p>
              <NoteEurope note={europe.inscription} titre="Inscription sur place" pays={nom} />
              {europe.pays[paysId] && <NoteEurope note={europe.pays[paysId]} titre="Séjour sur place" pays={nom} />}
            </>
          )}
          {b.detailsAVerifier && <p className="mt-2 text-sm text-encre-douce">Les conditions détaillées du visa de travail (employeur, salaire, diplôme) restent à vérifier sur le site officiel du pays.</p>}
          {(b.visas ?? []).map((v) => <CarteVisa key={v.nom} visa={v} pays={nom} />)}
          {b.detail && <CarteVisa visa={b.detail} pays={nom} />}
        </Volet>
      </div>
    </Carte>
  );
}

// Le VIE : les règles (service-public.gouv.fr), les destinations (Business France) et l'indemnité du pays (Journal officiel).
export function PorteVie({ paysId, nom }: { paysId: string; nom: string }) {
  const presence = vie.presence?.[paysId];
  const n = notes[paysId]?.["indemnite-vie"];
  const montant = n?.statut === "verifie" && typeof n.valeur === "number" ? n.valeur : null;
  const faits: Fait[] = presence ? [
    ...(montant ? [{ grand: `${nb(Math.round(montant))}\u00a0€`, petit: `par mois${n.ville ? ` (${n.ville})` : ""}` }] : []),
    { grand: `${vie.ageMaxCandidature}\u00a0ans`, petit: "au plus, à la candidature" },
    { grand: `${vie.dureeMoisMin} à ${vie.dureeMoisMax}\u00a0mois`, petit: "de mission" },
  ] : [];
  return (
    <Carte titre={vie.nom} faits={faits} preuve={<Pastille compacte preuve={preuveSource(vie.nom, vie.texte, vie.source, vie.lien, vie.verifieLe)} pays={nom} contexte="les règles du VIE" />}>
      {!presence && <p className="mt-2">Pas dans les destinations de Business France.</p>}
      <div className="mt-auto pt-4">
        <Volet titre="Toutes les conditions">
          <p>{vie.texte}</p>
          {phraseIndemniteVie(paysId) && <p className="mt-2"><span className="font-medium">{phraseIndemniteVie(paysId)}</span> {RAPPEL_VIE}<Pastille preuve={preuveMesure(paysId, "indemnite-vie")} pays={nom} contexte="le barème des indemnités VIE" /></p>}
          <p className="mt-2">
            {presence ? presence.texte : "VIE : pas dans les destinations de Business France."}
            <Pastille preuve={presence ? preuveSource("Missions VIE dans ce pays", presence.texte, presence.source, presence.lien, presence.verifieLe) : preuveSource("Missions VIE dans ce pays", "La présence de missions VIE dans ce pays n’est pas encore vérifiée.", null, null, null)} pays={nom} contexte="les missions VIE" />
          </p>
        </Volet>
      </div>
    </Carte>
  );
}

// Le contexte de sécurité écrit par France Diplomatie, quand il a été relevé pour ce pays.
export function NoteSecurite({ liste, nom }: { liste: PorteBrute[]; nom: string }) {
  const b = liste.find((x) => x.securite);
  if (!b?.securite) return null;
  return (
    <p className="mt-4 flex items-start gap-2 rounded-2xl border border-bord bg-blanc p-4 text-sm leading-snug">
      <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-violet" />
      <span className="min-w-0"><span className="font-semibold">Avant de partir : </span>{b.securite.texte}<Pastille preuve={preuveNote("Sécurité", b.securite)} pays={nom} contexte="la sécurité sur place" /></span>
    </p>
  );
}
