# ORIZO --- Direction artistique & expérience produit

## Brief de référence pour Claude Code

**Version 1.1, 29 novembre 2026** (version 1.0 du 28 novembre complétée par la section 20)\
**Document de cadrage produit, UX et identité visuelle**

**Message à Claude Code**\
Voici un document de ChatGPT donnant une synthèse complète de nos
échanges sur la direction artistique d'Orizo, de mes retours sur les
propositions visuelles et des documents de référence que j'ai transmis.
Il doit servir de contexte central avant toute nouvelle proposition ou
modification graphique importante.

Je veux que tu comprennes le produit, ses contraintes, les décisions
déjà prises, les références qui m'inspirent et surtout les raisons
derrière ces choix. Ne te contente pas de reprendre une palette ou de
moderniser quelques composants : l'objectif est de donner à Orizo une
identité produit cohérente, reconnaissable et adaptée à toutes ses
fonctionnalités.

**Lis ce document en entier, puis audite le dépôt et l'application
existante.** Distingue clairement ce qui est déjà construit, ce qui
existe mais doit être amélioré et ce qui reste à concevoir. Ne réécris
pas des composants fonctionnels sans raison. Avant une refonte générale,
présente une proposition structurée et des prototypes cohérents des
écrans clés.

En cas de contradiction entre un ancien document et ce brief, **les
décisions les plus récentes décrites ici prévalent**. En particulier :
le nom Orizo est conservé, Figtree est la police choisie, et la
mascotte/caméléon est abandonné. Ne réintroduis pas de mascotte.

**Mise à jour du 29 novembre :** la section 20 ajoute les illustrations validées, les deux familles d'images, la liste des 54 images du lot 1 et des corrections. La section 21 ajoute les décisions prises après les prototypes. Chacune prévaut sur les sections qui la précèdent.

# 1. Comprendre Orizo avant de dessiner l'interface

## 1.1. Le produit

Orizo est un outil gratuit et open source destiné principalement aux
étudiants et jeunes diplômés français qui envisagent de partir
travailler à l'étranger : stage, VIE, PVT, premier emploi, mobilité
professionnelle ou installation plus durable.

Le produit aide l'utilisateur à déterminer **quels pays correspondent à
ses aspirations et dans quelle mesure il lui est réellement possible d'y
partir**. Il ne s'agit pas d'un site touristique, d'une agence de voyage
ou d'un simple quiz de personnalité.

Le résultat doit aider l'utilisateur à prendre une décision qui touche à
sa carrière, son budget, ses conditions de vie et ses démarches
administratives.

## 1.2. État du projet au 29 novembre 2026

Mis à jour d’après le dépôt (CLAUDE.md, `content/quiz.json`) :

-   Application en ligne et code open source.

-   Fonctionnement sans création de compte ; les réponses sont
    conservées dans le navigateur.

-   38 pays : 13 en Europe sans visa, 14 en PVT, 11 en visa de travail.

-   Quiz v2 en cinq chapitres : 52 écrans possibles, environ 33 écrans
    par parcours (de 27 à 40), 14 formats de question.

-   16 dilemmes et 66 scènes, avec des options graduées ; chaque option
    garde son avantage et son prix.

-   Deux mesures par pays : « Il te ressemble » et « Il t’est
    accessible ».

-   Résultats expliqués, sources datées, glossaire, badges visa et
    export PDF.

-   Détection de contradictions et diversité de parcours déjà
    travaillées.

Le parcours vise environ 8 à 10 minutes. Tous les utilisateurs ne voient
pas toutes les questions.

Le site actuel : https://country-search-pi-blond.vercel.app/\
La route de résultats :
https://country-search-pi-blond.vercel.app/resultat

**Observation de l'accueil en ligne au 28 novembre 2026 :** la page
d'accueil affiche encore directement les 38 destinations, réparties
entre Europe sans visa, PVT et visa de travail. Cette présentation n'est
plus celle que je souhaite pour l'entrée du produit. La liste des
destinations reste utile, mais elle ne doit plus occuper le premier
écran de l'accueil.

La route /resultat nécessite JavaScript pour afficher son contenu.
Inspecte-la dans le navigateur et dans le code source du projet plutôt
que de te fier uniquement à son HTML initial.

## 1.3. La promesse produit

Orizo doit être :

-   **Ludique dans les interactions** : le questionnaire est une
    expérience, avec de vraies questions visuelles et variées.

-   **Sérieux dans les analyses** : les scores, les informations sur les
    pays, les visas et les données économiques doivent être
    compréhensibles et sourcés.

-   **Transparent dans les recommandations** : l'utilisateur comprend
    pourquoi un pays ressort, quels sont les points positifs et les
    points de vigilance.

-   **Utile immédiatement** : l'utilisateur arrive pour obtenir une
    réponse à son projet, pas pour parcourir un long site vitrine.

## 1.4. Deux mesures à ne jamais confondre

Le moteur distingue deux dimensions :

1.  **« Il te ressemble »** : adéquation entre les caractéristiques du
    pays et les préférences exprimées par l'utilisateur.

2.  **« Il t'est accessible »** : faisabilité du départ en fonction
    notamment de la nationalité, des passeports, de l'âge, du budget,
    des langues et des voies de visa.

Un pays peut beaucoup correspondre aux aspirations d'une personne sans
être facilement accessible administrativement. L'interface doit rendre
cette distinction évidente.

Les préférences ne doivent pas être confondues avec les contraintes
objectives. Par exemple, ne pas vouloir apprendre le japonais ne doit
pas faire disparaître automatiquement le Japon du classement. Une
préférence peut créer un point de vigilance ; seule une véritable
impossibilité légale peut justifier une séparation administrative du
pays, qui doit rester visible et expliquée.

**Règle de crédibilité :** aucun chiffre, délai, indicateur ou niveau
d'accès ne doit être inventé. Chaque donnée importante doit avoir une
source et une date de vérification. Les données manquantes ne doivent
pas avantager artificiellement un pays.

# 2. Décisions de marque déjà prises

Cette section constitue la base des décisions à respecter.

  -----------------------------------------------------------------------
  **Élément**          **Décision actuelle**
  -------------------- --------------------------------------------------
  Nom                  **Orizo** --- nom à conserver partout

  Police               **Figtree** --- choix fait avec Claude

  Mascotte             **Abandonnée** --- ne plus développer de caméléon
                       ni de personnage récurrent

  Logo                 À retravailler autour du nom Orizo ; priorité à un
                       logotype typographique, symbole abstrait
                       facultatif

  Direction générale   Colorée, vive, moderne, rassurante, dynamique mais
                       sérieuse

  Référence couleur    La famille colorée de la première proposition («
                       Orizo Pop »), mais avec davantage de dynamisme et
                       moins de rigidité

  Référence de         Airbnb pour les cartes de destinations, les fiches
  présentation         et l'organisation des informations

  Référence pour les   La disposition illustrée de Headspace, mais avec
  questions            un style plus adulte et professionnel

  Type de produit      Un outil numérique responsive, pas un long site
                       marketing

  Supports             Un seul produit web, réellement conçu pour
                       téléphone et ordinateur ; PWA éventuellement plus
                       tard
  -----------------------------------------------------------------------

## 2.1. Décision importante : abandon de la mascotte

Le document de direction artistique précédent contenait une piste de
caméléon modelé en clay/stop-motion, avec une queue formant le O
d'Orizo. Cette idée est désormais abandonnée.

Ne pas :

-   Réintroduire le caméléon dans le logo.

-   Créer une mascotte de remplacement.

-   Construire l'identité autour d'un personnage qui parle.

-   Prévoir des réactions ou des animations de personnage dans le quiz.

Le nom **Orizo** reste. Le logo doit être repensé sans mascotte. Un
symbole abstrait peut être exploré s'il apporte une vraie valeur, mais
il n'est pas obligatoire : un bon logotype typographique peut suffire.

## 2.2. La police Figtree

Figtree est le choix actuel et doit être conservé, sauf problème
technique ou de lisibilité clairement démontré.

Utilisation proposée :

-   Titres : Figtree Bold ou ExtraBold.

-   Titres de section : Figtree Semibold.

-   Texte courant : Figtree Regular.

-   Boutons et labels : Figtree Semibold.

-   Chiffres et scores : Figtree Semibold, avec chiffres tabulaires si
    nécessaire.

Google Fonts : https://fonts.google.com/specimen/Figtree

Ne pas mélanger plusieurs familles de polices sans raison. La
personnalité doit venir de la composition, des couleurs, des
illustrations et de la hiérarchie, pas d'une accumulation de
typographies.

# 3. Références visuelles : ce qu'il faut reprendre et ce qu'il ne faut pas copier

Les références ne sont pas choisies pour leur activité, mais pour leur
manière de présenter l'information et de construire l'expérience.

## 3.1. Presid --- énergie, typographie et cartes colorées

À retenir :

-   Titres très visibles et typographie affirmée.

-   Couleurs franches qui structurent la page.

-   Mots importants mis en évidence.

-   Cartes de couleurs différentes mais organisées.

-   Grilles modulaires et sections aérées.

-   Explications courtes et hiérarchie immédiate.

À ne pas copier :

-   Le logo et les composants propriétaires.

-   Une composition trop proche de leur page.

-   Une accumulation de blocs très colorés sur chaque écran.

Presid est une référence de dynamisme et de mise en page, pas un modèle
à reproduire.

## 3.2. Airbnb --- présentation des destinations et logique de produit

C'est une référence particulièrement importante pour Orizo.

À retenir :

-   Navigation discrète.

-   Cartes de destinations faciles à parcourir.

-   Grande illustration/image en tête de carte.

-   Titre immédiatement identifiable.

-   Description courte et informations secondaires bien hiérarchisées.

-   Filtres accessibles et compréhensibles.

-   Fiches détaillées organisées en sections.

-   Espaces blancs généreux.

-   Peu d'effets décoratifs inutiles.

Pour Orizo, les photographies d'hébergements sont remplacées par un
système cohérent d'illustrations de pays et de villes. Les cartes
doivent donner envie d'ouvrir une destination, sans transformer le
produit en agence de voyage.

## 3.3. Headspace --- disposition des questions et pédagogie visuelle

Ce qui plaît :

-   Présentation de cartes illustrées sur téléphone.

-   Une illustration qui aide à comprendre une option.

-   Un titre et une courte description sous l'image.

-   Une organisation simple et lisible.

-   Des catégories visuellement distinctes.

-   Une expérience qui guide l'utilisateur sans long texte.

Ce qui ne doit pas être repris :

-   Un univers trop enfantin.

-   Des personnages ou mascottes.

-   Des dessins trop cartoon.

-   Une animation permanente.

La disposition des cartes est une inspiration ; le style graphique
d'Orizo doit être plus adulte, professionnel et orienté vers des
situations réelles.

## 3.4. Khan Academy --- clarté et progression

À retenir :

-   Explications accessibles.

-   Découpage en étapes.

-   Progression visible.

-   Informations présentées simplement.

-   Illustrations au service de la compréhension.

## 3.5. Synthèse de la combinaison souhaitée

**Presid pour l'énergie et les couleurs. Airbnb pour la présentation des
destinations et des fiches. Headspace pour la disposition illustrée des
questions. Khan Academy pour la pédagogie et la progression.**

Aucune référence ne doit être copiée littéralement. Orizo doit garder
son propre système graphique.

## 3.6. Historique des quatre directions précédentes et retours

Ces retours sont importants : ils évitent de revenir sur des pistes déjà
écartées.

  -----------------------------------------------------------------------
  **Direction     **Ce qui a plu**            **Ce qui ne convient pas /
  explorée**                                  décision**
  --------------- --------------------------- ---------------------------
  Orizo Pop       Famille de couleurs vives,  La proposition globale
                  personnalité, référence     paraissait trop sérieuse et
                  Presid                      pas assez dynamique. Garder
                                              la famille de couleurs,
                                              mais rendre le système plus
                                              vivant sans surcharger les
                                              écrans.

  Orizo Living    Présentation des            La palette semblait trop
                  destinations et des cartes  atténuée et l'ensemble
                  façon Airbnb ; disposition  faisait trop agence de
                  des questions avec          voyage/vacances. Garder la
                  illustration, titre et      logique de cartes et de
                  description                 fiches, mais rendre la
                                              finalité professionnelle et
                                              administrative plus
                                              évidente.

  Orizo           Présentation des questions  Le style semblait trop
  Illustrated     avec plusieurs scènes       dessin sur feuille, trop
                  illustrées                  artisanal/enfantin. Garder
                                              l'idée d'illustrations,
                                              mais adopter un traitement
                                              vectoriel éditorial plus
                                              propre, plus adulte et
                                              légèrement volumétrique.

  Orizo Atlas     Simplicité, structure,      L'ensemble devenait trop
                  version desktop ; idée d'un dashboard, trop sérieux et
                  titre à gauche,             trop dense. Garder la
                  explications à droite et    clarté de la composition,
                  CTA en bas                  mais réintroduire du
                                              dynamisme par les couleurs
                                              et les illustrations.
  -----------------------------------------------------------------------

Le retour le plus récent est donc précis : les couleurs vives de la
première proposition sont préférées, mais pas son niveau de sérieux ou
sa composition trop rigide. Les cartes illustrées et la présentation
Airbnb sont appréciées, mais les exemples précédents étaient parfois
trop saturés ou trop animés. La cible est un niveau intermédiaire :
vivant et confiant, sans effet enfantin ni surcharge.

# 4. Direction artistique à approfondir : Colorful Product

La proposition actuelle n'est pas une reproduction d'une DA existante.
C'est une direction « Colorful Product » : un outil moderne, vivant et
rassurant, dont les illustrations et les accents de couleur donnent de
la personnalité à une interface principalement claire.

## 4.1. Les qualités à réunir

-   Des couleurs vives et immédiatement identifiables.

-   Une impression de confiance et de sérieux.

-   Une interface claire et rapide à comprendre.

-   Des illustrations riches mais maîtrisées.

-   Des cartes modérément arrondies.

-   Une hiérarchie typographique forte.

-   Des informations administratives présentées avec rigueur.

-   Un aspect produit, pas une page promotionnelle d'agence.

## 4.2. Palette de travail

La palette ci-dessous reprend la famille colorée qui a été préférée dans
la première proposition. Elle reste une **base de travail à tester**,
pas une charte figée sans validation.

  --------------------------------------------------------------------------------
  **Couleur**      **Hex**   **Rôle proposé**    **Utilisation correcte**
  ---------------- --------- ------------------- ---------------------------------
  Violet Orizo     #5B4BDB   Couleur de marque   CTA, progression, sélection,
                             et action           liens importants
                             principale          

  Menthe           #2EC4A0   Accent frais et     Illustrations, fonds de cartes,
                             positif             éléments de vie quotidienne

  Corail           #FF7A59   Accent expressif    Communication, mises en évidence,
                                                 détails d'illustrations

  Jaune solaire    #F3CA61   Accent lumineux     Priorités, valeurs, découvertes
                                                 et détails visuels

  Encre            #2A2350   Texte principal     Titres, paragraphes, labels et
                                                 textes sur fonds colorés

  Blanc cassé      #F7F7F3   Fond général        Fond de page et zones calmes

  Blanc            #FFFFFF   Surface             Cartes, champs, panneaux et
                                                 contenus

  Bleu clair       #B8DCEC   Accent secondaire   Illustrations de mobilité,
  complémentaire                                 géographie et environnements
  --------------------------------------------------------------------------------

Fonds pastel complémentaires possibles :

-   Violet pâle : #EEEAFE.

-   Menthe pâle : #E3F7F1.

-   Corail pâle : #FFF0EA.

-   Jaune pâle : #FFF6D8.

-   Bleu pâle : #EAF3F8.

Couleurs sémantiques possibles, à distinguer de la palette de marque :

-   Succès/confirmation : #176B4B.

-   Attention : #87521C.

-   Erreur/impossibilité : #A33E42.

### Règles d'emploi des couleurs

1.  Le violet est la couleur d'action principale.

2.  La menthe, le corail et le jaune apportent de l'énergie, surtout
    dans les illustrations et les surfaces secondaires.

3.  Les cartes d'information restent majoritairement blanches.

4.  Ne pas remplir tout l'écran de grandes cartes saturées.

5.  Ne pas utiliser le corail ou le jaune avec du texte blanc si le
    contraste est insuffisant ; préférer le texte encre.

6.  Une couleur de catégorie n'est pas automatiquement une couleur de
    statut positif ou négatif.

7.  Éviter les écrans où violet, menthe, corail et jaune ont tous la
    même importance visuelle.

Le bon équilibre recherché est : beaucoup de surfaces claires, une vraie
présence de couleurs dans les illustrations et quelques accents de
marque clairement identifiables.

## 4.3. Système de couleurs par catégories --- proposition à tester

Une première association possible :

  -----------------------------------------------------------------------
  **Catégorie**           **Couleur d'identification**
  ----------------------- -----------------------------------------------
  Travail et carrière     Violet

  Vie quotidienne         Menthe

  Valeurs et société      Jaune

  Langues et              Corail
  communication           

  Mobilité et géographie  Bleu clair
  -----------------------------------------------------------------------

Ces couleurs servent à organiser la navigation, les onglets et les
petits repères visuels. Elles ne doivent pas transmettre seules une
information. Les noms, icônes et labels restent présents.

# 5. Illustrations : élément clé de la personnalité d'Orizo

## 5.1. Ce qui est attendu

Les illustrations doivent remplacer les emojis comme éléments visuels
principaux des questions et des destinations.

Direction recommandée : **illustration vectorielle éditoriale avec une
légère profondeur (2.5D)**.

Caractéristiques :

-   Formes propres, contemporaines et faciles à lire.

-   Couleurs vives mais équilibrées.

-   Volumes légers, ombres discrètes et profondeur subtile.

-   Perspective cohérente d'une illustration à l'autre.

-   Détails assez riches pour rendre une scène reconnaissable.

-   Finition professionnelle, pas dessin griffonné sur une feuille.

-   Ni photographie générique, ni emoji, ni clipart.

-   Pas de personnages caricaturaux ou de style enfantin.

## 5.2. Illustrations pour les questions

Chaque carte de réponse peut contenir : 1. Une illustration principale.
2. Un titre court. 3. Une description très courte, lorsque nécessaire.
4. Un état de sélection évident.

Les illustrations doivent expliquer la situation ou l'environnement, pas
simplement décorer.

Exemples de scènes à prévoir :

-   Grande métropole.

-   Ville à taille humaine.

-   Ville côtière.

-   Ville verte.

-   Logement individuel ou partagé.

-   Bureau structuré ou espace de travail flexible.

-   Réunion, équipe et environnement professionnel.

-   Transports, vélo et mobilité quotidienne.

-   Loisirs, culture, nature et vie sociale.

-   Budget, logement et installation.

Pour les questions à choix, le fond de page reste blanc ou blanc cassé.
Les illustrations apportent les couleurs. Les cartes ont des arrondis
modérés, une bordure très discrète et un état de sélection bien visible.

## 5.3. Illustrations des pays et des villes

Chaque destination doit posséder une identité visuelle reconnaissable.
Il faut créer une bibliothèque cohérente d'illustrations de pays et,
progressivement, de villes.

Les compositions peuvent représenter :

-   La silhouette urbaine.

-   L'architecture quotidienne.

-   Les transports.

-   Les quartiers résidentiels.

-   Les environnements professionnels.

-   Les paysages et le climat.

-   Les espaces publics et la vie locale.

**Mis à jour par la section 20.1 :** un monument intégré à la silhouette de la ville est désormais autorisé sur les couvertures de pays. Éviter toujours de réduire un pays à un cliché
touristique. Orizo parle de vivre et travailler dans un pays, pas d'y
passer des vacances.

Toutes les illustrations doivent partager une même logique : palette,
niveau de détail, angle de vue, profondeur, lumière et composition.

## 5.4. Ce qu'il ne faut pas faire

-   Ne pas utiliser uniquement des emojis ou des icônes Lucide pour
    illustrer des choix importants.

-   Ne pas mélanger photographies, dessins enfantins, illustrations 3D
    brillantes et pictogrammes dans une même grille.

-   Ne pas produire des illustrations trop détaillées qui deviennent
    illisibles sur téléphone.

-   Ne pas utiliser une image différente uniquement pour remplir une
    carte : elle doit avoir une fonction narrative ou explicative.

-   Ne pas utiliser un personnage récurrent ou une mascotte.

# 6. L'accueil : un outil d'abord, une présentation courte ensuite

## 6.1. Le problème de la version actuelle

La page d'accueil en ligne montre encore immédiatement la liste des
pays, divisés en catégories d'accès. Cette information reste importante,
mais elle donne trop tôt à l'utilisateur une vue de catalogue alors que
la proposition principale est de l'aider à trouver les destinations
adaptées à son profil.

## 6.2. Objectif de la nouvelle entrée

L'utilisateur doit comprendre en quelques secondes :

-   Ce qu'Orizo peut faire pour lui.

-   Ce qu'il va obtenir.

-   Comment fonctionne l'expérience.

-   Comment commencer.

Il ne doit pas devoir parcourir une longue page marketing avant
d'accéder au quiz.

## 6.3. Composition souhaitée sur desktop

Une composition simple en deux zones :

**À gauche :**

-   Logo Orizo.

-   Grand titre direct.

-   Phrase courte de proposition de valeur.

-   Bouton principal situé dans la partie basse du bloc.

**À droite :**

-   Deux ou trois explications très courtes du parcours.

-   Illustrations ou cartes explicatives.

-   Présentation des étapes : comprendre ton profil, découvrir tes
    destinations, préparer ton départ.

L'ensemble doit respirer, avec un fond clair et quelques couleurs
fortes.

## 6.4. Composition sur mobile

-   Logo et navigation minimale en haut.

-   Titre visible dès le premier écran.

-   Phrase explicative courte.

-   Les étapes présentées verticalement ou sous forme de petites cartes.

-   Bouton principal large et très visible, placé sans devoir parcourir
    une longue page.

## 6.5. Pas de catalogue de pays sur l'accueil

Ne pas afficher les 38 pays dès le premier écran de l'accueil.

La découverte des destinations doit intervenir dans le parcours, dans
une section Explorer ou au moment des résultats. L'utilisateur doit
pouvoir découvrir les pays sans que cela soit la première chose qu'il
voit.

## 6.6. Accès direct au quiz

Orizo est un outil qui doit être simple à partager. Prévoir un accès
direct au quiz par une URL dédiée (par exemple /quiz ou l'équivalent
existant), sans imposer le passage par une longue page de présentation.

La page d'accueil reste utile comme introduction courte, mais le lien
partagé peut ouvrir directement le questionnaire.

# 7. Le questionnaire : présentation des questions et interactions

## 7.1. Philosophie

Le questionnaire doit ressembler à une succession de petites expériences
de découverte personnelle, pas à un formulaire administratif.

Il est déjà prévu qu'Orizo utilise plusieurs familles de questions :
sélection, classement, portrait, accès, dilemmes, scénarios,
comparaisons, curseurs, répartition de points, simulations et questions
de valeurs.

Le design doit pouvoir présenter tous ces formats sans perdre sa
cohérence.

## 7.2. Carte de réponse illustrée --- composant de référence

Structure recommandée :

-   Image/illustration en partie supérieure.

-   Titre court.

-   Description de une ou deux lignes si elle apporte quelque chose.

-   Surface blanche.

-   Bordure fine gris clair.

-   Rayon de 14 à 18 px.

-   État sélectionné : bordure violette plus visible, fond lavande très
    léger et coche/label explicite.

Sur téléphone, deux colonnes lorsque le contenu est court et que les
illustrations restent lisibles. Une colonne lorsque les descriptions
sont plus longues ou que le choix exige une comparaison attentive.

Ne pas rendre toute carte saturée. L'illustration est le principal
apport de couleur.

## 7.3. Formats de questions et traitement graphique

  -----------------------------------------------------------------------------
  **Type de question**          **Présentation recommandée**
  ----------------------------- -----------------------------------------------
  Choix illustré multiple       Grille de cartes blanches avec illustrations

  Duel de valeurs               Deux grandes cartes côte à côte sur desktop,
                                empilées ou adaptées en mobile

  Pyramide des priorités        Zone de classement visuelle avec niveaux
                                distincts

  Valeurs négociables           Cartes à trier dans des zones clairement
                                nommées

  Valeur à protéger             Scénario court puis sélection d'une carte

  Deux offres d'emploi          Deux fiches comparables, mêmes champs dans le
                                même ordre

  Parcours de carrière          Cartes de trajectoires ou timeline

  Environnement d'entreprise    Cartes illustrées d'organisations et d'équipes

  Reconversion/spécialisation   Parcours en étapes ou choix conditionnels

  Activités professionnelles    Cartes d'activités illustrées, classées par
                                famille

  Constructeur de week-end      Sélection de cartes d'activités et répartition
                                de temps

  Choix du logement             Cartes comparables avec illustration,
                                emplacement et contreparties

  Transport quotidien           Curseur clair ou comparaison temps/coût

  Météo en situation            Scènes climatiques illustrées avec données de
                                température explicites

  Distance avec les proches     Curseur de fréquence/temps de trajet et
                                scénarios

  Démarches administratives     Timeline ou séquence d'étapes ; ne pas faire
                                passer un ordre personnel pour une règle légale

  Villes anonymisées            Fiches de villes comparables sans nom au
                                premier temps

  Blind test de pays            Deux fiches anonymisées avec caractéristiques
                                réellement comparables

  Destination idéale            Constructeur par catégories, puis synthèse
                                visuelle
  -----------------------------------------------------------------------------

## 7.4. Dilemmes A/B

Les options doivent être équilibrées et suffisamment développées.

Chaque option doit présenter :

-   Une situation concrète.

-   Deux avantages identifiables.

-   Deux contreparties réalistes.

-   Une conséquence compréhensible.

Ne pas afficher les coefficients internes, notes ou pondérations. Les
textes doivent expliquer le sens des choix en langage naturel.

Prévoir « Cela dépend des conditions » lorsque cela permet d'approfondir
un compromis réel.

## 7.5. Progression et transitions

-   Afficher la progression sans donner l'impression d'un test
    interminable.

-   Présenter les thèmes avec une petite transition visuelle.

-   Utiliser des animations courtes et discrètes.

-   Ne pas retarder la réponse avec une animation décorative.

-   Ne pas faire intervenir une mascotte.

# 8. La liste des destinations et les fiches pays

## 8.1. Présentation de la liste des destinations

C'est l'un des choix les plus clairement validés : la liste des pays
doit reprendre la logique de présentation d'Airbnb.

Chaque carte doit être immédiatement identifiable et donner envie
d'ouvrir la fiche.

Structure recommandée :

-   Grande illustration du pays.

-   Nom du pays.

-   Sous-titre descriptif court.

-   Indicateur de compatibilité si le contexte utilisateur est
    disponible.

-   Indicateur d'accessibilité distinct.

-   Favori ou action secondaire discrète (voir la correction 20.7 sur le stockage des favoris).

Les cartes doivent être propres, aérées, avec des arrondis modérés. La
grille s'adapte à l'écran : deux colonnes sur mobile lorsque le contenu
est court, trois ou quatre colonnes sur desktop selon la largeur.

Les catégories et filtres doivent rester compréhensibles : type de
départ, zone géographique, secteur, langue, budget ou autres critères
réellement documentés.

## 8.2. Identité visuelle des destinations

Chaque pays possède une illustration qui le distingue immédiatement. Le
système est cohérent, mais chaque composition doit refléter
l'environnement du pays de manière pertinente.

Le logo Orizo et ses couleurs de marque ne changent pas selon le pays.
Seule l'illustration de destination adopte sa propre palette et sa
propre scène.

Ne pas associer automatiquement un pays à un cliché culturel ou
touristique.

## 8.3. Présentation des villes

À l'intérieur d'une fiche pays, les villes peuvent être présentées sous
forme de blocs arrondis avec :

-   Illustration panoramique.

-   Nom de la ville.

-   Courte description.

-   Indicateurs disponibles à l'échelle de la ville.

-   Accès à une fiche plus détaillée.

Les cartes peuvent apparaître progressivement au défilement, avec une
animation subtile. Ne pas créer un effet de défilement spectaculaire ou
fatigant.

# 9. Résultats et portrait utilisateur

## 9.1. Présentation du profil

Le profil doit être agréable à consulter, riche mais non intimidant.

L'idée des onglets colorés par catégorie est retenue. Exemples de
catégories :

-   Travail et carrière.

-   Communication et langues.

-   Vie quotidienne.

-   Valeurs et société.

-   Mobilité et installation.

Chaque onglet possède une couleur repère. Le contenu reste
majoritairement sur fond blanc.

Le portrait doit présenter les aspirations et les valeurs identifiées,
les compromis et les éventuels points de vigilance. Ne pas présenter les
préférences comme un test psychologique ni afficher des coefficients.

## 9.2. Résultats pays

La page de résultat doit présenter :

-   Le top 3.

-   Un verdict lisible en mots.

-   Le score de compatibilité avec une explication compréhensible.

-   Les points forts et points de vigilance par catégorie.

-   Les deux mesures distinctes : « Il te ressemble » et « Il t'est
    accessible ».

-   Les sources et dates des données.

-   Les actions permettant de consulter les détails, comparer ou
    préparer le départ.

Ne pas transformer le résultat en dashboard dense. Utiliser des
sections, des cartes blanches et des onglets. Les chiffres importants
sont visibles, les explications restent accessibles.

## 9.3. Les onglets et couleurs

Les onglets peuvent reprendre les couleurs par catégorie proposées plus
haut. La couleur doit faciliter l'orientation, pas remplacer le texte.

Éviter : une couleur différente pour chaque micro-information, une
succession de badges, des effets dégradés sur tous les blocs ou un
arc-en-ciel sans hiérarchie.

# 10. Les visas : une interface de conseil personnalisée

La référence visa transmise dans le document DA (page 6) montre une
présentation structurée sur téléphone. L'idée doit être approfondie.

L'utilisateur doit comprendre les possibilités de visa à partir de sa
situation, notamment :

-   Nationalité et passeport utilisé.

-   Conditions d'âge.

-   Type de projet et durée envisagée.

-   Dépendance ou non à un employeur sponsor.

-   Conditions principales.

-   Charge ou complexité administrative estimée.

-   Délais de traitement publiés, lorsqu'ils existent.

-   Documents requis.

-   Prochaine action utile.

## 10.1. Présentation recommandée

Chaque voie de visa est présentée comme une carte dédiée, puis une fiche
détaillée.

Informations à distinguer : 1. Éligibilité : vérifiée, à confirmer, non
remplie ou impossible selon les règles et données disponibles. 2.
Dépendance employeur : oui, non ou selon la voie. 3. Charge
administrative : faible, modérée, élevée ou indéterminée, seulement si
la méthode est définie. 4. Délais : indication issue d'une source, avec
date de vérification ; ne jamais présenter une estimation comme
garantie. 5. Conditions et documents. 6. Sources officielles.

Ne pas réduire ces dimensions à un chiffre unique opaque du type « Visa
Score ». Si un indicateur synthétique de difficulté est finalement
conservé, il doit être expliqué et ses composantes visibles.

## 10.2. Style visuel

-   Cartes blanches.

-   Statuts colorés avec libellés explicites.

-   Icônes simples en complément du texte.

-   Informations clés en haut.

-   Détails administratifs dans des sections bien séparées.

-   Bouton clair pour ouvrir les démarches officielles.

L'interface doit inspirer confiance. Pas de style jeu, pas de badges
excessivement décoratifs, pas de promesses administratives non
vérifiées.

# 11. Responsive : un seul produit, réellement conçu pour deux formats

La décision actuelle est de conserver un seul site responsive, pas de
créer deux produits indépendants.

## Mobile

-   Priorité à la lisibilité et aux zones tactiles.

-   Cartes illustrées suffisamment grandes.

-   Deux colonnes uniquement lorsque le contenu reste clair.

-   Boutons d'action facilement accessibles.

-   Progression visible.

-   Fiches de données réorganisées en sections verticales.

## Desktop

La version ordinateur ne doit pas être une version mobile étirée.

Prévoir :

-   Une grille et des colonnes réellement conçues pour grand écran.

-   Une largeur de lecture maîtrisée.

-   Des questions pouvant afficher l'énoncé à gauche et les choix ou
    l'illustration à droite lorsque pertinent.

-   Des listes de destinations en trois ou quatre colonnes.

-   Des fiches pays avec une zone principale et un panneau latéral
    d'indicateurs ou d'actions lorsque cela facilite la lecture.

-   Des comparateurs réellement côte à côte.

-   Des espaces blancs cohérents.

Une installation PWA pourra être envisagée plus tard ; elle ne doit pas
conduire à séparer maintenant l'application et le site.

# 12. Animations et micro-interactions

Les animations doivent améliorer la compréhension, le feedback et la
continuité du parcours.

  ---------------------------------------------------------------------------
  **Interaction**       **Comportement souhaité**              **Durée
                                                               indicative**
  --------------------- -------------------------------------- --------------
  Sélection d'une carte Bordure, fond de sélection et coche    150--200 ms
                        apparaissent                           

  Changement de         Transition légère entre les écrans     180--240 ms
  question                                                     

  Transition de         Titre de thème et couleur repère       200--280 ms
  chapitre              apparaissent                           

  Réorganisation d'un   Déplacement fluide des cartes          250--350 ms
  classement                                                   

  Apparition des villes Révélation discrète au scroll          180--250 ms

  Mise à jour d'un      Chiffre ou état actualisé avec         200--300 ms
  résultat              transition                             

  Ouverture d'une fiche Expansion de contenu contrôlée         180--240 ms
  visa                                                         
  ---------------------------------------------------------------------------

Règles :

-   Pas d'animation permanente.

-   Pas de rebonds exagérés.

-   Pas d'effet de jeu enfantin.

-   Les interactions doivent rester rapides.

-   Respecter prefers-reduced-motion.

-   Prévoir les états clavier, focus et hover sur desktop.

# 13. Design tokens et règles d'interface de départ

Ces valeurs sont des bases de travail à confirmer lors du prototype.

## Typographie

  ------------------------------------------------------------------------
  **Élément**               **Desktop**             **Mobile**
  ------------------------- ----------------------- ----------------------
  H1                        44 px                   32--34 px

  H2                        30 px                   25--28 px

  H3                        22 px                   20--21 px

  Texte courant             16 px                   16 px

  Texte secondaire          14 px                   14 px

  Labels                    13--14 px               13--14 px
  ------------------------------------------------------------------------

Le texte courant ne doit pas descendre sous 16 px sur les principaux
écrans de lecture.

## Espacements

Base de 4 px, avec une échelle recommandée : 4, 8, 12, 16, 24, 32, 40,
48, 64 px.

## Rayons

-   Cartes de questions : 16--18 px.

-   Cartes de destination : 14--16 px.

-   Cartes visa : 14--16 px.

-   Boutons : 12--14 px ou pilule si justifié.

-   Champs de recherche : pilule possible.

## Bordures et ombres

-   Bordure standard : 1 px, gris-lavande très clair.

-   Ombres : légères, réservées aux éléments qui doivent se détacher.

-   Pas de grosse ombre sur toutes les cartes.

## Largeurs et grilles

-   Contenu desktop : environ 1 160 à 1 240 px maximum, à ajuster au
    layout.

-   Marges mobiles : environ 20 px.

-   Bouton principal : hauteur cible 48--52 px minimum.

-   Cibles tactiles : 44 × 44 px minimum.

## Exemple de tokens CSS

    :root {
      --color-brand: #5B4BDB;
      --color-mint: #2EC4A0;
      --color-coral: #FF7A59;
      --color-yellow: #F3CA61;
      --color-ink: #2A2350;
      --color-canvas: #F7F7F3;
      --color-surface: #FFFFFF;

      --color-violet-soft: #EEEAFE;
      --color-mint-soft: #E3F7F1;
      --color-coral-soft: #FFF0EA;
      --color-yellow-soft: #FFF6D8;
      --color-blue-soft: #EAF3F8;

      --color-success: #176B4B;
      --color-warning: #87521C;
      --color-error: #A33E42;

      --radius-card: 16px;
      --radius-card-large: 18px;
      --radius-button: 12px;
      --radius-pill: 999px;

      --space-1: 4px;
      --space-2: 8px;
      --space-3: 12px;
      --space-4: 16px;
      --space-6: 24px;
      --space-8: 32px;
      --space-10: 40px;
      --space-12: 48px;
    }

La palette doit être vérifiée pour le contraste dans les combinaisons
réellement utilisées. Texte blanc sur violet ; texte encre sur menthe,
corail, jaune et bleu clair. Ne jamais supposer qu'une couleur vive est
lisible avec du texte blanc.

# 14. Accessibilité, confiance et sobriété

-   Contraste du texte courant : au moins 4,5:1.

-   Les couleurs ne sont jamais le seul moyen d'indiquer un statut.

-   Toujours afficher un libellé en plus d'un badge ou d'une couleur.

-   Les cartes interactives doivent être utilisables au clavier.

-   Les états de focus doivent être visibles.

-   Les interactions de glisser-déposer doivent avoir une alternative
    accessible.

-   Respecter les préférences de réduction des animations.

-   Les textes doivent rester concis et lisibles.

-   Les informations visa, salaire, fiscalité et conditions de séjour
    doivent conserver sources et dates.

-   Éviter les éléments décoratifs qui diminuent la compréhension.

La confiance vient autant de la qualité des données et des explications
que de la palette graphique.

# 15. Ce qu'Orizo ne doit pas devenir

Éviter explicitement :

1.  Un site d'agence de voyage ou une vitrine touristique.

2.  Une application pour enfants.

3.  Un clone de Presid, Airbnb ou Headspace.

4.  Un dashboard bancaire ou SaaS froid et surchargé.

5.  Une interface entièrement blanche sans personnalité.

6.  Un arc-en-ciel de couleurs sur chaque écran.

7.  Une succession de grosses cartes saturées.

8.  Des illustrations dessinées au crayon sur une feuille ou des
    cliparts incohérents.

9.  Des emojis utilisés comme illustrations principales.

10. Une mascotte, un caméléon ou un personnage-guide.

11. Des animations longues ou permanentes.

12. Des chiffres, scores ou badges dont le sens n'est pas expliqué.

13. Une liste de 38 pays comme contenu principal du premier écran
    d'accueil.

14. Une version desktop qui ne serait qu'un agrandissement du mobile.

15. Des informations administratives présentées comme garanties
    lorsqu'elles ne le sont pas.

# 16. Méthode de travail demandée à Claude Code

Je veux que tu procèdes par étapes, sans lancer une refonte globale à
l'aveugle.

## Étape 1 --- Audit de l'existant

Inspecter :

-   Dépôt et branche de travail.

-   Structure Next.js et Tailwind.

-   Page d'accueil.

-   Parcours du quiz.

-   Composants de cartes et de questions.

-   Page de résultats.

-   Fiches pays et villes, si présentes.

-   Fiches visa.

-   Export PDF.

-   Breakpoints et comportement desktop/mobile.

-   Polices et tokens actuels.

-   Images et illustrations existantes.

Comparer le code et l'application déployée. Identifier les écarts.

## Étape 2 --- Diagnostic

Présenter un tableau :

-   Ce qui existe et doit être conservé.

-   Ce qui existe mais doit être amélioré.

-   Ce qui doit être créé.

-   Ce qui est obsolète.

-   Les dépendances fonctionnelles.

La mascotte/caméléon est obsolète et ne doit pas être réintroduite.

## Étape 3 --- Prototypes visuels avant refonte

Construire trois prototypes avec la même palette et Figtree :

**Prototype A : l'entrée Orizo**

-   Titre à gauche.

-   Explications courtes à droite.

-   CTA en bas.

-   Pas de catalogue de pays.

**Prototype B : une question illustrée**

-   Titre et consigne.

-   Quatre cartes avec illustrations cohérentes.

-   Fond blanc.

-   Description courte.

-   Sélection lisible.

**Prototype C : la liste des destinations**

-   Grille de cartes inspirée d'Airbnb.

-   Illustration distincte par pays.

-   Nom et description courte.

-   Indicateurs de compatibilité et d'accessibilité présentés sans
    surcharge.

Puis décliner un aperçu du résultat et d'une fiche visa pour vérifier
que l'identité reste crédible dans les écrans sérieux.

Comparer les prototypes à deux ou trois niveaux d'intensité visuelle
(modéré, intermédiaire, plus coloré), sans changer la structure de base.

## Étape 4 --- Validation du système visuel

Présenter :

-   Palette et règles d'utilisation.

-   Styles typographiques Figtree.

-   Composants de cartes.

-   États interactifs.

-   Style d'illustration.

-   Grille mobile et desktop.

-   Règles d'animation.

-   Design tokens.

Ne pas figer la charte si les prototypes montrent un problème de
lisibilité ou de contraste.

## Étape 5 --- Implémentation incrémentale

Après validation, travailler par lots cohérents : 1. Tokens, police,
logo/wordmark et composants de base. 2. Page d'entrée et navigation. 3.
Composants de questions illustrées. 4. Liste des destinations et fiches
pays/villes. 5. Résultats et portrait. 6. Visas et comparateurs. 7.
Animations et exports PDF.

Conserver le fonctionnement du quiz et du scoring lorsqu'il n'est pas
nécessaire de le modifier.

## Étape 6 --- Tests

Après chaque lot :

-   Vérifier les écrans sur téléphone et ordinateur.

-   Vérifier les états hover, focus, selected, disabled et error.

-   Tester contrastes et lisibilité.

-   Vérifier que les illustrations chargent correctement.

-   Vérifier les animations et prefers-reduced-motion.

-   Vérifier qu'aucune donnée ou fonctionnalité existante n'a régressé.

-   Faire tester par de vraies personnes avant fusion.

# 17. Livrables attendus

À l'issue de la phase de conception, je souhaite obtenir :

1.  Un diagnostic de la DA et de l'architecture UI existantes.

2.  Une proposition de direction visuelle consolidée.

3.  Trois prototypes clés : accueil, question illustrée, liste des
    destinations.

4.  Un aperçu d'une page résultat et d'une fiche visa.

5.  Une palette avec règles de contraste.

6.  Les styles Figtree.

7.  Les composants et leurs états.

8.  Les règles desktop/mobile.

9.  Une stratégie d'illustrations cohérente.

10. Les animations recommandées.

11. Un plan d'implémentation progressif.

12. Une liste des décisions qui nécessitent encore ma validation.

Ne pas produire un site marketing long. Ne pas montrer la liste des pays
dès l'accueil. Ne pas réintroduire de mascotte.

# 18. Références visuelles transmises dans le document « DA full.docx »

Les images ci-dessous sont des références de présentation et de
fonctionnalités fournies par moi. Elles ne doivent pas être copiées
littéralement. Certaines captures représentent des interfaces de
référence ou des maquettes provisoires.

**Référence 1 --- Présentation d'une fiche visa (document source, page
6)**\
À retenir : une carte visa lisible sur téléphone, un indicateur de
niveau, des détails et une action. À améliorer : distinguer clairement
éligibilité, difficulté administrative, dépendance employeur et délais,
avec sources et dates.

![Référence visa](da-media/rId92.png){width="2.398888888888889in"
height="4.739362423447069in"}

Référence visa

**Référence 2 --- Présentation du profil et de catégories colorées
(document source, page 6)**\
À retenir : un écran profil, des catégories colorées et des cartes qui
guident vers des thèmes. À reprendre dans un style plus propre et
cohérent avec Figtree.

![Référence profil](da-media/rId95.png){width="3.2831047681539807in"
height="3.6757983377077865in"}

Référence profil

**Référence 3 --- Illustration de ville (document source, page 7)**\
À retenir : une identité visuelle propre à une destination, avec une
illustration urbaine. Le style final doit être cohérent avec la famille
d'illustrations Orizo et représenter aussi la vie quotidienne et
professionnelle.

![Référence ville](da-media/rId98.png){width="2.926940069991251in"
height="2.9360728346456693in"}

Référence ville

**Référence 4 --- Liste de catégories en cartes colorées (document
source, page 7)**\
À retenir : des catégories accessibles sous forme de blocs colorés et
illustrés. Ne pas reprendre les couleurs de façon aussi saturée sur tous
les écrans.

![Référence liste de catégories](da-media/rId101.png){width="2.54in"
height="4.948698600174978in"}

Référence liste de catégories

**Référence 5 --- Cartes de réponses illustrées (document source, page
8)**\
À retenir : les cartes contiennent une illustration identifiable, un
titre et un état de sélection. Ne pas reprendre le fond sombre ni la
finition exacte de cette capture ; la direction souhaitée est fond
blanc, illustrations colorées, texte encre et sélection violette.

![Référence cartes de
questions](da-media/rId104.png){width="5.362222222222222in"
height="4.118133202099737in"}

Référence cartes de questions

**Référence 6 --- Choix d'environnements de vie (document source, page
8)**\
À retenir : quatre scènes illustrées différentes, chacune associée à un
environnement et une courte description. C'est l'une des références les
plus proches de la présentation souhaitée pour les questions Orizo.

![Référence choix
d'environnements](da-media/rId107.png){width="4.515555555555555in"
height="4.48719050743657in"}

Référence choix d'environnements

**Remarque sur les références de mascotte des pages 1 à 5 du document
source : elles sont obsolètes pour la direction actuelle.** Ne pas les
utiliser pour créer une mascotte ou un caméléon. Le nom Orizo demeure,
mais la direction de marque actuelle n'inclut plus de personnage.

# 19. Synthèse finale : la direction à retenir

Orizo doit devenir un outil numérique de mobilité et d'orientation
internationale avec une identité vive, claire et rassurante.

La direction recherchée peut se résumer ainsi :

-   **Presid** pour l'énergie, la typographie et les couleurs.

-   **Airbnb** pour les cartes de destinations, la navigation et les
    fiches détaillées.

-   **Headspace** pour la disposition illustrée des questions, mais avec
    un style plus adulte.

-   **Khan Academy** pour la pédagogie et la progression.

-   **Figtree** comme typographie de référence.

-   **Violet, menthe, corail et jaune** comme famille de couleurs, sur
    une base claire et avec une utilisation maîtrisée.

-   **Illustrations éditoriales 2.5D** au lieu d'emojis ou de photos
    génériques.

-   **Aucune mascotte.**

-   **Un outil d'abord** : une introduction courte, un accès direct au
    quiz, pas un long site vitrine.

-   **Une expérience mobile et desktop réellement conçue**, pas une
    version unique étirée.

-   **Des résultats et visas sérieux**, avec des sources, des dates et
    des distinctions explicites.

Le bon équilibre n'est ni une application enfantine et suranimée, ni un
dashboard froid. C'est une plateforme vivante qui permet de découvrir,
comparer et préparer des destinations professionnelles avec confiance.

**La signature d'Orizo doit venir de la qualité de ses illustrations, de
ses cartes, de sa typographie, de ses couleurs et de la clarté de ses
recommandations --- pas d'une mascotte.**


# 20. Mise à jour du 29 novembre 2026 : illustrations validées et corrections

Cette section complète le brief. **En cas de contradiction avec les sections précédentes, elle prévaut.**

## 20.1. Décision : deux familles d'illustrations

Orizo utilise deux familles d'images. Elles partagent la même palette, le même rendu plat sans contour et la même lumière venant de la gauche. Elles forment donc une seule marque.

**Famille 1 : les scènes.** Elles servent aux questions du quiz (ambiances, vie idéale, week-end, dilemmes), à l'accueil et aux transitions de chapitre. Style : illustration vectorielle éditoriale en légère 2.5D, vue de trois quarts un peu en hauteur, beaucoup de blanc, petites silhouettes sans visage. Elles montrent la vie quotidienne et le travail.

**Famille 2 : les couvertures de pays.** Elles servent aux cartes et aux fiches des destinations. Style affiche de voyage moderne : la silhouette de la principale ville où l'on travaille, vue depuis un parc ou une colline, encadrée par de la végétation, avec un ciel en léger dégradé. Un monument reconnaissable est autorisé s'il reste intégré à la silhouette de la ville.

**Ce qui change par rapport aux sections 5.3 et 5.4 :** un monument n'est plus interdit sur les couvertures de pays. Il aide à reconnaître le pays dans une petite carte. Il doit rester un bâtiment parmi d'autres, jamais le sujet seul, et respecter les règles de droits de la section 20.6.

**Aucun texte dans les images.** Le nom du pays s'affiche dans la carte en Figtree, jamais dans l'illustration.

## 20.2. Les images validées

Les images ci-dessous sont les premières références validées. Les fichiers prêts pour le site sont dans `public/illustrations/`.

### Couvertures de pays (famille 2)

![Japon : silhouette de Tokyo, tour de Tokyo et mont Fuji](da-media/v11-japon.jpg){width="15cm"}

**Japon** (`pays/japon.webp`). **Validée, c'est la référence de la famille 2.** Palette respectée, végétation menthe et indigo qui cadre bien, Fuji discret. À garder : le cadrage par les arbres, le ciel clair, les tours violettes.

![Canada : silhouette de Toronto avec la CN Tower](da-media/v11-canada.jpg){width="15cm"}

**Canada** (`pays/canada.webp`). **Validée.** Les feuilles d'érable en corail et jaune apportent la chaleur voulue. À surveiller sur les autres pays : garder une seule tour emblématique et ne pas multiplier les monuments.

### Scènes (famille 1)

![Scène : la nature à portée de main](da-media/v11-nature.jpg){width="13cm"}

**Nature à portée de main** (`scenes/nature.webp`). **Validée.** Le haut de l'image est très vide : dans les cartes 4:3, recadrer sur les deux tiers inférieurs.

![Scène : du soleil toute l'année](da-media/v11-soleil.jpg){width="13cm"}

**Du soleil toute l'année** (`scenes/soleil.webp`). **Validée.** Même remarque sur le ciel vide.

![Scène : une ville à taille humaine](da-media/v11-ville.jpg){width="13cm"}

**Ville à taille humaine** (`scenes/ville-humaine.webp`). **Acceptée pour les prototypes, à régénérer.** Les façades beige et gris sont plus ternes que le reste. Il faut plus de violet et de menthe sur les façades.

![Scène : la grande métropole, version provisoire](da-media/v11-metropole.jpg){width="13cm"}

**Grande métropole** (`scenes/metropole-provisoire.webp`). **Provisoire.** Elle est plus dense et plus saturée que les trois autres scènes. Elle est à régénérer dans la même discussion que les autres pour aligner le style.

**Résolution.** Les images font environ 1 200 px de large. C'est suffisant pour les cartes. Pour les grandes bannières sur ordinateur, les versions finales devront faire au moins 2 000 px.

## 20.3. Règles de style communes (bible de style)

-   **Rendu :** formes géométriques nettes, aplats de couleur avec ombrage doux, deux tons par volume (face éclairée, face ombrée). Pas de contour épais, pas de texture, pas de grain, pas de 3D brillante, pas de photo.
-   **Lumière :** douce, venant du haut à gauche, ombres courtes.
-   **Palette stricte :** encre profonde #2A2350, blanc cassé #F7F7F3, violet #5B4BDB, menthe #2EC4A0, corail #FF7A59, jaune solaire #F3CA61, bleu ciel #B8DCEC. Environ 60 % de tons clairs, 30 % de violet, menthe et encre, 10 % de corail et jaune. Les couleurs locales (brique, bois, feuillage) sont ramenées vers cette palette.
-   **Personnages :** petites silhouettes adultes sans visage, tenues de travail ou de tous les jours. Jamais le sujet.
-   **Niveau de détail :** reconnaissable en une seconde, lisible à 300 px de large.
-   **Toujours éviter :** texte, lettres, chiffres, logos, drapeaux, scènes de nuit, météo dramatique, encombrement.

## 20.4. Méthode de production

Les images sont générées dans Gemini, dans une seule discussion par famille, avec un message de cadrage puis un message par image. Elles sont ensuite contrôlées, converties en WebP et nommées avant d'entrer dans le dépôt.

**Message de cadrage, famille 1 (scènes)** : joindre la scène de référence validée, puis :

```
You are the illustrator of Orizo, a free French web app that helps students and young graduates choose a country to work in. All images in this conversation must look drawn by the same artist; the attached image is the style reference. Purpose: everyday life and work abroad, never tourism. Rendering: editorial vector illustration with subtle 2.5D depth, clean geometric shapes, flat fills with soft cel shading, two tones per volume, no textures, no glossy 3D, no photorealism. Camera: slightly elevated three-quarter view. Light: soft, from the top left. Composition: open foreground, main subject in the middle ground, light background fading to off-white, generous empty space, subject centred. Palette only: off-white #F7F7F3, light sky blue #B8DCEC, violet #5B4BDB, mint #2EC4A0, deep indigo #2A2350, small accents of coral #FF7A59 and sunny yellow #F3CA61. People: small adult figures, no facial details. Readable at 300 px wide. Never: text, logos, flags, monuments in the foreground, night scenes. Reply only "Ready".
```

**Message de cadrage, famille 2 (couvertures de pays)** : joindre la couverture du Japon, puis :

```
New family of images: COUNTRY COVERS, in the style of the attached image. Modern travel-poster composition: a recognisable city skyline in the middle ground, seen from a park or a hill; large stylised foliage framing the bottom and one side; a soft vertical sky gradient from light sky blue to warm off-white with two or three long flat clouds; hills or water fading into off-white. Flat geometric buildings with regular window grids, one lit face and one shaded face, no outlines, no texture. Palette only: deep indigo #2A2350 for the tallest towers, violet #5B4BDB and light violet for mid towers, coral #FF7A59 and sunny yellow #F3CA61 for warm buildings and foliage, mint #2EC4A0 for parks and trees, light sky blue #B8DCEC and off-white #F7F7F3 for sky and distance. One landmark at most, integrated in the skyline. No text, no city name, no flags, no logos. Format 3:2, skyline centred. Reply only "Ready".
```

**Puis un message par pays :** « Country cover: [Pays]. » suivi de la ligne en anglais de la liste 20.5.

**Après génération :** télécharger en PNG, à la plus haute résolution proposée, sans capture d'écran. Les fichiers sont ensuite convertis en WebP (qualité 82) et nommés selon la liste.

## 20.5. Liste des images du lot 1 (54 images)

### Accueil (3 scènes, 4:3)

-   `scenes/accueil-profil` : comprendre ton profil
-   `scenes/accueil-destinations` : découvrir tes destinations
-   `scenes/accueil-depart` : préparer ton départ

### Transitions de chapitre (5 scènes, 16:9, peu chargées)

-   `scenes/chapitre-depart`, `scenes/chapitre-criteres`, `scenes/chapitre-travail`, `scenes/chapitre-vie`, `scenes/chapitre-valeurs`

### Question « Ton décor au quotidien » (4 scènes, 4:3)

-   `scenes/metropole` (à régénérer), `scenes/ville-humaine` (à régénérer), `scenes/nature` (validée), `scenes/soleil` (validée)

### Question « Ta vie idéale dans un an » (4 scènes, 4:3)

-   `scenes/job-grande-ville`, `scenes/petits-boulots-voyage`, `scenes/job-temps-libre`, `scenes/soleil-mer`

### Couvertures des 38 pays (3:2)

Chaque ligne donne la ville représentée, le repère proposé, son statut de droits et la ligne de prompt. **Libre** : architecte mort depuis plus de 70 ans, édifice ancien ou paysage naturel. **À éviter** : œuvre récente ou image défendue par son propriétaire. Ces statuts sont une première analyse, à faire valider par un juriste avant tout usage commercial.

**Europe**

-   **Belgique**, Bruxelles. Repère : hôtel de ville de la Grand-Place (libre). Atomium à éviter. *Brussels skyline from a park: the Gothic town hall spire among modern EU office buildings, brick gabled houses in front.*
-   **Suisse**, Zurich. Repère : Grossmünster et les Alpes (libres). *Zurich by the lake: the twin towers of the Grossmünster, sober offices, tram, snowy Alps far away.*
-   **Allemagne**, Berlin. Repère : porte de Brandebourg (libre). Tour de télévision à éviter. *Berlin skyline from a park: the Brandenburg Gate small in the middle ground, modern offices and apartment blocks, river Spree.*
-   **Irlande**, Dublin. Repère : Ha'penny Bridge (libre). *Dublin along the river Liffey: the Ha'penny Bridge, Georgian brick houses, modern glass tech offices behind.*
-   **Luxembourg**, Luxembourg. Repère : pont Adolphe (libre). *Luxembourg City: the Adolphe Bridge over a green valley, old town on the rocks, modern business district above.*
-   **Espagne**, Madrid. Repère : immeuble Metrópolis (libre). *Madrid skyline: the domed Metrópolis building, wide avenue, white balconied buildings, modern towers far away.*
-   **Italie**, Milan. Repère : cathédrale de Milan (libre). *Milan skyline: the cathedral spires small among modern office towers, ochre buildings, trams.*
-   **Pays-Bas**, Amsterdam. Repère : Westerkerk (libre). *Amsterdam canal: narrow gabled houses, the Westerkerk tower, many bikes, modern offices behind.*
-   **Portugal**, Lisbonne. Repère : château Saint-Georges (libre). Pont du 25-Avril à éviter. *Lisbon hills: tiled facades, a yellow tram, the São Jorge castle on top, the river Tagus.*
-   **Norvège**, Oslo. Repère : forteresse d'Akershus et fjord (libres). Opéra à éviter. *Oslo fjord: the old Akershus fortress, modern waterfront offices, coloured wooden houses, boats.*
-   **Suède**, Stockholm. Repère : hôtel de ville de Stockholm (libre). *Stockholm on the water: the brick City Hall tower, islands, light-wood buildings, ferries.*
-   **Danemark**, Copenhague. Repère : maisons de Nyhavn (libres). *Copenhagen harbour: colourful Nyhavn houses, modern waterfront buildings, cycle lanes, people swimming.*
-   **Autriche**, Vienne. Repère : cathédrale Saint-Étienne (libre). *Vienna skyline: St. Stephen's Cathedral spire, classical buildings, a tram, vineyard hills.*
-   **Royaume-Uni**, Londres. Repère : Big Ben (libre). Tours récentes seulement en fond, jamais au centre. *London skyline from a park: Big Ben, Victorian brick terraces, a double-decker bus, office towers far away.*

**Amériques**

-   **Canada**, Toronto. Repère : CN Tower. **Validée.**
-   **États-Unis**, New York. Repère : Empire State Building (libre). *New York skyline from a park: the Empire State Building among towers, brownstones in front, river.*
-   **Mexique**, Mexico. Repère : Ange de l'Indépendance (libre). *Mexico City: the Angel of Independence on a wide avenue, jacaranda trees, modern towers, mountains far away.*
-   **Argentine**, Buenos Aires. Repère : Casa Rosada (libre). Obélisque à éviter. *Buenos Aires: the pink Casa Rosada, wide avenues, old balconied buildings, modern towers by the river.*
-   **Chili**, Santiago. Repère : la cordillère des Andes (libre). *Santiago skyline: modern towers, green hills, snowy Andes behind.*
-   **Colombie**, Bogotá. Repère : colline de Monserrate et son église (libres). *Bogotá: brick buildings and towers, the green Monserrate mountain with its small white church on top.*
-   **Brésil**, Rio de Janeiro. Repère : Pain de Sucre (libre). Christ Rédempteur à éviter. *Rio: the Sugarloaf Mountain, seafront promenade, modern buildings, green hills.*
-   **Pérou**, Lima. Repère : falaises de Miraflores (libres). *Lima: modern buildings on top of ocean cliffs, a park, the Pacific Ocean.*
-   **Uruguay**, Montevideo. Repère : la Rambla et le Cerro (libres). Palacio Salvo à éviter. *Montevideo: the long seafront Rambla, low buildings, the Cerro hill across the bay.*

**Asie, Océanie, Moyen-Orient**

-   **Australie**, Sydney. Repère : Harbour Bridge (libre). Opéra de Sydney à éviter. *Sydney harbour: the Harbour Bridge, ferries, business towers, eucalyptus trees in front.*
-   **Nouvelle-Zélande**, Auckland. Repère : île volcanique de Rangitoto (libre). Sky Tower à éviter. *Auckland harbour: small towers, sailing boats, wooden houses, the volcanic Rangitoto island far away.*
-   **Japon**, Tokyo. Repère : tour de Tokyo et mont Fuji. **Validée.**
-   **Corée du Sud**, Séoul. Repère : toits du palais Gyeongbokgung et mont Bukhansan (libres). N Seoul Tower à éviter. *Seoul: traditional palace roofs in front of modern towers, forested Bukhansan mountains behind.*
-   **Taïwan**, Taipei. Repère : montagnes et toits de temple (libres). Taipei 101 à éviter au centre. *Taipei: covered arcades and towers, temple roofs, green mountains around the city.*
-   **Hong Kong**. Repère : Victoria Harbour et le pic Victoria (libres). *Hong Kong: dense towers along Victoria Harbour, a double-decker tram, Victoria Peak green hills.*
-   **Singapour**. Repère : shophouses colorées (libres). Marina Bay Sands à éviter. *Singapore: colourful shophouses in front of green towers covered with plants, a park.*
-   **Chine**, Shanghai. Repère : immeubles anciens du Bund (libres). Tour de la Perle de l'Orient à éviter. *Shanghai: historic Bund buildings along the river, modern towers across, a ferry.*
-   **Thaïlande**, Bangkok. Repère : Wat Arun (libre). *Bangkok: the Wat Arun temple by the river, modern towers, skytrain, tropical trees.*
-   **Vietnam**, Hanoï. Repère : tour de la Tortue sur le lac Hoan Kiem (libre). *Hanoi: the small Turtle Tower on Hoan Kiem lake, narrow tube houses, scooters, trees.*
-   **Inde**, Mumbai. Repère : porte de l'Inde (libre). *Mumbai seafront: the Gateway of India, colonial buildings, modern towers, the Arabian Sea.*
-   **Émirats arabes unis**, Dubaï. Repère : tours à vent et bateaux de la crique (libres). Burj Khalifa à éviter. *Dubai Creek: traditional wind-tower houses and wooden boats in front, modern towers behind, desert light.*

**Afrique**

-   **Maroc**, Rabat. Repère : tour Hassan (libre). Mosquée Hassan II à éviter. *Rabat: the Hassan Tower, white buildings, a tram, palm trees, the ocean.*
-   **Côte d'Ivoire**, Abidjan. Repère : tours du Plateau et lagune (libres). *Abidjan: business towers of the Plateau across the lagoon, a bridge, palm trees.*
-   **Sénégal**, Dakar. Repère : phare des Mamelles et corniche (libres). Monument de la Renaissance africaine à éviter. *Dakar: the coastal corniche, low light buildings, a baobab tree, the Mamelles lighthouse on a hill, the ocean.*

### Lots suivants

-   **Lot 2 :** motivations (6), formes de départ (4), week-end (21 petites scènes), dilemmes A/B (16 paires). Les secteurs (17) et les valeurs (8) seront des icônes, pas des illustrations.
-   **Lot 3 :** les villes (environ 3 par pays), quand les données existeront.

## 20.6. Droits

-   **Monuments :** dessiner librement les édifices anciens et les paysages naturels. Éviter les œuvres récentes défendues par leur propriétaire (Atomium, Opéra de Sydney, Burj Khalifa, Christ Rédempteur). En France, l'exception de panorama ne couvre que les usages non commerciaux de personnes physiques.
-   **Images générées par IA :** leur protection par le droit d'auteur est incertaine. La protection d'Orizo vient de la marque et de la cohérence de l'ensemble.
-   **Outils :** ne pas utiliser le plan gratuit de Recraft (images propriété de Recraft, usage commercial interdit). Vérifier les conditions d'usage de Gemini avant un usage commercial, et retirer tout filigrane visible.
-   **Licence :** les illustrations ne relèvent pas de la licence CC BY-SA du contenu. Leur licence est à définir.

## 20.7. Corrections au brief

1.  **Contraste (section 4.2).** Sur fond blanc, la menthe (2,21:1), le corail (2,57:1) et le bleu clair (1,45:1) sont trop clairs pour une icône ou un trait qui porte une information (minimum 3:1), et encore plus pour du texte (minimum 4,5:1). Chaque couleur de catégorie reçoit une version foncée réservée aux icônes, traits et textes : menthe foncée vers #1B7A64, corail foncé vers #B8432A, jaune foncé vers #8A6508, bleu foncé vers #26739A. Les valeurs exactes sont à vérifier sur fond blanc et fond blanc cassé. Le violet passe (6,04:1 avec texte blanc).
2.  **Couleurs de catégories (section 4.3).** Elles servent de petits repères (pastille, soulignement, icône), pas de fonds d'onglet pleins, pour éviter l'effet arc-en-ciel.
3.  **Favori (section 8.1).** Les réponses sont gardées en sessionStorage et disparaissent à la fermeture de l'onglet. Soit les favoris passent en localStorage, soit le favori est retiré.
4.  **Cartes pays sur mobile (section 8.1).** En deux colonnes, une carte fait environ 165 px de large. Un seul indicateur sur la carte. Les deux mesures, « Il te ressemble » et « Il t'est accessible », apparaissent dans la fiche.
5.  **Illustrations à deux niveaux (section 5).** Illustrations pour les questions clés et les pays. Icônes duotone (par exemple Phosphor) pour les autres choix. Plus aucun emoji comme illustration principale.
6.  **Ne pas attendre toutes les images.** Les prototypes utilisent les images validées et des emplacements vides pour les autres.


# 21. Décisions du 29 novembre 2026 (après les prototypes)

Cette section prévaut sur toutes les précédentes, section 20 comprise.

1.  **Intensité de couleur** : l’intermédiaire est la seule version. Les
    intensités modérée et colorée sont abandonnées.

2.  **Pas de mode sombre.** Le site reste en thème clair, même si le
    téléphone est réglé en mode sombre.

3.  **Cartes pays** : sans quiz, la ville et la porte d’entrée (Europe
    sans visa, PVT, visa de travail), sans aucun pourcentage. Avec quiz,
    seulement « Il te ressemble » en %. « Il t’est accessible » et le
    niveau d’accès vont uniquement dans la fiche, avec leur détail. Tri
    par défaut : ordre alphabétique ; « Ton classement » n’est proposé
    que si le quiz est fait. Pas de profil exemple sur la page Explorer.

4.  **Favoris** : retirés (remplace la correction 20.7, point 3).

5.  **Icônes** : Lucide (remplace la piste Phosphor duotone de 20.7,
    point 5).

6.  **Logotype** : le logotype provisoire des prototypes est gardé (le
    nom en Figtree ExtraBold, un trait violet sous le « O »). Le vrai
    logo viendra plus tard.

7.  **Fiche visa** : on affiche l’éligibilité, la dépendance à
    l’employeur, les conditions, la source et la date. Les délais et les
    documents ne sont plus affichés. La charge administrative est
    abandonnée (remplace la section 10.1, points 3 et 4).

8.  **Couleurs ajoutées et validées** : encre douce #615C80 (texte
    secondaire) et violet au survol #4A3BC4. La bordure des champs
    #908AAE est calculée par `npm run contraste` pour atteindre 3:1.

9.  **Catégories** : Travailler = violet, Vivre = menthe, Culture au
    travail = corail (remplace le tableau de la section 4.3).

Le système visuel qui applique ces décisions est présenté sur
`/prototypes/systeme`.

# 22. Mise à jour du 24 décembre 2026 : illustrations animées

Demande de Nolhan : une illustration liée au pays affiché, avec du mouvement, fluide. Cette section prévaut sur la section 12
pour les illustrations de villes seulement.

1.  **Première rencontre avec un pays** : la caméra tourne autour du monument (4,6 s), s'arrête sur le dessin, puis la branche
    fleurie arrive et des pétales ou des feuilles tombent. Le dessin est découpé en plans, comme un décor de théâtre en papier.
2.  **Une seule fois par pays et par visite** : au retour, à l'ouverture du dossier ou au clic, seules les feuilles tombent.
    Rien en boucle. Le pays surprise garde l'arrivée simple, sans tour de caméra.
3.  **La page prend la lumière du pays** : une teinte pâle de la palette derrière la fiche.
4.  **Mouvement réduit** : un simple fondu.
5.  **La ville est celle des données** (`content/pays.json`). Liste à dessiner : `docs/illustrations-manquantes.md`.

# Sources de contexte utilisées pour ce brief

-   **DA full.docx** --- document transmis le 28 novembre 2026 ;
    références visuelles et notes de présentation des visas, profils,
    destinations, villes et questions, en particulier pages 6 à 8.

-   **Orizo --- Point d'étape du projet, 20 novembre 2026** --- état
    fonctionnel, principes de données, stratégie du quiz v2, deux
    mesures par pays, feuille de route et décisions produit.

-   **Application en ligne** ---
    https://country-search-pi-blond.vercel.app/ (consultée le 28
    novembre 2026).

-   **Route de résultats** ---
    https://country-search-pi-blond.vercel.app/resultat (contenu
    dépendant de JavaScript ; à vérifier dans le navigateur et le
    dépôt).

-   **Échanges de conception du 28 novembre 2026** --- retours
    successifs sur les quatre directions artistiques et validation de la
    direction Colorful Product décrite dans ce brief.

-   **Échanges du 29 novembre 2026** : premières illustrations générées dans Gemini, choix des deux familles d'images, analyse des contrastes et des droits.
