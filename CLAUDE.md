# Pédagogie SIN — production de cours, TD, TP

Ressources de l'enseignant STI2D SIN / SNT du Lycée César Baggio. Chaque document est écrit une seule fois en Markdown, puis la chaîne Node en tire automatiquement toutes les versions en HTML et PDF.

Les sorties sont rangées **par classe puis par séquence** dans `output/<classe>/<séquence>/`, ex. `output/2nde_SNT/S2_Le_Web/`, `output/Term_STI2D_SIN/T1_Capteurs_et_CAN/`.
- Classe : `2nde_SNT`, `1ere_STI2D`, `Term_STI2D_SIN`, `Term_STI2D_2I2D` (voir `pipeline.config.json > classes`, ou champ `dossier:` du front matter).
- Séquence : champ **`sequence:`** du front matter (identifiant de la progression : `S2`, `T1`, `C0`…), dont le nom de dossier vient du champ `court` de la progression ou du catalogue. À défaut : la séquence qui cite le document dans ses `ressources`, sinon `Hors_sequence/`.
- Document : dans `eleve/`, `prof/` et `slides/`, **chaque document a son propre dossier**, nommé `<séquence>_<Type>_<nom court>`, par exemple `T1_Distanciel_Voyant-Aerez-CO2/`. Ce dossier contient le PDF, le document réponse .docx et les fichiers joints : tout ce qu'il faut déposer sur l'ENT est au même endroit. Le nom court vient du champ **`court:`** du front matter (2 à 4 mots), sinon du nom du fichier.
- **Pronote** : le dossier `prof/` de chaque document contient `PRONOTE_<nom>.txt` (titre + description de séance pour le cahier de textes), tiré du champ **`pronote:`** du front matter. Pour un travail en autonomie, le fichier contient aussi un « Travail à faire » prêt à coller (documents joints, consignes, rendu, aide), tiré de la fiche.

| Type | Sorties dans `output/<classe>/<séquence>/` |
| :--- | :--- |
| `tp`, `td`, `cadrage` | `eleve/ELEVE_<nom>.pdf` (zones de réponse) · `prof/PROF_<nom>.pdf` (corrigé + barème) |
| `cours` (séance) | `slides/SLIDES_<nom>.pdf` + `slides/<nom>.html` (projection : ←/→, F plein écran, T minuteur) · `prof/DEROULE_<nom>.pdf` (fiche de suivi de séance) · `eleve/ELEVE_` et `prof/PROF_<nom>.pdf` (fiche d'activités) |
| `autonomie` (distanciel) | `eleve/ELEVE_<nom>.pdf` avec **plan de travail** (étapes à cocher, ce qu'il faut déposer sur l'ENT, comment obtenir de l'aide) · `prof/PROF_<nom>.pdf` · `eleve/REPONSES_<nom>.docx` si `document_reponse: true` (l'élève répond sous Word ou LibreOffice) · fichiers joints (`fichiers:`) copiés dans `eleve/` · une étape par page · noté seulement si `bareme:` est présent |
| `progression` | `PROGRESSION_<classe>.pdf` à la racine de `output/<classe>/` (A4 paysage : frise annuelle, séquences, couverture du BO, journal). `PROGRESSION_Terminales.pdf` regroupe les trois Terminales (champ `regroupe:`) et présente les **séquences de rechange** du catalogue (`rechange: true`) |
| `progression` + `partage: true` | `PROGRESSION_Terminales_Partage.pdf` : version à transmettre (tutrice, collègues), **sans journal interne ni séquences de rechange**. C'est celle-ci qu'on envoie, jamais `PROGRESSION_Terminales.pdf` |
| `revision` | `<nom>.pdf` : fiche de révision unique, sans version prof, sources dans `sources/revision/` |
| `contexte` | `prof/<séquence>_Contexte_<nom court>/CONTEXTE_<nom>.pdf` : fiche enseignant pour amener une séance (accroche, fil rouge, anecdotes vraies, utilité, déblocages), sans version élève ni Pronote, sources dans `sources/contexte/` |
| `sequence` | `prof/<séquence>_Sequence_<nom court>/SEQUENCE_<nom>.pdf` : fiche de séquence enseignant (vue d'ensemble, objectifs et BO, organisation entre classes, séances, évaluation, points à valider), sans version élève ni Pronote, sources dans `sources/sequence/` |

Champ **`fiche_docx: true`** du front matter (cours, TP, TD, autonomie) : la fiche élève est aussi produite en Word éditable, `eleve/ELEVE_<nom>.docx` (même contenu que le PDF, schémas en images, sans points), pour la retoucher sous Word ou LibreOffice.

Champ **`grille:`** du front matter (évaluation par compétences) : chaque compétence liste ses questions et ce qu'on observe au niveau « acquis ». La ligne `<!-- grille -->` de la section Barème est remplacée par le tableau des niveaux, et la chaîne produit `prof/GRILLE_<nom>.xlsx` : une ligne par élève, un niveau de 0 à 3 par compétence, la note calculée, et la part de la classe qui a acquis chaque compétence.

Champ **`rangement:`** du front matter (ex. `rangement: Eval/2nde`) : toutes les sorties du document sont rangées à plat dans ce dossier de `output/`. C'est le cas des évaluations et de leurs fiches de révision (`output/Eval/2nde/`, `output/Eval/Terminale/`). Ne jamais copier un fichier à la main dans `output/` : la génération complète efface ce qu'aucune source ne produit.

`output/.manifest.json` mémorise ce que chaque source produit : une génération complète supprime d'elle-même les fichiers devenus inutiles (source renommée ou supprimée, ancien rangement).

## Arborescence

| Chemin | Contenu |
| :--- | :--- |
| `sources/{tp,td,cours,evaluation,autonomie,cadrage,revision,contexte,sequence}/` | **Sources Markdown** — les seuls fichiers à écrire à la main |
| `sources/progression/` | Progressions annuelles (une par classe) + `_catalogue_TermSIN.yaml` (séquences communes aux Terminales et heure commune D2 + D3) |
| `sources/<type>/img/<sujet>/` | Illustrations SVG (dessinées par Claude) et photos fournies par l'enseignant |
| `output/` | Fichiers générés — ne jamais éditer |
| `referentiels/charte-rendu.md` | **Charte de rendu** : balises, structures TP/TD/cours, illustrations — à lire avant toute rédaction |
| `referentiels/bo/*.yaml` | **Programmes officiels** (texte du BO mot pour mot, identifiants à citer) — seule source de vérité |
| `referentiels/referentiel_*.md` | Version lisible, générée par `node scripts/referentiels.mjs` (la 1ère STI2D n'a pas encore été vérifiée sur le BO) |
| `referentiels/calendrier_2026-2027.yaml` | Calendrier zone B : vacances, fériés, examens |
| `materiel/labo-baggio.md` | Outils disponibles — **pour l'instant tout est en simulation** |
| `templates/entete-tp.md`, `gabarit-cours.md`, `grille-evaluation.md` | Gabarits à copier |
| `templates/style.css`, `slides.css` | Mise en forme A4 et diapos |
| `scripts/` | Chaîne de production (Node) |
| `pipeline.config.json` | Établissement, couleurs par niveau (`themes`), règles de rythme des cours (`rythme`) |
| `.claude/commands/` | Commandes `/tp`, `/td`, `/cours`, `/autonomie`, `/cadremont`, `/progression` |

Exemples de référence : `sources/tp/TP_TermSIN_I2C_ESP32_Temperature.md` (TP) et `sources/cours/COURS_SNT_TCP_IP.md` (séance de cours).

## Commandes

```bash
npm run validate                       # vérifie toutes les sources
npm run build -- sources/tp/<nom>.md   # valide puis génère toutes les sorties du fichier
npm run build                          # tout régénérer
npm run build:html                     # HTML seulement (aperçu rapide)
npm run watch                          # régénère à chaque enregistrement (sources, images, CSS)
```

Le PDF est produit par Chrome en mode headless (Edge refuse ce mode sur ce poste). Python n'est pas utilisé.

## Règles pour Claude

- **En début de session, lire `SUIVI.md`** (état du projet, décisions, questions en attente) ; **en fin de session, le mettre à jour**. Le projet est synchronisé par git entre plusieurs postes : la conversation ne suit pas, seul ce fichier fait le lien.

- Après avoir créé ou modifié une source : lancer `npm run build -- <fichier>` et **corriger toutes les erreurs** de validation avant de rendre la main, ainsi que les diapos signalées « trop longues ». Les avertissements doivent être justifiés.
- Nommage des sources : `<TYPE>_<Niveau>_<Sujet>.md`, ex. `TP_TermSIN_I2C_ESP32_Temperature.md`, `COURS_SNT_TCP_IP.md`.
- Respecter la charte : front matter complet (dont `sequence:`, `court:` et `pronote:`), pas de titre `#` dans le corps, `::: question N [x pt]` suivi de `::: reponse L`, somme des points = barème (TP/TD).
- **Évaluer par compétences** (demande de l'enseignant, 3 décembre 2026) : toute nouvelle activité notée part des compétences. Chaque question notée évalue **une** compétence, dans une situation nouvelle (pas de « recopie ce qui s'affiche ») ; pas de question notée qui n'évalue rien. Champ `grille:` obligatoire dans ce cas, avec la ligne `<!-- grille -->` dans la section Barème ; dans les corrigés, décrire les niveaux (en cours, acquis, maîtrisé) plutôt qu'un détail de points. Les intitulés de compétences sont des phrases courtes ; seul `bo:` porte un code officiel.
- **Cours = séance rythmée, jamais descendante** : alternance exposés courts / activités / trace écrite, vérifiée par la chaîne (≥ 40 % d'activités, ≤ 10 min sans activité). Rédiger des blocs `::: dire` concrets pour la fiche de déroulé.
- **Retours de la tutrice (17 décembre 2026)**, à suivre pour toute nouvelle séance :
  - **pas de minutage détaillé** dans les documents enseignants ni sur Pronote : seule la durée globale apparaît (`pipeline.config.json > minutageDetaille: false`). Les durées d'étapes restent dans la source (contrôle du rythme, minuteur des diapos), mais ne pas en écrire dans les textes ni dans les titres de missions ;
  - **phase d'activation** en début de cours : une courte vidéo déclenchante (contenu vérifié, extrait précisé, source citée), deux questions posées avant, une mise en commun, et une solution de secours si la vidéo ne passe pas ;
  - **dossier ressources** pour les élèves à chaque séquence (type `revision`, modèle : `REVISION_TermSIN_Web_Ressources`) : rappels, méthode de dépannage, liens, exemple à ouvrir ;
  - **en TP, évaluer sur le poste** : chaque élève modifie un élément de son travail devant le professeur ou répond à une question du cours (banque de questions dans la note prof).
- **Objectif de chaque étape mis en évidence, dans toutes les classes** (demande de l'enseignant, 17 décembre 2026 : les élèves ne savent pas par où commencer ; à garder pour **tous** les cours, TP, TD et travaux en autonomie, de la 2nde aux Terminales) : un bloc `::: objectif` après chaque `::: activite` (cours) ou sous chaque titre de mission `###` (TP), en trois lignes : **Je vais** (ce que je vais savoir faire), **Je commence par** (le premier geste, concret), **C'est réussi quand** (ce qu'on voit à l'écran ou sur la fiche). Au pluriel dans une fiche de binôme (« Vous allez », « Vous commencez par »). Sur les diapos, seule la ligne « Je vais » s'affiche.
- **Évaluable sans afficher de note** (demande de l'enseignant, 17 décembre 2026) : quand l'enseignant veut pouvoir évaluer une séance sans annoncer qu'elle est notée, écrire `bareme: 20`, `note_masquee: true` et la `grille:` de compétences. La fiche élève n'a ni note ni points ; chaque mission se termine par « Montre au professeur » (validation sur le poste) ; le corrigé et le tableur `GRILLE_` sont côté prof. Sur Pronote : « compétences observées », jamais « noté ». Exemple : `COURS_SNT_Python_Dessin`.
- **Programmation en 2nde : une notion à la fois** (même demande) : variable, puis fonction, puis boucle, la condition en défi ; chaque marche réutilise le programme de la précédente et le raccourcit.
- **Outil en ligne, toujours un plan B hors ligne** : quand une séance repose sur un site (Basthon, Wokwi…), prévoir un substitut qui marche sans Internet ni installation, et le dire dans la note prof et sur la fiche. Pour Python et `turtle` : `node scripts/outils/atelier_python.mjs <exemple.py> <sortie.html>` fabrique un atelier Python en un seul fichier HTML (Skulpt intégré), à nommer selon le document. Option `--texte` pour un atelier sans dessin. Pour un site web de plusieurs pages : `node scripts/outils/atelier_site.mjs` (usage en tête du fichier) fabrique un éditeur HTML / CSS / JavaScript hors ligne, avec journal du serveur et export `.zip`.
- **Personnaliser** : mise en situation incarnée (lieu, acteurs, chiffres, incident), illustration SVG de contexte, schémas SVG pour les notions clés, `accroche` et `illustration` dans le front matter. Jamais de schéma ASCII.
- **Ne jamais inventer de codes de compétences officiels** : citer uniquement les identifiants de `referentiels/bo/*.yaml` (ex. `CO5.8-SIN2`, `2.4.2c`, `INT.1`). Si un programme manque, le construire depuis le texte officiel du BO, mot pour mot.
- **Champ `pronote:`** (obligatoire pour toute nouvelle séance) : `titre` au format « <séquence> <titre de la séquence> — <Type> : <sujet> », et `description` en **1 à 2 lignes** (séquence et modalité, notions travaillées, noté ou non). Écrit pour le cahier de textes et pour l'inspection. Si un document sert à plusieurs classes ou créneaux, utiliser une liste avec `pour:`. Le fichier `PRONOTE_` ajoute un **« Contenu détaillé »** (modalités, prérequis, objectifs, déroulé minuté, compétences avec leur libellé du BO, évaluation), tiré de la fiche ; les champs `modalites:`, `objectifs:` et `deroule:` de `pronote:` le remplacent. **Le cahier de textes reste en langage scolaire** (demande de l'enseignant, 14 décembre 2026) : notions de programmation, démarche, compétences ; ni jeu, ni voiture, ni thème d'habillage de la fiche. Dès qu'une fiche est habillée d'un thème, écrire ces trois champs.
- **Progressions** : toute information sur ce qui s'est passé en classe (séquence finie, séance annulée, retard) se traduit par une mise à jour de la progression concernée via `/progression`, avec une ligne de journal.
- Matériel : s'appuyer sur `materiel/labo-baggio.md` (simulation) ; vérifier que les composants existent dans le simulateur choisi, sinon le signaler.
- Valeurs techniques (datasheets, normes, réglementation) : ne citer que des valeurs dont on est sûr ; sinon l'indiquer comme « à vérifier » dans un bloc `::: prof`.
- Le code fourni aux élèves doit compiler tel quel (sauf les zones `TODO`) ; la solution complète va dans la réponse. Commentaires du code sans accents.
- **Noms de fichiers uniques pour Pronote** : Pronote refuse un fichier dont le nom existe déjà. Tout fichier destiné aux élèves (`fichiers:`, fichiers joints) porte donc un nom propre au document, jamais générique : `diagram_lampadaire.json` et non `diagram.json`, `lampadaire.py` et non `main.py`. Avant d'en ajouter un, vérifier que son nom n'existe pas déjà dans `sources/*/fichiers/`.
- **Messages à un groupe d'élèves** (mail, annonce adressés à plusieurs élèves) : **vouvoiement**. Les fiches et documents de travail, lus par un élève seul, restent au tutoiement.
- Ne pas éditer les fichiers de `output/` : ils sont régénérés.
