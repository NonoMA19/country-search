# Contrastes de la direction artistique (prototypes et site)

Généré par `npm run contraste` (`scripts/contraste.mjs`). Formule WCAG 2.2. Seuils : 4,5:1 pour le texte, 3:1 pour les icônes et les traits qui portent une information.
Les couleurs de marque du brief ne bougent pas. Les versions foncées et le texte secondaire foncent, teinte gardée, jusqu'à passer partout où ils servent.

## Valeurs finales

| Token | Couleur | Départ (brief) | Final | Ajusté |
|---|---|---|---|---|
| `--violet` | Violet Orizo | #5B4BDB | #5B4BDB |  |
| `--menthe` | Menthe | #2EC4A0 | #2EC4A0 |  |
| `--corail` | Corail | #FF7A59 | #FF7A59 |  |
| `--jaune` | Jaune solaire | #F3CA61 | #F3CA61 |  |
| `--bleu` | Bleu clair | #B8DCEC | #B8DCEC |  |
| `--encre` | Encre | #2A2350 | #2A2350 |  |
| `--canvas` | Blanc cassé | #F7F7F3 | #F7F7F3 |  |
| `--blanc` | Blanc | #FFFFFF | #FFFFFF |  |
| `--violet-doux` | Violet pâle | #EEEAFE | #EEEAFE |  |
| `--menthe-doux` | Menthe pâle | #E3F7F1 | #E3F7F1 |  |
| `--corail-doux` | Corail pâle | #FFF0EA | #FFF0EA |  |
| `--jaune-doux` | Jaune pâle | #FFF6D8 | #FFF6D8 |  |
| `--bleu-doux` | Bleu pâle | #EAF3F8 | #EAF3F8 |  |
| `--violet-fonce` | Violet foncé (survol du bouton) | #4A3BC4 | #4A3BC4 |  |
| `--menthe-fonce` | Menthe foncée | #1B7A64 | #1B7A64 |  |
| `--corail-fonce` | Corail foncé | #B8432A | #B8432A |  |
| `--jaune-fonce` | Jaune foncé | #8A6508 | #8A6508 |  |
| `--bleu-fonce` | Bleu foncé | #26739A | #26739A |  |
| `--encre-douce` | Encre douce (texte secondaire) | #615C80 | #615C80 |  |
| `--succes` | Succès | #176B4B | #176B4B |  |
| `--attention` | Attention | #87521C | #87521C |  |
| `--erreur` | Erreur / impossible | #A33E42 | #A33E42 |  |
| `--succes-doux` | Succès pâle | #E5F3EC | #E5F3EC |  |
| `--attention-doux` | Attention pâle | #FBF0E2 | #FBF0E2 |  |
| `--erreur-doux` | Erreur pâle | #FBEAEA | #FBEAEA |  |
| `--bord` | Bordure gris-lavande | #E4E1EE | #E4E1EE |  |
| `--bord-champ` | Bordure de champ | #B4B0C8 | #908AAE | oui |

## Paires utilisées

| Premier plan | Fond | Usage | Seuil | Avant | Après | |
|---|---|---|---|---|---|---|
| encre #2A2350 | blanc #FFFFFF | titres et texte courant | 4,5:1 | 14,44 | 14,44 | ✓ |
| encre #2A2350 | canvas #F7F7F3 | titres et texte courant | 4,5:1 | 13,44 | 13,44 | ✓ |
| encre #2A2350 | violet-doux #EEEAFE | titres et texte courant | 4,5:1 | 12,26 | 12,26 | ✓ |
| encre #2A2350 | menthe-doux #E3F7F1 | titres et texte courant | 4,5:1 | 12,95 | 12,95 | ✓ |
| encre #2A2350 | corail-doux #FFF0EA | titres et texte courant | 4,5:1 | 13,00 | 13,00 | ✓ |
| encre #2A2350 | jaune-doux #FFF6D8 | titres et texte courant | 4,5:1 | 13,35 | 13,35 | ✓ |
| encre #2A2350 | bleu-doux #EAF3F8 | titres et texte courant | 4,5:1 | 12,84 | 12,84 | ✓ |
| encre-douce #615C80 | blanc #FFFFFF | texte secondaire, sources, dates | 4,5:1 | 6,27 | 6,27 | ✓ |
| encre-douce #615C80 | canvas #F7F7F3 | texte secondaire, sources, dates | 4,5:1 | 5,84 | 5,84 | ✓ |
| encre-douce #615C80 | violet-doux #EEEAFE | texte secondaire, sources, dates | 4,5:1 | 5,32 | 5,32 | ✓ |
| blanc #FFFFFF | violet #5B4BDB | bouton principal (repos, survol) | 4,5:1 | 6,04 | 6,04 | ✓ |
| blanc #FFFFFF | violet-fonce #4A3BC4 | bouton principal (repos, survol) | 4,5:1 | 7,74 | 7,74 | ✓ |
| violet #5B4BDB | blanc #FFFFFF | liens, libellé « Sélectionné » | 4,5:1 | 6,04 | 6,04 | ✓ |
| violet #5B4BDB | canvas #F7F7F3 | liens, libellé « Sélectionné » | 4,5:1 | 5,63 | 5,63 | ✓ |
| violet #5B4BDB | violet-doux #EEEAFE | liens, libellé « Sélectionné » | 4,5:1 | 5,13 | 5,13 | ✓ |
| menthe-fonce #1B7A64 | blanc #FFFFFF | repère de catégorie (texte de la pastille) | 4,5:1 | 5,23 | 5,23 | ✓ |
| menthe-fonce #1B7A64 | canvas #F7F7F3 | repère de catégorie (texte de la pastille) | 4,5:1 | 4,87 | 4,87 | ✓ |
| menthe-fonce #1B7A64 | menthe-doux #E3F7F1 | repère de catégorie (texte de la pastille) | 4,5:1 | 4,69 | 4,69 | ✓ |
| corail-fonce #B8432A | blanc #FFFFFF | repère de catégorie (texte de la pastille) | 4,5:1 | 5,42 | 5,42 | ✓ |
| corail-fonce #B8432A | canvas #F7F7F3 | repère de catégorie (texte de la pastille) | 4,5:1 | 5,05 | 5,05 | ✓ |
| corail-fonce #B8432A | corail-doux #FFF0EA | repère de catégorie (texte de la pastille) | 4,5:1 | 4,88 | 4,88 | ✓ |
| bleu-fonce #26739A | blanc #FFFFFF | repère de catégorie (texte de la pastille) | 4,5:1 | 5,25 | 5,25 | ✓ |
| bleu-fonce #26739A | canvas #F7F7F3 | repère de catégorie (texte de la pastille) | 4,5:1 | 4,89 | 4,89 | ✓ |
| bleu-fonce #26739A | bleu-doux #EAF3F8 | repère de catégorie (texte de la pastille) | 4,5:1 | 4,67 | 4,67 | ✓ |
| succes #176B4B | blanc #FFFFFF | statut avec libellé | 4,5:1 | 6,48 | 6,48 | ✓ |
| succes #176B4B | canvas #F7F7F3 | statut avec libellé | 4,5:1 | 6,03 | 6,03 | ✓ |
| succes #176B4B | succes-doux #E5F3EC | statut avec libellé | 4,5:1 | 5,67 | 5,67 | ✓ |
| attention #87521C | blanc #FFFFFF | statut avec libellé | 4,5:1 | 6,45 | 6,45 | ✓ |
| attention #87521C | canvas #F7F7F3 | statut avec libellé | 4,5:1 | 6,01 | 6,01 | ✓ |
| attention #87521C | attention-doux #FBF0E2 | statut avec libellé | 4,5:1 | 5,74 | 5,74 | ✓ |
| erreur #A33E42 | blanc #FFFFFF | statut avec libellé | 4,5:1 | 6,32 | 6,32 | ✓ |
| erreur #A33E42 | canvas #F7F7F3 | statut avec libellé | 4,5:1 | 5,88 | 5,88 | ✓ |
| erreur #A33E42 | erreur-doux #FBEAEA | statut avec libellé | 4,5:1 | 5,43 | 5,43 | ✓ |
| violet #5B4BDB | blanc #FFFFFF | bordure sélectionnée, anneau de focus, coche, barre de progression | 3:1 | 6,04 | 6,04 | ✓ |
| violet #5B4BDB | canvas #F7F7F3 | bordure sélectionnée, anneau de focus, coche, barre de progression | 3:1 | 5,63 | 5,63 | ✓ |
| violet #5B4BDB | violet-doux #EEEAFE | bordure sélectionnée, anneau de focus, coche, barre de progression | 3:1 | 5,13 | 5,13 | ✓ |
| menthe-fonce #1B7A64 | blanc #FFFFFF | icône de catégorie | 3:1 | 5,23 | 5,23 | ✓ |
| menthe-fonce #1B7A64 | canvas #F7F7F3 | icône de catégorie | 3:1 | 4,87 | 4,87 | ✓ |
| corail-fonce #B8432A | blanc #FFFFFF | icône de catégorie | 3:1 | 5,42 | 5,42 | ✓ |
| corail-fonce #B8432A | canvas #F7F7F3 | icône de catégorie | 3:1 | 5,05 | 5,05 | ✓ |
| bleu-fonce #26739A | blanc #FFFFFF | icône de catégorie | 3:1 | 5,25 | 5,25 | ✓ |
| bleu-fonce #26739A | canvas #F7F7F3 | icône de catégorie | 3:1 | 4,89 | 4,89 | ✓ |
| bord-champ #908AAE | blanc #FFFFFF | contour d'un champ ou d'une liste | 3:1 | 2,10 | 3,26 | ✓ |
| bord-champ #908AAE | canvas #F7F7F3 | contour d'un champ ou d'une liste | 3:1 | 1,96 | 3,04 | ✓ |
| erreur #A33E42 | blanc #FFFFFF | contour d'un champ en erreur | 3:1 | 6,32 | 6,32 | ✓ |
| encre #2A2350 | bord #E4E1EE | bouton désactivé (site) | 4,5:1 | 11,21 | 11,21 | ✓ |
| blanc #FFFFFF | encre #2A2350 | badge « porte difficile » (résultat) | 4,5:1 | 14,44 | 14,44 | ✓ |
| violet #5B4BDB | bord #E4E1EE | barre de progression, thermomètre, jauges sur leur piste (site) | 3:1 | 4,69 | 4,69 | ✓ |
| encre-douce #615C80 | canvas #F7F7F3 | repère du milieu des jauges du départage (site) | 3:1 | 5,84 | 5,84 | ✓ |
| erreur #A33E42 | bord #E4E1EE | jauge du test à l'aveugle (site) | 3:1 | 4,90 | 4,90 | ✓ |
| erreur #A33E42 | blanc #FFFFFF | jauge du test à l'aveugle (site) | 3:1 | 6,32 | 6,32 | ✓ |
| corail-fonce #B8432A | bord #E4E1EE | jauge du test à l'aveugle (site) | 3:1 | 4,21 | 4,21 | ✓ |
| corail-fonce #B8432A | blanc #FFFFFF | jauge du test à l'aveugle (site) | 3:1 | 5,42 | 5,42 | ✓ |
| attention #87521C | bord #E4E1EE | jauge du test à l'aveugle (site) | 3:1 | 5,01 | 5,01 | ✓ |
| attention #87521C | blanc #FFFFFF | jauge du test à l'aveugle (site) | 3:1 | 6,45 | 6,45 | ✓ |
| menthe-fonce #1B7A64 | bord #E4E1EE | jauge du test à l'aveugle (site) | 3:1 | 4,06 | 4,06 | ✓ |
| menthe-fonce #1B7A64 | blanc #FFFFFF | jauge du test à l'aveugle (site) | 3:1 | 5,23 | 5,23 | ✓ |
| succes #176B4B | bord #E4E1EE | jauge du test à l'aveugle (site) | 3:1 | 5,03 | 5,03 | ✓ |
| succes #176B4B | blanc #FFFFFF | jauge du test à l'aveugle (site) | 3:1 | 6,48 | 6,48 | ✓ |
| encre #2A2350 | bleu-doux #EAF3F8 | décor des seuils (site) | 4,5:1 | 12,84 | 12,84 | ✓ |
| encre #2A2350 | bord #E4E1EE | décor des seuils (site) | 4,5:1 | 11,21 | 11,21 | ✓ |
| encre #2A2350 | menthe-doux #E3F7F1 | décor des seuils (site) | 4,5:1 | 12,95 | 12,95 | ✓ |
| encre #2A2350 | jaune-doux #FFF6D8 | décor des seuils (site) | 4,5:1 | 13,35 | 13,35 | ✓ |
| encre #2A2350 | corail-doux #FFF0EA | décor des seuils (site) | 4,5:1 | 13,00 | 13,00 | ✓ |

## Contrôles : couleurs vives du brief hors texte

Elles restent réservées aux illustrations, aux aplats et aux décors. Jamais en texte ni en icône seule.

| Premier plan | Fond | Ratio | Icône ou trait (3:1) | Texte (4,5:1) |
|---|---|---|---|---|
| jaune-fonce #8A6508 | blanc #FFFFFF | 5,32 | ✓ | ✓ |
| jaune-fonce #8A6508 | jaune-doux #FFF6D8 | 4,92 | ✓ | ✓ |
| encre #2A2350 | menthe #2EC4A0 | 6,54 | ✓ | ✓ |
| encre #2A2350 | corail #FF7A59 | 5,62 | ✓ | ✓ |
| encre #2A2350 | jaune #F3CA61 | 9,23 | ✓ | ✓ |
| menthe #2EC4A0 | blanc #FFFFFF | 2,21 | ✗ | ✗ |
| corail #FF7A59 | blanc #FFFFFF | 2,57 | ✗ | ✗ |
| jaune #F3CA61 | blanc #FFFFFF | 1,56 | ✗ | ✗ |
| bleu #B8DCEC | blanc #FFFFFF | 1,45 | ✗ | ✗ |
| menthe #2EC4A0 | canvas #F7F7F3 | 2,05 | ✗ | ✗ |
| corail #FF7A59 | canvas #F7F7F3 | 2,39 | ✗ | ✗ |
| jaune #F3CA61 | canvas #F7F7F3 | 1,46 | ✗ | ✗ |
| bleu #B8DCEC | canvas #F7F7F3 | 1,35 | ✗ | ✗ |
| blanc #FFFFFF | corail #FF7A59 | 2,57 | ✗ | ✗ |
| blanc #FFFFFF | menthe #2EC4A0 | 2,21 | ✗ | ✗ |
| bord #E4E1EE | blanc #FFFFFF | 1,29 | ✗ | ✗ |
