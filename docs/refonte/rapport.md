# Refonte de présentation : rapport

Branche `claude/charming-edison-1zh24r`, un commit par bloc. Aucun changement du calcul, des données ni des fiches pays.
Captures en 390 px (doigt) et 1440 px (souris) : avant dans `docs/refonte/avant/`, après dans `docs/refonte/blocN/`.
Script : `scripts/e2e/captures-refonte.mjs` (sessions prêtes : `scripts/e2e/sessions-ecrans.ts`). Il signale tout texte coupé par « … », toute césure possible et tout défilement horizontal : aucun sur les écrans capturés.

## 1. Bloc par bloc

| Bloc | Ce qui change | Fichiers principaux | Captures |
|---|---|---|---|
| 0 | Vert, orange, rouge vifs (et versions texte AA) ; `Consigne` (une idée par ligne, gras sur l'action) ; `CadreExplicatif` (encart toujours, mode d'emploi d'un format la 1re fois) ; `InfoBulle` (survol souris, focus clavier, toucher) pour PVT, VIE et le glossaire ; plus aucune césure automatique | `scripts/contraste.mjs`, `src/app/tokens.css`, `composants.css`, `src/components/{Consigne,CadreExplicatif,InfoBulle,TexteRiche,Signe,Definition}.tsx`, `src/lib/explications.ts`, `formats/commun.tsx`, `content/quiz.json` | `bloc0/` (dont `*-infobulle-pvt.jpg`) |
| 1 | Carte : boutons de régions retirés de l'écran (gardés pour clavier et lecteur d'écran, visibles au focus) ; région choisie au clavier listée avec sa croix ; consigne réécrite. Aucune zone placée par défaut | `formats/CarteMonde.tsx`, `scripts/e2e/carte.mjs` | `bloc1/` |
| 2 | Classement : main à la place des 6 points, carte entière saisissable, ombre au survol, main fermée en glissant ; flèches discrètes à la souris, toujours là au doigt ; aide clavier en lecteur d'écran seulement | `formats/Classement.tsx` | `bloc2/` |
| 3 | Glisser : les 3 règles en haut, phrase du bas retirée. Dilemmes : place prévue pour une illustration commune (champ `illustration` des scènes, vide) | `formats/Swipe.tsx`, `formats/Dilemme.tsx`, `src/lib/donnees.ts` | `bloc3/` |
| 4 | Budget et âge en cadre explicatif, phrase du budget corrigée, PVT et VIE en infobulle (fait au bloc 0, commit de captures) | `content/quiz.json` | `bloc4/` |
| 5 | Test à l'aveugle : 1 ou 2 mots par barre, sans comparaison avec la France ; barres vives ; un emoji par critère, le même que dans les envies | `src/lib/blind.ts`, `formats/BlindTest.tsx` | `bloc5/` |
| 6 | Limites : situation en grand, 3 grands boutons vert, orange, rouge avec forme, état choisi en fond vif ; titre tiré de la question ; note déplacée dans le cadre en haut | `formats/TriLimites.tsx`, `composants.css` | `bloc6/` (dont `*-choisi.jpg`) |
| 7 | Valeurs : hauteur fixe, emoji et titre au même endroit, dernière ligne centrée, « femmes-hommes » d'un bloc | `formats/TriZones.tsx` | `bloc7/` |
| 8 | Résultat : ✓ vert, ! orange, ? gris ; badge de porte vert, orange ou rouge ; pastilles uniformes avec ⓘ, infobulle au survol, fenêtre au clic ; comparaison rangée par Travailler, Vivre, Culture au travail, jauges titrées en question, légende du trait ; « Chiffres clés » | `resultat/{Resultat,Faisabilite,Departage}.tsx`, `Pastille.tsx` | `bloc8/` |
| 9 | Accueil : logotype en très grand, centré ; dégradé violet et carte du monde en pointillés (statique, une couche par région pour animer plus tard) ; bouton selon l'état enregistré ; durée, sans compte, rien n'est envoyé, « Comment on calcule » ; les 38 pays repliés sous « Voir les 38 pays » | `src/app/page.tsx`, `FondCarte.tsx`, `Logo.tsx`, `BoutonCommencer.tsx`, `EnTeteSite.tsx` | `bloc9/` |

## 2. Sous-titres : audit

**Retirés (ambiance)** : motivation « La première raison qui te vient. » ; objectif « Ton projet de départ. » ; scénario « Celle qui te fait le plus envie. » ; envies « Ceux qui comptent le plus pour ton départ. » ; mission VIE « Ton indemnité ne pèse pas pareil partout. » ; ambiances « Deux au plus. » (un compteur existe) ; valeurs « Choisis-en 3 au plus » (compteur « n sur 3 au plus »).

**Gardés et raccourcis (règle)** : carte, frise, budget, secteur, anglais en réunion, anglais au quotidien, nouvelle langue, nationalité, classement, ta semaine, activités, tests à l'aveugle, distance, vol, froid, valeurs. Texte exact dans `content/quiz.json` (champ `consigne`).

**Phrases du bas retirées ou déplacées** : glisser (« Ça dépend ne compte pas… ») ; limites (« Aucune limite ne retire un pays… ») ; gestes sous la carte ; aide clavier du classement (lecteur d'écran) ; rappel « Un peu / Plutôt » (seulement sur les échelles suivantes, raccourci).

**Textes écrits** :
- Cadres : classement « Appuie sur une carte et glisse-la vers le haut ou le bas. Tu peux aussi utiliser les flèches. » ; glisser « Une carte à la fois. Tu peux aussi toucher les boutons ✕ et ✓ sous la carte. » ; échelle « Choisis A ou B, puis la force de ton choix. « Plutôt » pèse deux fois plus que « Un peu ». » ; aveugle « Les noms sont cachés : choisis sur ces repères seuls. Une barre verte veut dire « bon pour toi ». Une barre violette, une affaire de goût. » ; limites « Dis si ça te gênerait. Une limite ne retire aucun pays : elle le rend moins accessible pour toi. »
- Encarts : âge « Ton âge sert seulement à vérifier les visas jeunes, comme le PVT et le VIE. Ils ont un âge limite. » ; distance « Une limite ne retire aucun pays : elle le rend moins accessible pour toi. »
- Consignes : voir `content/quiz.json` ; celle du glisser « Ta semaine » est la tienne mot pour mot.
- Test à l'aveugle (mots par niveau 1 à 5) : coût « Très cher, Cher, Prix moyens, Abordable, Très abordable » ; chômage « Très élevé … Très faible » ; sécurité « Risqué, Peu sûr, Moyenne, Sûr, Très sûr » ; charge « Très lourde, Lourde, Moyenne, Plutôt légère, Légère » ; langue « Très éloignée, Alphabet latin, Anglais, Proche, Français », « Déjà parlée » ; hiver, été, distance, soleil, grandes villes, nature : voir `src/lib/blind.ts`.
- Limites : titres « {situation} : ça te va ? » ou « {thème} : ces situations te vont-elles ? ».
- Comparaison : « Qui gagne sur {sujet} ? » ; légende « Le trait du milieu : les deux pays se valent. La barre part du milieu vers le pays qui te correspond le mieux. Plus elle est longue, plus l'écart est grand. » (lu dans `comparer`, pas deviné).
- Pastilles : infobulle « {niveau} : {définition du glossaire} Ouvre-la pour voir la source et la date. »

## 3. À signaler, sans correction

- Icône valise sur « Un vrai hiver » (et aussi sur « Climat doux toute l'année » dans le classement, même icône `briefcase` qu'« Trouver du travail »).
- « Les montants et les durées sont des exemples » affiché sur « Deux entreprises » alors que la scène n'a pas de montant.
- « Ton top 3 pour l'instant » visible pendant le test à l'aveugle (il peut trahir les pays cachés).
- « Rédhibitoire » contredit « aucune limite ne retire un pays ». Propositions : « Très gênant », « Gros frein », « Vraiment pas pour moi ».

## 4. Doutes et limites

- Ta consigne de « Ta semaine » a 4 gras, la règle en demande 3 au plus : j'ai gardé ton texte exact. « Activités » en a 3.
- Le cadre des limites n'apparaît qu'au premier écran de limites (règle « pas sur les répétitions ») ; les suivants n'ont plus la note.
- « Risqué » (sécurité niveau 1) est plus fort que l'étiquette d'origine « Peu sûr » ; « Prix moyens » veut dire « proches de la France » (l'échelle reste centrée sur la France).
- Les points « à remplir » de la faisabilité sont tous en orange : certains sont bloquants (« Le VIE n'est plus possible à ton âge ») mais le moteur ne les distingue pas ; les mettre en rouge demanderait de toucher la logique. Le rouge est donc réservé à la porte fermée et à « Rédhibitoire ».
- « Chiffres clés » et « checklist » n'existaient pas sous ces noms : j'ai renommé « Tes critères, valeur par valeur » et traité la fiche de faisabilité et les points forts comme la checklist.
- Pastille au doigt : un toucher ouvre directement la fenêtre de preuve (elle contient déjà l'explication) ; l'infobulle est réservée à la souris et au clavier.
- Le petit logotype de l'en-tête est masqué sur l'accueil (doublon avec le grand).
- Le titre de chapitre du quiz est coupé par « … » sous 360 px (vu à 320 px, déjà le cas avant) : non traité.
