# Diagnostic de la DA et de l’interface (étapes 1 et 2 du brief)

29 novembre 2026, branche `da/prototypes` (main au commit 0a48e99, plus le brief et les illustrations de `da/illustrations-v1`).
Brief : `docs/DA.md`, la section 20 prévaut. Site en ligne relu par l’outil Vercel (le proxy de la session bloque l’accès direct) : l’accueil en ligne est identique à `src/app/page.tsx` de main.

## État de l’existant en chiffres

- **Polices** : Geist seulement (`src/app/layout.tsx`, variable `--font-geist-sans`). Figtree n’est chargée nulle part, sauf dans les prototypes.
- **Couleurs** : palette provisoire « Ardoise et bleu » en tokens dans `src/app/globals.css` (`--fond`, `--encre`, `--lien` #2563eb…), avec un **mode sombre** (le brief n’en parle pas). Bien tokenisé : 214 usages de `bleu`, `lien`, `bleu-doux`.
- **Couleurs codées en dur** :
  - `src/components/formats/BlindTest.tsx` : 5 hex (#dc2626 → #16a34a, jauges rouge vers vert) ;
  - 12 classes Tailwind brutes : `hover:bg-blue-700` (6 fichiers : BoutonCommencer, commun, Erreur, not-found, Resultat, Departage), `bg-slate-700` (badge « difficile » de Resultat), `text-red-700` / `dark:text-red-300` (BoutonDossier) ;
  - `src/app/globals.css` : `#2563eb` pour le focus et les curseurs, dégradés des seuils (`.fond-neige`, `.fond-soleil`…), fond des dialogues ;
  - `src/lib/pdf.ts` : couleurs RVB de l’ardoise et du bleu (15,23,42 ; 100,116,139 ; 37,99,235).
- **Emojis utilisés comme illustrations** : 96 champs `emoji` dans `content/quiz.json`, 95 SVG Fluent dans `public/emojis`, composant `Emoji` dans 8 fichiers (Ambiances, ChoixCartes, Swipe, Seuil, TriZones, Quiz, SyntheseProfil, page pays). La question « Ton décor au quotidien » affiche aujourd’hui des emojis (cityscape, house-with-garden, national-park, sun). Le reste : icônes Lucide sur fond uni (23 fichiers, `Illustration` de `formats/commun.tsx`).
- **Mascotte** : un emplacement vide de 64 px subsiste en haut de l’accueil (`src/app/page.tsx`, ligne 21).
- **Animations** : entrée d’écran 200 ms (conforme) ; révélation du n° 1 600 ms ; emoji de chapitre 600 ms avec rebond (`cubic-bezier(0.34, 1.56, …)`) ; flocons en boucle infinie sur le seuil de janvier. Les trois derniers vont contre la section 12 (pas de rebond, pas d’animation permanente, 300 ms au plus). `prefers-reduced-motion` est respecté partout.
- **Breakpoints** : téléphone sous 768 px, tablette, ordinateur à 1024 px (`lg:`), variante `pointeur-fin:`. Le quiz et le résultat ont déjà une vraie mise en page ordinateur (prompt 4).
- **Images** : aucune illustration dans le site ; les 6 validées sont dans `public/illustrations/` mais ne sont utilisées que par les prototypes.

## Tableau de diagnostic

| À garder | À améliorer | À créer | Obsolète |
|---|---|---|---|
| Moteur, `content/`, sources et dates sur chaque donnée, « à vérifier » jamais compté | Accueil : retirer la liste des 38 pays du premier écran, garder `/quiz` en accès direct | Logotype Orizo (le prototype en a un provisoire, typographique) | Palette « Ardoise et bleu » (#0F172A, #2563EB) |
| Les deux mesures « Il te ressemble » / « Il t’est accessible », obstacles nommés | Cartes de réponse : passer de l’emoji ou l’icône à l’illustration (composant de la section 7.2, états survol, focus, sélectionné, désactivé) | 48 images du lot 1 restantes (accueil, chapitres, « vie idéale », 36 couvertures pays) | Geist |
| Registre des 15 formats de question (`src/components/formats`) et schéma de réponse commun | Carte désactivée : aujourd’hui `disabled`, donc inatteignable au clavier ; passer à `aria-disabled` avec un message (fait dans le prototype B) | Icônes duotone pour les choix secondaires (20.7, point 5) | Emplacement de la mascotte sur l’accueil |
| Accessibilité déjà travaillée : focus visible, annonces, zones de 44 px, contraste forcé, mouvement réduit | Résultat : `Resultat.tsx` (550 lignes) mélange top 3, égalités, surprise, VIE ; à découper en sections et onglets par catégorie | Liste des destinations façon Airbnb (aucune aujourd’hui : seulement des pastilles de noms) | Emojis comme illustrations principales (96 dans le quiz) |
| « Pourquoi on te demande ça ? », glossaire (`Definition`), pastilles de preuve, `LienOfficiel` | Fiche visa : distinguer éligibilité, employeur, charge, délais (aujourd’hui `CarteVisa` + `Faisabilite`, sans statut ni délais) | Données visa absentes : délais publiés, documents requis, méthode de charge administrative | Rebond de l’emoji de chapitre, flocons en boucle, révélation de 600 ms |
| Mise en page ordinateur du quiz (deux colonnes) et du résultat (prompt 4) | Couleurs codées en dur (BlindTest, `hover:bg-blue-700`, PDF) : passer par des tokens | Fiches villes (lot 3, quand les données existeront) | Commentaires « prompt 5 » sur les illustrations provisoires |
| Export PDF (jsPDF) et sa structure | PDF : police et couleurs à aligner sur la nouvelle charte | Checklist Jour J (annoncée, inexistante) | Section « Design (provisoire) » de CLAUDE.md (remplacée par un renvoi à `docs/DA.md`) |
| Pages pays `/pays/[id]` (38), `/methode` | Pages pays : couverture, panneau latéral d’indicateurs, sections fixes | Comparateur côte à côte (la fonction `comparer` existe) | |
| | Mode sombre : existe, absent du brief (à trancher) | Favoris : rien n’existe (le brief les retire ou demande localStorage) | |

## Dépendances fonctionnelles

- Les couleurs et la police passent par `globals.css` (`@theme inline`) : changer les tokens touche tout le site d’un coup. Les prototypes utilisent leurs propres tokens sous `.proto` (`src/app/prototypes/tokens.css`) pour ne rien casser.
- Les emojis sont dans les **données** (`content/quiz.json`, champ `emoji`) et dans `content/emojis-interface.json` : les remplacer par des illustrations demande un champ `image` dans le contenu (donc toucher `content/`, interdit dans cette session).
- Les tests navigateur (`scripts/e2e/*.mjs`) cherchent des textes et des rôles, pas des couleurs : une refonte visuelle ne devrait pas les casser, sauf les captures.
- La fiche visa dépend de `content/portes.json` : délais et documents n’y sont pas. Sans saisie, la fiche ne peut afficher que « à compléter ».
- Le PDF lit ses couleurs dans `src/lib/pdf.ts`, indépendamment du CSS.

## Écarts entre le brief et le dépôt

- Section 18 du brief : les images pointent vers `./media/rId92.png`… alors que les fichiers sont dans `docs/da-media/`. Les liens sont cassés.
- Section 1.2 (« 20 à 28 écrans, 9 formats, 22 dilemmes ») : date du 20 novembre. Le dépôt en est à 33 écrans en moyenne, 15 formats, banque v2.
- Section 6.6 : `/quiz` existe déjà et s’ouvre sans passer par l’accueil.
