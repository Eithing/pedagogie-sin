---
titre: "Créer un site web pour la journée portes ouvertes"
niveau: Term STI2D SIN
sequence: TW
court: Site web JPO
type: sequence
competences: [CO3.2, CO4.1, CO4.2, CO4.3, CO5.1, 2.4.4c, 3.4.3d, 4.3.5b, 4.3.5c]
illustration: ../cours/img/web-jpo/couverture.svg
accroche: "Trois classes de Terminale, quatre semaines, du 18 décembre au 22 janvier. Toutes les séances sont prêtes."
---

::: problematique
Comment présenter une association ou une filière du lycée sur une page web que les visiteurs de la journée portes ouvertes auront envie de lire ?
:::

## 1. Vue d'ensemble

| | |
| :--- | :--- |
| **Classes** | TSTI2D1, TSTI2D2, TSTI2D3 |
| **Période** | Vendredi 18 décembre, puis du 4 au 22 janvier |
| **Thème** | Faire connaître le lycée |
| **Production attendue** | D2 : un site de trois pages par groupe, sur un sujet du lycée, pour la journée portes ouvertes ; D3 : un petit site personnel de deux pages ; D1 : selon le TP du jeudi |
| **Avant** | Programmation d'un microcontrôleur (variables, conditions, mise au point) ; pour D2 et D3, premières notions de réseau local |
| **Après** | Réseau : modèle OSI, IPv4, IPv6 (à partir du 25 janvier) |
| **Prérequis** | Thème « Web » de SNT en 2nde |

**Pourquoi maintenant.** Le site web donne un but concret aux notions de client / serveur et de protocole HTTP. Les élèves manipulent d'abord ce qu'ils voient (la page), puis la séquence réseau explique comment les données voyagent.

**Sujets proposés aux élèves** : Baggio asso solidarité, association sportive, MDL, spécialité STI2D, soutien scolaire (jeu ludique), résultats du bac, poursuite d'études, semaine de l'orientation, ou une autre passion.

## 2. Objectifs

À la fin de la séquence, l'élève sait :

- décrire le dialogue entre un navigateur et un serveur web, et lire une requête et une réponse HTTP ;
- écrire une page HTML structurée et valide, et la mettre en forme avec une feuille CSS ;
- relire, tester et corriger une page (balises, liens, images) ;
- organiser les fichiers d'un site et commenter son code ;
- travailler à plusieurs sur un même site et présenter ses choix à l'oral.

| Programme | Intitulé officiel | Où c'est travaillé |
| :---: | :--- | :--- |
| 2.4.4c | Architecture Client/Serveur. | Cours 1 et 4 |
| 3.4.3d | Communication au sein d'un réseau : trames TCP/IP, UDP ; sockets ; protocoles FTP, http. | Cours 1 et 4 (partie http ; TCP/IP dans la séquence réseau) |
| 4.3.5b | Codage dans un langage spécifique. Règles d'écriture (organisation du code, commentaires, documentation, etc.). | Cours 1 à 3, tous les TP |
| 4.3.5c | Mise au point. | Tous les cours, tous les TP |
| CO3.2 | Identifier et caractériser l'agencement matériel et/ou logiciel d'un produit. | Cours 1 et 2, TP 2 des D3 |
| CO4.1 | Décrire une idée, un principe, une solution, un projet en utilisant des outils de représentation adaptés. | Cours 3, TP 1 (plan et maquette) |
| CO4.2 | Décrire le fonctionnement et/ou l'exploitation d'un produit en utilisant l'outil de description le plus pertinent. | Cours 1 et 4 |
| CO4.3 | Présenter de manière argumentée des démarches, des résultats, y compris dans une langue étrangère. | TP 3, journée portes ouvertes |
| CO5.1 | S'impliquer dans une démarche de projet menée en groupe. | TP 1 à 3 des D2 |

## 3. Organisation entre les classes

Le **cours** est le même pour les trois classes, à quelques heures d'écart. Seul le **TP** change selon l'horaire de chaque classe.

| Semaine | Cours (vendredi, 1 h) : D1 à 12 h, puis D2 + D3 à 13 h | TP des D3 (mardi, 1 h) | TP des D2 (vendredi après-midi, 3 h) | TP des D1 (jeudi, avec la tutrice) |
| :--- | :--- | :--- | :--- | :--- |
| **14 déc.** | **Cours 1**, le 18 : HTML, CSS, client / serveur | — | Fin de la séquence précédente, puis **TP d'ouverture**, le 18 : rendre une page interactive (JavaScript) | — |
| **4 janv.** | **Cours 2**, le 8 : structurer et réparer un site (sur poste) | **TP 1**, le 5 : écrire une page | **TP 1**, le 8 : concevoir, écrire les pages | À partir de la rentrée |
| **11 janv.** | **Cours 3**, le 15 : mettre en forme (sur poste) | **TP 2**, le 12 : relier deux pages | **TP 2**, le 15 : mettre en forme | selon son plan |
| **18 janv.** | **Cours 4**, le 22 : HTTP et bilan écrit (sur table) | **TP 3**, le 19 : mettre en forme, présenter | **TP 3**, le 22 : animer, tester, présenter | selon son plan |

## 4. Contenu des séances

### Cours (1 h, trois classes)

Chaque cours s'ouvre par une **phase d'activation** : un support court (vidéo ou site réel), deux questions posées avant, puis une mise en commun à l'oral. Les cours 2 et 3 se passent **sur poste, à deux**, avec un éditeur de site qui fonctionne sans Internet.

| Séance | Activation | Contenu | Activités des élèves | Trace |
| :--- | :--- | :--- | :--- | :--- |
| **1. Écrire une première page** *(prête)* | [« Le web, site internet ou site web ? »](https://www.youtube.com/watch?v=GqD6AiaRo3U&t=83s) (Inria, MOOC SNT), extrait sur le client, le serveur, HTML et CSS | Requête et réponse HTTP, codes 200 et 404 ; balises, `head` et `body` ; règle CSS | Remettre un dialogue dans l'ordre, lire une page, corriger trois erreurs, écrire une page à partir d'une maquette | Fiche notée /20 par compétences |
| **2. Structurer un site** *(prête)* | Trois pages d'un vrai site : qu'est-ce qui ne change jamais ? | Balises de structure (`header`, `nav`, `main`, `footer`), dossier du site, noms de fichiers, liens entre pages | Placer des éléments dans les zones, réparer quatre pannes avec le journal du serveur, ajouter une page | Fiche ; site réparé |
| **3. Mettre en forme** *(prête)* | [csszengarden.com](https://csszengarden.com) : un seul contenu, plusieurs feuilles de style | Sélecteurs de balise et de classe, marges et bordures, lisibilité et contraste | Prévoir l'effet d'une feuille CSS, transformer une liste en cartes, reproduire une maquette | Fiche ; page mise en forme |
| **4. Que se passe-t-il derrière ?** *(prête)* | Onglet Réseau du navigateur (F12) : combien de demandes pour une page ? | Lecture d'une requête et d'une réponse HTTP, page statique ou dynamique, HTTPS | Lire un journal de serveur, reconnaître une page dynamique, puis bilan individuel | **Bilan écrit**, par compétences |

### TP (D2 en groupes de trois ; D3 seuls ou à deux)

**Les D3 pratiquent le mardi ce qu'ils ont vu le vendredi précédent**, sur un site personnel, sans notion nouvelle : ils n'ont qu'une heure et décrochent quand plusieurs notions arrivent ensemble. **Les D2** prolongent l'après-midi même le cours de 13 h, pendant trois heures : la première en petite salle, à deux par poste (rappel court et préparation), les deux suivantes au laboratoire, un poste par élève.

| Séance | D2 : un site par groupe | D3 : un site personnel |
| :--- | :--- | :--- |
| **1. Concevoir** | **1 h** : regarder deux sites, choisir le sujet, dessiner le plan et la maquette. **2 h** : écrire une page chacun, la vérifier, réunir les trois | Choisir le sujet, organiser ses idées, écrire le contenu en HTML |
| **2. Construire** | **1 h** : réparer cinq pannes de style, choisir la charte. **2 h** : feuille de style commune, image et auteur, relecture croisée | Ranger la page en quatre zones, ajouter une deuxième page, comprendre une erreur 404 |
| **3. Vérifier et présenter** | **1 h** : programmer un bouton en JavaScript. **2 h** : tester le site d'un autre groupe, corriger, ajouter le bouton, présenter en 3 min | Écrire le style des deux pages, contrôler la lisibilité, présenter en 1 min |

## 5. Évaluation

Depuis janvier, les fiches élèves **n'annoncent pas de note** : l'enseignant observe les compétences avec la grille de chaque séance, puis décide de noter ou non. Une question non traitée ne compte pas.

| Quand | Quoi | Compétences évaluées |
| :--- | :--- | :--- |
| Cours 1 (18 décembre) | Fiche d'activités notée /20 | Décrire le dialogue client / serveur ; lire et corriger du code ; écrire une page et son style |
| Chaque TP | Sur le poste, élève par élève : **modifier un élément de sa page** devant le professeur et **répondre à une question du cours** | Écrire et modifier une page, mise au point, dialogue client / serveur |
| Cours 2 et 3 (8 et 15 janvier) | Travail sur poste en binôme, une question à chaque élève | Trouver et corriger une erreur, écrire une page, écrire une feuille de style |
| Cours 4 (22 janvier) | Bilan écrit individuel | Mêmes compétences, dans une situation nouvelle : on mesure le progrès depuis le 18 décembre |
| TP 3 | Site et présentation orale, sur grille | Test et correction, mise en forme, interaction (D2), oral |

Les niveaux sont les mêmes partout : non acquis, en cours, acquis, maîtrisé.

## 6. Difficultés attendues et différenciation

| Difficulté | Réponse prévue |
| :--- | :--- |
| Les élèves décrochent quand le cours apporte trop de notions d'un coup | Un apport court, un exercice, une correction, puis la notion suivante |
| Une erreur HTML ne produit aucun message | Une méthode de relecture : dernière balise ouverte, première fermée |
| Confusion entre le rôle du navigateur et celui du serveur | Le même schéma repris à chaque cours, avec les mêmes couleurs |
| Notions de 2nde oubliées, élève bloqué | Le **dossier ressources**, disponible à tout moment sur Pronote et prêté sur papier |
| Écarts de vitesse entre élèves | Mémo des balises pour tous, défis facultatifs pour les plus rapides |
| Contenu recopié d'Internet | Textes écrits par les élèves, photos personnelles ou sous licence libre, auteur cité |

## 7. Moyens

- **Cours** : vidéoprojecteur, fiche imprimée ; un poste pour deux aux cours 2 et 3.
- **Éditeurs de site hors ligne** : un fichier HTML par séance, à ouvrir d'un double-clic, sans Internet, sans installation, sans compte. Il affiche la page, le journal du serveur (200, 404), et enregistre le site dans un dossier compressé.
- **Dossier ressources** pour les élèves : fiche de rappels (dialogue client / serveur, HTML, CSS, JavaScript, méthode pour trouver une erreur, vidéos et liens) et une page d'exemple commentée, à ouvrir et à modifier.
- **TP** : un poste par élève au laboratoire ; pour les D2, un poste pour deux pendant la première heure.

| Séance | Fichier à donner aux élèves, en plus de la fiche |
| :--- | :--- |
| Cours 2 | `atelier_site_tournoi.html` |
| Cours 3 | `atelier_style_salon.html` |
| TP 1, 2 et 3 des D2 | `atelier_site_groupe.html` (le même les trois fois) |
| TP 2 des D2, première heure | `atelier_css_pannes.html` |
| TP 3 des D2, première heure | `atelier_bouton_visiteur.html` |
| TP 1, 2 et 3 des D3 | `atelier_ma_page.html` (le même les trois fois) |

## 8. Points à valider ensemble

1. **Journée portes ouvertes** : la date, et la façon de montrer les pages (postes du labo ou serveur du lycée).
2. **Contenu** : qui valide les textes avec les associations, et l'accord des personnes photographiées.
3. **TP des D1** : se mettre d'accord sur ce qu'ils auront vu en cours avant chaque TP du jeudi.
4. **Grille du site** : utiliser la même pour les trois classes ?
5. **Projet des D2** : il n'est pas prévu pour l'instant. Aura-t-il lieu sur le vendredi après-midi, à partir de quand, et combien d'heures ?
6. **Pages des D3** : sont-elles aussi présentées à la journée portes ouvertes ?
7. **Vidéos des cours 2 à 4** : les documents de la tutrice peuvent remplacer l'activation prévue.
