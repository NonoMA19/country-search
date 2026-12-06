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
| `--succes-vif` | Vert vif (bon pour toi) | #12B76A | #10A05D | oui |
| `--attention-vif` | Orange vif (attention) | #F97316 | #E86306 | oui |
| `--erreur-vif` | Rouge vif (bloquant) | #F04438 | #F04438 |  |
| `--succes` | Vert (texte) | #12B76A | #0D7F4A | oui |
| `--attention` | Orange (texte) | #F97316 | #B94E05 | oui |
| `--erreur` | Rouge (texte) | #F04438 | #D61D10 | oui |
| `--succes-doux` | Vert pâle | #E6F7EE | #E6F7EE |  |
| `--attention-doux` | Orange pâle | #FEF1DE | #FEF1DE |  |
| `--erreur-doux` | Rouge pâle | #FEEBE9 | #FEEBE9 |  |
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
| succes #0D7F4A | blanc #FFFFFF | statut avec libellé | 4,5:1 | 2,62 | 5,06 | ✓ |
| succes #0D7F4A | canvas #F7F7F3 | statut avec libellé | 4,5:1 | 2,44 | 4,71 | ✓ |
| succes #0D7F4A | succes-doux #E6F7EE | statut avec libellé | 4,5:1 | 2,36 | 4,55 | ✓ |
| attention #B94E05 | blanc #FFFFFF | statut avec libellé | 4,5:1 | 2,80 | 5,05 | ✓ |
| attention #B94E05 | canvas #F7F7F3 | statut avec libellé | 4,5:1 | 2,61 | 4,71 | ✓ |
| attention #B94E05 | attention-doux #FEF1DE | statut avec libellé | 4,5:1 | 2,52 | 4,54 | ✓ |
| erreur #D61D10 | blanc #FFFFFF | statut avec libellé | 4,5:1 | 3,76 | 5,19 | ✓ |
| erreur #D61D10 | canvas #F7F7F3 | statut avec libellé | 4,5:1 | 3,50 | 4,84 | ✓ |
| erreur #D61D10 | erreur-doux #FEEBE9 | statut avec libellé | 4,5:1 | 3,27 | 4,52 | ✓ |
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
| erreur #D61D10 | blanc #FFFFFF | contour d'un champ en erreur | 3:1 | 3,76 | 5,19 | ✓ |
| encre #2A2350 | bord #E4E1EE | bouton désactivé (site) | 4,5:1 | 11,21 | 11,21 | ✓ |
| blanc #FFFFFF | encre #2A2350 | badge « porte difficile » (résultat) | 4,5:1 | 14,44 | 14,44 | ✓ |
| violet #5B4BDB | bord #E4E1EE | barre de progression, thermomètre, jauges sur leur piste (site) | 3:1 | 4,69 | 4,69 | ✓ |
| encre-douce #615C80 | canvas #F7F7F3 | repère du milieu des jauges du départage (site) | 3:1 | 5,84 | 5,84 | ✓ |
| succes-vif #10A05D | blanc #FFFFFF | icône, bordure, jauge (bon, attention, bloquant) | 3:1 | 2,62 | 3,38 | ✓ |
| succes-vif #10A05D | canvas #F7F7F3 | icône, bordure, jauge (bon, attention, bloquant) | 3:1 | 2,44 | 3,15 | ✓ |
| succes-vif #10A05D | succes-doux #E6F7EE | icône, bordure, jauge (bon, attention, bloquant) | 3:1 | 2,36 | 3,04 | ✓ |
| blanc #FFFFFF | succes-vif #10A05D | texte large et gras en blanc sur l'aplat (boutons des limites) | 3:1 | 2,62 | 3,38 | ✓ |
| attention-vif #E86306 | blanc #FFFFFF | icône, bordure, jauge (bon, attention, bloquant) | 3:1 | 2,80 | 3,38 | ✓ |
| attention-vif #E86306 | canvas #F7F7F3 | icône, bordure, jauge (bon, attention, bloquant) | 3:1 | 2,61 | 3,14 | ✓ |
| attention-vif #E86306 | attention-doux #FEF1DE | icône, bordure, jauge (bon, attention, bloquant) | 3:1 | 2,52 | 3,03 | ✓ |
| blanc #FFFFFF | attention-vif #E86306 | texte large et gras en blanc sur l'aplat (boutons des limites) | 3:1 | 2,80 | 3,38 | ✓ |
| erreur-vif #F04438 | blanc #FFFFFF | icône, bordure, jauge (bon, attention, bloquant) | 3:1 | 3,76 | 3,76 | ✓ |
| erreur-vif #F04438 | canvas #F7F7F3 | icône, bordure, jauge (bon, attention, bloquant) | 3:1 | 3,50 | 3,50 | ✓ |
| erreur-vif #F04438 | erreur-doux #FEEBE9 | icône, bordure, jauge (bon, attention, bloquant) | 3:1 | 3,27 | 3,27 | ✓ |
| blanc #FFFFFF | erreur-vif #F04438 | texte large et gras en blanc sur l'aplat (boutons des limites) | 3:1 | 3,76 | 3,76 | ✓ |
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
