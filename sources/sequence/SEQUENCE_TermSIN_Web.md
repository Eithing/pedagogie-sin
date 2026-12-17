---
titre: "Créer un site web pour la journée portes ouvertes"
niveau: Term STI2D SIN
sequence: TW
court: Site web JPO
type: sequence
competences: [CO3.2, CO4.1, CO4.2, CO4.3, CO5.1, 2.4.4c, 3.4.3d, 4.3.5b, 4.3.5c]
illustration: ../cours/img/web-jpo/couverture.svg
accroche: "Trois classes de Terminale, quatre semaines, du 18 décembre au 22 janvier. La première séance est prête ; la suite est prévisionnelle."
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
| **Production attendue** | Une page (D3) ou un petit site (D2) sur un sujet du lycée, présenté à la journée portes ouvertes ; D1 : selon le TP du jeudi |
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
| 4.3.5c | Mise au point. | Cours 1, tous les TP |
| CO3.2 | Identifier et caractériser l'agencement matériel et/ou logiciel d'un produit. | Cours 1 et 4 |
| CO4.1 | Décrire une idée, un principe, une solution, un projet en utilisant des outils de représentation adaptés. | TP 1 (maquette) |
| CO4.2 | Décrire le fonctionnement et/ou l'exploitation d'un produit en utilisant l'outil de description le plus pertinent. | Cours 1 et 4 |
| CO4.3 | Présenter de manière argumentée des démarches, des résultats, y compris dans une langue étrangère. | TP 3, journée portes ouvertes |
| CO5.1 | S'impliquer dans une démarche de projet menée en groupe. | TP en groupes (D2) |

## 3. Organisation entre les classes

Le **cours** est le même pour les trois classes, à quelques heures d'écart. Seul le **TP** change selon l'horaire de chaque classe.

| Semaine | Cours (vendredi, 1 h, sur table) : D1, puis D2 + D3 ensemble | TP des D3 (mardi, 1 h) | TP des D2 (vendredi après-midi) | TP des D1 (jeudi, avec la tutrice) |
| :--- | :--- | :--- | :--- | :--- |
| **14 déc.** | **Cours 1**, le 18 : HTML, CSS, client / serveur | — | Fin de la séquence précédente, puis **TP d'ouverture**, le 18 : rendre une page interactive (JavaScript) | — |
| **4 janv.** | **Cours 2**, le 8 : structurer une page et un site | **TP 1**, le 5 | **TP 1**, le 8 | À partir de la rentrée |
| **11 janv.** | **Cours 3**, le 15 : mettre en forme | **TP 2**, le 12 | **TP 2**, le 15 | selon son plan |
| **18 janv.** | **Cours 4**, le 22 : HTTP en détail, bilan noté | **TP 3**, le 19 | **TP 3**, le 22 | selon son plan |

## 4. Contenu des séances

### Cours (1 h, trois classes)

Chaque cours s'ouvre par une **phase d'activation** : une courte vidéo déclenchante, deux questions posées avant de la lancer, puis une mise en commun à l'oral.

| Séance | Vidéo déclenchante | Contenu | Activités des élèves | Trace |
| :--- | :--- | :--- | :--- | :--- |
| **1. Écrire une première page** *(prête)* | [« Le web, site internet ou site web ? »](https://www.youtube.com/watch?v=GqD6AiaRo3U&t=83s) (Inria, MOOC SNT), extrait sur le client, le serveur, HTML et CSS | Requête et réponse HTTP, codes 200 et 404 ; balises, `head` et `body` ; règle CSS | Remettre un dialogue dans l'ordre, lire une page, corriger trois erreurs, écrire une page à partir d'une maquette | Fiche notée /20 par compétences |
| **2. Structurer une page et un site** | À choisir | Balises de structure (`header`, `nav`, `main`, `footer`), images et texte de remplacement, dossier du site, liens entre pages | Découper une page réelle en zones, réparer des liens cassés | Plan type d'une page |
| **3. Mettre en forme** | À choisir | Sélecteurs de balise et de classe, marges et bordures, lisibilité et contraste | Prévoir l'effet d'une feuille CSS, écrire les règles d'une maquette | Mémo CSS |
| **4. Que se passe-t-il derrière ?** | À choisir | Lecture d'une requête et d'une réponse HTTP, page statique ou dynamique, HTTPS | Lire des échanges HTTP, compléter un diagramme de séquence | **Bilan noté**, par compétences |

### TP (D2 en groupes ; D3 en version allégée)

| Séance | D2 : un petit site | D3 : une page |
| :--- | :--- | :--- |
| **1. Concevoir** | Choisir le sujet, répartir les rôles, dessiner la maquette, écrire la page d'accueil | Choisir le sujet, dessiner la maquette, écrire le contenu en HTML |
| **2. Construire** | Ajouter les autres pages, la navigation et la feuille de style commune | Mettre la page en forme avec CSS |
| **3. Vérifier et présenter** | Tester liens et images, se relire entre groupes, présenter le site en 3 min | Tester, corriger, présenter la page en 1 min |

## 5. Évaluation

| Quand | Quoi | Compétences évaluées |
| :--- | :--- | :--- |
| Cours 1 (18 décembre) | Fiche d'activités notée /20 | Décrire le dialogue client / serveur ; lire et corriger du code ; écrire une page et son style |
| Chaque TP | Sur le poste, élève par élève : **modifier un élément de sa page** devant le professeur et **répondre à une question du cours** | Écrire et modifier une page, mise au point, dialogue client / serveur |
| Cours 4 (22 janvier) | Bilan écrit noté | Mêmes compétences, dans une situation nouvelle : on mesure le progrès depuis le 18 décembre |
| TP 3 | Page ou site, et présentation orale, sur grille | Structure HTML, mise en forme CSS, qualité du contenu, travail de groupe, oral |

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

- **Cours** : vidéoprojecteur, fiche imprimée, sans poste informatique.
- **Dossier ressources** pour les élèves : fiche de rappels (dialogue client / serveur, HTML, CSS, JavaScript, méthode pour trouver une erreur, vidéos et liens) et une page d'exemple commentée, à ouvrir et à modifier.
- **TP** : postes du labo, éditeur de texte, navigateur et ses outils de développement (F12). Aucune installation, aucun compte.

## 8. Points à valider ensemble

1. **Journée portes ouvertes** : la date, et la façon de montrer les pages (postes du labo ou serveur du lycée).
2. **Contenu** : qui valide les textes avec les associations, et l'accord des personnes photographiées.
3. **TP des D1** : se mettre d'accord sur ce qu'ils auront vu en cours avant chaque TP du jeudi.
4. **Grille du site** : utiliser la même pour les trois classes ?
5. **D2 en janvier** : le TP occupe-t-il tout le vendredi après-midi, ou une heure, le reste allant au projet ?
6. **Pages des D3** : sont-elles aussi présentées à la journée portes ouvertes ?
7. **Vidéos des cours 2 à 4** : à choisir parmi les documents de la tutrice.
