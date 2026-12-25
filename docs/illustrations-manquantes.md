# Illustrations de villes : les 9 à dessiner

25 décembre 2026. 29 pays sur 38 ont leur illustration. Les 9 autres montrent un paysage simple (collines, soleil) avec le nom de la ville.

La ville est celle des données du site (climat, distance, taille : champ `ville` de `content/pays.json`). Deux villes de cette liste diffèrent donc de `docs/DA.md` 20.5 : **Casablanca** (et non Rabat) et **Hô Chi Minh-Ville** (et non Hanoï).

## Règles pour chaque image

- Message de cadrage de la famille 2 (`docs/DA.md`, 20.4), avec l'image de Sydney ou de Séoul en référence.
- **Une branche fleurie en haut à droite, posée sur le ciel, sans toucher un bâtiment ni une montagne** : c'est elle que le site détache et fait bouger.
- **Un seul monument au centre, bien détaché de ce qui l'entoure** : la caméra tourne autour de lui.
- Le monument entre 15 % et 60 % de la hauteur : le bas de l'image est recadré sur ordinateur.
- Format 3:2, **2 000 px de large au moins** (celles reçues font 1 248 px ; le site les redessine en 2 880 px, mais partir de plus grand reste plus fidèle).
- Une plante par pays, différente des autres. Pas de feuille d'érable, réservée au Canada.
- Aucun texte, aucune enseigne lisible.

## La liste, dans l'ordre d'utilité

La part est celle des parcours où le pays entre dans le top 3 (500 parcours tirés au hasard, ordre de grandeur seulement). Chaque ville a sa plante, différente des autres : la première version donnait de la bougainvillée à deux villes et des fleurs jaunes à deux autres.

| | Pays, ville | Fichier attendu | Top 3 | La branche |
|---|---|---|---|---|
| 1 | Singapour, Singapour | `singapour.jpg` | 2 % | des orchidées violettes |
| 2 | Maroc, Casablanca | `maroc.jpg` | 1 % | des fleurs d’oranger et de petites oranges |
| 3 | Côte d’Ivoire, Abidjan | `cote-d-ivoire.jpg` | 1 % | du frangipanier blanc et jaune |
| 4 | Sénégal, Dakar | `senegal.jpg` | 1 % | de la bougainvillée corail |
| 5 | Émirats arabes unis, Dubaï | `emirats-arabes-unis.jpg` | moins de 1 % | des palmes de dattier et leurs dattes dorées |
| 6 | Chine, Shanghai | `chine.jpg` | moins de 1 % | du magnolia blanc, la fleur de la ville |
| 7 | Thaïlande, Bangkok | `thailande.jpg` | moins de 1 % | des grappes jaunes de cytise doré |
| 8 | Vietnam, Hô Chi Minh-Ville | `vietnam.jpg` | moins de 1 % | du flamboyant corail |
| 9 | Inde, Bombay | `inde.jpg` | moins de 1 % | du lilas d’Inde violet, la fleur de l’État |

## Les prompts complets

Un prompt = le cadre commun, puis la ligne de la ville. Ils suffisent seuls (sans image jointe) ; dans Gemini, joindre en plus l'image de Séoul rend le style plus proche.

**Le cadre commun**

```
Modern travel-poster illustration of a city seen from a park on a hill, landscape 3:2. Flat editorial vector style: clean geometric shapes, flat colour fills with soft cel shading, two or three tones per volume, crisp edges, no outlines, no texture, no gradients except the sky, no photorealism, no glossy 3D.

FIXED COMPOSITION (always the same in this series):
- Sky: smooth vertical gradient from light sky blue #B8DCEC at the top to warm off-white #F7F7F3 at the horizon, with three long thin flat off-white clouds.
- Left edge: one or two tall dark indigo #2A2350 tree silhouettes with visible trunk and branches and layered flat foliage, rising to about 85% of the height, with mint green trees behind.
- Top-right corner: one branch entering from the corner and hanging down into the empty sky, covering about the right 35% and the top 35% of the image. It is isolated on clean sky and never touches or overlaps any building, tree or hill.
- Middle ground: the city. One single landmark at the exact centre, clearly larger and well separated from what surrounds it, between 18% and 60% of the height from the top, with a small open space around it. Behind it, a band of modest flat buildings with regular window grids in violet, lavender, mint, coral and sunny yellow, pale hills on the horizon.
- Below the city: a belt of rounded mint green and deep violet bushes and trees.
- Foreground: a smooth mint green lawn curving down from left to right with a darker green shadow band; in both bottom corners, large stylised leaves and flowers in coral, yellow, violet and mint on a dark indigo mass.
Soft daylight from the top left.

PALETTE ONLY: deep indigo #2A2350, violet #5B4BDB, lavender, mint #2EC4A0, dark teal green, coral #FF7A59, sunny yellow #F3CA61, light sky blue #B8DCEC, off-white #F7F7F3.

NEVER: text, letters, signs, logos, flags, people in the foreground, maple leaves, frame, border, watermark.

THIS IMAGE:
```

**La ligne de chaque ville**

1. **Singapour, Singapour**

```
Singapore. Central landmark: a grand two-storey corner row of colourful Peranakan shophouses in coral, yellow, mint and lavender, with white stucco ornaments, shutters, arched windows and orange tiled roofs, seen in three-quarter view. Behind: modern towers covered with hanging plants and terraces, low tropical hills. Dark tree on the left: a wide rain tree. No Marina Bay Sands, no Merlion. Branch and corner flowers: violet orchids with a few yellow leaves.
```

2. **Maroc, Casablanca**

```
Casablanca, Morocco. Central landmark: a white Art Deco corner building of the 1920s with rounded balconies, arches, a small dome and mint green shutters, seen in three-quarter view. In front: the low ochre ramparts of the old medina. Behind: white and pale yellow buildings, the harbour and the ocean. Dark trees on the left: two tall palm trees. No Hassan II mosque, no tall minaret. Branch and corner flowers: white orange blossoms, small coral-orange fruits, mint leaves.
```

3. **Côte d’Ivoire, Abidjan**

```
Abidjan, Ivory Coast. Central landmark: a compact group of generic 1970s office towers in violet, yellow and coral rising on the Plateau peninsula, the tallest one in the middle, reflected in a wide calm blue lagoon. A long low bridge crosses the lagoon behind, small wooden boats in front. Dark trees on the left: tall coconut palms. No pyramid-shaped building, no cathedral, no cable-stayed bridge. Branch and corner flowers: white and yellow frangipani.
```

4. **Sénégal, Dakar**

```
Dakar, Senegal. Central landmark: a white lighthouse with a round lantern and a low white keeper house on top of a round green and ochre volcanic hill above the ocean. At its foot: the coastal road, low white, yellow and coral buildings, colourful fishing boats on a small beach. Dark tree on the left: a large baobab with a thick trunk. No statue, no monument to people. Branch and corner flowers: coral bougainvillea.
```

5. **Émirats arabes unis, Dubaï**

```
Dubai Creek, United Arab Emirates. Central landmark: a traditional sand-coloured coral-stone house with a tall square wind tower with vertical openings, seen in three-quarter view at the edge of the water. In front: two wooden dhow boats with coral details on the blue creek. Behind: generic modern towers in violet and lavender, pale desert dunes. Dark tree on the left: a ghaf tree. No Burj Khalifa, no sail-shaped hotel, no needle-shaped tower. Branch: arching date palm fronds with hanging clusters of golden dates. Corner plants: desert flowers in coral and yellow.
```

6. **Chine, Shanghai**

```
Shanghai, China. Central landmark: a historic neoclassical stone building of the Bund with a clock tower, columns and arched windows, cream and pale yellow, seen in three-quarter view on the riverside. Left and right of it: lower historic stone buildings. The wide river with a small ferry, and generic modern towers in violet and mint far behind. Dark tree on the left: a plane tree. No Oriental Pearl Tower, no twisted tower, no bottle-opener tower. No lettering or clock numbers. Branch: large white and pale lavender magnolia flowers on dark bare twigs. The same magnolias in the bottom corners with yellow and coral leaves.
```

7. **Thaïlande, Bangkok**

```
Bangkok, Thailand. Central landmark: the Wat Arun temple, one tall ornate central spire with four smaller spires, off-white with coral, mint and yellow details, on the bank of the river. Longtail boats on the blue river, small temple roofs in orange and green nearby. Behind: generic modern towers in violet and lavender. Dark trees on the left: tall sugar palms. Branch and corner flowers: long hanging clusters of golden shower tree flowers, yellow, with mint leaves.
```

8. **Vietnam, Hô Chi Minh-Ville**

```
Ho Chi Minh City, Vietnam. Central landmark: a red-brick neo-Romanesque cathedral with two identical square bell towers topped by pointed grey spires and a round rose window, seen slightly from above on a small square. Around it: narrow colourful tube houses in yellow, mint, coral and lavender with balconies, a few tiny scooters. Behind: generic modern towers, a river bend. Dark trees on the left: tall tamarind trees. No very tall single skyscraper. Branch and corner flowers: coral-red flamboyant (royal poinciana) flowers with fine feathery mint leaves.
```

9. **Inde, Bombay**

```
Mumbai, India. Central landmark: the Gateway of India, a yellow basalt arch monument with one large central pointed arch, two smaller side arches and four small turrets, on the seafront square. Small boats on the blue Arabian Sea behind and to the side. Around: low colonial buildings in coral, cream and lavender with arcades. Far behind: generic modern towers. Dark tree on the left: a banyan with hanging roots. Branch and corner flowers: violet and pink crape myrtle flower clusters with dark green leaves.
```

## Ajouter une image

1. Nommer l'original avec l'identifiant du pays (`singapour.jpg`, `emirats-arabes-unis.jpg`…) et le mettre dans un dossier.
2. Ajouter sa ligne dans `src/lib/illustrations.ts`, avec `centre` : la place du monument (part de la largeur, part de la hauteur).
3. `MODELES=<dossier> python3 scripts/illustrations.py <dossier>` : agrandit, détache la branche, découpe la scène en plans. Les modèles à télécharger sont dits en tête du script.
4. Regarder le résultat, noter dans la ligne les plans absents (`sansPlans`), puis `npm run test:illustrations`.

## À surveiller sur les images déjà reçues

- **Sydney, Berlin, Lisbonne** : l'Opéra, la tour de télévision et le pont du 25-Avril sont visibles, alors que la DA (20.6) demande de les éviter.
- **Dublin, Copenhague, Bruxelles** : les mêmes feuilles d'érable que Toronto. Rome aussi, en jaune.
- **Hong Kong**, **Madrid** et **Zurich** : de fausses lettres, visibles seulement en zoomant.
