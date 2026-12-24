# Illustrations de villes : les 17 à dessiner

24 décembre 2026. 21 pays sur 38 ont leur illustration. Les 17 autres montrent un paysage simple (collines, soleil) avec le nom de la ville.

La ville est celle des données du site (climat, distance, taille : champ `ville` de `content/pays.json`). Trois villes diffèrent donc de la liste `docs/DA.md` 20.5 : **Rome** (et non Milan), **Casablanca** (et non Rabat), **Hô Chi Minh-Ville** (et non Hanoï). La même règle a déjà donné São Paulo au Brésil.

## Règles pour chaque image

- Message de cadrage de la famille 2 (`docs/DA.md`, 20.4), avec l'image de Sydney ou de Séoul en référence.
- **Une branche fleurie en haut à droite, posée sur le ciel, sans toucher un bâtiment ni une montagne** : c'est elle que le site détache et fait bouger.
- Le monument entre 15 % et 60 % de la hauteur : le bas de l'image est recadré sur ordinateur.
- Format 3:2, **2 000 px de large au moins** (les images actuelles font 1 248 px : un peu juste en grand sur un écran Retina).
- Une plante par pays, différente des autres. Pas de feuille d'érable, réservée au Canada.
- Aucun texte, aucune enseigne lisible.

## La liste, dans l'ordre d'utilité

La part est celle des parcours où le pays entre dans le top 3 (500 parcours tirés au hasard, ordre de grandeur seulement).

| | Pays, ville | Top 3 | À ajouter après « Country cover: [Pays]. » |
|---|---|---|---|
| 1 | Suisse, Zurich | 65 % | Zurich by the lake: the twin towers of the Grossmünster, sober offices, a tram, snowy Alps far away. Top-right branch: red geraniums. |
| 2 | Pays-Bas, Amsterdam | 32 % | Amsterdam canal: narrow gabled houses, the Westerkerk tower, many bikes, modern offices behind. Top-right branch: elm leaves; yellow and coral tulips at the bottom. |
| 3 | Belgique, Bruxelles | 23 % | Brussels skyline from a park: the Gothic town hall spire among modern office buildings, brick gabled houses in front. No Atomium. Top-right branch: copper beech leaves; violet bluebells at the bottom. |
| 4 | Portugal, Lisbonne | 13 % | Lisbon hills: tiled facades, a yellow tram, the São Jorge castle on top, the river Tagus. No red bridge. Top-right branch: orange tree with fruit. |
| 5 | Norvège, Oslo | 12 % | Oslo fjord: the old Akershus fortress, modern waterfront offices, coloured wooden houses, boats. No opera house. Top-right branch: rowan with coral berries. |
| 6 | Luxembourg, Luxembourg | 6 % | Luxembourg City: the Adolphe Bridge over a green valley, old town on the rocks, modern business district above. Top-right branch: climbing coral roses. |
| 7 | Suède, Stockholm | 4 % | Stockholm on the water: the brick City Hall tower, islands, light buildings, ferries. Top-right branch: yellow birch leaves with hanging catkins. |
| 8 | Italie, Rome | 3 % | Rome skyline from a hill: the Colosseum small in the middle ground, old domes, ochre buildings, a tram. An umbrella pine on the left. Top-right branch: pink-coral oleander. |
| 9 | Singapour, Singapour | 2 % | Singapore: colourful shophouses in front of green towers covered with plants, a park. No Marina Bay Sands. Top-right branch: violet orchids. |
| 10 | Maroc, Casablanca | 1 % | Casablanca: white Art Deco buildings, the ramparts of the old medina, palm trees, the harbour and the ocean. No Hassan II mosque. Top-right branch: violet bougainvillea. |
| 11 | Côte d'Ivoire, Abidjan | 1 % | Abidjan: business towers of the Plateau across the lagoon, a bridge, palm trees. Top-right branch: white and yellow frangipani. |
| 12 | Sénégal, Dakar | 1 % | Dakar: the coastal corniche, low light buildings, the Mamelles lighthouse on a hill, the ocean, a baobab on the left. No large bronze statue. Top-right branch: coral bougainvillea. |
| 13 | Émirats arabes unis, Dubaï | moins de 1 % | Dubai Creek: traditional wind-tower houses and wooden boats in front, modern towers behind, desert light. No Burj Khalifa. Top-right branch: date palm with golden dates. |
| 14 | Chine, Shanghai | moins de 1 % | Shanghai: historic Bund buildings along the river, modern towers across, a ferry. No Oriental Pearl Tower. Top-right branch: pale magnolia flowers on dark twigs. |
| 15 | Thaïlande, Bangkok | moins de 1 % | Bangkok: the Wat Arun temple by the river, modern towers, skytrain, tropical trees. Top-right branch: hanging yellow golden shower flowers. |
| 16 | Vietnam, Hô Chi Minh-Ville | moins de 1 % | Ho Chi Minh City: the brick cathedral with two spires, narrow tube houses, scooters, modern towers behind, no Landmark 81. Top-right branch: small yellow apricot blossoms. |
| 17 | Inde, Bombay | moins de 1 % | Mumbai seafront: the Gateway of India, colonial buildings, modern towers, the Arabian Sea. Top-right branch: coral-red flame tree flowers. |

## Ajouter une image

1. Nommer l'original avec l'identifiant du pays (`suisse.jpg`, `pays-bas.jpg`…) et le mettre dans un dossier.
2. `python3 scripts/illustrations.py <dossier>` : crée l'image, le fond sans la branche, et la branche seule. Regarder le résultat ; si une montagne part avec la branche, régler `ZONES` ou `CHAUD`.
3. Ajouter une ligne dans `src/lib/illustrations.ts`, puis `npm run test:illustrations`.

## À surveiller sur les images déjà reçues

- **Sydney** : l'Opéra est visible derrière le pont, alors que la DA (20.6) demande de l'éviter.
- **Berlin** : la tour de télévision est visible au loin, aussi « à éviter ».
- **Dublin et Copenhague** : les mêmes feuilles d'érable que Toronto.
- **Hong Kong** et **Madrid** : de fausses lettres sur un immeuble et sur l'arche, visibles seulement en zoomant.
