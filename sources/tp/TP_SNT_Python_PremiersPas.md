---
titre: "Premiers pas en Python : faire parler la machine"
niveau: SNT (2nde)
sequence: S3
court: Premiers pas Python
pronote:
  - pour: "2nde, TP du 1er demi-groupe (vendredi 4 décembre, 8 h)"
    titre: "S3 Les réseaux sociaux — TP : premiers pas en Python (afficher, variables, listes, boucle, réseau d'amis)"
    description: "S3 Les réseaux sociaux, TP en demi-groupe sur Basthon : premier contact avec Python, en prédisant puis en vérifiant (print, variables, listes, boucle for, dictionnaire d'un réseau d'amis), pour préparer le TP « suggestions d'amis ». Noté /20."
  - pour: "2nde, TP du 2e demi-groupe (vendredi 11 décembre, 8 h)"
    titre: "S3 Les réseaux sociaux — TP : premiers pas en Python (afficher, variables, listes, boucle, réseau d'amis)"
    description: "S3 Les réseaux sociaux, TP en demi-groupe sur Basthon : premier contact avec Python, en prédisant puis en vérifiant (print, variables, listes, boucle for, dictionnaire d'un réseau d'amis), pour préparer le TP « suggestions d'amis ». Noté /20."
type: tp
duree: 55 min
bareme: 20
illustration: img/reseaux_sociaux/python-boites.svg
accroche: "Un réseau social, c'est d'abord un programme. Avant de lire le sien, on apprend à parler à la machine : quelques lignes, et elle obéit à la lettre."
competences: [PY.1, RS.4]
materiel: [Poste élève avec navigateur, "Basthon, sans compte : console.basthon.fr", "Fichier fourni : club_hand_amis.py"]
fichiers: [fichiers/premiers_pas/club_hand_amis.py]
---

::: prof
**Pourquoi ce TP** : les élèves n'ont **jamais écrit de Python**. Le TP « suggestions d'amis » (`TP_SNT_RS_Suggestions`) leur demandait d'emblée une boucle, une indentation et un dictionnaire : il passe à la séance de TP suivante (groupe 1 le 18 décembre, groupe 2 le 8 janvier). Ce TP-ci donne **exactement** les outils qu'il utilise, sur le même thème : `print`, variables, listes, `len`, `append`, boucle `for` et indentation, dictionnaire `amis[nom]`.

**Méthode : prédire, puis vérifier.** À chaque mission, l'élève tape quelques lignes **données**, écrit sur la fiche ce qu'il pense voir s'afficher, **puis** exécute. La prédiction **n'est pas notée** (le dire dès le début : « vous avez le droit de vous tromper, c'est même fait pour ») ; sont notés le résultat recopié, les explications courtes et les validations à l'écran. Les élèves tapent eux-mêmes le code des missions 1 à 4 (c'est court, et c'est en tapant qu'on voit les guillemets, les deux-points, les espaces) ; seul le dictionnaire de la mission 5 est fourni dans un fichier.

**Déroulé (55 min)** : présentation et démarrage de Basthon ensemble (8 min) ; missions 1 et 2 (12 min) ; missions 3 et 4 (20 min) ; mission 5 (10 min) ; bilan (5 min). Les plus rapides font la mission bonus (non notée).

**Les erreurs sont au programme** : les missions 1 et 4 font **provoquer** une erreur exprès (guillemets oubliés, indentation oubliée). Ce sont les deux erreurs qui bloqueront au TP suivant ; mieux vaut les avoir vues une fois, calmement.

**Code non exécuté sur ce poste** (Python n'y est pas installé) : programmes très courts, sorties vérifiées à la main. **Avant la séance, sur un poste du labo** : ouvrir `console.basthon.fr` et exécuter la mission 4 et le fichier `club_hand_amis.py`. Si Basthon est bloqué : missions en démonstration projetée, les élèves remplissent la colonne « je prédis », le professeur exécute.
:::

## 1. Contextualisation & Système Étudié

::: contexte Parler à la machine
Les suggestions « Vous connaissez peut-être… », le fil d'actualité, le compteur d'abonnés : derrière chaque réseau social, il y a un **programme**. Un programme est une suite d'instructions que l'ordinateur exécute **dans l'ordre**, **à la lettre**, sans rien deviner. Aujourd'hui, vous écrivez vos premières lignes en **Python**, le langage utilisé en SNT. La prochaine fois, vous lirez et modifierez le programme qui fait les suggestions d'amis.
:::

::: problematique
Comment dire à un ordinateur de retenir des amis, de les compter et de les passer en revue un par un ?
:::

## 2. Activité / Travail Demandé

::: info Démarrer, et la règle du jeu
1. Barre d'adresse : `console.basthon.fr`. Pas de compte. On écrit à **gauche**, on clique sur **Exécuter**, le résultat s'affiche à **droite**.
2. **Avant chaque mission** : efface tout à gauche (**Ctrl + A**, puis **Suppr**).
3. Tape les lignes **exactement** comme sur la fiche : guillemets `"`, parenthèses, deux-points `:`, espaces.
4. **Avant d'exécuter**, écris ce que tu penses voir dans la colonne « Je prédis ». **Ta prédiction n'est pas notée** : tu as le droit de te tromper. Ensuite, exécute et recopie ce que Basthon affiche.
:::

![Les trois boîtes que tu vas utiliser aujourd'hui : garde ce dessin sous les yeux.](img/reseaux_sociaux/python-boites.svg)

### Mission 1 — Faire afficher un texte

::: question 1 [3 pt]
Tape cette ligne, puis exécute :

```python
print("Bonjour", "Lea")
```

**a)** Remplace `Lea` par **ton** prénom et exécute. Recopie ce qui s'affiche.

**b)** Maintenant, **enlève les guillemets** autour de `Bonjour` : `print(Bonjour, "Lea")`. Exécute. Recopie le **nom de l'erreur** (le mot qui finit par `Error`), puis remets les guillemets.

| | Basthon affiche |
| :--- | :--- |
| a) avec ton prénom | <span style="display:inline-block;width:9cm;height:0.75cm"></span> |
| b) sans les guillemets | <span style="display:inline-block;width:9cm;height:0.75cm"></span> |

**c)** À quoi servent les guillemets ?

☐ Validé par le professeur sur l'écran (a).
:::

::: reponse 2
a) `Bonjour Sarah` (avec le prénom de l'élève ; `print` met un espace entre les morceaux) (1 pt, validé à l'écran). b) `NameError` (le message complet : `name 'Bonjour' is not defined`) (1 pt). c) Les guillemets disent à Python que c'est un **texte** à afficher tel quel ; sans guillemets, Python cherche une **variable** qui s'appelle `Bonjour`, et elle n'existe pas (1 pt ; accepter « pour dire que c'est du texte »).
:::

### Mission 2 — Une variable : une boîte avec une étiquette

::: question 2 [4 pt]
Efface tout, tape ces cinq lignes. **Ne pas exécuter tout de suite.**

```python
prenom = "Lea"
nb_amis = 2
print(prenom, "a", nb_amis, "amis")
nb_amis = nb_amis + 1
print(prenom, "a", nb_amis, "amis")
```

**a)** Remplis la colonne « Je prédis », **puis** exécute et remplis la colonne « Basthon affiche ».

| | Je prédis | Basthon affiche |
| :--- | :--- | :--- |
| 1re ligne affichée | <span style="display:inline-block;width:5.5cm;height:0.75cm"></span> | <span style="display:inline-block;width:5.5cm;height:0.75cm"></span> |
| 2e ligne affichée | <span style="display:inline-block;width:5.5cm;height:0.75cm"></span> | <span style="display:inline-block;width:5.5cm;height:0.75cm"></span> |

**b)** Que fait la ligne `nb_amis = nb_amis + 1` ? Aide-toi du dessin de la boîte `nb_amis`.
:::

::: reponse 2
a) `Lea a 2 amis` puis `Lea a 3 amis` (1 pt par ligne de la colonne « Basthon affiche » ; la prédiction n'est pas notée). b) Elle prend ce qu'il y a dans la boîte `nb_amis` (2), ajoute 1, et **range le résultat dans la même boîte** : `nb_amis` vaut maintenant 3, l'ancienne valeur est remplacée (2 pt ; 1 pt pour « elle ajoute 1 »).
:::

### Mission 3 — Une liste : plusieurs amis dans une seule boîte

::: question 3 [4 pt]
Efface tout, tape :

```python
amis_de_lea = ["Tom", "Ines"]
print(amis_de_lea)
print(len(amis_de_lea))
amis_de_lea.append("Noah")
print(amis_de_lea)
print(len(amis_de_lea))
```

`len` compte les éléments d'une liste ; `append` ajoute un élément **à la fin**.

| | Je prédis | Basthon affiche |
| :--- | :--- | :--- |
| 1re ligne | <span style="display:inline-block;width:5.5cm;height:0.75cm"></span> | <span style="display:inline-block;width:5.5cm;height:0.75cm"></span> |
| 2e ligne | <span style="display:inline-block;width:5.5cm;height:0.75cm"></span> | <span style="display:inline-block;width:5.5cm;height:0.75cm"></span> |
| 3e ligne | <span style="display:inline-block;width:5.5cm;height:0.75cm"></span> | <span style="display:inline-block;width:5.5cm;height:0.75cm"></span> |
| 4e ligne | <span style="display:inline-block;width:5.5cm;height:0.75cm"></span> | <span style="display:inline-block;width:5.5cm;height:0.75cm"></span> |
:::

::: reponse 0
`['Tom', 'Ines']`, `2`, `['Tom', 'Ines', 'Noah']`, `3` (1 pt par ligne de la colonne « Basthon affiche » ; accepter des guillemets doubles à la place des apostrophes). Faire remarquer que Lea vient de se faire un nouvel ami : la liste a grandi, et `len` le voit.
:::

### Mission 4 — La boucle `for` : passer en revue tous les amis

::: question 4 [5 pt]
Efface tout, tape. Devant `print("Salut", ami)`, mets **4 espaces** (ou la touche **Tab**) : c'est l'**indentation**.

```python
amis_de_lea = ["Tom", "Ines", "Noah"]
for ami in amis_de_lea:
    print("Salut", ami)
print("Fini")
```

**a)** Prédis, puis exécute. Recopie tout ce que Basthon affiche.

| Je prédis | Basthon affiche |
| :--- | :--- |
| <span style="display:inline-block;width:7cm;height:2.6cm"></span> | <span style="display:inline-block;width:7cm;height:2.6cm"></span> |

**b)** Ajoute 4 espaces devant `print("Fini")`, exécute. Combien de fois `Fini` s'affiche-t-il ? Pourquoi ?

**c)** Enlève les espaces devant **les deux** `print`, exécute. Recopie le nom de l'erreur, puis remets le code comme au début.

☐ Validé par le professeur sur l'écran (a).
:::

::: reponse 3
a) `Salut Tom`, `Salut Ines`, `Salut Noah`, puis `Fini` (2 pt : 1 pt pour les trois « Salut », 1 pt pour `Fini` une seule fois, à la fin ; validé à l'écran). b) **3 fois** : les lignes **décalées** sous le `for` sont répétées pour chaque ami ; `Fini` fait maintenant partie de la boucle (2 pt). c) `IndentationError` (Python attend une ligne décalée après les deux-points) (1 pt).
:::

### Mission 5 — Le réseau du club de hand : un dictionnaire

::: question 5 [4 pt]
Efface tout. Ouvre `club_hand_amis.py` avec le Bloc-notes : **Ctrl + A**, **Ctrl + C**, puis dans Basthon, à gauche : **Ctrl + V**. Le **dictionnaire** `amis` est un carnet : pour chaque prénom, il donne la liste de ses amis. `amis["Chloe"]` est la liste des amis de Chloe.

**a)** Prédis ce qu'affichent les deux `print` déjà écrits, puis exécute.

| | Je prédis | Basthon affiche |
| :--- | :--- | :--- |
| `print(amis["Chloe"])` | <span style="display:inline-block;width:4.5cm;height:0.75cm"></span> | <span style="display:inline-block;width:4.5cm;height:0.75cm"></span> |
| `print(len(amis["Zoe"]))` | <span style="display:inline-block;width:4.5cm;height:0.75cm"></span> | <span style="display:inline-block;width:4.5cm;height:0.75cm"></span> |

**b)** À la place de `# TODO mission 5`, tape cette boucle, qui passe sur **tous les prénoms** du carnet :

```python
for nom in amis:
    print(nom, "a", len(amis[nom]), "amis")
```

Exécute. Qui a le plus d'amis dans le club ?

☐ Validé par le professeur sur l'écran : cinq lignes, une par personne.
:::

::: reponse 2
a) `['Yanis', 'Mehdi', 'Zoe']` et `2` (1 pt chacun ; la prédiction n'est pas notée). b) Cinq lignes : Yanis 2, Chloe 3, Mehdi 2, Zoe 2, Rayan 1 ; la plus « populaire » est **Chloe** (1 pt), validé à l'écran (1 pt).
:::

### ★ Mission bonus (non notée) — Ne garder que les plus populaires

**Modifie la boucle de la mission 5** pour n'afficher **que** les personnes qui ont **au moins 2 amis**. Il faut un `if`, avec deux-points et une indentation de plus :

```python
for nom in amis:
    if len(amis[nom]) >= 2:
        print(...)
```

Qui disparaît de l'affichage ? Puis, défi : n'affiche **que** le prénom de la personne qui a le plus d'amis.

::: prof Corrigé du bonus
`        print(nom, "a", len(amis[nom]), "amis")` (8 espaces) : Rayan disparaît (1 seul ami). Défi : remplacer `>= 2` par `>= 3` suffit ici (seule Chloe) ; une vraie recherche du maximum (variable `meilleur` mise à jour dans la boucle) est hors de portée aujourd'hui, la garder pour plus tard.
:::

## 3. Bilan & Synthèse des Acquis

::: retenir
- `print(...)` [[affiche]] ; un texte s'écrit entre [[guillemets]].
- Une [[variable]] est une boîte avec une étiquette : `nb_amis = 2` range 2 dans la boîte `nb_amis`.
- Une [[liste]] range plusieurs valeurs : `["Tom", "Ines"]` ; `len` les compte, `append` en ajoute une.
- La boucle `for` [[répète]] les lignes décalées (l'[[indentation]]) pour chaque élément.
- Un [[dictionnaire]] est un carnet : `amis["Chloe"]` donne la liste des amis de Chloe. C'est ainsi qu'on range un réseau social.
:::

## 4. Barème & Grille d'Évaluation

| Mission | Question | Points |
| :--- | :---: | :---: |
| 1. Afficher, l'erreur des guillemets | Q1 | 3 |
| 2. Une variable | Q2 | 4 |
| 3. Une liste | Q3 | 4 |
| 4. La boucle `for`, l'indentation | Q4 | 5 |
| 5. Le dictionnaire du club | Q5 | 4 |
| **Total** | | **20** |
