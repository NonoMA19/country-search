# Illustrations de villes : les 9 à dessiner

24 décembre 2026. 29 pays sur 38 ont leur illustration. Les 9 autres montrent un paysage simple (collines, soleil) avec le nom de la ville.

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

La part est celle des parcours où le pays entre dans le top 3 (500 parcours tirés au hasard, ordre de grandeur seulement).

| | Pays, ville | Top 3 | À ajouter après « Country cover: [Pays]. » |
|---|---|---|---|
| 1 | Singapour, Singapour | 2 % | Singapore: colourful shophouses in front of green towers covered with plants, a park. No Marina Bay Sands. Top-right branch: violet orchids. |
| 2 | Maroc, Casablanca | 1 % | Casablanca: white Art Deco buildings, the ramparts of the old medina, palm trees, the harbour and the ocean. No Hassan II mosque. Top-right branch: violet bougainvillea. |
| 3 | Côte d'Ivoire, Abidjan | 1 % | Abidjan: business towers of the Plateau across the lagoon, a bridge, palm trees. Top-right branch: white and yellow frangipani. |
| 4 | Sénégal, Dakar | 1 % | Dakar: the coastal corniche, low light buildings, the Mamelles lighthouse on a hill, the ocean, a baobab on the left. No large bronze statue. Top-right branch: coral bougainvillea. |
| 5 | Émirats arabes unis, Dubaï | moins de 1 % | Dubai Creek: traditional wind-tower houses and wooden boats in front, modern towers behind, desert light. No Burj Khalifa. Top-right branch: date palm with golden dates. |
| 6 | Chine, Shanghai | moins de 1 % | Shanghai: historic Bund buildings along the river, modern towers across, a ferry. No Oriental Pearl Tower. Top-right branch: pale magnolia flowers on dark twigs. |
| 7 | Thaïlande, Bangkok | moins de 1 % | Bangkok: the Wat Arun temple by the river, modern towers, skytrain, tropical trees. Top-right branch: hanging yellow golden shower flowers. |
| 8 | Vietnam, Hô Chi Minh-Ville | moins de 1 % | Ho Chi Minh City: the brick cathedral with two spires, narrow tube houses, scooters, modern towers behind, no Landmark 81. Top-right branch: small yellow apricot blossoms. |
| 9 | Inde, Bombay | moins de 1 % | Mumbai seafront: the Gateway of India, colonial buildings, modern towers, the Arabian Sea. Top-right branch: coral-red flame tree flowers. |

## Ajouter une image

1. Nommer l'original avec l'identifiant du pays (`singapour.jpg`, `emirats-arabes-unis.jpg`…) et le mettre dans un dossier.
2. Ajouter sa ligne dans `src/lib/illustrations.ts`, avec `centre` : la place du monument (part de la largeur, part de la hauteur).
3. `MODELES=<dossier> python3 scripts/illustrations.py <dossier>` : agrandit, détache la branche, découpe la scène en plans. Les modèles à télécharger sont dits en tête du script.
4. Regarder le résultat, noter dans la ligne les plans absents (`sansPlans`), puis `npm run test:illustrations`.

## À surveiller sur les images déjà reçues

- **Sydney, Berlin, Lisbonne** : l'Opéra, la tour de télévision et le pont du 25-Avril sont visibles, alors que la DA (20.6) demande de les éviter.
- **Dublin, Copenhague, Bruxelles** : les mêmes feuilles d'érable que Toronto. Rome aussi, en jaune.
- **Hong Kong**, **Madrid** et **Zurich** : de fausses lettres, visibles seulement en zoomant.
