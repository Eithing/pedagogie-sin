---
titre: "Les réseaux sociaux"
niveau: SNT (2nde)
sequence: S3
court: Reseaux sociaux
type: sequence
competences: [RS.1, RS.2, RS.3, RS.4, RS.5, RS.6, PY.1]
illustration: ../cours/img/reseaux_sociaux/graphe-club.svg
accroche: "Trois séances en classe entière, une série Python en demi-groupe : de l'identité numérique à la cyberviolence, en passant par les graphes."
---

::: problematique
Qui choisit ce que je vois sur mon fil d'actualité, et que sait-on de moi ?
:::

## 1. Vue d'ensemble

| | |
| :--- | :--- |
| **Classe** | 2nde Rapinoe |
| **Période** | Du 8 au 29 janvier (Python commencé en décembre) |
| **Horaires** | Vendredi 9 h, classe entière ; vendredi 8 h, un demi-groupe sur deux |
| **Avant** | Le Web : client / serveur, HTTP, cookies |
| **Après** | Les données structurées et leur traitement |
| **Prérequis** | Aucun |

**Le fil.** Les réponses écrites le 18 décembre ouvrent la première séance. On part de ce que les élèves vivent, puis on passe à ce qu'ils ne voient pas : les traces, l'argent, la forme du réseau. La cyberviolence vient en dernier, quand la classe est à l'aise avec le thème.

## 2. Objectifs

À la fin de la séquence, l'élève sait :

- comparer des réseaux sociaux, et expliquer comment un réseau gratuit gagne de l'argent ;
- dire ce qu'est une identité numérique, et choisir des réglages qui la protègent ;
- représenter un petit réseau par un graphe, et trouver son rayon, son diamètre et son centre ;
- reconnaître une situation de cyberviolence, et savoir quoi faire ;
- utiliser une variable, puis une liste, dans un programme Python court.

| Programme | Notion | Où c'est travaillé |
| :---: | :--- | :--- |
| RS.1 | Identité numérique, e-réputation, identification, authentification | Séance 1 |
| RS.2 | Réseaux sociaux existants, paramétrage | Séance 1 |
| RS.3 | Modèle économique des réseaux sociaux | Séance 1 |
| RS.4 | Rayon, diamètre et centre d'un graphe | Séance 2 |
| RS.5 | Notion de « petit monde », expérience de Milgram | Séance 2 |
| RS.6 | Cyberviolence | Séance 3 |
| PY.1 | Notions transversales de programmation | TP Python |

## 3. Calendrier

| Date | 8 h, demi-groupe | 9 h, classe entière |
| :--- | :--- | :--- |
| **8 janvier** | Groupe 2 : **Python 1, les variables** (faite par le groupe 1 le 4 décembre) | **Séance 1** : identité numérique, qui paie ? |
| **15 janvier** | Groupe 1 : **Python 2, les listes** | **Séance 2** : le petit monde, les graphes |
| **22 janvier** | Groupe 2 : **Python 2, les listes** | **Séance 3** : la cyberviolence |
| **29 janvier** | Groupe 1 : Python 3, les conditions (*à préparer*) | Bilan et évaluation du thème (*à préparer*) |

Après les conditions viennent les boucles, puis le TP « suggestions d'amis », déjà prêt, qui réunit Python et les graphes.

## 4. Contenu des séances

| Séance | Activation | Contenu | Ce que font les élèves |
| :--- | :--- | :--- | :--- |
| **1. Identité numérique** | [« Comment le web est devenu social ? »](https://www.youtube.com/watch?v=Tt7dat0QbbE&t=138s) (Inria), extrait | Caractéristiques des réseaux, traces, réglages, publicité ciblée | Comparer quatre réseaux, enquêter sur un profil inventé, calculer ce que rapporte un utilisateur |
| **2. Petit monde** | [« Réseaux sociaux, le monde est-il si petit ? »](https://www.youtube.com/watch?v=nn1mIqW9oYQ&t=103s) (Inria), extrait | Graphe, distance, diamètre, rayon, centre, Milgram, bulle d'information | Lire un graphe, remplir le tableau des distances, ajouter un lien et comparer |
| **3. Cyberviolence** | Une conversation de groupe inventée | Rôles, loi (article 222-33-2-2), réflexes, 3018 | Repérer les rôles, nommer quatre situations, bâtir un plan d'action, écrire un message d'aide |
| **Python 1. Variables** | Le compteur d'abonnés | `print`, variable, tableau de suivi | Prévoir, exécuter, corriger |
| **Python 2. Listes** | Trois cents amis, trois cents variables ? | Créer une liste, indice, `len`, `append`, `remove` | Prévoir, compléter, corriger |

## 5. Évaluation

Les fiches **n'annoncent pas de note**. Chaque séance a sa grille de compétences et son tableur : on observe, puis on décide de noter ou non. Une question non traitée ne compte pas.

| Quand | Conseil |
| :--- | :--- |
| Séance 2 | La plus facile à noter : les réponses sont justes ou fausses, le travail est en grande partie individuel |
| Python 2 | À noter seulement quand **les deux** groupes sont passés (22 janvier) |
| Séance 3 | Plutôt ne pas noter : le sujet est sensible |
| 29 janvier | Évaluation écrite du thème : un graphe et une situation de cyberviolence |

## 6. Difficultés attendues

| Difficulté | Réponse prévue |
| :--- | :--- |
| Des élèves n'ont pas de compte, d'autres racontent leur vie | On travaille sur des profils et des conversations inventés |
| « Je n'ai rien à cacher » | Réunir deux traces banales, et voir ce qu'elles révèlent |
| Le tableau des distances | Première ligne ensemble ; l'image de la rumeur, un trait par jour |
| Un élève est concerné par la cyberviolence | CPE et infirmière prévenues avant la séance ; professeur disponible à la fin |
| Python va trop vite | Une seule notion par séance, prévoir avant d'exécuter |

## 7. Moyens

- **Classe entière** : vidéoprojecteur et son, fiche imprimée, aucun poste.
- **Python** : `console.basthon.fr`, sans compte. **Plan B** sans Internet : `atelier_python_variables.html` et `atelier_python_listes.html`, à ouvrir d'un double-clic.
- **Dossier ressources** pour les élèves : rappels, méthode pour les graphes, mémo Python, numéros utiles.

## 8. Points à régler

1. **Cyberviolence** : prévenir la CPE et l'infirmière avant le 22 janvier, et vérifier sur Légifrance les peines si on veut les donner.
2. **Évaluation du thème** : le 29 janvier, ou répartie dans les séances ?
3. **Python 3, conditions** : à préparer pour le 29 janvier (groupe 1), puis le groupe 2 la semaine suivante.
