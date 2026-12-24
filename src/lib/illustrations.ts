// L'illustration de la ville de référence de chaque pays (docs/DA.md, sections 20 et 22) et l'ambiance qui va avec.
// Trois fichiers par pays, faits par scripts/illustrations.py : <id>.webp (complète), <id>-fond.webp et <id>-branche.webp.
// Un pays absent d'ici reçoit un paysage simple (SceneVille.tsx) : aucune image cassée. La liste des villes à dessiner
// et leurs prompts : docs/illustrations-manquantes.md. Vérification : npm run test:illustrations.

export type Forme = "petale" | "feuille" | "ginkgo" | "pompon";
export type Teinte = "violet" | "menthe" | "corail" | "jaune" | "bleu";

export type Ambiance = {
  alt: string;
  teinte: Teinte; // la lumière de la page autour de la fiche
  forme: Forme; // ce qui tombe de la branche, une seule fois
  couleurs: [Teinte, Teinte];
  tronc?: true; // la branche tient à un tronc coupé par le bord droit : elle pivote plus bas
};

export const ILLUSTRATIONS: Record<string, Ambiance> = {
  allemagne: { alt: "Berlin : la porte de Brandebourg, des immeubles et la Spree", teinte: "corail", forme: "feuille", couleurs: ["corail", "jaune"] },
  argentine: { alt: "Buenos Aires : la Casa Rosada, sa place et des arbres en fleurs", teinte: "violet", forme: "petale", couleurs: ["violet", "violet"] },
  australie: { alt: "Sydney : le Harbour Bridge, la baie et ses ferries", teinte: "jaune", forme: "pompon", couleurs: ["jaune", "jaune"] },
  autriche: { alt: "Vienne : la cathédrale Saint-Étienne, un tramway et des collines", teinte: "jaune", forme: "feuille", couleurs: ["jaune", "corail"] },
  bresil: { alt: "São Paulo : l’immeuble Martinelli au milieu des tours", teinte: "jaune", forme: "petale", couleurs: ["jaune", "jaune"] },
  canada: { alt: "Toronto : la tour CN et des feuilles d’érable", teinte: "corail", forme: "feuille", couleurs: ["corail", "jaune"] },
  chili: { alt: "Santiago : le Cerro San Cristóbal devant les Andes enneigées", teinte: "corail", forme: "petale", couleurs: ["corail", "corail"] },
  colombie: { alt: "Bogotá : la colline de Monserrate et son église au-dessus de la ville", teinte: "menthe", forme: "petale", couleurs: ["corail", "jaune"] },
  "coree-du-sud": { alt: "Séoul : le palais Gyeongbokgung devant la montagne", teinte: "jaune", forme: "ginkgo", couleurs: ["jaune", "jaune"] },
  danemark: { alt: "Copenhague : les maisons colorées du port de Nyhavn", teinte: "corail", forme: "feuille", couleurs: ["corail", "jaune"] },
  espagne: { alt: "Madrid : la Puerta de Alcalá et les toits de la ville", teinte: "corail", forme: "feuille", couleurs: ["corail", "violet"] },
  "etats-unis": { alt: "New York : l’Empire State Building et des maisons en brique", teinte: "violet", forme: "ginkgo", couleurs: ["jaune", "corail"] },
  "hong-kong": { alt: "Hong Kong : une jonque à voiles rouges dans le port Victoria", teinte: "bleu", forme: "petale", couleurs: ["corail", "corail"] },
  irlande: { alt: "Dublin : le Ha’penny Bridge et les maisons en brique au bord de la Liffey", teinte: "menthe", forme: "feuille", couleurs: ["corail", "jaune"] },
  japon: { alt: "Tokyo : la tour de Tokyo et le mont Fuji au loin", teinte: "violet", forme: "feuille", couleurs: ["menthe", "menthe"], tronc: true },
  mexique: { alt: "Mexico : l’Ange de l’Indépendance et des jacarandas en fleurs", teinte: "violet", forme: "petale", couleurs: ["violet", "violet"], tronc: true },
  "nouvelle-zelande": { alt: "Auckland : l’île volcanique de Rangitoto et des voiliers", teinte: "bleu", forme: "petale", couleurs: ["corail", "corail"] },
  perou: { alt: "Lima : la cathédrale et la Plaza Mayor, l’océan derrière", teinte: "jaune", forme: "petale", couleurs: ["corail", "jaune"] },
  "royaume-uni": { alt: "Londres : Big Ben et le pont de Westminster", teinte: "jaune", forme: "feuille", couleurs: ["jaune", "corail"] },
  taiwan: { alt: "Taipei : un temple aux toits orange devant les montagnes", teinte: "menthe", forme: "petale", couleurs: ["corail", "jaune"] },
  uruguay: { alt: "Montevideo : le Palais législatif et la baie", teinte: "bleu", forme: "petale", couleurs: ["corail", "corail"] },
};

// En attendant le dessin : des teintes neutres.
export const AMBIANCE_SIMPLE: Omit<Ambiance, "alt"> = { teinte: "violet", forme: "feuille", couleurs: ["menthe", "violet"] };
export const teinteDe = (id: string | undefined): Teinte => ((id && ILLUSTRATIONS[id]) || AMBIANCE_SIMPLE).teinte;
export const styleTeinte = (id: string | undefined) => ({ "--teinte": `var(--${teinteDe(id)}-doux)` }) as React.CSSProperties;
