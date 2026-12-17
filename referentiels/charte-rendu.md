# Charte de Rendu et Directives Didactiques SII / SIN

## 1. Objectifs de la Charte
Assurer que tout document produit (Cours, TP, TD, Fiche de Cadrage) respecte une présentation homogène, un niveau scientifique irréprochable et les formats requis par l'inspection pédagogique.

Chaque document est écrit **une seule fois** en Markdown dans `sources/<type>/`. La chaîne de production (`npm run build`) en tire automatiquement :

| Type | Fichiers produits |
| :--- | :--- |
| `tp`, `td`, `cadrage` | version **élève** (zones de réponse) + version **prof** (corrigé + barème) |
| `cours` | **diapos** 16:9 (PDF + HTML de projection avec minuteur) + **fiche de déroulé** enseignant + **fiche d'activités** élève et sa version corrigée |

La couleur d'accent dépend du niveau (SNT, 1ère, Term) : voir `pipeline.config.json > themes`.

---

## 2. Directives de Mise en Forme (Markdown & LaTeX)

* **Équations et Mathématiques :** syntaxe LaTeX exclusivement, rendue par KaTeX.
  * Inline : `$f_c = \frac{1}{2 \pi R C}$` (pas d'espace juste après le `$` ouvrant ni juste avant le `$` fermant).
  * Bloc :
    $$N = \frac{V_{in}}{V_{ref}} \times (2^n - 1)$$
  * Décimales à la française dans les formules : `0{,}5` (les accolades évitent l'espace après la virgule).
* **Notations Techniques :**
  * Signaux numériques : `HIGH`, `LOW`, `0b1011`, `0x4F`.
  * Adresses IP et masques : `192.168.1.0/24`.
  * Unités : Système International, séparées de la valeur (ex. $5\text{ V}$, $10\text{ k}\Omega$, $115200\text{ baud}$, $-18\text{ °C}$).
* **Code :** blocs ```` ```cpp ````, ```` ```python ````, ```` ```text ```` (colorés automatiquement). Commentaires du code sans accents si le code doit être copié dans l'IDE.
* **Images :** `![](img/<sujet>/schema.svg)` ; taille optionnelle `{width=60%}` juste après.
* **Saut de page forcé :** `<div class="saut-page"></div>` sur une ligne seule.

---

## 3. Grille Taxonomique pour la Rédaction des Questions
Utiliser les verbes d'action adaptés à la taxonomie de Bloom selon le niveau, **en gras** en début de consigne :

| Niveau Taxonomique | Verbes d'action préconisés | Cible privilégiée |
| :--- | :--- | :--- |
| **Restituer / Identifier** | Nommer, lister, repérer, donner, relever | SNT / 1ère STI2D |
| **Comprendre / Appliquer** | Expliquer, calculer, mesurer, configurer, compléter | 1ère & Term STI2D |
| **Analyser / Modéliser** | Déduire, comparer, valider, interpréter, modéliser (SysML) | Term STI2D / BTS |
| **Concevoir / Évaluer** | Proposer, optimiser, critiquer, concevoir, programmer | Term STI2D (Projet) |

---

## 4. Balises

**Version élève** : le barème, les points de chaque question et toutes les durées (durée du document, des étapes et des activités) sont des informations pour le professeur. La chaîne les retire automatiquement de la version élève (section dont le titre contient « Barème », « (x min) » en fin de titre, durées du plan de travail et des activités) ; ils restent dans la version prof et dans le déroulé. Seule la case « / 20 » reste sur la fiche élève d'un travail noté, pour y écrire la note. Pour une évaluation, la durée laissée aux élèves s'écrit dans les `consignes`.

### 4.1 Questions et corrigés (tous types)

| Balise | Rôle | Version élève | Version prof |
| :--- | :--- | :--- | :--- |
| `::: question N [x pt]` | Question numérotée 1, 2, 3… sans trou ; points obligatoires en TP / TD et dans une séance notée (`bareme:`), absents sinon en cours | affichée | affichée |
| `::: reponse L` | Corrigé de la question qui précède ; `L` = lignes de la zone élève (défaut 6, **0** pour un QCM) | `L` lignes vides | encadré vert « Corrigé » |
| `- [ ] choix` / `- [x] bon choix` | QCM (dans une question) | cases vides | bonne réponse cochée |
| `{.ligne}` sous la liste | QCM aux choix tous sur une ligne (gain de place) | cases en ligne | idem |
| `[[mot]]` | Mot clé d'un cadre « À retenir » | **en gras** (rien à compléter) | mot surligné |
| `::: prof` | Note réservée à l'enseignant | supprimée | encadré violet |

### 4.2 Mise en page et personnalisation (tous types)

| Balise | Rendu |
| :--- | :--- |
| `::: contexte Titre` | Mise en situation encadrée ; une image seule sur sa ligne s'affiche à droite du texte |
| `::: problematique` | La question technique à résoudre, mise en valeur |
| `::: doc DR1 \| Titre` | Document ressource numéroté (datasheet, extrait de norme, chronogramme…) |
| `::: figure Légende` | Figure numérotée automatiquement (« Figure 1 — … ») |
| `::: retenir` | Encadré « À retenir », complet ; mots clés en `[[mot]]`. **Décision du 29 novembre 2026 : plus aucun trou à compléter pour les élèves**, le cadre est une aide à relire |
| `::: info` / `::: rappel` / `::: attention` | Encadrés ; titre personnalisable : `::: rappel Loi d'Ohm` |

Front matter facultatif pour personnaliser le cartouche : `illustration:` (image affichée à droite du titre, et sur la couverture des diapos) et `accroche:` (une phrase d'accroche).

### 4.3 Règles de syntaxe

* Chaque bloc s'ouvre par `::: nom …` et se ferme par `:::` seul sur sa ligne.
* Un bloc `reponse` suit **directement** sa question (ligne vide autorisée), jamais à l'intérieur.
* Pour imbriquer des blocs, ouvrir le bloc extérieur avec **plus** de deux-points : `:::: doc DR1 | Titre` … `::: info` … `:::` … `::::`.
* TP / TD : la somme des `[x pt]` doit être égale au champ `bareme` (20 par défaut).
* Le code de départ élève se place dans la **question** ; la solution complète dans la **réponse**.

---

## 5. Structure d'un TP / TD

```markdown
---
titre: [Titre de l'activité, sans préfixe « TP — »]
niveau: [SNT / 1ère STI2D / Term STI2D SIN]
sequence: [id de la séquence dans la progression : S2, T1, C0…]   # range les PDF dans output/<classe>/<séquence>/
court: [nom court, 2 à 4 mots]   # nom du dossier du document : <séquence>_<Type>_<nom court>
pronote:                          # cahier de textes : prof/<dossier>/PRONOTE_<nom>.txt
  titre: "T1 Acquérir une grandeur physique — TP : …"
  description: "1 à 2 lignes : séquence, modalité, notions, noté ou non."
  # Facultatif : le fichier contient aussi un « Contenu détaillé » pour le cahier de textes et l'inspection
  # (modalités, prérequis, objectifs, déroulé, compétences avec leur libellé du BO, évaluation), tiré de la fiche.
  # Ces champs le remplacent quand la fiche est habillée d'un thème (jeu, voiture…) : vocabulaire scolaire,
  # notions et démarche seulement.
  modalites: "TP guidé en binôme sur simulateur…"
  objectifs: ["…"]
  deroule: ["Introduction (3 min) : …", "Activité 1 (8 min, binôme) : …"]
type: [tp / td / cadrage]
duree: [X h YY min]
bareme: 20
competences: [codes tels qu'écrits dans referentiels/]
grille:                          # évaluation par compétences : une question notée = une compétence
  - competence: "Utiliser une liste"   # intitulé court (colonne du tableur)
    bo: PY.1                          # code officiel, présent dans competences:
    questions: [2]
    acquis: "ce qu'on observe au niveau acquis"
    maitrise: "facultatif"
materiel: [outils de materiel/labo-baggio.md]     # obligatoire pour un TP
illustration: img/<sujet>/illustration.svg
accroche: [une phrase]
---

## 1. Contextualisation & Système Étudié

::: contexte Titre
![](img/<sujet>/illustration.svg)
[Système réel, chiffres concrets, enjeu]
:::

::: problematique
[La question technique à résoudre]
:::

::: figure Synoptique du système
![](img/<sujet>/synoptique.svg)
:::

::: doc DR1 | Titre
[Document ressource]
:::

## 2. Activité / Travail Demandé

::: question 1 [2 pt]
**Calculer** …
:::

::: reponse 8
[Correction complète avec équations, code ou schémas]
:::

## 3. Bilan & Synthèse des Acquis

::: retenir
[Synthèse complète, mots clés en [[gras]] : aide à relire, rien à compléter]
:::

## 4. Barème & Grille d'Évaluation
<!-- grille -->   (tableau généré depuis le champ « grille: » ; sinon grille critériée de templates/grille-evaluation.md)
```

* **Pas de titre `#` dans le corps** : le cartouche (titre, niveau, durée, compétences, Nom / Prénom / Classe / Note) est généré depuis le front matter.

---

## 6. Structure d'un Cours (séance rythmée)

Un cours n'est **jamais descendant** : c'est une séance qui alterne exposés courts, activités élèves et trace écrite. La source est une **suite plate d'étapes** ; chaque étape a une durée et la somme doit être égale à `duree`.

| Bloc | Rôle | Diapos | Fiche de déroulé | Fiche élève |
| :--- | :--- | :--- | :--- | :--- |
| `## Titre de phase` | Grande partie de la séance | intercalaire | bandeau | — |
| `::: slide 4 min \| Titre` | Exposé projeté (contenu de la diapo) | 1 diapo | numéro d'étape + titre | — (sauf drapeau `fiche`) |
| `::: activite 8 min \| Titre \| binome` | Activité élève : consigne | diapo avec minuteur | « ▶ LANCER » + consigne + réponses attendues | section « Activité N » |
| `::: question N` / `::: reponse L` | Questions de l'activité qui précède | 1 diapo par question si `projeter` | réponses attendues | questions + zones |
| `::: retenir 5 min` | Trace écrite, mots clés en `[[mot]]` | diapo, mots surlignés | texte complet | texte complet, mots clés en gras (drapeau `projeter` : pas imprimée, pour gagner une page) |
| `::: dire` | Ce que l'enseignant dit / fait à cette étape | — | sous l'étape | — |
| `::: tableau Titre \| fiche` | Résumé qui reste projeté pendant l'activité qui précède : ni consigne ni questions à l'écran | remplace le contenu de la diapo d'activité (plusieurs blocs : une diapo chacun, même minuteur ; drapeau `papier` au lieu de `fiche` : imprimé sur la fiche seulement, jamais projeté, possible aussi après un slide) | — | avant l'activité si `fiche` |
| `::: prof` | Note de préparation ou de vigilance | — | encadré « Note » | — |

* **Modalités** d'activité : `individuel`, `binome`, `groupe`, `classe`. **Drapeaux** : `projeter` (questions projetées une par une, réponse à main levée), `fiche` sur un slide (son contenu est recopié sur la fiche élève, utile pour un schéma de référence).
* **Colonnes** dans une diapo : une ligne `|||` seule sépare la colonne gauche de la droite.
* **Rythme vérifié automatiquement** (`pipeline.config.json > rythme`) : au moins 40 % du temps en activités, jamais plus de 10 min d'affilée sans activité, au moins une trace écrite `::: retenir`.
* **Objectif d'étape** (toutes les classes, tous les types de séance) : `::: objectif` juste après `::: activite` (ou sous un titre de mission `###` dans un TP), trois paragraphes : **Je vais** …, **Je commence par** …, **C'est réussi quand** …. Encadré en couleur sur la fiche, en tête de la consigne dans le déroulé, ligne « Je vais » seule sur la diapo.
* **Minutage** : les durées des étapes servent au contrôle du rythme et au minuteur des diapos. Elles ne sont pas imprimées dans la fiche de déroulé, la fiche prof ni le texte Pronote (étapes numérotées, durée globale seulement), sauf avec `minutageDetaille: true` dans `pipeline.config.json`.
* **Phase d'activation** : commencer par une courte vidéo déclenchante (slide avec deux questions, lien et extrait), voir `COURS_TermSIN_Web_PremierePage`.
* Varier les formats d'activité : quiz projeté de démarrage et de sortie, jeu de rôle débranché, exercice en binôme, simulation (outils de `materiel/labo-baggio.md`), mise en commun.
* Front matter supplémentaire : `objectifs`, `prerequis`, `preparation` (liste de cases à cocher « avant la séance » sur la fiche de déroulé).
* **Séance notée** : ajouter `bareme: 20` au front matter et des points à **toutes** les questions (`::: question N [x pt]`), dont la somme vaut le barème. La fiche d'activités élève porte alors la case « / 20 ». Le barème s'écrit dans un bloc `::: prof Barème` (tableau par activité) : il apparaît dans la fiche de déroulé et à la fin de la fiche d'activités prof, jamais dans la version élève. Une validation sur écran s'écrit « ☐ Validé par le professeur sur l'écran : … » dans la question.

```markdown
---
titre: …
niveau: SNT (2nde)
type: cours
duree: 55 min
illustration: img/<sujet>/couverture.svg
accroche: …
competences: [ … ]
objectifs: [ … ]
prerequis: [ … ]
preparation: [ Imprimer la fiche d'activités, … ]
---

## Se poser la question

::: slide 3 min | Accroche
![](img/<sujet>/accroche.svg)
:::

::: dire
- Laisser 30 s de réflexion, recueillir 2-3 hypothèses.
:::

::: activite 4 min | Ce que je sais déjà | individuel | projeter
Consigne courte.
:::

::: question 1
Énoncé…
- [ ] choix A
- [x] choix B
:::

::: reponse 0
Explication.
:::
```

---

## 6 bis. Travail en autonomie (distanciel)

Pour les périodes à distance : l'élève travaille seul pendant l'heure, l'enseignant reste joignable sur la messagerie de l'ENT et l'élève dépose son travail sur l'ENT.

- Front matter : `type: autonomie`, `rendu:` (obligatoire : quoi déposer, où, pour quand), `aide:` (comment joindre l'enseignant), `fichiers:` (outils ou données à donner aux élèves, copiés dans `eleve/`). `bareme:` seulement si le travail est noté : les points sont alors vérifiés comme pour un TP.
- Corps : une suite d'étapes `## Étape N — Titre (x min)`, qui forment le **plan de travail à cocher** en tête de fiche. **Chaque étape commence sur une nouvelle page.** Ailleurs, et pour tous les types, une ligne `
ewpage` force un saut de page.
- **Tout se fait sur ordinateur** : l'élève n'imprime pas. Jamais de « feuille », de « stylo » ni de « au crayon ». Mettre `document_reponse: true` : la chaîne produit `eleve/REPONSES_<nom>.docx` (Word / LibreOffice), qui reprend chaque question avec une zone « Ma réponse ». Toujours laisser aussi le choix de photos du cahier, et écrire les conditions de rendu dans un encadré `::: info Comment répondre et rendre ton travail` placé avant l'étape 1 : format, nom du fichier, numéro des questions, réponses avec ses propres mots. Des apports courts et autosuffisants (`::: contexte`, `::: doc`, `::: retenir`), car personne n'est là pour expliquer. Les questions utilisent `::: reponse 0`, puisque l'élève répond sur une feuille ou dans un fichier.
- **Fiche courte en classe** (`compact: true`) : pas de plan de travail, ni d'encadrés « À déposer sur l'ENT » et « Besoin d'aide », ni de saut de page entre les étapes ; `rendu` et `aide` restent obligatoires et servent au Pronote. Les conditions de rendu tiennent alors en 3 lignes dans un `::: info Comment faire`. Ex. : `AUTO_TermSIN_Logique_Decouverte` (2 pages, pour les élèves qui ont fini en avance).
- **Notes à distance** : ne noter que ce qui ne se copie pas, c'est-à-dire une production personnelle (sujet choisi par l'élève, parcours propre à chacun) évaluée sur une grille, avec un coefficient réduit. Les connaissances s'évaluent sur table, au retour en classe.
- Pas de Capytale (indisponible dans l'académie de Lille) : utiliser des outils sans compte, comme l'éditeur web `sources/autonomie/fichiers/editeur_web.html`.

## 7. Illustrations

* Chaque TP, TD et cours comporte **au moins une illustration** (la validation le signale sinon) : illustration de mise en situation, synoptique, chronogramme, schéma de principe…
* Les schémas sont des fichiers **SVG** rangés dans `sources/<type>/img/<sujet>/`, dessinés à la main dans le SVG : texte en français, police `Inter, Segoe UI, sans-serif`, couleurs de la palette (accent du niveau, orange `#ea580c` pour l'action, vert `#15803d` pour le résultat, gris ardoise pour le neutre). Pas de dégradés complexes ni de texte trop petit (≥ 11 px à l'échelle du `viewBox`).
* Les photos réelles (format `.jpg`, `.png`, `.webp`) sont fournies par l'enseignant dans le même dossier ; citer la source et la licence si elle n'est pas personnelle.
* Remplacer tout schéma ASCII par un SVG.

---

## 8. Progressions annuelles

* Une progression par classe dans `sources/progression/PROGRESSION_<classe>.md` (`type: progression`), rendue en A4 paysage.
* **Pistes** : chaque créneau régulier d'une classe (jour, durée, période de validité `du` / `au`, fréquence 0,5 pour une semaine sur deux). Une piste `partagee` est décrite une seule fois dans le catalogue (heure commune de deux classes).
* **Séquences** : durée en `semaines` de cours (ou `fin` : jusqu'au dernier créneau). Les dates sont **calculées** depuis le calendrier ; seules les dates réellement constatées sont saisies (`debut`, `fin`). `etat` : `fait`, `en-cours`, `prevu`.
* Chaque séquence cite les identifiants du programme officiel (`programme:`) et les compétences (`competences:`) ; la chaîne produit la **matrice de couverture du BO** et signale tout élément non couvert. Un élément volontairement non traité va dans `hors_perimetre` avec sa raison.
* Les imprévus vont dans `annulations:` (la suite se décale) et toute décision dans `journal:` (daté, justifié).
* La frise coupe les séquences aux vacances : une barre par bloc de semaines de cours, bord pointillé à la coupure ; le titre est sur le plus long morceau.
* **Progression groupée** (`PROGRESSION_Terminales.md`) : `regroupe: [PROGRESSION_TSTI2D1, …]` réunit plusieurs classes sur une frise (une ligne par créneau, piste partagée une seule fois), une carte par séquence avec les dates de chaque classe, la couverture du BO et les journaux de toutes les classes. Rien n'y est saisi : elle se régénère à partir des progressions des classes (la relancer après les avoir modifiées).
* **Séquences de rechange** : dans le catalogue, `rechange: true`, avec `semaines` conseillées, `remplace: [T3, T4]` et `pourquoi`. Aucune classe ne les a au programme ; la progression groupée les présente avec, pour chaque échange possible, les éléments du BO qui ne seraient plus traités. Pour échanger : remplacer `{ ref: T3, … }` par `{ ref: R3, … }` dans la progression de la classe.
