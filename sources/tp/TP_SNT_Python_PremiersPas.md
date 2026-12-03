---
titre: "Premiers pas en Python : faire parler la machine"
niveau: SNT (2nde)
sequence: S3
court: Premiers pas Python
pronote:
  - pour: "2nde, TP du 1er demi-groupe (vendredi 4 décembre, 8 h)"
    titre: "S3 Les réseaux sociaux — TP : premiers pas en Python (variables, listes, boucle, réseau d'amis)"
    description: "S3 Les réseaux sociaux, TP en demi-groupe sur Basthon : premier contact avec Python (variables, listes, boucle for, dictionnaire d'un réseau d'amis, messages d'erreur), pour préparer le TP « suggestions d'amis ». Évalué par compétences, noté /20."
  - pour: "2nde, TP du 2e demi-groupe (vendredi 11 décembre, 8 h)"
    titre: "S3 Les réseaux sociaux — TP : premiers pas en Python (variables, listes, boucle, réseau d'amis)"
    description: "S3 Les réseaux sociaux, TP en demi-groupe sur Basthon : premier contact avec Python (variables, listes, boucle for, dictionnaire d'un réseau d'amis, messages d'erreur), pour préparer le TP « suggestions d'amis ». Évalué par compétences, noté /20."
type: tp
duree: 55 min
bareme: 20
illustration: img/reseaux_sociaux/python-boites.svg
accroche: "Un réseau social, c'est d'abord un programme. Avant de lire le sien, on apprend à parler à la machine : quelques lignes, et elle obéit à la lettre."
competences: [PY.1]
grille:
  - competence: "Utiliser une variable"
    bo: PY.1
    questions: [1]
    acquis: "prévoit la valeur d'une variable modifiée plusieurs fois, et écrit seul un programme qui modifie puis affiche une variable"
  - competence: "Utiliser une liste"
    bo: PY.1
    questions: [2]
    acquis: "crée une liste, lui ajoute un élément avec append et affiche son nombre d'éléments avec len"
  - competence: "Écrire une boucle for"
    bo: PY.1
    questions: [3]
    acquis: "prévoit combien de fois une ligne s'exécute, et écrit seul une boucle for correctement indentée"
  - competence: "Ranger un réseau dans un dictionnaire"
    bo: PY.1
    questions: [4]
    acquis: "lit amis[nom], et écrit la boucle qui affiche le nombre d'amis de chaque personne"
  - competence: "Lire un message d'erreur et corriger"
    bo: PY.1
    questions: [5]
    acquis: "explique et corrige au moins deux des trois erreurs"
    maitrise: "explique et corrige les trois erreurs"
materiel: [Poste élève avec navigateur, "Basthon, sans compte : console.basthon.fr", "Fichier fourni : club_hand_amis.py"]
fichiers: [fichiers/premiers_pas/club_hand_amis.py]
---

::: prof
**Pourquoi ce TP** : les élèves n'ont **jamais écrit de Python**. Le TP « suggestions d'amis » (`TP_SNT_RS_Suggestions`) leur demandait d'emblée une boucle, une indentation et un dictionnaire : il passe à la séance de TP suivante (groupe 1 le 18 décembre, groupe 2 le 8 janvier). Ce TP-ci donne exactement les outils qu'il utilise, sur le même thème.

**Évaluation par compétences.** Chaque mission a deux temps :

- **« Je découvre »**, non noté : l'élève tape quelques lignes données, prédit ce qui va s'afficher, puis vérifie. C'est l'apprentissage, on a le droit de se tromper.
- **« Je montre que je sais »**, la question notée : une situation **nouvelle**, sans le code tout fait, qui évalue **une** compétence.

On ne compte pas les points question par question. On note **un niveau par compétence** (0 non acquis, 1 en cours, 2 acquis, 3 maîtrisé : voir la grille en fin de fiche), et la note en découle. Le tableur `GRILLE_TP_SNT_Python_PremiersPas.xlsx`, dans ce dossier, fait le calcul et donne le **tableau des compétences par élève** (avec la part de la classe qui a acquis chaque compétence). Les validations à l'écran servent à fixer le niveau sans attendre la copie.

**Déroulé (55 min)** : démarrage de Basthon ensemble et mission 1 (8 min) ; missions 2 et 3 (17 min) ; mission 4 (12 min) ; mission 5 (10 min) ; question 5 sur papier, écrans éteints (6 min) ; bilan (2 min). La question 5 se fait **seul, sans Basthon** : c'est elle qui montre si l'élève sait lire une erreur, ce qui bloquera le plus au TP suivant. Les plus rapides font la mission bonus (non notée) avant.

**Code non exécuté sur ce poste** (Python n'y est pas installé) : programmes très courts, sorties vérifiées à la main. **Avant la séance, sur un poste du labo** : ouvrir `console.basthon.fr` et exécuter la mission 4 et le fichier `club_hand_amis.py`. Si Basthon est bloqué : « Je découvre » en démonstration projetée, et les questions notées sur papier.
:::

## 1. Contextualisation & Système Étudié

::: contexte Parler à la machine
Les suggestions « Vous connaissez peut-être… », le fil d'actualité, le compteur d'abonnés : derrière chaque réseau social, il y a un **programme**. Un programme est une suite d'instructions que l'ordinateur exécute **dans l'ordre**, **à la lettre**, sans rien deviner. Aujourd'hui, vous écrivez vos premières lignes en **Python**, le langage utilisé en SNT. La prochaine fois, vous lirez et modifierez le programme qui fait les suggestions d'amis.
:::

::: problematique
Comment dire à un ordinateur de retenir des amis, de les compter et de les passer en revue un par un ?
:::

## 2. Activité / Travail Demandé

::: info Comment ça marche aujourd'hui
1. Barre d'adresse : `console.basthon.fr`. Pas de compte. On écrit à **gauche**, on clique sur **Exécuter**, le résultat s'affiche à **droite**. Avant chaque mission : efface tout (**Ctrl + A**, puis **Suppr**).
2. **Je découvre** (non noté) : tape les lignes **exactement** comme sur la fiche. **Avant d'exécuter**, écris ce que tu penses voir ; puis exécute et coche si c'était juste. Tu as le droit de te tromper : c'est fait pour ça.
3. **Je montre que je sais** (noté) : une question par **compétence**. À la fin, tu sauras quelles compétences tu as acquises.
:::

![Les trois boîtes que tu vas utiliser aujourd'hui : garde ce dessin sous les yeux.](img/reseaux_sociaux/python-boites.svg)

### Mission 1 — Faire afficher un texte (je découvre)

Tape `print("Bonjour", "Lea")`, mets **ton** prénom à la place de `Lea`, exécute. Puis **enlève les guillemets** autour de `Bonjour` et exécute : Python affiche une **erreur** en rouge. Lis la dernière ligne : elle donne le **nom de l'erreur** et une explication (en anglais). Remets les guillemets. **Retiens** : un texte s'écrit entre guillemets ; sans guillemets, Python croit que c'est le nom d'une variable.

### Mission 2 — Une variable : une boîte avec une étiquette

**Je découvre.** Tape ces lignes, prédis, puis exécute.

```python
prenom = "Lea"
nb_amis = 2
print(prenom, "a", nb_amis, "amis")
nb_amis = nb_amis + 1
print(prenom, "a", nb_amis, "amis")
```

| | Je prédis | Juste ? |
| :--- | :--- | :---: |
| 1re ligne affichée | <span style="display:inline-block;width:7cm;height:0.75cm"></span> | ☐ |
| 2e ligne affichée | <span style="display:inline-block;width:7cm;height:0.75cm"></span> | ☐ |

::: question 1 [3 pt]
**Je montre que je sais utiliser une variable.**

**a)** Sans Basthon : qu'affiche ce programme ? Explique ce que fait la 2e ligne.

```python
abonnes = 120
abonnes = abonnes + 30
abonnes = abonnes * 2
print(abonnes)
```

**b)** Sur Basthon, écris **seul** un programme : la variable `likes` vaut 50 ; ta photo reçoit 25 likes de plus ; le programme affiche `Ma photo a 75 likes`, **sans écrire 75** dans le `print`. Recopie tes lignes.

☐ Validé par le professeur sur l'écran (b).
:::

::: reponse 5
a) `300` : 120, puis 150, puis 300. La 2e ligne prend la valeur de `abonnes` (120), ajoute 30 et range le résultat **dans la même boîte** : `abonnes` vaut 150. b) `likes = 50`, `likes = likes + 25`, `print("Ma photo a", likes, "likes")`. **Acquis** : a) juste avec l'explication, et b) qui marche (on accepte `likes += 25`). **En cours** : un seul des deux, ou `print(..., 75, ...)` écrit en dur. **Maîtrisé** : tout juste du premier coup, sans aide.
:::

### Mission 3 — Une liste : plusieurs amis dans une seule boîte

**Je découvre.** `len` compte les éléments d'une liste ; `append` en ajoute un **à la fin**. Tape, prédis, exécute.

```python
amis_de_lea = ["Tom", "Ines"]
amis_de_lea.append("Noah")
print(amis_de_lea)
print(len(amis_de_lea))
```

| | Je prédis | Juste ? |
| :--- | :--- | :---: |
| 1re ligne affichée | <span style="display:inline-block;width:7cm;height:0.75cm"></span> | ☐ |
| 2e ligne affichée | <span style="display:inline-block;width:7cm;height:0.75cm"></span> | ☐ |

::: question 2 [4 pt]
**Je montre que je sais utiliser une liste.** Efface tout. Écris **seul** un programme qui :

1. crée la liste `abonnements` avec trois comptes : `"club_hand"`, `"cdi_baggio"`, `"meteo_locale"` ;
2. ajoute le compte `"lycee_infos"` **sans réécrire la liste** ;
3. affiche la liste, puis le **nombre** d'abonnements, calculé par Python.

Recopie tes lignes. **Garde ce programme** : il sert à la mission 4.

☐ Validé par le professeur sur l'écran.
:::

::: reponse 5
```python
abonnements = ["club_hand", "cdi_baggio", "meteo_locale"]
abonnements.append("lycee_infos")
print(abonnements)
print(len(abonnements))
```
Affiche la liste des quatre comptes, puis `4`. **Acquis** : les trois étapes marchent (création, `append`, `len`). **En cours** : liste créée mais `append` ou `len` manquant, ou 4 écrit à la main, ou liste réécrite en entier. **Maîtrisé** : du premier coup, sans aide.
:::

### Mission 4 — La boucle `for` : passer en revue tous les amis

**Je découvre.** Devant `print("Salut", ami)`, mets **4 espaces** (ou **Tab**) : c'est l'**indentation**. Les lignes décalées sous le `for` sont **répétées** pour chaque élément de la liste. Tape, prédis, exécute. Ensuite, décale aussi `print("Fini")` et exécute à nouveau : que se passe-t-il ?

```python
amis_de_lea = ["Tom", "Ines", "Noah"]
for ami in amis_de_lea:
    print("Salut", ami)
print("Fini")
```

| Je prédis (tout ce qui s'affiche) | Juste ? |
| :--- | :---: |
| <span style="display:inline-block;width:11cm;height:2cm"></span> | ☐ |

::: question 3 [5 pt]
**Je montre que je sais écrire une boucle `for`.**

**a)** Sans Basthon : combien de lignes ce programme affiche-t-il ? Lesquelles ?

```python
for ami in ["Tom", "Ines", "Noah", "Jade"]:
    print("Nouveau message de", ami)
print("Plus de nouveau message")
```

**b)** Reprends ton programme de la question 2. Ajoute **une boucle** qui affiche, pour chaque compte de `abonnements`, une ligne `Tu suis club_hand`, `Tu suis cdi_baggio`, etc. Recopie ta boucle.

☐ Validé par le professeur sur l'écran (b).
:::

::: reponse 5
a) **5 lignes** : `Nouveau message de Tom`, … de Ines, … de Noah, … de Jade, puis une seule fois `Plus de nouveau message` (pas décalé, donc hors de la boucle). b)
```python
for compte in abonnements:
    print("Tu suis", compte)
```
(n'importe quel nom à la place de `compte`). **Acquis** : a) juste (5 lignes, la dernière une seule fois) et b) qui marche. **En cours** : un seul des deux, ou une boucle qui ne marche qu'après une aide sur l'indentation ou les deux-points. **Maîtrisé** : tout juste du premier coup, sans aide.
:::

### Mission 5 — Le réseau du club de hand : un dictionnaire

**Je découvre.** Efface tout. Ouvre `club_hand_amis.py` avec le Bloc-notes : **Ctrl + A**, **Ctrl + C**, puis dans Basthon, à gauche : **Ctrl + V**. Le **dictionnaire** `amis` est un carnet : pour chaque prénom, il donne la liste de ses amis. `amis["Chloe"]` est la liste des amis de Chloe. Prédis ce qu'affichent les deux `print` déjà écrits, puis exécute.

| | Je prédis | Juste ? |
| :--- | :--- | :---: |
| `print(amis["Chloe"])` | <span style="display:inline-block;width:6cm;height:0.75cm"></span> | ☐ |
| `print(len(amis["Zoe"]))` | <span style="display:inline-block;width:6cm;height:0.75cm"></span> | ☐ |

::: question 4 [4 pt]
**Je montre que je sais ranger un réseau dans un dictionnaire.**

**a)** Sans Basthon, en lisant le fichier : qu'afficherait `print(amis["Rayan"])` ?

**b)** À la place de `# TODO mission 5`, écris une boucle qui passe sur **tous les prénoms** du carnet et affiche une ligne par personne : `Yanis a 2 amis`, `Chloe a 3 amis`, etc. Le nombre doit être **calculé** par Python (aide : `for nom in amis:` donne les prénoms un par un ; `len(amis[nom])` compte les amis de `nom`). Recopie ta boucle. Qui est le plus « populaire » du club ?

☐ Validé par le professeur sur l'écran : cinq lignes, une par personne.
:::

::: reponse 4
a) `['Zoe']`. b)
```python
for nom in amis:
    print(nom, "a", len(amis[nom]), "amis")
```
Yanis 2, Chloe 3, Mehdi 2, Zoe 2, Rayan 1 : la plus populaire est **Chloe**. **Acquis** : a) juste et b) qui marche (cinq lignes calculées). **En cours** : un seul des deux, ou les nombres écrits à la main. **Maîtrisé** : tout juste du premier coup, sans l'aide de l'énoncé ni du professeur. C'est la boucle de la question 5 du TP suivant.
:::

### ★ Mission bonus (non notée) — Ne garder que les plus populaires

**Modifie ta boucle de la mission 5** pour n'afficher **que** les personnes qui ont **au moins 2 amis**. Il faut un `if`, avec deux-points et une indentation de plus :

```python
for nom in amis:
    if len(amis[nom]) >= 2:
        print(...)
```

Qui disparaît de l'affichage ?

::: prof Corrigé du bonus
`        print(nom, "a", len(amis[nom]), "amis")` (8 espaces) : Rayan disparaît (1 seul ami).
:::

### Mission 6 — Lire un message d'erreur (écran éteint)

::: question 5 [4 pt]
**Je montre que je sais lire un message d'erreur et corriger.** Écran éteint, seul. Pour chaque programme : explique en une phrase ce qui ne va pas, puis écris la ligne corrigée.

| Programme | Message de Python | Ce qui ne va pas | Ligne corrigée |
| :--- | :--- | :--- | :--- |
| `print(Salut, "Tom")` | `NameError: name 'Salut' is not defined` | <span style="display:inline-block;width:4.2cm;height:1.4cm"></span> | <span style="display:inline-block;width:3.6cm;height:1.4cm"></span> |
| `for ami in amis_de_lea:`<br>`print(ami)` | `IndentationError: expected an indented block` | <span style="display:inline-block;width:4.2cm;height:1.4cm"></span> | <span style="display:inline-block;width:3.6cm;height:1.4cm"></span> |
| `print(amis["chloe"])`<br>(avec le fichier du club) | `KeyError: 'chloe'` | <span style="display:inline-block;width:4.2cm;height:1.4cm"></span> | <span style="display:inline-block;width:3.6cm;height:1.4cm"></span> |
:::

::: reponse 0
1\. Il manque les **guillemets** : Python croit que `Salut` est une variable, qui n'existe pas → `print("Salut", "Tom")`. 2. La ligne sous le `for` n'est **pas décalée** : Python ne sait pas quoi répéter → `    print(ami)` (4 espaces). 3. Le prénom n'est pas dans le carnet : il est écrit **sans majuscule**, et pour Python `chloe` ≠ `Chloe` → `print(amis["Chloe"])`. **Acquis** : deux erreurs sur trois expliquées et corrigées. **En cours** : une seule, ou des corrections sans explication. **Maîtrisé** : les trois.
:::

## 3. Bilan & Synthèse des Acquis

::: retenir
- `print(...)` [[affiche]] ; un texte s'écrit entre [[guillemets]].
- Une [[variable]] est une boîte avec une étiquette : `likes = likes + 25` reprend la valeur, ajoute 25 et la range dans la même boîte.
- Une [[liste]] range plusieurs valeurs : `["Tom", "Ines"]` ; `len` les compte, `append` en ajoute une.
- La boucle `for` [[répète]] les lignes décalées (l'[[indentation]]) pour chaque élément.
- Un [[dictionnaire]] est un carnet : `amis["Chloe"]` donne la liste des amis de Chloe. C'est ainsi qu'on range un réseau social.
- Un message d'erreur se lit par la [[dernière ligne]] : son nom (`NameError`, `IndentationError`, `KeyError`) dit ce qui ne va pas.
:::

## 4. Barème & Grille d'Évaluation

<!-- grille -->
