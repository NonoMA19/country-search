// L'illustration de la ville de référence de chaque pays (docs/DA.md, sections 20 et 22) et l'ambiance qui va avec.
// Les fichiers de chaque pays sont faits par scripts/illustrations.py : -fond, -branche et -plan0 à -plan4.
// Un pays absent d'ici reçoit un paysage simple (SceneVille.tsx) : aucune image cassée. La liste des villes à dessiner
// et leurs prompts : docs/illustrations-manquantes.md. Vérification : npm run test:illustrations.

export type Forme = "petale" | "feuille" | "ginkgo" | "pompon";
export type Teinte = "violet" | "menthe" | "corail" | "jaune" | "bleu";

export type Ambiance = {
  alt: string;
  teinte: Teinte; // la lumière de la page autour de la fiche
  forme: Forme; // ce qui tombe de la branche, une seule fois
  couleurs: [Teinte, Teinte];
  centre: [number, number]; // le monument autour duquel la caméra tourne, en part de la largeur et de la hauteur du dessin
  sansPlans?: number[]; // plans vides sur ce dessin (rien à cette distance)
  sansBranche?: true; // aucune branche détachée sur ce dessin
  tronc?: true; // la branche tient à un tronc coupé par le bord droit : elle pivote plus bas
};

export const ILLUSTRATIONS: Record<string, Ambiance> = {
  allemagne: { alt: "Berlin : la porte de Brandebourg, des immeubles et la Spree", teinte: "corail", forme: "feuille", couleurs: ["corail", "jaune"], centre: [0.505, 0.6], sansPlans: [3] },
  argentine: { alt: "Buenos Aires : la Casa Rosada, sa place et des arbres en fleurs", teinte: "violet", forme: "petale", couleurs: ["violet", "violet"], centre: [0.465, 0.57] },
  australie: { alt: "Sydney : le Harbour Bridge, la baie et ses ferries", teinte: "jaune", forme: "pompon", couleurs: ["jaune", "jaune"], centre: [0.52, 0.5] },
  autriche: { alt: "Vienne : la cathédrale Saint-Étienne, un tramway et des collines", teinte: "jaune", forme: "feuille", couleurs: ["jaune", "corail"], centre: [0.58, 0.5], sansPlans: [3] },
  bresil: { alt: "São Paulo : l’immeuble Martinelli au milieu des tours", teinte: "jaune", forme: "petale", couleurs: ["jaune", "jaune"], centre: [0.5, 0.48], sansPlans: [3] },
  canada: { alt: "Toronto : la tour CN et des feuilles d’érable", teinte: "corail", forme: "feuille", couleurs: ["corail", "jaune"], centre: [0.44, 0.5] },
  chili: { alt: "Santiago : le Cerro San Cristóbal devant les Andes enneigées", teinte: "corail", forme: "petale", couleurs: ["corail", "corail"], centre: [0.5, 0.38], sansPlans: [3] },
  colombie: { alt: "Bogotá : la colline de Monserrate et son église au-dessus de la ville", teinte: "menthe", forme: "petale", couleurs: ["corail", "jaune"], centre: [0.49, 0.42], sansPlans: [3] },
  "coree-du-sud": { alt: "Séoul : le palais Gyeongbokgung devant la montagne", teinte: "jaune", forme: "ginkgo", couleurs: ["jaune", "jaune"], centre: [0.5, 0.62], sansPlans: [3] },
  danemark: { alt: "Copenhague : les maisons colorées du port de Nyhavn", teinte: "corail", forme: "feuille", couleurs: ["corail", "jaune"], centre: [0.5, 0.5], sansPlans: [3] },
  espagne: { alt: "Madrid : la Puerta de Alcalá et les toits de la ville", teinte: "corail", forme: "feuille", couleurs: ["corail", "violet"], centre: [0.505, 0.6], sansPlans: [3] },
  "etats-unis": { alt: "New York : l’Empire State Building et des maisons en brique", teinte: "violet", forme: "ginkgo", couleurs: ["jaune", "corail"], centre: [0.5, 0.45], sansPlans: [3] },
  "hong-kong": { alt: "Hong Kong : une jonque à voiles rouges dans le port Victoria", teinte: "bleu", forme: "petale", couleurs: ["corail", "corail"], centre: [0.52, 0.67], sansPlans: [3] },
  irlande: { alt: "Dublin : le Ha’penny Bridge et les maisons en brique au bord de la Liffey", teinte: "menthe", forme: "feuille", couleurs: ["corail", "jaune"], centre: [0.54, 0.66], sansPlans: [3] },
  japon: { alt: "Tokyo : la tour de Tokyo et le mont Fuji au loin", teinte: "violet", forme: "feuille", couleurs: ["menthe", "menthe"], centre: [0.6, 0.55], tronc: true },
  mexique: { alt: "Mexico : l’Ange de l’Indépendance et des jacarandas en fleurs", teinte: "violet", forme: "petale", couleurs: ["violet", "violet"], centre: [0.5, 0.45], sansPlans: [3], tronc: true },
  "nouvelle-zelande": { alt: "Auckland : l’île volcanique de Rangitoto et des voiliers", teinte: "bleu", forme: "petale", couleurs: ["corail", "corail"], centre: [0.5, 0.45], sansPlans: [3] },
  perou: { alt: "Lima : la cathédrale et la Plaza Mayor, l’océan derrière", teinte: "jaune", forme: "petale", couleurs: ["corail", "jaune"], centre: [0.43, 0.5], sansPlans: [3] },
  "royaume-uni": { alt: "Londres : Big Ben et le pont de Westminster", teinte: "jaune", forme: "feuille", couleurs: ["jaune", "corail"], centre: [0.5, 0.45], sansPlans: [3] },
  taiwan: { alt: "Taipei : un temple aux toits orange devant les montagnes", teinte: "menthe", forme: "petale", couleurs: ["corail", "jaune"], centre: [0.52, 0.58], sansPlans: [3] },
  uruguay: { alt: "Montevideo : le Palais législatif et la baie", teinte: "bleu", forme: "petale", couleurs: ["corail", "corail"], centre: [0.5, 0.53], sansPlans: [3] },
  belgique: { alt: "Bruxelles : la flèche de l’hôtel de ville et les maisons de la Grand-Place", teinte: "corail", forme: "feuille", couleurs: ["corail", "jaune"], centre: [0.51, 0.48] },
  italie: { alt: "Rome : le Colisée, un pin parasol et le dôme de Saint-Pierre", teinte: "jaune", forme: "feuille", couleurs: ["jaune", "corail"], centre: [0.45, 0.56], sansPlans: [3] },
  luxembourg: { alt: "Luxembourg : le pont Adolphe au-dessus de la vallée et la vieille ville", teinte: "menthe", forme: "feuille", couleurs: ["corail", "jaune"], centre: [0.575, 0.6] },
  norvege: { alt: "Oslo : la forteresse d’Akershus au bord du fjord", teinte: "bleu", forme: "feuille", couleurs: ["menthe", "jaune"], centre: [0.47, 0.47], sansPlans: [3], sansBranche: true },
  "pays-bas": { alt: "Amsterdam : le clocher de la Westerkerk, un canal et des vélos", teinte: "corail", forme: "feuille", couleurs: ["corail", "violet"], centre: [0.5, 0.45], sansPlans: [3] },
  portugal: { alt: "Lisbonne : la tour de Belém, un tramway jaune et le Tage", teinte: "violet", forme: "petale", couleurs: ["violet", "violet"], centre: [0.505, 0.55], sansPlans: [3] },
  suede: { alt: "Stockholm : l’hôtel de ville en brique au bord de l’eau", teinte: "bleu", forme: "feuille", couleurs: ["corail", "violet"], centre: [0.5, 0.5], sansPlans: [3] },
  suisse: { alt: "Zurich : les deux tours du Grossmünster, la rivière et les Alpes au loin", teinte: "jaune", forme: "feuille", couleurs: ["jaune", "corail"], centre: [0.425, 0.48], sansPlans: [3] },
};

// En attendant le dessin : des teintes neutres.
export const AMBIANCE_SIMPLE: Omit<Ambiance, "alt" | "centre"> = { teinte: "violet", forme: "feuille", couleurs: ["menthe", "violet"] };
export const teinteDe = (id: string | undefined): Teinte => ((id && ILLUSTRATIONS[id]) || AMBIANCE_SIMPLE).teinte;
export const styleTeinte = (id: string | undefined) => ({ "--teinte": `var(--${teinteDe(id)}-doux)` }) as React.CSSProperties;
