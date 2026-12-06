"use client";

import { useEffect } from "react";
import { Scale } from "lucide-react";
import Drapeau from "@/components/Drapeau";
import { CarteDilemme } from "@/components/formats/Dilemme";
import { mesures } from "@/lib/donnees";
import { bilanDepartage, CATEGORIES, categorieDe, comparer, encoreEgalite, MAX_DEPARTAGE, prochainDepartage, raisonDepartage, reflexionDuo, repondre, sceneDe, type Etat, type Ligne } from "@/lib/moteur";

// L'état du départage, gardé par la page résultat le temps de la visite.
export type EtatDepartage =
  | { t: "quiz"; a: string; b: string; avant: Etat; poses: string[] }
  | { t: "fin"; a: string; b: string; message: string; egalite: boolean }
  | { t: "comparaison"; a: string; b: string };

// Les boutons de la DA (btn-principal, btn-secondaire) : pleine largeur au téléphone.
const BOUTON = "w-full lg:w-auto lg:px-6";

// Les deux pays côte à côte, sans nouveau calcul : une ligne par critère qui compte pour toi,
// la vraie valeur de chaque pays, et au centre une barre qui part du milieu vers le pays qui gagne.
// Refonte, bloc 8 : les lignes sont rangées sous les mêmes titres que les points forts (Travailler, Vivre, Culture au
// travail), chaque jauge a une courte question pour titre, et une légende dit ce que montrent le trait et la barre.
// Ce qu'ils montrent, lu dans le code : le trait du milieu = égalité ; la barre va vers le pays dont la note est la plus
// proche de ce que tu veux (écart d'« accord » de comparer, src/lib/moteur.ts), sa longueur est cet écart (la moitié de la
// piste au plus).
function Comparaison({ la, lb, etat }: { la: Ligne; lb: Ligne; etat: Etat }) {
  const { lignes, synthese } = comparer(la, lb, etat);
  const valeur = (v: { valeur: string | null; mot: string } | null) => (v ? (v.valeur ? `${v.valeur} · ${v.mot}` : v.mot) : "Pas de donnée");
  const qui = (ecart: number | null) => (ecart === null ? "Non comparable : une donnée manque d’un côté" : Math.abs(ecart) < 1e-9 ? "Égalité" : `${ecart > 0 ? la.pays.nom : lb.pays.nom} gagne`);
  const question = (mesure: string, libelle: string) => {
    const sujet = mesures[mesure]?.sujet;
    return sujet ? `Qui gagne sur ${sujet}\u00a0?` : `${libelle}\u00a0: qui gagne\u00a0?`;
  };
  const sections = CATEGORIES.map((c) => ({ ...c, lignes: lignes.filter((x) => categorieDe(x.mesure) === c.id) })).filter((c) => c.lignes.length);
  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-bord bg-blanc">
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3 border-b border-bord px-4 py-3 text-sm font-semibold">
        <span className="flex min-w-0 items-center gap-2"><Drapeau iso2={la.pays.iso2} className="h-4 w-6" /><span className="break-words">{la.pays.nom}</span></span>
        <span className="flex min-w-0 items-center justify-end gap-2 text-right"><span className="break-words">{lb.pays.nom}</span><Drapeau iso2={lb.pays.iso2} className="h-4 w-6" /></span>
      </div>
      {/* La légende : un exemple de jauge, puis ce que veulent dire le trait et la barre. */}
      <div className="border-b border-bord bg-canvas px-4 py-3 text-sm leading-snug">
        <div aria-hidden="true" className="relative mx-auto h-2.5 max-w-48 rounded-full bg-bord">
          <span className="absolute top-[-4px] left-1/2 h-[18px] w-0.5 -translate-x-1/2 bg-encre" />
          <span className="absolute top-0 right-1/2 h-full w-[30%] rounded-full bg-violet" />
        </div>
        <p className="mt-2"><strong>Le trait du milieu</strong> : les deux pays se valent.</p>
        <p><strong>La barre</strong> part du milieu vers le pays qui te correspond le mieux. Plus elle est longue, plus l’écart est grand.</p>
      </div>
      {sections.map((sec) => (
        <section key={sec.id} aria-labelledby={`comparaison-${sec.id}`}>
          <h4 id={`comparaison-${sec.id}`} className="border-b border-bord px-4 pt-4 pb-2 text-base font-bold">{sec.nom}</h4>
          <ul className="divide-y divide-bord">
            {sec.lignes.map((x) => {
              const largeur = `${Math.round(Math.min(1, Math.abs(x.ecart ?? 0)) * 50)}%`;
              return (
                <li key={x.mesure} className="px-4 py-3">
                  <p className="sr-only">{question(x.mesure, x.libelle)} {la.pays.nom}, {valeur(x.a)} ; {lb.pays.nom}, {valeur(x.b)}. {qui(x.ecart)}.{x.france ? ` Pour comparer, ${x.france}.` : ""}</p>
                  <div aria-hidden="true">
                    <p className="text-center text-sm font-semibold">{question(x.mesure, x.libelle)}{x.priorite && <span className="font-normal text-encre-douce"> · priorité</span>}</p>
                    <div className="mt-1.5 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3 text-sm leading-snug">
                      <span className="min-w-0 [overflow-wrap:normal]">{valeur(x.a)}</span>
                      <span className="min-w-0 text-right [overflow-wrap:normal]">{valeur(x.b)}</span>
                    </div>
                    <div className="relative mt-2 h-2.5 rounded-full bg-bord">
                      <span className="absolute top-[-4px] left-1/2 h-[18px] w-0.5 -translate-x-1/2 bg-encre" />
                      {x.ecart === null ? (
                        <span className="absolute top-3.5 left-1/2 -translate-x-1/2 px-1 text-xs whitespace-nowrap text-encre-douce">non comparable</span>
                      ) : Math.abs(x.ecart) < 1e-9 ? (
                        <span className="absolute top-3.5 left-1/2 -translate-x-1/2 px-1 text-xs whitespace-nowrap text-encre-douce">égalité</span>
                      ) : (
                        <span className="jauge absolute top-0 h-full rounded-full bg-violet" style={x.ecart > 0 ? { right: "50%", width: largeur } : { left: "50%", width: largeur }} />
                      )}
                    </div>
                    {(x.ecart === null || Math.abs(x.ecart) < 1e-9) && <div className="h-4" />}
                    {x.france && <p className="mt-1.5 text-center text-xs text-encre-douce">{x.france}</p>}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <div className="border-t border-bord px-4 py-3">
        <p className="font-medium">{synthese}</p>
        <p className="mt-1 text-sm text-encre-douce">À toi de voir ce qui compte le plus.</p>
      </div>
    </div>
  );
}

export default function Departage({ etat, top, lignes, etatDep, setEtatDep, ecrireEtat }: {
  etat: Etat; top: Ligne[]; lignes: Ligne[]; etatDep: EtatDepartage | null;
  setEtatDep: (e: EtatDepartage | null) => void; ecrireEtat: (e: Etat) => void;
}) {
  const cle = etatDep ? `${etatDep.t}:${etatDep.t === "quiz" ? etatDep.poses.length : ""}` : "";
  useEffect(() => {
    if (!cle) return;
    document.getElementById(cle.startsWith("quiz") ? "titre-departage" : "titre-bilan-departage")?.focus();
  }, [cle]);

  const [l1, l2] = top;
  const a = etatDep?.a ?? l1?.pays.id;
  const b = etatDep?.b ?? l2?.pays.id;
  const la = lignes.find((l) => l.pays.id === a);
  const lb = lignes.find((l) => l.pays.id === b);
  if (!a || !b || !la || !lb) return null;
  const nomA = la.pays.nom, nomB = lb.pays.nom;
  // « Trancher entre les deux » seulement s'il reste au moins une question qui les sépare vraiment.
  const peutTrancher = !etatDep && prochainDepartage(etat, a, b) !== null;

  const lancer = () => {
    const d = prochainDepartage(etat, a, b);
    setEtatDep(d ? { t: "quiz", a, b, avant: etat, poses: [] } : { t: "comparaison", a, b });
  };

  // La fin : le bilan, et la comparaison côte à côte si les deux pays restent à égalité.
  const finir = (avant: Etat, apres: Etat) => setEtatDep({ t: "fin", a, b, message: bilanDepartage(avant, apres, a, b), egalite: encoreEgalite(apres, a, b) });

  if (etatDep?.t === "quiz") {
    const d = etatDep.poses.length < MAX_DEPARTAGE ? prochainDepartage(etat, a, b) : null;
    if (!d) {
      // Plus rien à demander (le classement a changé entre-temps) : on propose le bilan.
      return (
        <section className="mt-6 rounded-carte-grande border border-bord bg-canvas p-4 sm:p-6">
          <p className="font-medium">{reflexionDuo(etat, a, b)}</p>
          <button type="button" onClick={() => finir(etatDep.avant, etat)} className={`${BOUTON} mt-3 btn-secondaire`}>Voir ce qui a changé</button>
        </section>
      );
    }
    // Après chaque réponse : on continue tant que l'écart reste de 5 points ou moins, jusqu'à 5 questions.
    const repond = (r: string) => {
      const suivant = repondre(etat, d.id, r);
      ecrireEtat(suivant);
      const poses = [...etatDep.poses, d.id];
      const encore = poses.length < MAX_DEPARTAGE && encoreEgalite(suivant, a, b) && prochainDepartage(suivant, a, b);
      if (encore) setEtatDep({ ...etatDep, poses });
      else finir(etatDep.avant, suivant);
    };
    return (
      <section aria-label={`Départage : ${nomA} ou ${nomB}`} className="mt-6 rounded-carte-grande border-2 border-violet bg-blanc p-4 sm:p-6">
        <p className="text-sm font-medium text-encre-douce">{nomA} ou {nomB} ? Question {etatDep.poses.length + 1} sur {MAX_DEPARTAGE} au plus</p>
        <p className="mt-2 rounded-xl bg-canvas px-3 py-2 text-sm leading-snug">{raisonDepartage(d, etat, a, b)}</p>
        <div className="mt-3"><CarteDilemme key={d.id} dilemme={d} scene={sceneDe(d, etat)} repond={repond} titreId="titre-departage" niveau="h3" /></div>
        <button type="button" onClick={() => finir(etatDep.avant, etat)} className="mt-1 min-h-11 w-full text-sm font-medium text-violet underline lg:w-auto">Arrêter le départage</button>
      </section>
    );
  }

  return (
    <section aria-labelledby="titre-bilan-departage" className="mt-6 rounded-carte-grande border border-bord bg-canvas p-4 sm:p-6">
      <h3 id="titre-bilan-departage" tabIndex={-1} className="flex items-center gap-2 text-lg font-semibold outline-none">
        <Scale aria-hidden="true" className="h-5 w-5 shrink-0 text-violet" /> {nomA} ou {nomB} ?
      </h3>
      {etatDep?.t === "fin" ? (
        <>
          <p className="mt-2 font-medium" role="status">{etatDep.message}</p>
          <p className="mt-1 text-sm text-encre-douce">Ton classement est à jour.</p>
          {etatDep.egalite && (
            <>
              <p className="mt-4">Pour t’aider à choisir, les deux pays côte à côte.</p>
              <Comparaison la={la} lb={lb} etat={etat} />
            </>
          )}
          <button type="button" onClick={() => setEtatDep(null)} className={`${BOUTON} mt-3 btn-secondaire`}>Fermer</button>
        </>
      ) : etatDep?.t === "comparaison" ? (
        <>
          <p className="mt-2">Les deux pays côte à côte, sur ce qui compte pour toi.</p>
          <Comparaison la={la} lb={lb} etat={etat} />
          <button type="button" onClick={() => setEtatDep(null)} className={`${BOUTON} mt-3 btn-secondaire`}>Fermer</button>
        </>
      ) : peutTrancher ? (
        <>
          <p className="mt-1 text-encre-douce">Ils sont très proches. Quelques questions peuvent t’aider à trancher : elles portent sur ce qui les sépare vraiment.</p>
          <div className="lg:mt-3 lg:flex lg:flex-wrap lg:gap-3">
            <button type="button" onClick={lancer} className={`${BOUTON} mt-3 btn-principal lg:mt-0`}>Trancher entre les deux</button>
            <button type="button" onClick={() => setEtatDep({ t: "comparaison", a, b })} className={`${BOUTON} mt-2 btn-secondaire lg:mt-0`}>Les comparer côte à côte</button>
          </div>
        </>
      ) : (
        <>
          {/* Plus aucune question ne les sépare : pas de bouton qui mène à rien, mais de quoi réfléchir. */}
          <p className="mt-2">{reflexionDuo(etat, a, b)}</p>
          <button type="button" onClick={() => setEtatDep({ t: "comparaison", a, b })} className={`${BOUTON} mt-3 btn-secondaire`}>Les comparer côte à côte</button>
        </>
      )}
    </section>
  );
}

