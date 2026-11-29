import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Check, CircleAlert, CircleCheck, Minus, Search } from "lucide-react";
import contrastes from "../contrastes.json";
import donnees from "../donnees.json";
import Illustration from "../_composants/Image";
import Logo from "@/components/Logo";
import Onglets from "@/components/Onglets";
import Animations from "./Animations";

export const metadata: Metadata = { title: "Le système visuel" };

// Étape 4 du brief (docs/DA.md, sections 16 et 21) : le système visuel sur une seule page.
// Couleurs et ratios : contrastes.json (npm run contraste). Exemple « avec quiz » : donnees.json (npm run prototypes).
// Les exemples d'états sont inertes : le clavier et les lecteurs d'écran lisent les légendes, pas les copies.

type Couleur = (typeof contrastes.couleurs)[number];
const GROUPES: { titre: string; texte: string; tokens: string[] }[] = [
  { titre: "Marque et action", texte: "Le violet est la seule couleur d’action.", tokens: ["violet", "violet-fonce", "encre", "encre-douce"] },
  { titre: "Catégories", texte: "Travailler = violet, Vivre = menthe, Culture au travail = corail. Un repère (pastille, soulignement), jamais un fond plein.", tokens: ["violet-doux", "menthe-fonce", "menthe-doux", "corail-fonce", "corail-doux", "bleu-fonce", "bleu-doux"] },
  { titre: "Couleurs vives", texte: "Pour les illustrations et les repères. Jamais en texte, ni en icône seule.", tokens: ["menthe", "corail", "jaune", "bleu"] },
  { titre: "Fonds et bordures", texte: "Beaucoup de surfaces claires.", tokens: ["canvas", "blanc", "bord", "bord-champ"] },
  { titre: "Statuts", texte: "Toujours avec un libellé et une icône.", tokens: ["succes", "succes-doux", "attention", "attention-doux", "erreur", "erreur-doux"] },
];
const NOM_FOND: Record<string, string> = { blanc: "blanc", canvas: "#F7F7F3", "violet-doux": "violet pâle", "menthe-doux": "menthe pâle", "corail-doux": "corail pâle", "bleu-doux": "bleu pâle", "succes-doux": "fond pâle", "jaune-doux": "jaune pâle", menthe: "menthe", corail: "corail", jaune: "jaune", "attention-doux": "fond pâle", "erreur-doux": "fond pâle", violet: "violet", "violet-fonce": "violet foncé" };
const f2 = (x: number) => x.toFixed(2).replace(".", ",");
const CLAIRS = ["blanc", "canvas", "violet-doux", "menthe-doux", "corail-doux", "bleu-doux", "succes-doux", "attention-doux", "erreur-doux", "jaune-doux", "bord"];

function Ratios({ c }: { c: Couleur }) {
  const paires = contrastes.paires.filter((p) => p.avant === c.token);
  const commeFond = contrastes.paires.filter((p) => p.fond === c.token && !CLAIRS.includes(c.token));
  const controles = contrastes.controles.filter((p) => p.avant === c.token);
  const vues = new Set<string>();
  const lignes = [...paires, ...commeFond].filter((p) => { const k = `${p.avant}/${p.fond}`; if (vues.has(k)) return false; vues.add(k); return true; });
  if (lignes.length === 0 && controles.length === 0) return <p className="t-second mt-1">Fond : sert sous les textes ci-dessus.</p>;
  return (
    <ul className="t-second mt-1 space-y-0.5">
      {lignes.map((p) => (
        <li key={`${p.avant}/${p.fond}`}>
          {p.avant === c.token ? `sur ${NOM_FOND[p.fond] ?? p.fond}` : `texte ${p.avant === "blanc" ? "blanc" : p.avant} dessus`} : <span className="t-chiffre text-(--encre)">{f2(p.ratio)}</span>
          {p.seuil === 3 ? " (trait)" : ""}
        </li>
      ))}
      {/* Paires contrôlées mais pas utilisées : le libellé suit le ratio réel. */}
      {controles.map((p) => (
        <li key={`c-${p.fond}`}>
          sur {NOM_FOND[p.fond] ?? p.fond} : <span className={`t-chiffre ${p.ratio < 3 ? "text-(--erreur)" : "text-(--encre)"}`}>{f2(p.ratio)}</span>
          {p.ratio >= 4.5 ? " (passe, pas utilisé)" : p.ratio >= 3 ? ", icône ou trait seulement" : ", jamais en texte ni en icône"}
        </li>
      ))}
    </ul>
  );
}

function Section({ id, titre, texte, children }: { id: string; titre: string; texte?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`t-${id}`} className="scroll-mt-6 border-t border-(--bord) pt-10 lg:pt-14">
      <h2 id={`t-${id}`} className="t-h2">{titre}</h2>
      {texte && <p className="t-second mt-1 max-w-2xl text-base">{texte}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

// Un état montré côte à côte : la copie est inerte, la légende dit l'état.
function Etat({ nom, children, large = false }: { nom: string; children: ReactNode; large?: boolean }) {
  return (
    <figure className={`flex flex-col gap-2 ${large ? "" : "min-w-0"}`}>
      <div inert className="flex min-h-14 items-center">{children}</div>
      <figcaption className="t-label text-(--encre-douce)">{nom}</figcaption>
    </figure>
  );
}

const TYPO = [
  { nom: "H1", classe: "t-h1", m: "--t-h1-m", d: "--t-h1-d", px: "32 / 44 px", graisse: "ExtraBold 800", exemple: "Trouve le pays où partir travailler" },
  { nom: "H2", classe: "t-h2", m: "--t-h2-m", d: "--t-h2-d", px: "26 / 30 px", graisse: "Bold 700", exemple: "Pourquoi le Japon ressort" },
  { nom: "H3", classe: "t-h3", m: "--t-h3-m", d: "--t-h3-d", px: "20 / 22 px", graisse: "Semibold 600", exemple: "Visa de travail" },
  { nom: "Texte", classe: "t-corps", m: "--t-corps", d: "--t-corps", px: "16 px", graisse: "Regular 400", exemple: "Orizo classe 38 pays selon ce qui compte pour toi." },
  { nom: "Secondaire", classe: "t-second", m: "--t-second", d: "--t-second", px: "14 px", graisse: "Regular 400, encre douce", exemple: "Banque mondiale · donnée 2025 · vérifié le 14 novembre 2026" },
  { nom: "Label", classe: "t-label", m: "--t-label-m", d: "--t-label-d", px: "13 / 14 px", graisse: "Semibold 600", exemple: "Chapitre 4 sur 5 · Ta vie" },
  { nom: "Chiffres", classe: "t-chiffre", m: "--t-corps", d: "--t-corps", px: "selon le contexte", graisse: "Semibold 600, chiffres tabulaires", exemple: "71 % · 95 % · 3 100 €" },
];

const j = donnees.japon;

export default function Systeme() {
  const couleurs = new Map(contrastes.couleurs.map((c) => [c.token, c]));
  return (
    <div className="anim-ecran">
      <header className="border-b border-(--bord) bg-(--blanc)">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-2 lg:px-8 lg:py-3">
          <Logo href="/prototypes" nom="Orizo, retour aux prototypes" />
          <p className="t-label text-(--encre-douce)">Logotype provisoire</p>
        </div>
      </header>

      <main className="mx-auto max-w-[1240px] px-5 pb-20 lg:grid lg:grid-cols-12 lg:gap-12 lg:px-8">
        <nav aria-label="Sommaire" className="hidden lg:col-span-3 lg:block">
          <ul className="sticky top-8 mt-14 space-y-1">
            {[["palette", "Palette"], ["typo", "Styles de texte"], ["composants", "Composants"], ["illustrations", "Illustrations"], ["grilles", "Grilles"], ["animations", "Animations"]].map(([id, nom]) => (
              <li key={id}><a href={`#${id}`} className="t-label inline-flex min-h-11 items-center rounded-xl px-3 hover:bg-(--violet-doux)">{nom}</a></li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-9">
          <div className="pt-8 pb-10 lg:pt-14">
            <h1 className="t-h1">Le système visuel</h1>
            <p className="mt-3 max-w-2xl text-lg">Étape 4 du brief. Une intensité (l’intermédiaire), un thème (clair), Figtree, icônes Lucide. Les valeurs viennent des mêmes fichiers que les prototypes.</p>
          </div>

          <Section id="palette" titre="Palette et contrastes" texte={`Ratios WCAG calculés par npm run contraste. Seuils : 4,5:1 pour le texte, 3:1 pour une icône ou un trait. ${contrastes.paires.filter((p) => p.ratio >= p.seuil).length} paires utilisées sur ${contrastes.paires.length} passent.`}>
            <div className="space-y-8">
              {GROUPES.map((g) => (
                <div key={g.titre}>
                  <h3 className="t-h3">{g.titre}</h3>
                  <p className="t-second">{g.texte}</p>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {g.tokens.map((t) => {
                      const c = couleurs.get(t)!;
                      return (
                        <li key={t} className="surface flex gap-3 p-3">
                          <span aria-hidden="true" className="h-14 w-14 shrink-0 rounded-xl border border-(--bord)" style={{ background: c.hex }} />
                          <div className="min-w-0">
                            <p className="font-semibold">{c.nom}</p>
                            <p className="t-second"><code>--{c.token}</code> · <span className="t-chiffre">{c.hex}</span>{c.ajuste ? " · ajustée" : ""}</p>
                            <p className="mt-1 text-[0.9375rem] leading-snug">{c.role}</p>
                            <Ratios c={c} />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          <Section id="typo" titre="Styles de texte" texte="Figtree, une seule famille. Texte courant jamais sous 16 px. À gauche la taille téléphone, à droite la taille ordinateur (1024 px et plus).">
            <div className="surface divide-y divide-(--bord)">
              {TYPO.map((t) => (
                <div key={t.nom} className="grid gap-3 p-4 lg:grid-cols-[9rem_1fr_1fr] lg:gap-6">
                  <div>
                    <p className="font-semibold">{t.nom}</p>
                    <p className="t-second">{t.px}<br />{t.graisse}</p>
                  </div>
                  <div className="min-w-0">
                    <p className="t-label mb-1 text-(--encre-douce)">Téléphone</p>
                    <p className={t.classe} style={{ fontSize: `var(${t.m})` }}>{t.exemple}</p>
                  </div>
                  <div className="min-w-0">
                    <p className="t-label mb-1 text-(--encre-douce)">Ordinateur</p>
                    <p className={t.classe} style={{ fontSize: `var(${t.d})` }}>{t.exemple}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section id="composants" titre="Composants et états" texte="Chaque état est montré tel qu’il s’affiche. Survol : souris seulement. Focus : clavier, contour violet de 2 à 3 px.">
            <div className="space-y-10">
              <div>
                <h3 className="t-h3">Boutons</h3>
                <p className="t-second">Hauteur 52 px, rayon 12 px. Principal : un seul par écran.</p>
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
                  <Etat nom="Principal · repos"><span className="btn-principal">Continuer</span></Etat>
                  <Etat nom="Principal · survol"><span className="btn-principal est-survol">Continuer</span></Etat>
                  <Etat nom="Principal · focus"><span className="btn-principal est-focus">Continuer</span></Etat>
                  <Etat nom="Principal · appuyé"><span className="btn-principal est-appui">Continuer</span></Etat>
                  <Etat nom="Principal · désactivé"><span className="btn-principal" data-etat="desactive">Continuer</span></Etat>
                  <Etat nom="Secondaire · repos"><span className="btn-secondaire">Comparer</span></Etat>
                  <Etat nom="Secondaire · survol"><span className="btn-secondaire est-survol">Comparer</span></Etat>
                  <Etat nom="Secondaire · focus"><span className="btn-secondaire est-focus">Comparer</span></Etat>
                  <Etat nom="Secondaire · appuyé"><span className="btn-secondaire est-appui">Comparer</span></Etat>
                  <Etat nom="Secondaire · désactivé"><span className="btn-secondaire" data-etat="desactive">À venir</span></Etat>
                </div>
              </div>

              <div>
                <h3 className="t-h3">Carte de réponse</h3>
                <p className="t-second">Rayon 16 px, bordure fine, image 4:3 recadrée. Sélectionnée : bordure violette, fond lavande, coche et « Choisi ». Désactivée : reste atteignable au clavier, un message dit pourquoi.</p>
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
                  {([["Repos", ""], ["Survol", "est-survol"], ["Focus", "est-focus"], ["Sélectionnée", "choisi"], ["Désactivée", "desactive"]] as const).map(([nom, etat]) => (
                    <Etat key={nom} nom={nom} large>
                      <div className={`carte-reponse w-full ${etat.startsWith("est-") ? etat : ""}`} data-etat={etat === "choisi" || etat === "desactive" ? etat : undefined}>
                        <span className="carte-image"><Illustration nom="scenes/nature" alt="" recadre="bas" sizes="200px" /></span>
                        <span className="carte-texte block p-3">
                          <span className="block text-[0.9375rem] leading-snug font-bold">La nature à portée de main</span>
                          <span className="t-second mt-0.5 block">Forêts, lacs, montagnes.</span>
                        </span>
                        <span className="carte-coche"><Check className="h-4 w-4" strokeWidth={3} /> Choisi</span>
                      </div>
                    </Etat>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="t-h3">Carte pays</h3>
                <p className="t-second">Image 3:2, rayon 14 à 16 px. Sans quiz : la ville et la porte d’entrée, aucun pourcentage. Avec quiz : « Il te ressemble » seulement. L’accès et son détail vont dans la fiche.</p>
                <div className="mt-4 grid grid-cols-2 gap-4 sm:max-w-xl">
                  <Etat nom="Sans quiz" large>
                    <div className="w-full">
                      <span className="relative block aspect-[3/2] overflow-hidden rounded-2xl bg-(--canvas)"><Illustration nom="pays/japon" alt="" sizes="280px" /></span>
                      <span className="mt-2.5 block text-lg leading-tight font-bold">Japon</span>
                      <span className="t-second block">Tokyo · PVT</span>
                    </div>
                  </Etat>
                  <Etat nom={`Avec quiz (profil type, ${j.ressemble} % calculé par le moteur)`} large>
                    <div className="w-full">
                      <span className="relative block aspect-[3/2] overflow-hidden rounded-2xl bg-(--canvas)"><Illustration nom="pays/japon" alt="" sizes="280px" /></span>
                      <span className="mt-2.5 block text-lg leading-tight font-bold">Japon</span>
                      <span className="t-second block">Tokyo · PVT</span>
                      <span className="mt-1 block text-[0.9375rem]">Il te ressemble <span className="t-chiffre">{j.ressemble}{" "}%</span></span>
                    </div>
                  </Etat>
                </div>
              </div>

              <div>
                <h3 className="t-h3">Carte visa</h3>
                <p className="t-second">Mêmes lignes dans le même ordre pour chaque voie : éligibilité, employeur, puis conditions, source et date dans le détail.</p>
                <div className="mt-4 max-w-sm">
                  <Etat nom="Résumé (le détail se déplie : voir les animations)" large>
                    <article className="surface w-full p-5">
                      <p className="t-label text-(--encre-douce)">Voie 1</p>
                      <p className="t-h3 mt-1">PVT (Programme Vacances-Travail)</p>
                      <dl className="mt-4 divide-y divide-(--bord)">
                        <div className="pb-3"><dt className="t-label text-(--encre-douce)">Éligibilité</dt><dd className="mt-1.5"><span className="statut statut-ok"><CircleCheck aria-hidden="true" className="h-4 w-4" />Conditions remplies d’après tes réponses</span></dd></div>
                        <div className="pt-3"><dt className="t-label text-(--encre-douce)">Employeur nécessaire</dt><dd className="mt-1.5"><span className="statut statut-ok"><CircleCheck aria-hidden="true" className="h-4 w-4" />Non</span></dd></div>
                      </dl>
                    </article>
                  </Etat>
                </div>
              </div>

              <div>
                <h3 className="t-h3">Onglets de catégorie</h3>
                <p className="t-second">Une pastille de couleur et un soulignement pour l’onglet actif. Flèches gauche et droite au clavier. Essaie :</p>
                <div className="surface mt-4 p-4">
                  <Onglets etiquette="Exemple d’onglets" onglets={[
                    { id: "s-travailler", nom: "Travailler", categorie: "cat-travail", compte: 2, contenu: <p className="t-second">Points forts et points de vigilance sur le travail.</p> },
                    { id: "s-vivre", nom: "Vivre", categorie: "cat-vivre", compte: 3, contenu: <p className="t-second">Points forts et points de vigilance sur la vie quotidienne.</p> },
                    { id: "s-culture", nom: "Culture au travail", categorie: "cat-culture", compte: 0, contenu: <p className="t-second">Aucun point marquant sur ce thème.</p> },
                  ]} />
                </div>
              </div>

              <div>
                <h3 className="t-h3">Pastilles et statuts</h3>
                <p className="t-second">La pastille classe (catégorie) ; le statut juge (oui, à vérifier, non). Jamais la couleur seule.</p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-4">
                  <Etat nom="Travailler"><span className="pastille cat-travail">Travailler</span></Etat>
                  <Etat nom="Vivre"><span className="pastille cat-vivre">Vivre</span></Etat>
                  <Etat nom="Culture au travail"><span className="pastille cat-culture">Culture au travail</span></Etat>
                  <Etat nom="Mobilité (bleu, à confirmer)"><span className="pastille cat-mobilite">Mobilité</span></Etat>
                  <Etat nom="Statut positif"><span className="statut statut-ok"><CircleCheck aria-hidden="true" className="h-4 w-4" />Remplie</span></Etat>
                  <Etat nom="Statut à vérifier"><span className="statut statut-attention"><CircleAlert aria-hidden="true" className="h-4 w-4" />À vérifier</span></Etat>
                  <Etat nom="Statut impossible"><span className="statut statut-non"><CircleAlert aria-hidden="true" className="h-4 w-4" />Âge dépassé</span></Etat>
                  <Etat nom="Statut neutre"><span className="statut statut-neutre"><Minus aria-hidden="true" className="h-4 w-4" />Âge inconnu</span></Etat>
                </div>
              </div>

              <div>
                <h3 className="t-h3">Champs</h3>
                <p className="t-second">Hauteur 48 px, rayon 12 px (pilule pour la recherche). Contour à 3:1 au moins : c’est le seul bord du champ.</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  <Etat nom="Recherche · repos" large><span className="relative block w-full"><Search aria-hidden="true" className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-(--encre-douce)" /><input className="champ champ-pilule champ-icone" placeholder="Rechercher un pays" aria-label="Rechercher un pays (exemple)" /></span></Etat>
                  <Etat nom="Survol" large><input className="champ est-survol" placeholder="Ta nationalité" aria-label="Exemple survol" /></Etat>
                  <Etat nom="Focus" large><input className="champ est-focus" defaultValue="Belg" aria-label="Exemple focus" /></Etat>
                  <Etat nom="Rempli" large><input className="champ" defaultValue="Belgique" aria-label="Exemple rempli" /></Etat>
                  <Etat nom="Erreur (avec message)" large>
                    <span className="block w-full"><input className="champ" aria-invalid="true" defaultValue="Belgiqe" aria-label="Exemple erreur" /><span className="mt-1 flex items-center gap-1 text-sm font-semibold text-(--erreur)"><CircleAlert aria-hidden="true" className="h-4 w-4" />Aucun pays ne correspond.</span></span>
                  </Etat>
                  <Etat nom="Désactivé" large><input className="champ" disabled defaultValue="Française" aria-label="Exemple désactivé" /></Etat>
                  <Etat nom="Liste déroulante" large><select className="champ font-semibold" aria-label="Exemple liste" defaultValue="nom"><option value="nom">Ordre alphabétique</option><option value="classement">Ton classement</option></select></Etat>
                </div>
              </div>
            </div>
          </Section>

          <Section id="illustrations" titre="Illustrations" texte="Deux familles, une seule marque : même palette, rendu plat sans contour, lumière venant de la gauche. Aucun texte dans les images.">
            <div className="space-y-8">
              <div>
                <h3 className="t-h3">Famille 1 : les scènes</h3>
                <p className="t-second">Questions, accueil, chapitres. Vue de trois quarts, petites silhouettes sans visage. Le ciel est vide : dans une carte 4:3, on garde les deux tiers du bas (image agrandie 1,5 fois, ancrée en bas). La métropole, sans ciel vide, remplit le cadre.</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <figure><div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-(--canvas)"><Illustration nom="scenes/nature" alt="La nature à portée de main, image entière" sizes="300px" /></div><figcaption className="t-second mt-2">Image entière (4:3)</figcaption></figure>
                  <figure><div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-(--canvas)"><Illustration nom="scenes/nature" alt="La même, recadrée sur les deux tiers du bas" recadre="bas" sizes="300px" /></div><figcaption className="t-second mt-2">Recadrée : deux tiers du bas (carte de réponse)</figcaption></figure>
                  <figure><div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-(--canvas)"><Illustration nom="scenes/metropole-provisoire" alt="La grande métropole, cadre rempli" sizes="300px" /></div><figcaption className="t-second mt-2">Métropole (provisoire) : cadre rempli</figcaption></figure>
                </div>
              </div>
              <div>
                <h3 className="t-h3">Famille 2 : les couvertures de pays</h3>
                <p className="t-second">Affiche de voyage moderne : la ville où l’on travaille, vue d’un parc, encadrée de végétation, un seul monument intégré. Format 3:2 ; bandeau 21:9 en haut de la fiche sur ordinateur (fichiers finaux d’au moins 2 000 px).</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_2fr]">
                  <figure><div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-(--canvas)"><Illustration nom="pays/japon" alt="Japon, carte 3:2" sizes="300px" /></div><figcaption className="t-second mt-2">Carte et aperçu (3:2)</figcaption></figure>
                  <figure><div className="relative aspect-[21/9] overflow-hidden rounded-2xl bg-(--canvas)"><Illustration nom="pays/canada" alt="Canada, bandeau 21:9" sizes="600px" /></div><figcaption className="t-second mt-2">Bandeau de fiche (21:9, ordinateur)</figcaption></figure>
                </div>
              </div>
            </div>
          </Section>

          <Section id="grilles" titre="Grilles" texte="Un seul site, deux vraies mises en page. Base d’espacement de 4 px : 4, 8, 12, 16, 24, 32, 40, 48, 64.">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,15rem)_1fr]">
              <figure>
                <div className="relative mx-auto w-[15rem] rounded-[1.75rem] border-4 border-(--encre) bg-(--blanc) p-3" aria-hidden="true">
                  <div className="grid grid-cols-2 gap-[0.4rem] rounded-xl bg-(--canvas) p-[0.6rem]">
                    {Array.from({ length: 6 }, (_, i) => <span key={i} className="block aspect-[3/4] rounded-lg bg-(--violet-doux)" />)}
                  </div>
                  <span className="mt-3 block h-6 rounded-lg bg-(--violet)" />
                </div>
                <figcaption className="t-second mt-3"><span className="font-semibold text-(--encre)">Téléphone (375 px)</span> : marges de 20 px, 2 colonnes de 165 px séparées de 12 px quand le contenu est court, 1 colonne sinon. Bouton principal collé en bas, à portée du pouce. Cibles de 44 px au moins.</figcaption>
              </figure>
              <figure>
                <div className="rounded-2xl border border-(--bord) bg-(--blanc) p-3" aria-hidden="true">
                  <div className="grid grid-cols-12 gap-2">
                    {Array.from({ length: 12 }, (_, i) => <span key={i} className="block h-24 rounded bg-(--violet-doux)" />)}
                  </div>
                  <div className="mt-2 grid grid-cols-12 gap-2">
                    <span className="col-span-4 block h-10 rounded bg-(--violet)/70" />
                    <span className="col-span-8 block h-10 rounded bg-(--menthe-doux)" />
                  </div>
                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {Array.from({ length: 4 }, (_, i) => <span key={i} className="block h-10 rounded bg-(--corail-doux)" />)}
                  </div>
                </div>
                <figcaption className="t-second mt-3"><span className="font-semibold text-(--encre)">Ordinateur (1024 px et plus)</span> : contenu de 1 240 px au plus, marges de 32 px, 12 colonnes. Question à gauche (4 colonnes), choix à droite (8). Destinations en 4 colonnes séparées de 24 px. Fiche : zone principale (8) et panneau latéral collé (4).</figcaption>
              </figure>
            </div>
          </Section>

          <Section id="animations" titre="Animations" texte="Seulement celles de la section 12 : courtes, sans rebond, jamais en boucle. Avec « moins de mouvement », un simple fondu.">
            <Animations />
          </Section>

          <div className="mt-14 flex flex-wrap gap-3 border-t border-(--bord) pt-8">
            <Link href="/prototypes" className="btn-secondaire">Tous les prototypes</Link>
            <Link href="/prototypes/accueil" className="btn-principal">Voir l’accueil <ArrowRight aria-hidden="true" className="h-5 w-5" /></Link>
          </div>
        </div>
      </main>
    </div>
  );
}
