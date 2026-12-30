---
titre: "Python pas à pas (2) : les listes"
niveau: SNT (2nde)
sequence: S3
court: Python 2 Listes
pronote:
  - pour: "2nde, TP du 1er demi-groupe (vendredi 15 janvier, 8 h)"
    titre: "S3 Les réseaux sociaux — Séance : Python pas à pas (2), les listes"
    description: "S3, demi-groupe sur poste (Basthon, Python 3), une seule notion : créer une liste, lire un élément par son indice, connaître sa longueur, ajouter, modifier et retirer un élément. Compétences observées."
    modalites: &modalites "Séance guidée en demi-groupe, travail individuel sur poste informatique (Basthon, ou atelier Python hors ligne). Démarche : prévoir, exécuter, comparer, corriger."
    objectifs: &objectifs
      - "Créer une liste et lire un élément par son indice"
      - "Utiliser la longueur d'une liste"
      - "Ajouter, modifier et retirer un élément"
      - "Lire un message d'erreur pour corriger son programme"
  - pour: "2nde, TP du 2e demi-groupe (vendredi 22 janvier, 8 h)"
    titre: "S3 Les réseaux sociaux — Séance : Python pas à pas (2), les listes"
    description: "S3, demi-groupe sur poste (Basthon, Python 3), une seule notion : créer une liste, lire un élément par son indice, connaître sa longueur, ajouter, modifier et retirer un élément. Compétences observées."
    modalites: *modalites
    objectifs: *objectifs
type: cours
duree: 55 min
bareme: 20
note_masquee: true
illustration: img/python/liste-cases.svg
accroche: "Une variable garde un ami. Pour en garder trois cents, il faudrait trois cents variables… ou une seule liste."
competences: [PY.1]
grille:
  - competence: "Lire dans une liste (indice, longueur)"
    bo: PY.1
    questions: [1]
    acquis: "prévoit au moins trois affichages sur quatre, et sait que la première case porte le numéro 0"
    maitrise: "tout juste, et explique pourquoi le dernier indice est la longueur moins 1"
  - competence: "Créer et compléter une liste"
    bo: PY.1
    questions: [2]
    acquis: "crée une liste de textes, ajoute deux éléments avec append et affiche la longueur calculée par Python"
    maitrise: "seul et du premier coup"
  - competence: "Suivre et modifier une liste"
    bo: PY.1
    questions: [3]
    acquis: "écrit le programme du compte, avec un ajout, un remplacement et un retrait"
    maitrise: "avait prévu juste le contenu de la liste à chaque ligne"
  - competence: "Lire un message d'erreur et corriger"
    bo: PY.1
    questions: [4]
    acquis: "explique et corrige deux erreurs sur trois"
    maitrise: "les trois, y compris celle qui n'affiche aucun message"
objectifs:
  - Ranger plusieurs valeurs dans une seule variable, une liste
  - Lire une case par son numéro, à partir de 0
  - Ajouter, changer, retirer un élément
  - Comprendre l'erreur IndexError
prerequis:
  - "« Python pas à pas (1) » : print et les variables"
fichiers: [fichiers/python_listes/liste_amis.py, fichiers/python_listes/atelier_python_listes.html]
preparation:
  - "Déposer `liste_amis.py` et `atelier_python_listes.html` sur Pronote ; imprimer la fiche (1 par élève)"
  - "Vérifier sur un poste du labo que `console.basthon.fr` s'ouvre ; sinon, plan B : double-clic sur `atelier_python_listes.html`"
  - "Ouvrir les diapos (F : plein écran, T : minuteur) et Basthon sur le poste du professeur"
---

::: prof
**Place de la séance.** Suite de « Python pas à pas (1) ». **Une seule notion : la liste.** La boucle et la condition ne sont pas au programme de l'heure ; la boucle `for` n'apparaît que dans le défi ★. Les listes d'amis préparent le TP « suggestions d'amis », qui vient à la fin de la série.

| Vendredi, 8 h | Groupe | Séance |
| :--- | :--- | :--- |
| 8 janvier | groupe 2 | Python 1, variables |
| **15 janvier** | **groupe 1** | **Python 2, listes** |
| **22 janvier** | **groupe 2** | **Python 2, listes** |

**Pour le groupe 1**, les variables datent du 4 décembre : commencer par le rappel de la première diapo.

**Noter ou non.** Rien n'est annoncé. Chaque activité se termine par « Montre au professeur » : cocher un niveau dans la grille (fin de la fiche prof, tableur `GRILLE_`). Une question non faite se laisse vide.

**À demander sur le poste** : « Affiche le **dernier** ami » (`amis[2]` pour trois amis), « Ajoute ton prénom, devant moi », « Pourquoi 0 et pas 1 ? » (l'indice compte les cases déjà passées).

**Plan B hors ligne** : `atelier_python_listes.html` marche sans Internet et explique les erreurs en français. Tous les programmes de cette fiche y ont été exécutés le 30 décembre.

**Si le temps manque** : la question 4 se fait à l'oral, message projeté.
:::

::: prof Barème
<!-- grille -->
:::

::: prof Corrigé du défi
```python
amis = ["Lea", "Tom", "Ines"]
for ami in amis:
    print("Bonjour", ami)
```

Affiche `Bonjour Lea`, `Bonjour Tom`, `Bonjour Ines`. Sans la boucle, il faudrait une ligne par ami ; ici le programme ne change pas, même avec 300 amis.
:::

## Plusieurs valeurs, une seule boîte

::: slide 3 min | Trois cents amis, trois cents variables ?
<div class="grand-code">

```python
ami1 = "Lea"
ami2 = "Tom"
ami3 = "Ines"
```

</div>

1. Rappel : que veut dire le signe `=` ?
2. Quel est le problème si le compte a **300** amis ?
:::

::: dire
Rappel d'une minute : « `ami1` **reçoit** "Lea" ». Puis la question 2 : il faudrait 300 lignes, et le programme ne saurait pas compter ses amis. « Il nous faut une boîte avec des **cases**. »
:::

::: slide 4 min | Une liste : des cases numérotées | fiche
![](img/python/liste-cases.svg){width=70%}
:::

::: dire
Démonstration en direct sur Basthon, en faisant deviner à chaque fois : `print(amis)`, puis `print(amis[0])`, puis `print(amis[1])`, puis `print(len(amis))`. Presque tous diront « Lea » pour `amis[1]` : c'est voulu. « Python compte à partir de **0**. Pour Lea, on n'a passé **aucune** case. » Montrer les trois signes : crochets autour, guillemets pour les textes, virgules entre les éléments.
:::

::: activite 9 min | Je prévois, puis je vérifie | individuel
Question 1 : d'abord sur la fiche, **écran éteint**. Ensuite, ouvre Basthon et vérifie.
:::

::: objectif
**Je vais** lire ce qu'il y a dans une liste.

**Je commence par** écrire le numéro sous chaque case, en partant de **0**.

**C'est réussi quand** mes quatre prévisions sont celles de Python, ou que j'ai compris mon erreur.
:::

::: tableau Je prévois, puis je vérifie
<div class="grand-code">

```python
sports = ["foot", "danse", "judo", "boxe"]
print(sports[0])
print(sports[2])
print(len(sports))
print(sports[len(sports) - 1])
```

</div>

**Écran éteint** d'abord. Puis `console.basthon.fr` : à gauche on écrit, **Exécuter**.
:::

::: question 1 [5 pt]
Qu'affiche chaque ligne ? Prévois, puis vérifie.

```python
sports = ["foot", "danse", "judo", "boxe"]
print(sports[0])
print(sports[2])
print(len(sports))
print(sports[len(sports) - 1])
```

| | `sports[0]` | `sports[2]` | `len(sports)` | `sports[len(sports) - 1]` |
| :--- | :---: | :---: | :---: | :---: |
| Je prévois | <span style="display:inline-block;width:2.4cm;height:0.7cm"></span> | <span style="display:inline-block;width:2.4cm;height:0.7cm"></span> | <span style="display:inline-block;width:2.4cm;height:0.7cm"></span> | <span style="display:inline-block;width:3cm;height:0.7cm"></span> |
| Python affiche | <span style="display:inline-block;width:2.4cm;height:0.7cm"></span> | | | |

La liste a 4 éléments. Pourquoi le dernier porte-t-il le numéro 3 ?
:::

::: reponse 2
`foot`, `judo`, `4`, `boxe`. On compte à partir de 0 : les quatre cases portent les numéros 0, 1, 2, 3. **En cours** : décalage d'une case partout (« foot » pour 1). **Acquis** : trois prévisions justes. **Maîtrisé** : tout, et le « moins 1 » expliqué.
:::

## Ajouter un ami

::: slide 4 min | append : une case de plus, à la fin | fiche
```python
amis = ["Lea", "Tom", "Ines"]
amis.append("Sam")
print(amis)
print("J'ai", len(amis), "amis")
```

Affiche `['Lea', 'Tom', 'Ines', 'Sam']`, puis `J'ai 4 amis`.

- `append` veut dire « ajouter à la fin ».
- Un **point** entre le nom de la liste et `append`.
- On ne réécrit pas `amis = …` : la liste a **déjà** changé.
:::

::: dire
Démonstration : exécuter, puis ajouter une deuxième ligne `append` et faire deviner la longueur. Montrer que `len` se met à jour tout seul : c'est l'intérêt. Montrer aussi l'erreur `amis.append(Sam)` : `NameError`, « Python cherche une boîte qui s'appelle Sam : il manque les guillemets ».
:::

::: activite 10 min | La liste de Yanis | individuel
Efface tout (**Ctrl + A**, **Suppr**), puis question 2, sur Basthon.
:::

::: objectif
**Je vais** créer une liste et lui ajouter des amis.

**Je commence par** écrire la première ligne : le nom de la liste, `=`, puis les crochets.

**C'est réussi quand** Python affiche `Yanis a 4 amis`, et que j'ai laissé Python compter.
:::

::: tableau La liste de Yanis
1. Une liste `amis` avec deux amis : `"Adam"` et `"Lina"`.
2. Ajouter `"Noah"`, puis `"Sofia"`.
3. Afficher la liste.
4. Afficher `Yanis a 4 amis` : le 4 est **calculé** par Python.
5. Afficher seulement le **dernier** ami.
:::

::: question 2 [5 pt]
Écris le programme de Yanis : **1.** une liste `amis` avec `"Adam"` et `"Lina"` ; **2.** ajoute `"Noah"`, puis `"Sofia"`, avec `append` ; **3.** affiche la liste ; **4.** affiche `Yanis a 4 amis`, sans écrire toi-même le 4 ; **5.** affiche seulement le dernier ami.

Recopie ton programme. **Montre au professeur.**
:::

::: reponse 7
```python
amis = ["Adam", "Lina"]
amis.append("Noah")
amis.append("Sofia")
print(amis)
print("Yanis a", len(amis), "amis")
print(amis[3])
```

Accepter `amis[len(amis) - 1]` ou `amis[-1]`. **En cours** : liste créée mais 4 écrit à la main, ou `append` avec aide. **Acquis** : lignes 1 à 4 justes. **Maîtrisé** : tout, seul.
:::

## Changer et retirer

::: slide 4 min | Remplacer une case, retirer un ami | fiche
```python
amis = ["Lea", "Tom", "Ines"]
amis[1] = "Thomas"
amis.remove("Lea")
print(amis)
```

- `amis[1] = "Thomas"` : la case 1 **reçoit** un autre texte.
- `amis.remove("Lea")` : Lea est retirée, et **tout le monde avance** d'une case.

Affiche `['Thomas', 'Ines']`. Qui est maintenant dans la case 0 ?
:::

::: dire
Dessiner les trois cases au tableau et les modifier à la craie, ligne après ligne. Insister sur le décalage : après `remove`, Thomas passe de la case 1 à la case 0. « Après un retrait, les numéros ont changé. »
:::

::: activite 10 min | Demandes d'amis | individuel
Question 3 : le tableau sur la fiche, puis le programme sur Basthon.
:::

::: objectif
**Je vais** faire évoluer une liste, étape par étape.

**Je commence par** écrire sur la fiche ce que contient la liste après chaque événement.

**C'est réussi quand** Python affiche la même liste que ma dernière ligne.
:::

::: tableau Demandes d'amis
Au départ : `demandes = ["Zoe", "Hugo", "Maya"]`

1. **Karim** envoie une demande.
2. **Zoe** annule la sienne.
3. **Hugo** change de pseudo : il devient `"Hugo59"`.
4. Afficher la liste, puis le **nombre** de demandes.
:::

::: question 3 [6 pt]
Un compte reçoit des demandes d'amis. Écris d'abord ce que contient la liste après chaque événement, puis le programme.

| Événement | Contenu de la liste `demandes` |
| :--- | :--- |
| Départ | `"Zoe"`, `"Hugo"`, `"Maya"` |
| Karim envoie une demande | <span style="display:inline-block;width:9cm;height:0.7cm"></span> |
| Zoe annule la sienne | |
| Hugo change de pseudo : `"Hugo59"` | |

Recopie ton programme ; il affiche la liste, puis le nombre de demandes. **Montre au professeur.**
:::

::: reponse 7
Zoe, Hugo, Maya, Karim ; puis Hugo, Maya, Karim ; puis Hugo59, Maya, Karim.

```python
demandes = ["Zoe", "Hugo", "Maya"]
demandes.append("Karim")
demandes.remove("Zoe")
demandes[0] = "Hugo59"
print(demandes)
print(len(demandes))
```

Affiche `['Hugo59', 'Maya', 'Karim']` puis `3`. Erreur révélatrice : `demandes[1] = "Hugo59"` remplace Maya, car Hugo est passé dans la case 0. **En cours** : ajout seul. **Acquis** : les trois opérations. **Maîtrisé** : le tableau était juste avant d'exécuter.
:::

## Quand ça ne marche pas

::: activite 8 min | Trois programmes en panne | individuel
Question 4, sur la fiche, écran éteint. Fini ? Le défi ★ est en dessous.
:::

::: objectif
**Je vais** comprendre une erreur à partir du message.

**Je commence par** lire le **dernier** mot rouge : `IndexError` ou `NameError` ?

**C'est réussi quand** j'ai corrigé la ligne, et dit pourquoi elle ne marchait pas.
:::

::: tableau Trois programmes en panne
Départ : `amis = ["Lea", "Tom", "Ines"]`

1. `print(amis[3])` → `IndexError: list index out of range`
2. `amis.append(Sam)` → `NameError: name 'Sam' is not defined`
3. `amis = ["Lea", "Tom" "Ines"]` puis `print(len(amis))` → affiche `2`

**Pourquoi ? Et la correction ?**
:::

::: question 4 [4 pt]
Départ : `amis = ["Lea", "Tom", "Ines"]`. Explique et corrige.

| Ligne | Ce que dit Python | Ce qui ne va pas | Ligne corrigée |
| :--- | :--- | :--- | :--- |
| `print(amis[3])` pour afficher Ines | `IndexError: list index out of range` | <span style="display:inline-block;width:4cm;height:1.1cm"></span> | <span style="display:inline-block;width:3.6cm;height:1.1cm"></span> |
| `amis.append(Sam)` | `NameError: name 'Sam' is not defined` | <span style="display:inline-block;width:4cm;height:1.1cm"></span> | |
| `amis = ["Lea", "Tom" "Ines"]`<br>`print(len(amis))` | affiche `2`, sans erreur | <span style="display:inline-block;width:4cm;height:1.1cm"></span> | |

**★ Défi** : tape ce programme, puis change la liste. Que fait la ligne `for` ?

```python
for ami in amis:
    print("Bonjour", ami)
```
:::

::: reponse 0
1\. La case 3 n'existe pas : les numéros vont de 0 à 2 → `print(amis[2])`. 2. Il manque les guillemets : Python cherche une variable `Sam` → `amis.append("Sam")`. 3. Il manque une virgule : Python colle les deux textes, `"TomInes"` → `["Lea", "Tom", "Ines"]`. C'est la plus sournoise, car il n'y a **aucun** message. **En cours** : une. **Acquis** : deux. **Maîtrisé** : les trois.
:::

::: retenir 3 min
- Une [[liste]] range plusieurs valeurs dans une seule variable : `amis = ["Lea", "Tom", "Ines"]`.
- Les cases sont numérotées à partir de [[0]] : `amis[0]` est la première.
- `len(amis)` donne le [[nombre]] d'éléments.
- `amis.append("Sam")` [[ajoute]] à la fin, `amis.remove("Lea")` [[retire]], `amis[1] = "Thomas"` [[remplace]].
- `IndexError` : le numéro demandé [[n'existe pas]].
:::

::: dire
Ramasser les fiches. « La prochaine fois : comment faire une chose pour **chaque** ami, sans l'écrire trois cents fois. »
:::
