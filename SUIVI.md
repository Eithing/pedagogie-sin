# Suivi du projet — à lire en début de session

Ce fichier remplace la mémoire de conversation entre les postes (PC fixe, portable du lycée). Claude le lit au démarrage (voir `CLAUDE.md`) et le met à jour en fin de session : décisions prises, travail fait, questions en attente.

## 30 décembre 2026 : trois semaines de janvier prêtes (2nde et Terminales)

- **Demande de l'enseignant** : interrogation Web de 2nde faite le 18, donc 100 % réseaux sociaux ; il fait le cours web du vendredi (le même pour D1 et pour D2 + D3), le TP des D2 le vendredi après-midi, et la tutrice le TP des D1 ; le mardi des D3 à proposer. **Tout doit pouvoir être noté sans que ce soit annoncé** : `bareme: 20`, `note_masquee: true` et `grille:` partout.
- **Terminales, cours du vendredi** : `COURS_TermSIN_Web_Structure` (8 janvier, sur poste), `_Style` (15, sur poste), `_Bilan` (22, sur table, avec le bilan écrit individuel).
- **D2, vendredi après-midi** : `TP_TermSIN_Web_D2_Concevoir` (8), `_Construire` (15), `_Verifier` (22) : un site de trois pages par groupe de trois. **3 h par séance** (précision de l'enseignant) : 1 h en petite salle, un PC pour deux (rappel court et préparation, pas de nouveau cours puisqu'ils sortent de celui de 13 h), puis 2 h au labo, un PC par élève. Fichiers de la première heure : `atelier_css_pannes.html` (15), `atelier_bouton_visiteur.html` (22).
- **D3, mardi** (choix de Claude, à confirmer) : `TP_TermSIN_Web_D3_Contenu` (5), `_Pages` (12), `_Style` (19) : un site personnel ; chaque mardi pratique le cours du vendredi précédent, sans notion nouvelle.
- **2nde** : 9 h `COURS_SNT_RS_Identite` (8), `_Petit_Monde` (15), `_Cyberviolence` (22) ; 8 h `COURS_SNT_Python_Variables` (groupe 2 le 8), `COURS_SNT_Python_Listes` (groupe 1 le 15, groupe 2 le 22). Nouveaux : `SEQUENCE_SNT_RS` et `REVISION_SNT_RS_Ressources`.
- **Outils** : `scripts/outils/atelier_site.mjs` fabrique un éditeur de site hors ligne en un fichier HTML (plusieurs pages, images, journal du serveur 200 / 404, vérification du HTML, import et export .zip) ; `atelier_python.mjs` accepte `--texte` (sans dessin). Les ateliers ont été testés dans Chrome le 30, avec le code des corrigés ; pas encore sur les postes du lycée.
- **À faire par l'enseignant** : tester un atelier et un export .zip sur un poste du labo ; déposer les ateliers et les deux dossiers ressources sur Pronote ; imprimer les fiches ; prévenir la CPE et l'infirmière avant le 22 janvier (cyberviolence) ; vérifier les peines sur Légifrance s'il veut les donner (site inaccessible le 30, aucune peine n'est écrite sur la fiche élève).
- **En attente** : **projet de 72 h des D2 : retiré de la progression** à la demande de l'enseignant, qui doit en parler avec sa tutrice ; faire comme s'il n'y en avait pas jusqu'à nouvel ordre (les 3 h du vendredi vont aux séquences ; lignes à rétablir gardées en commentaire dans `PROGRESSION_TSTI2D2.md`) ; ce que la tutrice fait en TP avec les D1 ; date de la journée portes ouvertes et façon de montrer les sites ; vidéos de la tutrice.
- **Reste à préparer** : pour le 29 janvier, évaluation du thème réseaux sociaux (2nde) et Python 3, les conditions (groupe 1).

## 18 décembre 2026 (matin) : coloration syntaxique des ateliers

- **Demande de l'enseignant** : coloration syntaxique en direct dans `atelier_python_dessin.html` (Python : mots clés, fonctions de la tortue, textes, nombres, commentaires) et `atelier_jeu_clics.html` (HTML, CSS, JavaScript). Même technique que l'éditeur Lua : zone de texte transparente posée sur un calque coloré qui suit le défilement. Modèle Python : `scripts/outils/atelier_python_modele.html` (les futurs ateliers en héritent). Testé dans Chrome : alignement au caractère près, défilement, touche Tab, test complet du jeu de clics inchangé. **Recopier les deux fichiers sur Pronote / la clé** si l'ancienne version y était déjà.

## 18 décembre 2026 (matin) : après l'interrogation de 2nde, entrée dans les réseaux sociaux

- **Demande de l'enseignant** : occuper ceux qui finissent l'interrogation Web en avance, et amener le thème des réseaux sociaux. **`COURS_SNT_RS_Pistes_Reflexion`** (S3, 25 min, diapos seulement, rien à imprimer, non noté) : consigne silencieuse, tableau de **six questions** projeté (modèle économique, fil trié par algorithme, identité numérique, petit monde de Milgram, cyberharcèlement et 3018, temps d'écran), trois au choix sur une demi-feuille ramassée ; mise en commun une question par diapo si tout le monde a rendu. Figure `img/reseaux_sociaux/pistes-reflexion.svg`.
- **À reprendre en janvier** : ouvrir S3 avec les demi-feuilles ramassées (idées de la classe, idées fausses à corriger).

## 17 décembre 2026 (fin de soirée) : dessin Python refait, progressif et évaluable

- **Demandes de l'enseignant** : (1) garder les encadrés « Objectif » pour **toutes** les séances, toutes classes (règle de `CLAUDE.md`, de la charte et des commandes `/cours`, `/tp`, `/td`, `/autonomie`) ; (2) la séance de dessin était trop dure trop vite : la rendre progressive, et **évaluable par compétences sans annoncer de note**.
- **`COURS_SNT_Python_Dessin` réécrit** (8 h, groupe 1) : quatre marches, chacune reprend et raccourcit le programme de la précédente. Mission 1 **variable** (carré, `taille`), mission 2 **fonction** (`def carre(cote):`, trois carrés emboîtés), mission 3 **boucle** (`for i in range(4)`, puis rosace de 12 carrés), mission 4 **choisir les valeurs** (rosace de 8 carrés : angle 45) puis dessin libre ; **condition** (`if n < 6`, deux couleurs) et spirale néon en défis ★. Fiche de 4 pages ; nouvelles figures `escalier-dessin.svg` et `rosace-8-carres.svg`. Tout le code testé dans l'atelier hors ligne le 17 au soir (y compris `def` sans appel, et `right(90)` mal décalé).
- **Évaluable sans le dire** : `bareme: 20` + `note_masquee: true` + `grille:` (4 compétences, PY.1). Fiche élève sans note ni points, « Montre au professeur » à chaque mission ; grille de niveaux dans la fiche prof et tableur `GRILLE_COURS_SNT_Python_Dessin.xlsx`. Pronote : « compétences observées sur poste ». **À décider plus tard** : en faire une note ou non (le groupe 2 la fera dans d'autres conditions).
- **Pour le groupe 2 en janvier** : il n'a pas fait « Python pas à pas (1) » ; lui faire cette séance après.

## 17 décembre 2026 (nuit) : objectifs d'étape et plan B pour Basthon

- **Demande de l'enseignant** : les élèves sont perdus pour se lancer ; rendre l'objectif de chaque étape clair et visible. Nouveau bloc **`::: objectif`** (chaîne : `markdown.mjs`, `seance.mjs`, `style.css`, `slides.css`) : **Je vais** / **Je commence par** / **C'est réussi quand**, encadré en couleur. Ajouté aux trois séances de demain : `COURS_SNT_Python_Dessin` (missions 1 à 4, fiche toujours sur 3 pages), `COURS_TermSIN_Web_PremierePage` (activités 1 à 5, **fiche passée de 5 à 6 pages**), `TP_TermSIN_Web_JeuClics` (missions 0 à 5, 7 pages). Règle ajoutée dans `CLAUDE.md` et la charte : à faire pour toute nouvelle séance.
- **Plan B si Basthon n'est pas sur les postes** : `atelier_python_dessin.html` (joint à `COURS_SNT_Python_Dessin`), éditeur Python **sans Internet** en un seul fichier (Skulpt 1.2.0, licence MIT, intégré), dessin `turtle` affiché directement, bouton « Charger dessin_neon.py », téléchargement du script, erreurs expliquées en français, bouton Arrêter. **Testé dans Chrome le 17 au soir** : carré, néon, deux dessins superposés, flocon, `width`, `bgcolor`, `print`, erreurs NameError / décalage / majuscule, arrêt d'une boucle infinie. Skulpt n'exporte pas `bgcolor` au niveau du module : l'atelier l'ajoute sur la ligne de l'import. Plan C, non vérifié : IDLE si Python est installé. Générateur : `scripts/outils/atelier_python.mjs` (réutilisable pour `COURS_SNT_Python_Variables` du groupe 2, en janvier).
- **À faire par l'enseignant** : déposer aussi `atelier_python_dessin.html` sur Pronote (ou sur clé USB) ; réimprimer les fiches si elles l'étaient déjà.

## 17 décembre 2026 (soir) : retours de la tutrice sur la séquence web

- **Son avis** (mail) : « presque parfait ». Quatre demandes, appliquées : évaluer en TP par des questions de cours ou une modification de la page ; lancer le cours par une petite vidéo ; mettre à disposition un dossier ressources ; retirer le minutage étape par étape (garder la durée globale).
- **Minutage** : retiré de **toutes** les fiches de déroulé, fiches prof de cours et textes Pronote (`minutageDetaille: false` dans `pipeline.config.json`). Les anciennes fiches de TP gardent une durée dans le titre de leurs missions. Le minuteur des diapos reste, pour la classe.
- **`COURS_TermSIN_Web_PremierePage`** : nouvelle diapo 4, vidéo Inria / MOOC SNT (youtube.com/watch?v=GqD6AiaRo3U), **extrait 1:23 → 3:08** choisi sur la transcription (client, serveur, HTTP, HTML, CSS). La fiche élève n'a pas changé.
- **`REVISION_TermSIN_Web_Ressources`** (nouveau) : dossier ressources, avec `exemple_club_echecs.html` et `style_club_echecs.css`.
- **`TP_TermSIN_Web_JeuClics`** : note prof avec cinq modifications à demander et cinq questions de cours ; deux lignes ajoutées dans « Démarrer » côté élève ; durées retirées. **Fiche élève à réimprimer** si elle l'était déjà.
- **`SEQUENCE_TermSIN_Web`** : vidéo déclenchante par cours, évaluation sur poste à chaque TP, dossier ressources.
- **En attente** : la pièce jointe de la tutrice (vidéos, lien) **n'est pas arrivée**, à lui redemander. Ensuite : remplacer ou compléter la vidéo du cours 1, choisir celles des cours 2 à 4.
- **À faire par l'enseignant** : déposer le dossier ressources (3 fichiers) sur Pronote, tester la vidéo (YouTube, son) dans la salle, renvoyer à la tutrice la fiche de séquence et le déroulé.

## 17 décembre 2026 : les deux TP du vendredi 18 décembre

- **2nde, 8 h, groupe 1 seulement : `COURS_SNT_Python_Dessin`** (S3, 55 min, **non noté**, bonus) : « Dessiner avec Python », la tortue sur Basthon. Réutilise les variables ; la boucle `for` est donnée toute faite. Fichier `dessin_neon.py`. Testé dans Basthon le 17 : il faut cliquer sur le bouton de la vue graphique pour voir le dessin. Le groupe 2 (absence du 11) fera « Python pas à pas (1) » le 8 janvier, puis listes les 15 et 22 janvier : **proposition à confirmer**.
- **D2, vendredi après-midi : `TP_TermSIN_Web_JeuClics`** (TW, 2 h, noté /20 par compétences, `grille:`) : « le jeu de clics », HTML, CSS et JavaScript, dans la suite du cours web de 13 h. Cinq missions, chacune avec un exemple guidé puis une question notée ; trois bonus (+1 chacun). Dans le bloc de 3 h : 45 min pour finir Écho, 2 h de TP, 15 min de tournoi (répartition proposée par Claude).
- **Nouvel outil maison `atelier_jeu_clics.html`** (`sources/tp/fichiers/jeu_clics/`) : éditeur à trois onglets, sans Internet, erreurs avec numéro de ligne, console, téléchargement d'un jeu qui marche seul. Tout le code de la fiche et des corrigés (bonus 3 excepté : idée libre) a été exécuté dans Chrome le 17. À réutiliser pour les TP web de janvier.
- **À faire par l'enseignant** : imprimer les deux fiches, déposer `dessin_neon.py` et `atelier_jeu_clics.html` sur Pronote (ou dans le dossier partagé).
- `SEQUENCE_TermSIN_Web` : la ligne du 14 décembre mentionne le TP d'ouverture des D2. Si la fiche a déjà été envoyée à la tutrice, cette version est plus récente.

## 15 décembre 2026 (suite) : lancement de la séquence web des Terminales (18 décembre)

- **`COURS_TermSIN_Web_PremierePage`** (nouveau) : le même cours pour D1 (vendredi 18, 12 h) et l'heure commune D2 + D3 (13 h), sur table, 55 min, 6 activités, fiche de 5 pages notée /20 sur 3 compétences (dialogue client / serveur, lire et corriger du HTML, écrire une page et son style), 4 défis ★ (+0,5 chacun). Deux entrées Pronote (TW pour D1, CW pour D2 + D3). Schémas dans `sources/cours/img/web-jpo/`.
- **`SEQUENCE_TermSIN_Web`** (nouveau type `sequence`) : fiche de séquence de 3 pages pour la tutrice. Les cours 2 à 4 (8, 15, 22 janvier) et les TP 1 à 3 y sont des **propositions de Claude**, à valider par l'enseignant et la tutrice ; rien n'est encore rédigé pour janvier. Six points à valider ensemble en fin de fiche.
- **`PROGRESSION_Terminales_Partage`** (`partage: true`) : version à transmettre, sans le journal (bilans francs des classes) ni les séquences de rechange. C'est elle qu'on joint au mail, pas `PROGRESSION_Terminales`.
- **Corrigé** : pages blanches dans les progressions (`.saut-page` défini deux fois dans `style.css`). Catalogue : 4.3.5c ajouté à TW et CW, évaluation de CW précisée, formulations neutres.
- **À faire par l'enseignant** : envoyer le mail à la tutrice, imprimer la fiche (environ 41 exemplaires : 15 pour D1, 26 pour D2 + D3), copier les titres et descriptions Pronote.
- **Prochaine étape** : rédiger le TP 1 (D3 le 5 janvier, D2 le 8) et le cours 2 (8 janvier), après le retour de la tutrice.

## 15 décembre 2026 : interrogation Web des 2nde (18 décembre)

- `EVAL_SNT_Web` (sujets A / B) et `REVISION_SNT_Web_Essentiel` gardés sans changement de contenu ; dates passées du 11 au **vendredi 18 décembre, 9 h** (note du prof, titre et description Pronote), sorties régénérées.
- **À faire par l’enseignant** : déposer la fiche de révision sur Pronote, imprimer les sujets A et B.

## 14 décembre 2026 (nuit, PC fixe) : cahier de textes Pronote détaillé

- **Demande de l'enseignant** : le texte Pronote doit détailler le déroulé et les compétences (« tout ce que l'inspecteur aimera voir »), **en langage scolaire** : pour la séance de demain, on ne parle ni de voiture ni de jeu, seulement des notions de programmation.
- **Chaîne** (`scripts/lib/commun.mjs`) : chaque `PRONOTE_<nom>.txt` (sauf fiche de révision) contient maintenant un bloc **« Contenu détaillé (cahier de textes) »** : modalités et durée, prérequis, objectifs, déroulé (cours : phases minutées, présentation / activités avec modalité / trace écrite ; TP : missions « ### », TD : sections et nombre de questions), compétences et connaissances **avec leur libellé officiel** tiré de `referentiels/bo/*.yaml`, évaluation (grille par compétences ou « non notée, évaluation formative »). Nouveaux champs facultatifs de `pronote:` : `modalites`, `objectifs`, `deroule`, qui remplacent le texte tiré de la fiche (à écrire dès que la fiche a un thème). Charte et `CLAUDE.md` mis à jour.
- **`COURS_TermSIN_Neons_Tuning`** : titre et description Pronote réécrits sans thème (« structures conditionnelles, compteur et sorties d'un microcontrôleur »), avec modalités, objectifs et déroulé scolaires.
- **Lua au labo** : Visual Studio est installé sur les postes, mais il n'exécute pas de Lua (il faudrait `lua.exe`, donc l'administrateur). Décision : on garde l'exécution en ligne (lua.org/demo.html, éditeur maison) ; si le site est bloqué, le bonus se fait en Python sur Wokwi et le Lua est montré au tableau.
- **`editeur_lua.html`** (15 décembre) : coloration syntaxique Lua (mots-clés, `self`, fonctions de base, appels de fonctions, chaînes, nombres, commentaires), faite maison : un calque coloré derrière la zone de texte, **sans bibliothèque supplémentaire**. Seul Fengari vient toujours d'Internet. Testée dans le navigateur : couleurs et alignement du curseur, y compris en défilement vertical et horizontal. L'exécution n'a pas été retestée ici, faute d'Internet dans l'aperçu, mais elle n'a pas changé.
- **`AUTO_TermSIN_POO_NanosWorld`** : titre, description, modalités, objectifs et déroulé Pronote réécrits en langage scolaire (« initiation à la programmation orientée objet en Lua, approfondissement »). Le « Travail à faire », adressé aux élèves, garde le thème (serveur, races, nanos world). Pour un travail en autonomie non noté, l'évaluation est maintenant « retour du professeur sur le travail déposé ».

## 14 décembre 2026 (soir) : nouveau plan des Terminales après le rendez-vous avec la tutrice

- **Ce que l'enseignant a dit** : la tutrice traite les **liaisons série et les bus avec les D1** (en TP) : T3 n'est faite **par personne d'autre**, elle est abandonnée pour D2 et D3. Liste de la tutrice pour les TP des D2 : réseau (2 séances : rappels IPv4 / IPv6, modèle OSI à revoir, Cisco, Filius), site web (2 séances ; sujets : Baggio asso solidarité, asso sport, MDL, spé STI2D, soutien scolaire jeu ludique, résultats du bac, poursuite d'études, autre passion, semaine de l'orientation), 1 séance de préparation au grand oral (projet), TP de bac (2 séances, banque https://ecebac.fr/listaca.php?fil=108&mat=112&spe=0&session=2026).
- **Plan retenu (ouvert au changement)**, même calendrier pour les trois classes et l'heure commune :
  - **web**, qui ne commence vraiment **qu'en janvier** (jusqu'au 22 janvier) : TP site web des D2 le vendredi après-midi (3 séances), **pages à présenter à la journée portes ouvertes** ; D3 le mardi en TP / TD allégé (une page) ; la tutrice fait le TP site web des D1 le jeudi, dès la rentrée. **Seule exception, le vendredi 18 décembre** : premier cours web (sur table : HTML, CSS, un peu de client / serveur) pour les D1, en avance à cause du TP de la tutrice, et **le même cours à l'heure commune D2 + D3**, pour ne pas créer de décalage ;
  - **réseau** (2 semaines, 25 janvier → 5 février) : TP simulateur pour D2, TP / TD allégé D3, cours sur table D1 et heure commune ;
  - **TP de bac** (2 semaines, 8 → 19 février, juste avant les vacances d'hiver) pour D2 ;
  - puis, inchangé pour l'instant : grand oral (D2, 1 séance, semaine du 8 mars), T4 régulation, T5 ; heure commune C3 puis C4.
- **Catalogue** : nouvelles séquences TW (site web JPO), TR (réseau OSI, IPv4, IPv6), TB (TP type bac), GO (grand oral), et pour l'heure commune CW (web), CR (réseau), CB (sujet de bac) ; C2 retirée de la piste commune (le client / serveur passe dans CW). 2.4.4a (typologie des transmissions) rattaché au réseau. Les trois progressions et `PROGRESSION_Terminales` sont régénérées, sans avertissement.
- **À définir** (écrit aussi dans les progressions, en « À définir ») :
  - **D1 et D3 pendant les TP de bac des D2** (8 → 19 février) : proposition, étude d'un sujet de bac sur table (et CB pour l'heure commune) ;
  - **date de la journée portes ouvertes**, hébergement et présentation des pages (postes du labo, serveur du lycée ?), droit à l'image et validation du contenu par les associations ; les pages des D3 y vont-elles aussi ? grille commune avec la tutrice ?
  - **D2 en janvier** : les TP prennent-ils tout le vendredi après-midi (projet décalé), ou 1 h avec 2 h de projet comme prévu ?
  - **D3, mardi 15 décembre** : lancement du web, ou autre chose avant les vacances ?
  - **grand oral** (D2) : date (rien avant les vacances d'hiver) ;
  - **non couverts depuis l'abandon de T3 / C2** : liaisons série et bus pour D2 (vus en partie en novembre) et D3 ; 5.3.2a (constituants sonores, visuels, tactiles : manipulés en T2 seulement) ; 6.1b virtualisation (D2, D3) ;
  - **après les vacances d'hiver** : T4 (régulation) et C3 (objets connectés) gardés en attendant.
- **Avant les vacances (précisé le 14 au soir)** : D3 mardi 15, **fin de T2** avec la nouvelle séance **`COURS_TermSIN_Neons_Tuning`** (« les néons de la voiture », **TP guidé sans questions** depuis le 14 au soir : chaque mission donne le code, « Essaie », « Ce qui se passe », « Et si… ? », rien à écrire ; Wokwi, binôme, non notée : quatre effets avec elif, un bouton compteur, un stroboscope au hasard, une sirène rouge / bleu au buzzer ; fichiers `diagram_neons.json` et `neons.py`, circuit repris d'Écho avec un seul bouton). Premier thème (guirlande de sapin) **refusé par l'enseignant : trop enfant pour des élèves de 17 ans de Lille Sud qui jouent à GTA** ; à retenir pour la suite (thèmes : voitures, jeux vidéo, plutôt que décorations), **mais en français courant d'école** : « caisse », « bécane » refusés (« on reste à l'école »). **Bonus POO** pour 2 ou 3 élèves qui codent en Lua (Garry's Mod, nanos world) : classe `Voiture` en Python sur Wokwi, puis la même en Lua (table, métatable, `:`), testable sur lua.org/demo.html, lien avec `ply:Health()` de Garry's Mod. Rien d'inventé sur les API de nanos world et s&box (à vérifier) ; suite écrite le 14 au soir, puis **refondue à la demande de l'enseignant** : parcours **`AUTO_TermSIN_POO_NanosWorld`** (« la programmation objet en Lua », guidé, sans questions, facultatif, non noté, dans les ressources de T2 des D3). Outil maison **`editeur_lua.html`** (éditeur Lua à plusieurs fichiers, un onglet par fichier, `require` entre onglets, Fengari chargé depuis cdn.jsdelivr.net : **il faut Internet**, à vérifier au filtrage du lycée). Étape 1-2 : exemple commenté `voiture.lua` + `main_voiture.lua` (classe, constructeur, propriétés, méthodes, self, require / return). Étape 3 : exercice à partir d'un main vide (`main_partie.lua`) : classes Race, Joueur, Serveur dans trois fichiers (humain, elfe, nain, orc ; connexion, combat). Exemple et corrigé **testés dans l'éditeur** le 14. Étape 4, **travail maison facultatif** : porter les trois classes dans nanos world (`partie_nanos.lua` = Index.lua : Player Spawn → serveur:connecter, Character avec la vie de la race, SetSpeedMultiplier selon l'agilité). API tirée de docs.nanos-world.com, **rien d'exécuté dans le jeu** ; remplacement de require / print, prix Steam et option playtest / game à vérifier. Programmes relus, **pas lancés** (ni Wokwi, ni Lua) : à tester sur le poste professeur avant la séance. T2 des D3 passe « en cours » jusqu'au 15 (la séquence d'attente TX est retirée du catalogue) ; D2 vendredi 18 après-midi, **fin de ce qui a été commencé le 4** (réflexes, Écho), T2 prolongée jusqu'au 18 ; D1 et heure commune D2 + D3, le 18 : le premier cours web, identique.
- **À faire** : le premier cours web du 18 (D1 et heure commune) ; vérifier le programme d'Écho / réflexes pour la fin du TP des D2 le 18.

## 14 décembre 2026 (suite) : progression groupée des Terminales et séquences de rechange

- **Demande de l'enseignant** : un fichier unique pour les trois Terminales, et une liste de séquences de remplacement tirées du programme, pour sa rencontre avec sa tutrice le 15 décembre (si un collègue fait déjà les liaisons série avec les D1, pouvoir proposer autre chose).
- **Correction D2** : la classe était encore sur T2 (programmer un µC) ; T2 close le 4 décembre, T3 à partir de la semaine du 14 décembre (vendredi 18).
- **Nouveau `PROGRESSION_Terminales.md`** (`regroupe:`) → `output/Term_STI2D_SIN/PROGRESSION_Terminales.pdf` : frise D1 / D2 / projet D2 / D3 / heure commune, une carte par séquence avec les dates de chaque classe, couverture du BO, journaux des trois classes. Rien à y saisir ; à régénérer après toute modification d'une progression de Terminale (`npm run watch` ne le fait pas tout seul).
- **Sept séquences de rechange** dans `_catalogue_TermSIN.yaml` (`rechange: true`, codes du BO contrôlés par la chaîne) : R1 coder et compresser l'information, R2 IHM locale (OLED, buzzer, boutons), R3 machines à états (barrière de parking), R4 signal et filtrage (rythme cardiaque), R5 sans fil et MQTT (ruche connectée ; recoupe C3, plutôt pour les D1), R6 analyser un produit (station météo, sur table), R7 temps réel (interruptions). Chacune dit quelles séquences elle peut remplacer et ce que le programme perdrait à l'échange. Valeurs techniques de R5 et R6 (portée, débit, consommation, prix) à vérifier avant diffusion.
- **Chaîne** (`scripts/lib/progression.mjs`, `templates/progression.css`) : champ `regroupe:`, carte de séquence factorisée, partie « Séquences de rechange » ; charte § 8, commande `/progression` et CLAUDE.md à jour.
- **À demander** : le retour de la tutrice (quelle séquence échanger, pour quelle classe).
- **Fusion git du 14 décembre** avec les commits du 3 décembre faits sur l'autre poste (série « Python pas à pas » en 2nde, grilles de compétences, « le panneau du parking » à l'heure commune du 4) : les deux journaux sont gardés ; fin de T2 au 4 décembre (D2) et au 8 (D3), confirmée par l'enseignant le 14. En 2nde, la séance « Python pas à pas (1) » du groupe 2, prévue le 11, n'a pas eu lieu : **à reprogrammer** (le 18 à 8 h est le tour du groupe 1, listes). La suite de l'heure commune après le 4 décembre (C2 client / serveur, ou suite de la programmation) était « à décider » sur l'autre poste : la progression place C2 dès le 18, **à confirmer**.

## 14 décembre 2026 : vendredi 11 non assuré, logique combinatoire abandonnée, frise refaite

- **Ce que l’enseignant a dit** : malade le vendredi 11, il n’a pas fait cours ce jour-là ; le mardi 8 (D3) a eu lieu comme prévu. Puis : **la logique combinatoire du bac blanc sera faite par un collègue avec les trois Terminales**, elle sort de ses créneaux.
- **Progressions** : `annulations:` du 11 décembre dans les quatre (piste `commun` seulement pour D3), journal du 14.
  - **2nde** : interrogation Web au **vendredi 18 décembre, 9 h** ; S2 finit le 18, les réseaux sociaux commencent en janvier. Avertissement « S7 : il manque 2 semaines » (1 avant).
  - **Terminales** : TL et CL retirées des plannings. D3 : T2 « fait » (fin le 8), T3 dès le mardi 15. D1 : T3 dès le vendredi 18. Heure commune D2 + D3 : C2 dès le 18. D2 (correction de l’enseignant) : la classe était encore sur T2 « programmer un microcontrôleur » (réflexes, Écho) ; T2 close le 4 décembre (et non le 13 novembre), T3 commence la semaine du 14 décembre, le vendredi 18 (et non le 20 novembre).
  - **Documents de logique supprimés** à la demande de l’enseignant (mis à la corbeille Windows, jamais commités) : `COURS_TermSIN_Logique_Portes`, `CONTEXTE_TermSIN_Logique_Portes`, `AUTO_TermSIN_Logique_Decouverte`, `simulateur_portes_logiques.html`, figures `img/logique/`. TL et CL retirées du catalogue ; leurs sorties effacées par la génération complète. La note prof du lampadaire (D3, 8 décembre) ne cite plus le fichier supprimé. L’option `compact: true` de la chaîne reste.
  - Génération complète : deux fois un PDF verrouillé par Windows (erreur UNKNOWN à l’ouverture, fichier différent chaque fois), la troisième est passée ; sans génération réussie, le nettoyage de `output/` ne se fait pas.
- **Frise des progressions** (`scripts/lib/progression.mjs`, `templates/progression.css`) : une séquence est **coupée aux vacances** (une barre par bloc de semaines de cours, bord pointillé à la coupure ; titre sur le plus long morceau, identifiant seul sur les autres) ; les vacances sont des colonnes **hachurées foncées, bordées**, en-tête de semaine gris foncé, nom des vacances sur fond blanc. Vérifié en capture sur D2, D3 et 2nde.
- **À faire** : préparer les séances du 15 (D3, T3), du 18 (D1, T3 ; D2 + D3, C2 ; D2 bloc 3 h ; 2nde interrogation et TP groupe 2).
- **À demander** : comment s’est passée la séance du 8 avec les D3 ; comment rattraper les 2 semaines de S7 en 2nde.

## 7 décembre 2026 : logique combinatoire pour le bac blanc (D3 d'abord)

- **Ce que l'enseignant a dit** : un collègue l'a prévenu que le **bac blanc de janvier porte sur la logique combinatoire** (tables de vérité, Karnaugh…). Jusqu'aux vacances de Noël (19 décembre), les Terminales travaillent ce sujet et on met de côté ce qu'on faisait. Base : les documents du collègue (dossier « Logique combinatoire », présent sur `D:\` et dans `Téléchargements`, contenu identique : cours 4 pages, TD logique, « Pb logique » avec Karnaugh, château d'eau et sa correction en diapositives, fiche Karnaugh, TD distributeur et store, **évaluation de 50 min**), retravaillés. L'enseignant veut aussi une fiche pour **se remettre dans le sujet**.
- **Nouvelle séquence `TL` « Décider avec la logique combinatoire »** dans `_catalogue_TermSIN.yaml` (court : « Logique combinatoire », dossier `output/Term_STI2D_SIN/TL_Logique_combinatoire/`). Elle n'est pas nommée dans les intitulés du BO 2I2D de `referentiels/bo/` : rattachée à 2.4.1, 2.4.3a, 2.4.3c, 4.3.5a et CO4.2, CO3.1, CO5.8-SIN1 (aucun code inventé).
- **Vendredi 11 décembre, heure commune D2 + D3** (prévue d'abord pour les D3 le mardi 8, déplacée le jour même) : `COURS_TermSIN_Logique_Portes`, séquence `CL`, « le château d'eau qui décide seul », **sur table, sans ordinateur**, notée /20 avec trois visas (format qui marche) : quiz 0 ou 1, ET / OU / NON, trois situations (ascenseur, sonnette, frigo), portes et logigramme, « le lampadaire sans programme » ($L = \overline{J} \cdot P$, pont avec T2), méthode table → somme de produits, puis le château d'eau (sondes H et B, pompe S, voyant défaut D : $S = \overline{H}$, $D = H \cdot \overline{B}$), trace écrite, quiz de sortie. Défis ★ (+0,5, plafond 20) : simplifier S, la fonction majorité du jury. Trois figures dans `sources/cours/img/logique/`.
- **Fiche enseignant** `CONTEXTE_TermSIN_Logique_Portes` : remise à niveau express (portes, priorités, somme de produits, propriétés de Boole et De Morgan, **Karnaugh** avec exemples), plan de bataille, plan des deux semaines, anecdotes vraies (Boole, Shannon, Karnaugh, Apollo), blocages, et **corrigés de tous les documents du collègue**, vérifiés par programme en essayant toutes les combinaisons (dont l'évaluation : le segment B vaut toujours 1, piège de l'énoncé). Deux corrigés dépendent d'une interprétation (haut-parleurs, distributeur), c'est signalé.
- **Changement de l'enseignant, le 7 décembre au soir** : le 1er décembre, la plupart des D3 n'ont pas fini « le lampadaire pas à pas », et il veut la noter. **Mardi 8 : dernière heure pour la finir** (nouvelle entrée Pronote, note prof dans `COURS_TermSIN_Lampadaire_PasAPas`). Ceux qui ont fini font **`AUTO_TermSIN_Logique_Decouverte`**, « prendre de l'avance », non notée : découvrir ET, OU, NON, NON-ET, NON-OU, OU exclusif avec un **simulateur maison hors ligne** (`sources/autonomie/fichiers/simulateur_portes_logiques.html` : interrupteurs, lampe, table à vérifier), puis trois boîtes mystère (A = NON-OU, B = majorité, C = a·(b+c)). Simulateur testé dans le navigateur le 7 : les 9 tables justes. Le **vrai cours** (château d'eau) est le **vendredi 11 avec D2 + D3**.
- **Le 7 au soir, à la demande de l'enseignant** : la fiche en autonomie tient sur **2 pages**. Nouvelle option de la chaîne **`compact: true`** (autonomie) : pas de plan de travail, ni « À déposer sur l'ENT », ni « Besoin d'aide », ni saut de page entre les étapes (`render.mjs`, `style.css`, charte § 6 bis). Bloc « Pourquoi on fait ça » retiré, consignes ramenées à un encadré « Comment faire » de 3 lignes, illustration d'en-tête retirée.
- **Plan des deux semaines** : mar. 8 fin du lampadaire + autonomie ; ven. 11 cours château d'eau (D2 + D3, noté) ; mar. 15 Karnaugh (D3, séquence `TL`, 1 semaine) ; ven. 18 entraînement noté au format du bac blanc (D2 + D3). **Les D2 n'ont pas le mardi** : Karnaugh doit passer dans leur bloc de 3 h avant le 18, ou le sujet du 18 ne l'exige pas.
- **Progressions** : D3, T2 se termine le 8 décembre et TL commence le 15 ; heure commune, séquence `CL` du 11 au 18 décembre (catalogue), C1 close, C2 en janvier. Journaux D2 et D3 du 7 décembre.
- **Confirmé le 7 décembre** : l'heure commune D2 + D3 des 11 et 18 décembre passe **aussi à la logique combinatoire**. Nouvelle séquence `CL` « Logique combinatoire en classe commune » dans le catalogue (piste commune, 2 semaines, dès le 11) ; C1 close le 4 décembre, C2 décalée à janvier. Journaux D2 et D3 à jour. La séance du 11 est prête ; celle du 18 reste à écrire.
- **Progression D1 (7 décembre, à la demande de l'enseignant de ressortir les trois progressions)** : T2 marquée faite (fin le 4 décembre) ; séquence `TL` ajoutée pour les D1, 2 semaines dès le vendredi 11, avec un entraînement noté au format du bac blanc ; T3 glisse en janvier. Hypothèse à confirmer : les D1 font la logique le vendredi 11 et le 18 (séances à préparer, le château d'eau peut servir le 11). Les trois progressions sont régénérées.
- **À faire** : la séance Karnaugh du mardi 15 (D3) et l'entraînement noté du vendredi 18 (D2 + D3).
- **À demander à l'enseignant** : pour les D1 (vendredi 12 h) et le bloc de 3 h des D2 (Karnaugh avant le 18 ?) : même séquence, à quelles dates ? Comment s'est passée la séance du 8 ?

## 3 décembre 2026 : initiation Python avant les suggestions d'amis (2nde)

- **Ce que l'enseignant a dit** : les 2nde n'ont jamais vu de Python, il ne faut pas les lancer directement dans le code des suggestions.
- Nouveau **`TP_SNT_Python_PremiersPas`** (S3, 55 min, noté /20, Basthon), pour le groupe 1 le **4 décembre à 8 h** et le groupe 2 le 11 : les élèves **prédisent, puis vérifient**, sur des lignes données (prédiction non notée). Missions : `print` et l'erreur des guillemets, variable, liste (`len`, `append`), boucle `for` et l'`IndentationError` provoquée exprès, dictionnaire du club de hand (`club_hand_amis.py`, même boucle que la question 5 des suggestions) ; bonus `if` non noté. Schéma `img/reseaux_sociaux/python-boites.svg` (variable, liste, dictionnaire). **Code non exécuté ici** (pas de Python sur ce poste) : à tester sur Basthon au labo.
- **Évaluation par compétences** (demande de l'enseignant, le même jour) : les questions sont construites à partir des compétences, la note reflète les compétences acquises, et il faut un **tableau des compétences par élève** après correction. Fait :
  - nouveau champ **`grille:`** (compétence, `bo:`, questions, description du niveau « acquis », « maîtrisé » facultatif), validé par la chaîne (chaque question notée dans une seule compétence, code `bo:` présent dans `competences:`) ; la ligne `<!-- grille -->` de la section Barème devient le tableau des niveaux 0 / ⅓ / ⅔ / tout ;
  - nouvelle sortie **`prof/GRILLE_<nom>.xlsx`** (`scripts/lib/grille.mjs`, avec `jszip`) : une ligne par élève (36), un niveau de 0 à 3 par compétence, couleurs, note calculée (niveau / 3 × points, arrondie au demi-point), compétences acquises par élève, part de la classe qui a acquis chaque compétence, moyenne ; onglet « Critères ». Formules vérifiées avec LibreOffice sur des élèves fictifs (pas d'Excel sur ce poste) ;
  - `TP_SNT_Python_PremiersPas` refait : chaque mission = « Je découvre » (non noté) + « Je montre que je sais » (une question notée, situation nouvelle, une compétence) ; 5 compétences : variable (3), liste (4), boucle `for` (5), dictionnaire d'un réseau (4), lire une erreur et corriger (4, sur papier) ; RS.4 retiré (rayon, diamètre, centre : pas traité ici) ;
  - règle ajoutée dans `CLAUDE.md`, la charte et le gabarit de grille. Les anciens documents notés n'ont pas de `grille:` : à ajouter quand on les reprend.
- **`TP_SNT_RS_Suggestions` décalé** : groupe 1 le 18 décembre, groupe 2 le 8 janvier (Pronote, prof et fiche contexte mis à jour). Progression : ressources de S3, journal du 3 décembre.

- **Puis, « on va trop vite sur du code complexe »** : l'enseignant veut décomposer, une notion par séance, en expliquant d'abord (« on voit les variables, j'explique ; ensuite les listes, ensuite les conditions… »). Fait :
  - **`COURS_SNT_Python_Variables`** remplace le TP « Premiers pas » (supprimé) pour le **4 décembre à 8 h** (groupe 1) et le 11 (groupe 2) : séance de cours de 55 min en demi-groupe (diapos + déroulé + fiche), une seule notion, `print` et les variables ; cycle « j'explique (diapo + démonstration sur Basthon) → ils essaient → correction » ; tableau de suivi ; notée /20 par compétences (afficher 3, créer et utiliser une variable 4, modifier et suivre une variable 4 + 6, lire une erreur 3), tableur `GRILLE_` produit ; schéma `sources/cours/img/python/variable-pas-a-pas.svg` ;
  - la chaîne insère maintenant la grille aussi dans le barème d'une séance de cours (`::: prof Barème` contenant `<!-- grille -->`) : fiche prof et déroulé ;
  - série « Python pas à pas » proposée dans le journal de la progression : listes (18 décembre / 8 janvier), conditions (15 / 22 janvier), boucles (29 janvier / 5 février), puis `TP_SNT_RS_Suggestions` (date à fixer ; Pronote et fiche contexte mis à jour). **À confirmer par l'enseignant**, ainsi que l'ordre exact des notions et la place du dictionnaire. `club_hand_amis.py` et `img/reseaux_sociaux/python-boites.svg` sont gardés pour la suite.

- **Fiche élève de `COURS_SNT_Python_Variables` ramenée à 4 pages** à la demande de l'enseignant : la trace écrite reste projetée mais n'est plus imprimée (nouveau drapeau `::: retenir N min | projeter`, documenté dans la charte). Tableur `GRILLE_` : une case vide veut maintenant dire « non évaluée » (retirée du calcul, note ramenée sur le barème), vérifié sous LibreOffice ; un élève qui n'a pas réussi a 0.

- **Révision Web du 4 décembre, 9 h (`COURS_SNT_Web_Revision`)** : à la demande de l'enseignant (« les faire réfléchir sur des sujets, pas des questions balancées »), l'interrogation blanche et sa correction sont remplacées par **quatre situations à analyser** (3 à 4 min en binôme, puis discussion au tableau avec une colonne de mots clés par situation) : le concours trop beau (nom de domaine, https), la photo de l'affiche (licence CC BY-NC, soirée payante), pas les mêmes résultats (index, robots, sponsorisé), les baskets qui me suivent (cookie tiers, navigation privée). Retour sur le TP et vrai / faux gardés (environ 14 min). Fiche élève de 4 pages, texte des situations imprimé ; toujours non notée, fiche de révision papier distribuée à la fin.
- **D2 + D3, heure commune du 4 décembre (`COURS_TermSIN_Reseau_Config`) passée en évaluation par compétences** à la demande de l'enseignant : déroulé, missions et défis inchangés ; champ `grille:` à trois compétences (choisir une adresse IP valide : Q1 + Q7 ; configurer masque et passerelle : Q2 + Q4 + Q5 ; diagnostiquer une panne : Q3 + Q6, toutes `3.4.3c`), corrigés décrits en niveaux, tableur `GRILLE_COURS_TermSIN_Reseau_Config.xlsx` dans le dossier prof. Les défis ★ restent un bonus ajouté à la main sur la note du tableur. Fiche contexte : « elles valent 11 points » remplacé.
- **Heure commune D2 + D3 du 4 décembre : plus de réseau** (décision de l'enseignant, « le elif peut être compliqué »). Nouvelle séance **`COURS_TermSIN_Conditions_Parking`** (T2, « le panneau du parking : if, elif, else sans se tromper »), sur table, sans PC, cadre du 27 (seul, silence, bleu / vert), notée /20 par compétences (`grille:` : prévoir un if / elif / else, Q1 + Q4 ; corriger l'ordre des tests, Q2 + Q5 ; écrire un if / elif / else, Q3 + Q6 + Q7). Trois missions : exécuter le panneau à la main, le « bug du samedi » (test trop large en premier, deux if au lieu de elif), le tarif du parking ; défis ★ et mission expert = le crépuscule du lampadaire (là où les D3 se sont arrêtés). Fiche élève de 6 pages. `COURS_TermSIN_Reseau_Config` n'est pas faite (Pronote : « à replacer si besoin ») ; journal des progressions D2 et D3. **À décider** : la suite de l'heure commune (client / serveur, C2, ou suite de la programmation).
- **`COURS_TermSIN_Conditions_Parking` refait au format demandé par l'enseignant** (« plus de temps de présentation au tableau avec un support visuel, et de petites activités entre deux ») : six temps au tableau (accroche, if / else la barrière, elif le panneau, piège de l'ordre, piège des deux if, méthode du tarif), chacun avec un schéma SVG (`img/conditions/` : barriere-if-else, panneau-elif, ordre-tests, deux-if, bornes-tarif), suivis de cinq petites activités (Q1 à Q5, 3 à 8 min) et du quiz (Q6 à Q8) ; 26 min au tableau, 51 % d'activités ; grille réajustée (Q1 + Q2 + Q6, Q3 + Q4 + Q7, Q5 + Q8), « À retenir » projeté seulement.

- **D2, bloc de 3 h du 4 décembre** : `TP_TermSIN_Python_Memoire` (Écho) passé par compétences le 3 décembre au soir (commité le 14 après la fusion) : lire un programme avec des listes (Q1 + Q2), remplir et parcourir une liste (Q3 + Q4), programmer une vérification avec for, if et break (Q5) ; corrigés en niveaux, tableur `GRILLE_TP_TermSIN_Python_Memoire.xlsx` pour corriger les copies ; bonus +1 ajoutés à la main. Missions et fichiers inchangés.
## 2 décembre 2026 : vendredi 4 décembre réorganisé

- **Ce que l'enseignant a dit** :
  - le cours de 2nde du 4 apparaît annulé dans Pronote (l'administration doit corriger), donc la fiche de révision n'a pas pu être déposée ;
  - D1 : la « panne dans l'allée » est corrigée ;
  - D3 : le 1er décembre, ils ont fait « lampadaire pas à pas » jusqu'au crépuscule, pas la minuterie ;
  - D2 : arrêtés vers les missions 4 et 5 des réflexes le 27 ;
  - un élève D1 est beaucoup plus rapide que les autres, il lui faut des bonus non obligatoires.
- **2nde** :
  - **l'interrogation Web passe au vendredi 11 décembre**, 9 h (prof de `EVAL_SNT_Web` et Pronote de `REVISION_SNT_Web_Essentiel` mis à jour) ;
  - le 4 à 9 h, nouveau **`COURS_SNT_Web_Revision`**, non noté : rendre les TP « coulisses », diapo des 4 erreurs probables (F12 ne modifie que chez soi, code source = ce que le serveur envoie, cadenas ≠ honnête, cookies), vrai / faux projeté (6 min), méthode de réponse rédigée, **interrogation blanche** de 20 min au format exact de l'interrogation, avec d'autres exemples, correction au vert (13 min), puis fiche de révision **distribuée sur papier** ;
  - les élèves ne sont pas allés plus loin que la question 5 du TP (voir le 30 novembre) : la diapo de retour reprend les questions 1 à 5 (code source, modification « chez soi », requêtes) et présente le cadenas et les cookies comme **pas vus en TP, mais à l'interrogation** ;
  - le TP de 8 h (groupe 1) est maintenu, mais devient le 3 décembre `TP_SNT_Python_PremiersPas` (voir plus haut) ;
  - progression : S2 finit le 11, journal du 2 décembre ; avertissement « S7 : il manque 1 semaine », accepté (retard voulu).
- **D1, 12 h** : `COURS_TermSIN_Lampadaire_Minuterie`, maintenu. **Bonus ★** ajoutés en fin de fiche, non obligatoires (+0,5 chacun, plafond 20) :
  - A, un fondu par paliers (77 / 54 / 30 %) ;
  - B, une classe Python `Minuterie` (premier objet) ;
  - C, la même décision en C++ Arduino, sur papier (`millis()`).
  
  Une diapo d'1 min les annonce à la fin (trace écrite 5 → 4 min). Corrigé en bloc prof, avec des pistes pour la maison : Advent of Code, France-IOI. **Pas lancé dans Wokwi** (ni A, ni B ; C pas compilé).
- **D2, bloc de 3 h** :
  - 1re heure : fin des réflexes, avec **`jeu_reflexes_reprise_mission5.py`** (missions 2 à 4 faites, `TODO` de la mission 5), extrait mot pour mot de la solution testée le 26, pas relancé ; il s'ajoute aux fichiers et au Pronote de `TP_TermSIN_Python_Reflexes` ;
  - puis **Écho ramené à 2 h** : 5 missions notées (2 / 3 / 4 / 5 / 6 pts), score et vitesse + amélioration devenus **bonus** (+1 chacun, plafond 20), défis ★ inchangés ;
  - fiche contexte Écho réécrite (plan de bataille des 3 h, Écho humain en 10 min) ; `TODO mission 5` → `TODO bonus 1` dans `jeu_memoire.py`.
- **D2 + D3, heure commune** : `COURS_TermSIN_Reseau_Config` inchangé (sur table, présentation puis missions, défis ★). L'enseignant ne l'a pas commenté.
- **D3, mardi 8 décembre** : à préparer, en repartant du crépuscule (« pas à pas »), à la demande de l'enseignant le 2 décembre ; T2 se prolonge donc d'une semaine pour eux (le 30 novembre, T3 était prévu au 8). La minuterie reste réservée aux D1.
- **Fusion git du 3 décembre** : les commits du 30 novembre et du 1er décembre, faits sur l'autre poste, sont fusionnés avec ceux-ci (journaux remis en ordre dans les progressions, PDF régénérés).
- **Confirmé le 3 décembre** : la séance de révision du 4 reste **non notée**.
- **À demander** : le contenu du mardi 8 pour les D3.
## 1er décembre 2026 : les D3 refont « le lampadaire pas à pas »

- **Décision de l'enseignant** : les D3 avaient peu avancé le 24 novembre ; mardi 1er décembre, ils reprennent **la même fiche** (`COURS_TermSIN_Lampadaire_PasAPas`) au lieu de la minuterie. Les D3 ne font pas la minuterie ; T2 se termine pour eux le 1er décembre, T3 commence le 8 décembre.
- `COURS_TermSIN_Lampadaire_PasAPas` : nouvelle entrée Pronote « TSTI2D3 (mardi 1er décembre, suite) » et note pour le professeur. `COURS_TermSIN_Lampadaire_Minuterie` et sa fiche contexte : uniquement pour les D1 (vendredi 4 décembre).
- Progressions : journal du 30 novembre pour D3 (la minuterie est retirée de ses ressources) ; D1 ne mentionne plus « même séance que les D3 ».
- **Correction** : dans les progressions 2nde, D2 et D3, la ligne de journal du 29 novembre avait été ajoutée après le front matter, hors du journal ; elle a été remise à sa place.

## 30 novembre 2026 : barème du TP « coulisses » (2nde) refait

- **Bilan de l'enseignant** : les élèves ne sont pas allés plus loin que la question 5 de `TP_SNT_Web_Coulisses`.
- Barème refait sur les **questions 1 à 5 seulement**, 4 pt chacune (= 20), avec le détail des points dans chaque réponse. Les questions 6 à 9 (URL et cadenas, cookies, réglages, bilan) restent sur la fiche mais à 0 pt, non notées. Grille : WEB.4 8 pt, WEB.7 4 pt, WEB.6 8 pt. PDF prof régénéré.
- **À voir** : WEB.5 et WEB.9 (cadenas, cookies tiers) n'ont pas été pratiqués en TP ; ils restent à l'interrogation du 4 décembre, à revoir avec la fiche de révision.
## 29 novembre 2026 (suite) : la semaine du 1er décembre, hors interrogation de 2nde

- **Bilan de l'enseignant (27 novembre)** :
  - D2, TP « jeu des réflexes » : pas mal, on continue dans ce genre (pas besoin d'une heure de cours avant) ;
  - D1, « panne dans l'allée » : pas mal non plus ; D1 refait la même séance que D3 le mardi ;
  - D2 + D3 : certains ont fini très vite, il faut de la différenciation sans décourager les autres.
- **Mardi 1er décembre (D3) et vendredi 4 décembre, 12 h (D1)** : nouveau `COURS_TermSIN_Lampadaire_Minuterie`, « le piéton dans le noir ». Même format que « Panne » : 15 min de cours (le ticket de parking : `time.time()` et soustraction ; `sleep` bloquant), puis 30 min en trois étapes avec visas (minuterie à la main, tournoi des bugs, Wokwi). Q6 « compte à rebours » (moniteur série) pour les rapides. Noté /20. Clôt T2. Nouveau fichier `lampadaire_minuterie.py` ; circuit `circuit_lampadaire_jour_nuitv2.json` réutilisé. Nouvelle figure `img/lampadaire/minuterie.svg`. Logique testée le 29 avec Python 3 et un faux `machine` : 100 % de 205 à 216 s, 30 % à 217 s (pas lancé dans Wokwi).
- **Vendredi 4 décembre, heure commune D2 + D3** : nouveau `COURS_TermSIN_Reseau_Config`, « le parking s'agrandit » : note de fin de C1, **sur table**, cadre du 27 (seul, silence, bleu / vert). Trois missions (adresse libre, fiche de configuration, trois tickets de panne) et un quiz. **Différenciation** : un défi ★ à la fin des missions 1 à 3, plus une mission expert (troisième rue) ; +0,5 par défi, jusqu'à +2, note plafonnée à 20 ; la fiche est sur 20 sans eux.
- **Vendredi 4 décembre, D2, 3 h** : nouveau `TP_TermSIN_Python_Memoire`, « Écho », jeu de mémoire à 4 couleurs (le nom « Simon » est évité : c'est une marque). 15 min au tableau (l'« Écho humain » : liste, `append`, `for`), puis 6 missions notées /20, et des défis non notés. Fichiers `diagram_jeu_memoire.json` (4 LED 23/22/21/19, 4 boutons 13/12/14/27, buzzer 5) et `jeu_memoire.py`. Test du 29 : dans Wokwi, une manche réelle (« Bravo ! ») ; la partie complète avec Python 3 et un faux `machine` (score 5 sur une erreur à la manche 6). Le panneau du navigateur était masqué : Wokwi tournait à 3 %, test complet impossible.
- **Vendredi 4 décembre, 8 h, TP 2nde (groupe 1 ; groupe 2 le 11)** : l'enseignant refuse un TP de révision qu'un seul groupe aurait eu. Nouveau `TP_SNT_RS_Suggestions`, premier TP de S3 : « Vous connaissez peut-être… » (graphe de 8 lycéens : degré, distance, amis d'amis, puis le programme Python des suggestions sur Basthon : boucle sur les prénoms, ajout de Sam, pourquoi Lea n'est jamais proposée). Noté /20. Fichier `reseau_amis_classe.py`, figure `img/reseaux_sociaux/graphe-amis.svg`. Programme et solution testés avec Python 3 ; **Basthon pas ouvert : vérifier `console.basthon.fr` sur un poste du labo**.
- Quatre fiches contexte (présentation, plan de bataille, anecdotes vraies, blocages, solution) : `CONTEXTE_TermSIN_Lampadaire_Minuterie`, `CONTEXTE_TermSIN_Reseau_Config`, `CONTEXTE_TermSIN_Python_Memoire`, `CONTEXTE_SNT_RS_Suggestions`.
- Progressions : journal du 29 novembre dans les quatre, ressources ajoutées (catalogue pour C1).
- **À demander à l'enseignant** : comment se sont passées les séances de la semaine ; taux de rendu ; si la note de C1 du 4 décembre et celle de la minuterie suffisent avant Noël pour D1 et D3.

## 29 novembre 2026 : plus de trous dans les cadres « À retenir »

- **Décision de l'enseignant** : on garde le cadre « À retenir » sur les fiches élèves, mais **sans trous** : les élèves n'écrivent rien dedans, c'est une aide pour relire.
- **Chaîne** :
  - les `[[mot]]` s'affichent **en gras** sur la version élève, PDF et Word (`scripts/lib/markdown.mjs`, `docx.mjs`) ; ils restent surlignés sur la version prof et sur les diapos ;
  - le document réponse `REPONSES_….docx` n'a plus de section « Bilan à compléter ».
  - Tout a été régénéré, y compris les anciennes fiches.
- La charte et les commandes `/cours`, `/tp`, `/td` et `/autonomie` sont mises à jour. Dans les `::: dire`, on écrit « lire et commenter la trace écrite », jamais « la compléter ».
- **Interrogation Web des 2nde, révisée le 29 novembre** à la demande de l'enseignant : `EVAL_SNT_Web` ne demande plus aucune date ni aucun nom (Tim Berners-Lee, 1989 retirés), seulement de la compréhension sur des situations. Il est plus visuel pour l'élève qui a un PAI : tableau des licences CC donné, à lire (Q2), tableau client / serveur C ou S (Q5), tableau de réponses en Q3. Barème final (3e retouche du 29 novembre : durée retirée, moins de QCM, plus de rédaction, recto-verso de 2 pages) : Q1 QCM sur une ligne (4), Q2 licences Oui / Non + règle (3), Q3 URL rédigée (2), Q4 HTML (3), puis rédaction : Q5 requête et réponse (2, mots donnés), Q6 page fabriquée par le serveur (2), Q7 cookies tiers (2), Q8 index des moteurs (2). Moyenne visée 14 à 15. Nouveau : `{.ligne}` sous une liste QCM met les choix sur une ligne (style.css, charte). `REVISION_SNT_Web_Essentiel` : encadré « interrogation… cases à cocher » supprimé, plus de date ni de nom, tableau des licences (« à savoir lire, pas à apprendre ») et tableau client / serveur ajoutés. Puis étoffée en recto-verso plein : encadré « comment répondre aux questions rédigées », méthode de lecture du tableau des licences, étapes requête / réponse, robots / index, cookies tiers en deux étapes, exemples de réponses rédigées ; l'auto-test de fin est supprimé.

## 27 novembre 2026 : interrogation Web des 2nde (4 décembre) refaite en très simple

- **Demande de l'enseignant** : une interrogation « très simple » pour la semaine prochaine, et une fiche de révision.
- `EVAL_SNT_Web` **réécrit à la place de l'ancien sujet**, qui n'avait pas servi et reste dans l'historique git. Le nouveau sujet a les mêmes noms de fichiers dans `output/Eval/2nde/` et garde les sujets A et B, sur 30 min (45 min avec tiers-temps). Barème :
  - questions 1 et 2 : 2 × 5 cases à cocher (10 pt) ;
  - question 3 : lire un code HTML, trouver le titre et le lien (3 pt) ;
  - question 4 : nom de domaine d'une URL et page sécurisée ou non (3 pt) ;
  - question 5 : licence CC BY-NC, oui ou non, et pourquoi (2 pt) ;
  - question 6 : cookies publicitaires (2 pt).
  
  3 pages par sujet.
- Nouvelle fiche **`REVISION_SNT_Web_Essentiel`** : 7 encadrés qui correspondent aux questions de l'interrogation, avec des exemples différents, et un auto-test de 7 questions corrigé. Recto-verso. L'ancienne `REVISION_SNT_Web` (distribuée le 20) est gardée. Pronote : le nom de fichier est nouveau.
- La progression 2nde a été mise à jour (évaluation, ressources, journal du 27).
- **À faire par l'enseignant** : déposer `REVISION_SNT_Web_Essentiel.pdf` sur l'ENT et Pronote, et imprimer les sujets A et B.

## 26 novembre 2026 (après-midi) : bilan du 20 novembre et séances du 27 refaites pour les Terminales

- **Bilan de l'enseignant** :
  - 2nde : le TP « coulisses » s'est bien passé ; le cours a tout vu, mais vite, et les élèves ne sont pas prêts pour l'interrogation (4 décembre).
  - D1 : un peu de travail, mais seulement 9 fiches rendues sur 14 présents.
  - D2 + D3 : heure commune « atroce » (bavardages, chamailleries, ordre très dur à tenir) ; 14 copies avec nom, 5 sans nom, sur 23 présents.
  - D2, TP : correct, mais les élèves sont à relancer sans cesse ; 10 rendus sur 12. Ils ont du mal avec la programmation et aiment les jeux vidéo.
  - Toutes les classes : il manque le sens (« pourquoi on fait ça »). D'où, dans chaque séance, un **temps de présentation au tableau** dès les premières minutes, avec sa fiche contexte. **Objectif : des notes pour tout le monde avant Noël.**
- **Principes contre le non-rendu et le désordre** :
  - fiches **nominatives** (le nom est écrit par le professeur), posées sur les tables : c'est aussi le plan de classe ;
  - le contrat est dit en une minute ; on sort en rendant sa fiche à la porte ;
  - la meilleure des deux notes (20 ou 27) compte.
- **2nde** : l'escape game `COURS_SNT_Web_Escape` est gardé, avec un plan de bataille ajouté dans sa fiche contexte.
- **D1** : `COURS_TermSIN_Lampadaire_Panne` est réécrit en 5 min de présentation, **15 min de cours** (lire / décider / agir, variable, if / else, deux questions éclair), puis **30 min d'activité** en trois étapes : exécuter à la main, tournoi des bugs, réparer sur Wokwi (+ le crépuscule). Chaque étape a un **visa** du professeur, noté aussi sur une grille. Nouvelle fiche `CONTEXTE_TermSIN_Lampadaire_Panne`.
- **D2 + D3** : `COURS_TermSIN_Reseau_PasAPas` est réécrit en « le réseau du parking en quatre règles ».
  - Sur table, individuel, en silence : une règle montrée au tableau, puis un exercice, quatre fois (rue et numéro, direct ou routeur, passerelle, aller et retour du ping), et un quiz.
  - Réponses au bleu, correction au vert (le vert ne rapporte rien).
  - Plus de jeu des enveloppes en classe entière ni d'enquête par équipes. Nouvelle figure `img/reseau/rues-parking.svg`.
  - La fiche contexte est réécrite (plan de bataille, notation du 20 novembre : copies sans nom, non-rendus, meilleure des deux notes).
- **D2, bloc de 3 h** :
  - nouveau `COURS_TermSIN_Python_Jeu`, « Python, le moteur des jeux vidéo » : au tableau, sans PC, non noté, avec un tableau des scores par équipes (barre de vie, game over, boss mal programmé, partie au dé jouée à la main, tournoi des bugs) ;
  - puis nouveau `TP_TermSIN_Python_Reflexes`, « le jeu des réflexes », 2 h, noté /20 : LED au hasard, bouton, temps de réaction, commentaires, anti-triche, record et moyenne, amélioration personnelle. Fichiers `diagram_jeu_reflexes.json` et `jeu_reflexes.py` (noms nouveaux).
  - La **solution a été testée dans Wokwi le 26 novembre** (5 manches, commentaires, triche, record, moyenne : justes). Le programme de départ n'a pas été lancé seul, mais il n'est qu'un extrait de la solution.
  - Nouvelle fiche `CONTEXTE_TermSIN_Python_Jeu` (anecdotes vraies : Tennis for Two, Super Mario Bros. en 40 Ko, Space Invaders, niveau 256 de Pac-Man, faux départ au 100 m).
  - Séquence T2 (programmation) : `TP_TermSIN_ChambreFroide_Missions` et `COURS_TermSIN_I2C_PasAPas` sont **reportés** (leurs PDF restent prêts).
- Progressions : journal du 26 novembre dans les quatre ; ressources ajoutées (Panne pour D1, Python pour D2).
- **À demander à l'enseignant** :
  - comment se sont passées les séances du 27 ;
  - le nombre de fiches rendues ;
  - quand reprendre la chambre froide (D2) ;
  - les notes prévues d'ici Noël : TP réseau C1 le 4 décembre, interrogation Web des 2nde le 4 décembre, et pour D1 et D3 ?

## 26 novembre 2026 : 2nde du 27, l'escape game remplace « le voyage d'un clic »

- **Constat de l'enseignant** : « le voyage d'un clic » faisait redite (mêmes schémas que la synthèse du 20, jeu de rôle du clic déjà joué le 2 novembre). Remplacé, à sa demande (format choisi parmi trois), par **`COURS_SNT_Web_Escape`**, « Panique à la MDL » : escape game par équipes de 4 ou 5, sur papier, cinq énigmes qui donnent chacune un chiffre du cadenas **3 5 4 9 2** (lien d'hameçonnage, journal d'un serveur avec 200 / 404, page HTML et CSS cassée, licence d'une image, cookies tiers et résultat sponsorisé), puis un verrou final en QCM (histoire du Web, robots, navigation privée). Carnet du détective (méthode) projeté et imprimé à chaque énigme, 2 jokers par équipe, tableau des scores. Notée /20 (4 + 4 + 4 + 3 + 3 + 2), peut remplacer la note du 20. Exemples tous nouveaux et différents de l'interrogation.
- Sources renommées : `COURS_SNT_Web_PasAPas` → `COURS_SNT_Web_Escape`, `CONTEXTE_SNT_Web_PasAPas` → `CONTEXTE_SNT_Web_Escape` (fiche contexte réécrite : lancer le jeu, tenir le rythme, anecdotes à placer entre les énigmes). Nouvelles figures `img/web/escape-alerte.svg` et `escape-cadenas.svg`. Progression 2nde (ressources + journal du 26) et note de l'interrogation mises à jour.
- Facultatif pour l'enseignant : une boîte fermée par un cadenas à 5 chiffres réglé sur 3 5 4 9 2.

## 25 novembre 2026 : vendredi 27 rendu plus attractif (demande de l'enseignant ; remplace ci-dessous ce qui est prévu pour le 27)

- **2nde** : TP « coulisses » inchangé à 8 h. `COURS_SNT_Web_PasAPas` ne couvrait que 9 points sur 20 de l'interrogation : activités resserrées, quiz de sortie remplacé par un **quiz par équipes** de 13 min (histoire, licences, moteurs, cookies ; questions différentes de l'interrogation).
- **D1** : nouveau `COURS_TermSIN_Lampadaire_Panne` (enquête par équipes, rappel Python de 5 min). Le « pas à pas » reste celui des D3 (fait le 24).
- **D2 + D3** : `COURS_TermSIN_Reseau_PasAPas` réécrit en enquête (cinq indices, deux passerelles fautives).
- **D2, 3 h** : `COURS_TermSIN_I2C_PasAPas` réécrit (20 min de rappel de code comme avec les D3, appel I2C, nombres négatifs) ; ses anciens exemples donnaient les réponses des questions 2, 4a et 7 du TP. Puis `TP_TermSIN_ChambreFroide_Missions` (2 h, /20), reprise guidée des étapes 4 à 6 du TP du 20.
- **Chambre froide testée dans Wokwi le 25 novembre** : scan [104], WHO_AM_I 0x68, −18 °C, valeurs négatives et alarme à hystérésis bonnes. Sans complément à 2 : +174,8 °C (calculé), corrigé dans le TP du 20 (écrit +190).
- **Questions sans réponse** : rappel de 15-20 min aussi pour D1 ? où en étaient les D2 dans le TP le 20, et quelle note pour ce TP ? les notes du 27 remplacent-elles celles du 20 ? qu'est-ce qui a bien marché mardi avec les D3 ?

## Semaine du 23 novembre 2026 : reprendre les élèves par la main (première ébauche, à retravailler avec l'enseignant)

- **Constat de l'enseignant (20 novembre)** : les Terminales ont peu travaillé ; les 2nde étaient perdus, la synthèse est allée trop vite. Les élèves ne comprennent pas **à quoi sert** ce qu'on fait : il manque du contexte.
- **Décisions** : les Terminales **reprennent les mêmes notions plus lentement** (on n'avance pas dans la progression cette semaine) ; l'**interrogation Web des 2nde est reportée au 4 décembre** (réseaux sociaux à partir du 11 décembre). Chaque fiche de reprise est notée /20 et peut remplacer la note du 20 novembre (à confirmer par l'enseignant).
- **Principe commun des séances** : une image concrète comme fil rouge, d'abord **sans ordinateur** (jeu de rôle, exécution à la main), puis un exemple fait par le professeur, puis le même exercice seul (« je fais, on fait, vous faites ») ; sur Wokwi, geste par geste, mains levées.
- **Nouvelles séances** (`sources/cours/`) :
  - mardi 24, D3, et vendredi 27, 12 h, D1 : `COURS_TermSIN_Lampadaire_PasAPas` (être le microcontrôleur sur papier, chasse aux trois erreurs Python, Wokwi ensemble, le piéton écrit d'abord sur la fiche) ;
  - vendredi 27, heure commune D2 + D3 : `COURS_TermSIN_Reseau_PasAPas`, sur papier (la box de la maison, l'adresse postale « rue + numéro », **jeu des enveloppes** : 6 cartes machines et un élève routeur, fiche de configuration, aller et retour), nouvelle figure `img/reseau/box-maison.svg` ;
  - vendredi 27, D2, 1re heure du bloc : `COURS_TermSIN_I2C_PasAPas` (décoder une trame série, **l'appel en classe** pour l'I2C, complément à 2 avec le compteur kilométrique ; trame et octets différents du TP), puis 2 h pour finir `TP_TermSIN_I2C_Wokwi` ;
  - vendredi 27, 9 h, 2nde : `COURS_SNT_Web_PasAPas`, « le voyage d'un clic » (URL, DNS, requête et réponse HTTP **jouées par trois élèves**, être le navigateur devant un code HTML), avec `fiche_docx: true`. Le TP « coulisses » du 2e demi-groupe reste à 8 h.
- **Nouveau type `contexte`** (`sources/contexte/`, sortie `prof/<séq>_Contexte_<court>/CONTEXTE_<nom>.pdf`, ni version élève ni Pronote) : une fiche enseignant par séance, avec la phrase à dire aux élèves, comment amener la séance, le fil rouge (image), des **anecdotes vraies** (premier bug de 1947, LO d'ARPANET, épuisement des adresses IPv4, Baudot, Philips et l'I2C, Ariane 501, Gangnam Style, naissance du Web au CERN, info.cern.ch…), à quoi ça leur sert, les blocages fréquents et le plan B. Modifs : `TYPES` (`document.mjs`), `sorties` et Pronote (`build.mjs`), `TYPES_DOSSIER` et avertissement Pronote (`commun.mjs`), en-tête (`render.mjs`).
- **À vérifier avant d'en parler** : l'adresse de la box selon l'opérateur (fiche contexte réseau).
- **23 novembre, lampadaire pas à pas** : à la demande de l'enseignant, rappel Python de 6 min pour ceux qui repartent de zéro (une diapo « les grandes lignes », texte à dire minuté dans le déroulé) et « Mémo Python » d'une demi-page sur la fiche élève. Nouveau drapeau de la chaîne : `::: tableau Titre | papier` (imprimé sur la fiche, jamais projeté, possible après un slide). Durées resserrées pour rester à 55 min (allée et chaîne 2 min, activités 1 et 4 à 7 min, activité 2 à 5 min, bilan 4 min). Corrigés : activité 2 (une ligne annoncée fausse était juste) et tableau des pièges (le décalage ne se voyait pas). Le mémo montre `and`, `elif` et `else` : les trous de la question 5 s'y retrouvent.
- **24 novembre, lampadaire pas à pas** (demande de l'enseignant) : question 4 clarifiée (régler le seuil, ajouter la condition `if / else` selon $N$, tester ; tableau situation / comparaison / lampe) ; question 5 remplacée par une **variante de code**, le crépuscule (variable `N_CREPUSCULE = 2500`, `elif` à placer au bon endroit, lampe à 10 %, vérification à la main), à partir du programme du piéton fourni. Barème inchangé (6 et 4 points) ; fiche élève : 7 pages. Pas lancé dans Wokwi.
- Le circuit `circuit_lampadaire_jour_nuitv2.json` réarrangé par l'enseignant (position des fils) est reporté dans `sources/autonomie/fichiers/lampadaire_jour_nuit/` ; circuit et programme renommés `…v2` par l'enseignant, fiches mises à jour.
- **Reprise prévue le 24 au matin, sur le portable, en commençant par le lampadaire (mardi D3).** Questions posées à l'enseignant, sans réponse encore : 1) rythme : couper le piéton (activité 4) pour la prochaine fois et donner plus de temps à Wokwi ? 2) les D3 ont-ils bien un poste pour deux mardi, sinon activité 3 au tableau (le professeur tape, la classe dicte) ? 3) garder la note /20 ou faire un entraînement non noté ? 4) l'accroche « éclairage public éteint la nuit » convient-elle, ou partir d'autre chose (couloir du lycée, fait local) ?
- **À faire ensuite** : retravailler ces ébauches avec l'enseignant ; décider si la note de reprise remplace celle du 20 ; TP noté C1 du 4/12 ; séances du 4/12 pour les Terminales ; début des réseaux sociaux le 11/12.

## 20 novembre 2026 : plus de guidage pour les Terminales

- À la demande de l'enseignant (les élèves manquaient d'instructions), pas-à-pas ajoutés, projetés pendant les activités et imprimés sur la fiche (blocs `tableau … | fiche`) :
  - `COURS_TermSIN_Lampadaire_Programme` (D1) : deux diapos « Ouvrir Wokwi et charger les fichiers » et « Lancer, régler, modifier » (navigateur, adresse, onglets, Bloc-notes, Ctrl + A / C / V, ▶ / ■, moniteur série, réglage de la lumière) ; tableau « Si ça ne marche pas » (SyntaxError, IndentationError, simulation non lancée…) ; « Tester le piéton » pas à pas. Activité 3 : 12 → 11 min.
  - `COURS_TermSIN_Reseau_Routeur` (D2 + D3, sur papier) : méthodes « réseau d'une adresse /24 », « passerelle d'une machine » (exemple résolu), « prévoir un ping en trois questions », et « lire le message du simulateur » (messages exacts de `reseau_routeur.html`).

## 19 novembre 2026 : diapos projetables sur n'importe quel ordinateur

- Le HTML de projection des diapos (`slides/<nom>.html`, avec le minuteur T et le plein écran F) est maintenant **autonome** : styles recopiés dans la page, images et polices des formules intégrées, plus aucun lien vers le poste qui l'a généré (`scripts/lib/autonome.mjs`). Il s'ouvre depuis une clé USB ou l'ENT, sur le PC de la salle. Taille : 50 Ko environ, 450 Ko avec des formules. Testé hors du projet. Le PDF `SLIDES_<nom>.pdf` reste la solution de secours.

## 19 novembre 2026 : versions élèves sans les infos du professeur

- **Décision de l'enseignant** : le barème, les points et les durées sont pour le professeur. La chaîne les retire désormais de **toutes** les versions élèves (`sansInfosProf` dans `scripts/lib/render.mjs` ; durée des activités de séance masquée par `style.css`). La case « / 20 » reste. Le champ `points_masques` devient inutile. Règle ajoutée à la charte ; tout a été régénéré.
- `TP_TermSIN_I2C_Wokwi`, question 4 : la figure de la trame I2C donnait déjà la réponse. La question demande maintenant de construire le premier octet d'une **lecture** à l'adresse `0x49` (`0x93`).
- **Portable** : Edge ne se lance plus en mode sans fenêtre (Edge en cours de mise à jour). **Google Chrome installé le 19 novembre** : la chaîne l'utilise en priorité.

## Vendredi 20 novembre 2026 : retour en présentiel, plan de rattrapage (préparé le 18 novembre)

- **Décisions de l'enseignant** : coller au programme et rattraper le retard ; **tous les TP et toutes les activités sont notés**. Les progressions sont resserrées (journal du 18 novembre dans chaque progression).
- **Chaîne** : une séance de cours peut maintenant être notée : `bareme: 20` dans le front matter, des points sur toutes les questions, barème dans un bloc `::: prof Barème` (il s'imprime dans le déroulé et à la fin de la fiche d'activités prof). Modifications dans `scripts/lib/document.mjs` (`estNote`) et `scripts/lib/seance.mjs` ; règle ajoutée à la charte.
- **2nde** : le Web se termine le 27 novembre, les réseaux sociaux commencent le 4 décembre.
  - 20/11, 8 h, 1er demi-groupe : `TP_SNT_Web_Coulisses` (outils de développement : code source, HTML / CSS modifiés en direct, requêtes HTTP, URL et certificat, cookies), noté /20. **Vérifier que F12 n'est pas bloqué sur les postes du labo.** Le 2e groupe le fait le 27/11 à 8 h, avant l'interro.
  - 20/11, 9 h, classe entière : `COURS_SNT_Web_Synthese` (tout le thème WEB.1 à WEB.9, cookies et licences compris), fiche notée /20 ; distribuer `REVISION_SNT_Web` (`output/Eval/2nde/`).
    - Le 19 novembre, à la demande de l'enseignant : plus aucune question à l'écran. Chaque partie commence par des diapos de présentation avec un schéma en couleurs (frise des dates, licences CC, anatomie d'une balise HTML, règle CSS, URL, dialogue HTTP, client / serveur, moteur, cookies, navigation privée : `sources/cours/img/web/`), et un bloc `::: dire` « À dire / Peut ajouter » par diapo dans le déroulé. Pendant chaque activité, la diapo affiche seulement un résumé utile (nouveau bloc `::: tableau Titre | fiche` de la chaîne, recopié sur la fiche élève avec `fiche`). Activités 3 et 4 raccourcies d'1 min pour la présentation. Fiche élève aussi en Word éditable (`ELEVE_COURS_SNT_Web_Synthese.docx`, nouveau champ `fiche_docx: true`, module `genererFicheDocx` de `scripts/lib/docx.mjs`). Activité 3 : seconde diapo au tableau, code HTML à gauche et rendu dans le navigateur à droite (`img/web/rendu-judo.svg`) ; une activité peut maintenant avoir plusieurs blocs `tableau`, une diapo chacun, avec un minuteur partagé.
  - 27/11, 9 h : `EVAL_SNT_Web`, sujets A / B, 30 min (45 min pour les PAI), dans `output/Eval/2nde/`.
- **Terminales** :
  - D1, 20/11, 12 h : `COURS_TermSIN_Lampadaire_Programme` (jour / nuit puis piéton, if / elif / else sur Wokwi), fiche notée /20, seul ou à deux selon les présents. Fichiers Wokwi : ceux de la fiche D3 du 10/11 (`T2_Distanciel_Lampadaire-programme-jour-nuit/`). T2 se termine le 4/12 pour D1 et D3, puis T3.
  - Heure commune D2 + D3, 20/11 : `COURS_TermSIN_Reseau_Routeur` (simulateur `reseau_routeur.html`), fiche notée /20. Le 20 novembre, à la demande de l'enseignant : **pas de PC pour les élèves**, tout sur la fiche papier. Le professeur manipule le simulateur projeté ; avant chaque ping, les élèves écrivent leur prévision, puis le résultat. Poste de l'accueil fixé à `10.0.0.25` ; cases « validé à l'écran » remplacées par le tableau des passerelles (Q7) et le résultat attendu après correction (Q8). Barème inchangé. C1 se termine le 4/12 (TP noté de configuration d'un réseau **à préparer**), C2 commence le 11/12.
  - D2, 20/11, 3 h : `TP_TermSIN_I2C_Wokwi` (T3 : typologie, trame UART à décoder, trame I2C, MPU6050 sur Wokwi : scan, WHO_AM_I, complément à 2, alarme à hystérésis), noté /20. Il remplace le TP TMP102, qui supposait du matériel. **Circuit et corrigé pas lancés dans Wokwi : à tester une fois** (broches du MPU6050, réglage de la température, valeurs négatives).
- À préparer ensuite : séances du 27/11 pour les Terminales, TP noté C1 du 4/12, début des réseaux sociaux (2nde) le 4/12.

## Vendredi 13 novembre 2026 : tout est noté, à distance (préparé le 12 novembre)

- **Décision de l'enseignant** : toujours en distanciel, il faut des notes. Les 5 créneaux du vendredi sont notés /20, avec un barème dans chaque version prof. Les fiches non notées prévues pour ce jour (cookies, lampadaire programme pour D1, routeur et passerelle) sont **reportées**.
- **Principe contre la copie** : les valeurs dépendent du **jour de naissance J** de l'élève (à vérifier dans Pronote), et la version prof contient un tableau des réponses attendues pour J = 1 à 31. Les parties personnelles (recherche choisie, amélioration du programme) sont notées sur grille.
  - 2nde, TP du 2e demi-groupe (8 h) : `AUTO_SNT_Web_MoteursRecherche_Note`, avec des exemples différents de la fiche du 6 novembre (nouvelle figure `img/web/liens-pages-note.svg`) et sans réponses en fin de fiche ; 11 points sur l'enquête personnelle.
  - 2nde, classe entière (9 h) : `AUTO_SNT_Internet_Distance`, dans `output/Eval/2nde/`. Le 12 novembre, à la demande de l'enseignant : points et barème masqués dans la version élève (nouveau champ `points_masques: true`), étape 5 et question 7 retirées (le point passe à la justification de la question 4 c), lignes pour écrire sur le sujet imprimé, IA interdite, une heure au plus, copies à rendre dans l'application **Casier** de l'ENT (document réponse, sujet imprimé en photo, ou copie en photo).
  - D1 (12 h) et heure commune D2 + D3 (13 h) : `AUTO_TermSIN_CAN_CNA_Distance`, dans `output/Eval/Terminale/`. Les sujets A et B sur table restent pour le retour. Le 12 novembre, comme pour les 2nde : points et barème masqués pour les élèves, étape 4 et question 7 retirées (le point passe à la question 4), lignes pour écrire, IA interdite, une heure au plus, rendu dans le **Casier** ; questions 2 à 6 reformulées. Tableaux de correction A et B recalculés pour J = 1 à 31 : justes.
  - D2, 3 h : `AUTO_TermSIN_Lampadaire_Pieton` (suite notée du TP du 6 novembre : état PRÉSENCE, temporisation non bloquante, protocole de test, amélioration personnelle, bilan énergétique), avec `lampadaire_pieton.py`. **Pas relancé dans Wokwi** : à tester une fois. Pronote : rattacher `diagram_lampadaire.json`, déjà déposé le 6 novembre. Le 12 novembre : notation pas décidée, donc la version élève ne parle plus de note (ni titre « TP noté », ni points, ni barème, ni case « / 20 », nouveau champ `note_masquee: true`) ; la grille reste dans la version prof. Dossier de sortie renommé `T2_Distanciel_Lampadaire-pieton/`.
- Portable : Node.js LTS installé le 12 novembre (`C:\Program Files\nodejs`, à ajouter au PATH d'un terminal déjà ouvert) ; Chrome absent, la chaîne utilise Edge, ce qui marche.
- À faire après le 13 : relever les taux de rendu ; décider si la note du TP de 2nde compte comme celle du TP « première page web » du 1er groupe (9 octobre).

## Semaine du 9 novembre 2026 : distanciel jusqu'à nouvel ordre

- **Constat** : très peu de travail rendu les 3 et 6 novembre. Les fiches de cette semaine sont donc **très guidées** : chaque notion suit le même plan (méthode, exemple résolu, exercice aux mêmes étapes) et les réponses sont en fin de fiche pour que l'élève se corrige.
- **Décision du 9 novembre** : on ne prend plus de temps de cours sur le CAN et le CNA ; il faut avancer. `AUTO_TermSIN_CAN_CNA_Guide` (avec `entrainement_can_cna.html`, testé dans Chrome) reste une révision **facultative** sur l'ENT.
- **Mardi 10 novembre, D3** : `AUTO_TermSIN_Lampadaire_Programme` (T2, premier programme du lampadaire sur Wokwi, très guidé : if / elif / else). **Solution pas relancée dans Wokwi** (simulateur trop lent le 9 novembre) : la tester une fois.
- **Vendredi 13 novembre, présentiel ou distanciel (pas encore connu)** :
  - en présentiel : les évaluations prévues (Internet pour les 2nde, CAN et CNA pour D1 et pour l'heure commune D2 + D3) ; pour le TP de 2nde et le bloc de 3 h des D2, les mêmes fiches qu'à distance, faites en classe ;
  - à distance : 2nde TP (2e demi-groupe) `AUTO_SNT_Web_MoteursRecherche` ; 2nde classe entière `AUTO_SNT_Web_Cookies` (WEB.9, cookies et confidentialité ; `AUTO_SNT_Internet_Guide` reste en révision facultative) ; D1 `AUTO_TermSIN_Lampadaire_Programme` ; heure commune `AUTO_TermSIN_Reseau_Routeur` avec le nouveau simulateur `reseau_routeur.html` (routeur et passerelle, testé dans Chrome) ; D2 3 h : suite de `AUTO_TermSIN_Lampadaire_Wokwi`. Les évaluations sont alors reportées au retour.
- **Pronote** : un fichier déjà déposé (même nom) ne peut pas être renvoyé. Pour une fiche réutilisée (moteurs de recherche, lampadaire Wokwi), rattacher le document déjà présent dans Pronote.
- En attente : confirmer l'alternance des demi-groupes de TP en 2nde (supposée : une semaine sur deux, le 2e groupe le 13 novembre).

## État au 2 novembre 2026 (rentrée de la Toussaint)

### Semaine du 2 novembre : retour en présentiel
- **Constat** : environ 3 élèves sur 4 n'ont rien rendu du travail à distance. Les tensions continuent et beaucoup d'élèves sont absents, mais il faut faire cours en présentiel au maximum. Chaque fiche d'activités est donc autosuffisante, pour être déposée sur l'ENT à l'intention des absents.
- **PC fixe reformaté** et réinstallé le 2 novembre : Node 24, Git, Chrome, `npm install`. Sur ce poste, `npm` marche directement (politique d'exécution RemoteSigned). Reste à faire une fois : `git push` pour se connecter à GitHub.
- **2nde** :
  - `COURS_SNT_Web_Reprise` (classe entière) : révision express d'Internet, reprise de la découverte du Web (Internet ≠ Web, repères, URL), puis client / serveur et requête HTTP, avec un jeu de rôle « le clic au ralenti » ;
  - `TP_SNT_Web_PagePerso` : le TP « page web » refait au lycée en demi-groupe, noté sur grille (note de travail) ; ceux qui l'avaient rendu passent à « Pour aller plus loin ».
- **D1 (vendredi 12 h) et D3 (mardi)** : `COURS_TermSIN_Lampadaire_Etats`, une même séance pour les deux classes. Elle ouvre T2 (lampadaire autonome) par une reprise du CAN (seuil jour / nuit), puis le diagramme d'états.
- **Heure commune D2 + D3** : `COURS_TermSIN_Reseau_Parking`, qui ouvre C1 : switch / routeur, adresses MAC et IP, masque /24, puis Filius et ping (**vérifier que Filius est installé au labo**).
- **D2, bloc de 3 h** : `TP_TermSIN_Lampadaire_Wokwi` (MicroPython, capteur de lumière + PIR, hystérésis, machine à états, temporisation non bloquante). Non noté. **À tester une fois sur Wokwi** : les codes N du corrigé sont calculés d'après la documentation du module, pas mesurés.
- **Évaluations de la semaine du 9 novembre** : interro Internet (2nde, sujets A/B, vendredi 13 novembre) ; interro CAN le **vendredi 13 novembre** (sujet A pour D1 à 12 h, sujet B pour l'heure commune D2 + D3 à 13 h). Le **TD noté CO₂ des D3 est abandonné** comme note.
- **Mise en forme revue le 2 novembre** (à la demande de l'enseignant, qui trouvait que les documents « faisaient IA ») : style sobre de fiche classique pour tous les documents (Calibri, texte noir, cadres fins, sans fonds pastel, barres colorées, badges ni émojis), diapos sur fond blanc. Une question ne se sépare plus de sa zone de réponse ou de son corrigé en bas de page, et l'en-tête d'une activité reste avec sa première question. Sur les diapos, les questions non projetées sont rappelées sous la consigne de l'activité.
- Pour vérifier la mise en page, ne pas se fier aux contrôles de la chaîne seuls : regarder les PDF page par page. Dans un SVG, écrire `&lt;` et `&gt;` dans les textes (un `<` brut rend l'image invisible), et ne pas mettre de formule LaTeX dans un trou `[[…]]` (elle n'est pas mise en forme).
- **Vendredi 6 novembre : encore en distanciel (blocus)**, annoncé la veille. Documents utilisés : 2nde TP `AUTO_SNT_Web_MoteursRecherche` (les deux groupes ont déjà fait « Ma première page web » avant les vacances) ; 2nde classe entière `AUTO_SNT_Web_ClicPage` ; D1 `AUTO_TermSIN_Lampadaire_Etats` ; heure commune `AUTO_TermSIN_Reseau_Parking` (simulateur `reseau_parking.html`, Filius n'étant pas installable à distance) ; D2 `AUTO_TermSIN_Lampadaire_Wokwi`, testé sur Wokwi le 5 novembre. Les versions en classe (`COURS_…`, `TP_…`) restent disponibles pour le retour. **Si le blocus continue, les évaluations du vendredi 13 ne pourront pas se faire sur table : à décider.**
- **Évaluations (préparées le 5 novembre)**, dans `output/Eval/2nde/` et `output/Eval/Terminale/` : sujets A/B élève et prof, plus une fiche de révision recto-verso à distribuer le vendredi 6 novembre. Internet : 30 min. CAN / CNA : 40 min, avec une question sur le CNA ajoutée à la demande de l'enseignant (le CNA n'est pas dans le programme enregistré ni dans les documents du projet : à neutraliser si une classe ne l'a pas vu). **Terminales : vendredi 13 novembre, confirmé par l'enseignant.** **2nde : vendredi 13 novembre également, confirmé par l'enseignant.**
- Les zones de réponse sont maintenant de vraies lignes (plus de dégradé CSS), et chaque question est enveloppée avec sa réponse dans un bloc insécable.
- Progressions : T1 et C0 closes au 16 octobre ; T2 en cours depuis le 3 novembre (D3) ou le 6 novembre (D1, D2) ; C1 en cours depuis le 6 novembre.

## État au 14 octobre 2026

### Fait
- Chaîne de production (Node + CSS + KaTeX → PDF via Chrome) : TP, TD, évaluations à sujets A/B, cours en séance rythmée (diapos + déroulé + fiche élève), progressions annuelles.
- Progressions 2026-2027 : 2nde Rapinoe, TSTI2D1, TSTI2D2, TSTI2D3 (`sources/progression/`), calées sur le calendrier zone B et les programmes officiels (`referentiels/bo/`).
- **Sorties rangées par séquence** : `output/<classe>/<séquence>/` (ex. `2nde_SNT/S2_Le_Web/`), d'après le champ `sequence:` du front matter.
- **Un dossier par document** dans `eleve/`, `prof/` et `slides/` : `<séquence>_<Type>_<nom court>` (champ `court:`), par exemple `T1_Distanciel_Voyant-Aerez-CO2/`, avec tout ce qu'il faut déposer sur l'ENT.
- **Fichier Pronote** : `prof/<dossier>/PRONOTE_<nom>.txt` (titre + description courte de séance), tiré du champ `pronote:`. Il est rempli pour les 10 documents existants. Sans ce champ, le texte est construit automatiquement et un avertissement s'affiche.
- **Nouveau type `autonomie`** (distanciel, commande `/autonomie`) : plan de travail à cocher, dépôt ENT, aide ; fichiers joints (`fichiers:`).
- **2nde, Web en distanciel (vendredi 9 octobre)** : `AUTO_SNT_Web_Decouverte` (classe entière, non noté, rendu obligatoire) et `AUTO_SNT_Web_PremierePage` (TP noté /20, demi-groupe, avec `editeur_web.html`, éditeur HTML/CSS sans compte). L'autre demi-groupe fera le TP à sa prochaine séance de TP.
- **Terminales en distanciel (vendredi 9 octobre)** : `AUTO_TermSIN_CAN_PasAPas` (remédiation CAN, non notée, pour D1 et pour l'heure commune D2 + D3, avec `simulateur_can.html`) ; `AUTO_TermSIN_TMP36_Tinkercad` (TP noté /20 pour D2, individuel, captures d'écran, `station_temperature.ino`). Le TP TMP36 a quitté `sources/tp/` pour `sources/autonomie/`.
- **Wokwi testé le 12/10** : en Arduino (C++), la compilation gratuite fait la queue plus de 70 s à chaque lancement, c'est trop long. **En MicroPython sur ESP32** (`wokwi.com/projects/new/micropython-esp32`), la simulation démarre en 5 s environ, sans compte : c'est le choix par défaut pour le distanciel. On colle `diagram.json` et `main.py` dans les onglets. Sans compte, le travail n'est pas enregistré.
- **Vendredi 16 octobre (distanciel, dernier jour avant la Toussaint, tout non noté, rendu obligatoire)** :
  - 2nde : l'heure en classe entière est annulée ; le 2e groupe de TP fait `AUTO_SNT_Web_PremierePage` ;
  - TSTI2D1 (12 h) : `AUTO_TermSIN_CO2_Wokwi`, le même TP que les D3 le 13/10 ;
  - heure commune D2 + D3 (13 h) : `AUTO_TermSIN_CAN_Entrainement`, avec `entrainement_can.html`, un outil autocorrigé dont les valeurs sont tirées au hasard ;
  - TSTI2D2 (3 h) : `AUTO_TermSIN_Cuve_Lissage` (moyenne glissante, compromis stabilité / temps de réaction, hystérésis), testé sur Wokwi.
- `PRONOTE_<nom>.txt` contient aussi, pour les travaux en autonomie, un « Travail à faire » prêt à coller, tiré de la fiche.
- **Attention sur le portable** : PowerShell 5.1 lit les fichiers en ANSI. Pour modifier une source, passer par Node ou par l'outil d'édition, jamais par `Get-Content` / `Set-Content`.
- Les documents réponse .docx convertissent les formules LaTeX en texte et les tableaux Markdown en vrais tableaux Word.
- Évaluations avant la Toussaint :
  - 2nde : interro Internet (sujets A/B), **à la première heure en présentiel** (reportée à cause du blocus) ;
  - D3 : TP « Voyant Aérez ! » sur Wokwi, mardi 13 octobre (`AUTO_TermSIN_CO2_Wokwi`, **non noté**, rendu obligatoire, étape de calcul très guidée) ; le **TD noté CO₂ est reporté au retour en présentiel** ;
  - D1 : interro CAN, sujet A, **au retour en présentiel** (prévue le vendredi 16 octobre) ;
  - D2 + D3 : interro CAN, sujet B, heure commune, **au retour en présentiel** ;
  - D2 : TP noté Tinkercad TMP36, vendredi après-midi.

### Décisions
- **Cours jamais descendants** : séances rythmées, au moins 40 % du temps en activités (vérifié par la chaîne).
- **Terminales** : mêmes séquences T pour D1, D2 et D3 sur les mêmes semaines, profondeur variable selon l'horaire (D1 1 h, D3 2 h, D2 4 h). L'heure commune D2 + D3 a son propre fil (réseaux, client/serveur, IoT). Projet de D2 : 2 h par semaine de janvier à mai.
- **Matériel** : tout en simulation pour l'instant (Wokwi, Tinkercad, Filius, Packet Tracer). **Capytale indisponible** (académie de Lille, Nord) : outils sans compte uniquement.
- **Distanciel = tout sur PC** : pas d'impression. Document réponse .docx généré, ou photos du cahier au choix de l'élève, avec des conditions de rendu écrites dans la fiche. Une étape par page.
- **Distanciel** : on ne note à distance que des productions personnelles (grille, coefficient réduit) ; les connaissances s'évaluent sur table au retour.
- **Évaluation** : échelle à 4 niveaux (Non acquis / En cours / Acquis / Maîtrisé). Les sigles TI/TS/WA/NA ont été abandonnés.
- **Convention CAN** : q = PE / 2ⁿ (les deux conventions acceptées à la correction).

### En attente (à demander ou à confirmer)
- Bilan de la semaine du 2 novembre : comment se sont passées les séances, qui était absent, et faut-il décaler les interros du 9 au 13 novembre ?
- 2nde : quel demi-groupe a TP le vendredi 6 novembre.
- Les D1 : que faire du TP « Voyant Aérez ! » donné à distance (le reprendre en classe ou l'abandonner) ?
- Tinkercad : vérifier que les circuits des D2 sont visibles depuis l'espace classe (sinon, demander le lien de partage). D1 et D3 n'ont pas d'accès Tinkercad : en créer un si on veut leur faire faire des TP en simulation (Wokwi est une alternative sans compte).
- QCM Pronote : l'enseignant ne le maîtrise pas encore. Proposer un guide pas à pas, ou des QCM prêts à saisir.
- Dates des séances perdues pendant le blocus de début octobre, à saisir en `annulations:` dans les progressions.
- Jours des créneaux de la 2nde Rapinoe (classe entière et TP) et date de fin des cours (supposée : 4 juin).
- Avec l'équipe : partage du programme SIN (qui traite les réseaux pour D1 ?), dates des revues de projet et du bac blanc.
- À vérifier : pont de l'Ascension du 7 mai 2027 ; codes N du TP TMP36 dans Tinkercad (±1).
- Le TP I2C (TMP102) suppose du matériel réel : à adapter en simulation. Sa question 12 utilise Shannon, qui dépasse le programme.
- Référentiel de 1ère STI2D pas encore vérifié sur le BO.
