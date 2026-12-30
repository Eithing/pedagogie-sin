---
titre: "Python pas à pas (1) : afficher et ranger dans une variable"
niveau: SNT (2nde)
sequence: S3
court: Python 1 Variables
pronote:
  - pour: "2nde, TP du 1er demi-groupe (vendredi 4 décembre, 8 h)"
    titre: "S3 Les réseaux sociaux — Séance : Python pas à pas (1), afficher et ranger dans une variable"
    description: "S3, demi-groupe sur Basthon, première séance de Python, une seule notion : afficher avec print, créer une variable, la modifier et la suivre ligne par ligne. Évalué par compétences, noté /20."
  - pour: "2nde, TP du 2e demi-groupe (vendredi 8 janvier, 8 h)"
    titre: "S3 Les réseaux sociaux — Séance : Python pas à pas (1), afficher et ranger dans une variable"
    description: "S3, demi-groupe sur Basthon, première séance de Python, une seule notion : afficher avec print, créer une variable, la modifier et la suivre ligne par ligne. Compétences observées."
type: cours
duree: 55 min
bareme: 20
note_masquee: true
illustration: img/python/variable-pas-a-pas.svg
accroche: "Votre compteur d'abonnés change tout le temps. Pour le gérer, un programme a besoin d'une seule chose : une boîte où ranger un nombre, et le droit de changer ce qu'il y a dedans."
competences: [PY.1]
grille:
  - competence: "Afficher avec print"
    bo: PY.1
    questions: [1]
    acquis: "fait afficher un texte et un calcul, et sait quand mettre des guillemets"
  - competence: "Créer et utiliser une variable"
    bo: PY.1
    questions: [2]
    acquis: "prévoit ce qu'affiche un programme avec des variables, et en écrit un qui utilise ses variables dans le print"
  - competence: "Modifier une variable et la suivre pas à pas"
    bo: PY.1
    questions: [3, 4]
    acquis: "remplit juste le tableau de suivi, et écrit seul le programme du compteur sans calculer le résultat à la main"
  - competence: "Lire un message d'erreur et corriger"
    bo: PY.1
    questions: [5]
    acquis: "explique et corrige au moins deux des trois erreurs"
    maitrise: "explique et corrige les trois erreurs"
objectifs:
  - Faire afficher un texte et le résultat d'un calcul avec print
  - Créer une variable, l'utiliser, et lire le signe = comme « reçoit »
  - Suivre ligne par ligne une variable qui change (tableau de suivi)
  - Lire le nom d'un message d'erreur pour corriger son programme
prerequis:
  - Aucun en programmation
fichiers: [fichiers/python_variables/compteur_abonnes.py, fichiers/python_variables/atelier_python_variables.html]
preparation:
  - "Vérifier sur un poste du labo que `console.basthon.fr` s'ouvre et exécute `print(12 + 5)`"
  - Imprimer la fiche d'activités (1 par élève)
  - "Ouvrir le HTML de projection des diapos (F : plein écran, T : minuteur), et Basthon sur le poste professeur pour les démonstrations"
---

::: prof
**Pourquoi cette séance.** Les élèves n'ont jamais programmé. Le 3 décembre, l'enseignant a demandé d'avancer **une notion à la fois** : « on voit les variables, j'explique ; ensuite les listes, ensuite les conditions… ». Cette séance ne traite **que** de `print` et des variables. Pas de liste, pas de boucle, pas de condition : elles viendront chacune dans leur séance (voir la progression). Le TP « suggestions d'amis » vient à la fin de cette série.

**Groupe 2, vendredi 8 janvier.** Même séance que le groupe 1 le 4 décembre. La fiche n'affiche plus de note : la grille reste dans le dossier prof, à vous de décider ensuite.

**Plan B hors ligne** : si Basthon ne s'ouvre pas, double-clic sur `atelier_python_variables.html` (déposé avec la fiche). Il marche sans Internet, et explique les erreurs en français.

**Rythme** : chaque notion suit le même cycle. **J'explique** au tableau, avec une démonstration en direct sur Basthon (diapo), **ils essaient** sur Basthon et sur la fiche (activité), puis on corrige ensemble en 1 minute avant la notion suivante.

**Évaluation par compétences** : on note **un niveau par compétence** (0 non acquis, 1 en cours, 2 acquis, 3 maîtrisé), pas des points question par question. Le tableur `GRILLE_COURS_SNT_Python_Variables.xlsx` (dossier prof) calcule la note et donne le tableau des compétences par élève. Les validations à l'écran servent à fixer le niveau pendant la séance.

**Code non exécuté sur ce poste** (Python n'y est pas installé) : programmes de quelques lignes, résultats vérifiés à la main.
:::

::: prof Barème
<!-- grille -->
:::

## Faire parler Python

::: slide 3 min | Votre compteur d'abonnés
![](img/python/variable-pas-a-pas.svg){width=88%}
:::

::: dire
« Sur votre compte, le nombre d'abonnés change tout le temps : quelqu'un s'abonne, +1 ; une vidéo marche, ça double. Le réseau social ne le recalcule pas à la main : un programme **retient** ce nombre dans une **boîte** et le change quand il faut. Aujourd'hui, on apprend **une seule chose**, mais à fond : afficher, et ranger dans une boîte. » Ne pas commenter le schéma en détail : on y revient au milieu de l'heure.
:::

::: slide 4 min | print : faire afficher quelque chose | fiche
| Je tape | Python affiche |
| :--- | :--- |
| `print("Bonjour")` | `Bonjour` |
| `print(12 + 5)` | `17` |
| `print("12 + 5")` | `12 + 5` |
| `print("Le club a", 18, "membres")` | `Le club a 18 membres` |

- **Entre guillemets** : un texte, affiché **tel quel**.
- **Sans guillemets** : Python **calcule**.
- Les virgules séparent les morceaux ; Python met un espace entre eux.
:::

::: dire
Démonstration en direct sur Basthon (poste professeur) : taper les quatre lignes **une par une**, en faisant deviner la classe avant chaque exécution. Insister sur la 2e et la 3e : « même chose, avec ou sans guillemets, et le résultat n'a rien à voir ». Puis montrer une erreur : `print(Bonjour)` sans guillemets → `NameError`. « Le message est en anglais, mais on lit seulement la **dernière ligne** : son nom dit ce qui ne va pas. Ici : Python ne connaît pas de boîte qui s'appelle `Bonjour`. »
:::

::: activite 7 min | Mes premiers print | individuel
Ouvre `console.basthon.fr` (pas de compte). On écrit à **gauche**, on clique sur **Exécuter**, le résultat s'affiche à **droite**. Tape les lignes de la diapo pour vérifier, puis réponds à la question 1.
:::

::: question 1 [3 pt]
**Je montre que je sais afficher avec `print`.**

**a)** Sans Basthon, prédis ce qu'affichent `print("5 + 3")` et `print(5 + 3)`.

**b)** Sur Basthon, écris **une seule ligne** qui affiche `Le club a 18 membres, donc 9 équipes de 2`, où le 9 est **calculé** par Python à partir de 18. Recopie ta ligne.

☐ Validé par le professeur sur l'écran (b).
:::

::: reponse 4
a) `5 + 3` (entre guillemets : un texte, affiché tel quel) et `8` (sans guillemets : un calcul). b) `print("Le club a 18 membres, donc", 18 / 2, "équipes de 2")` : accepter `18 // 2` (affiche `9`) et `18 / 2` (affiche `9.0`, le dire sans pénaliser). **Acquis** : a) juste et b) qui marche avec un calcul. **En cours** : un seul des deux, ou 9 écrit à la main. **Maîtrisé** : du premier coup, sans aide.
:::

## La variable : une boîte avec une étiquette

::: slide 5 min | Une variable, c'est une boîte avec une étiquette | fiche
```python
abonnes = 120
print(abonnes)
print("abonnes")
```

- `abonnes = 120` se lit : « la boîte **abonnes** **reçoit** 120 ». Le signe `=` ne veut **pas** dire « égal » : il **range**.
- `print(abonnes)` (sans guillemets) affiche **ce qu'il y a dans la boîte** : `120`.
- `print("abonnes")` (avec guillemets) affiche le **mot** : `abonnes`.
- Une boîte peut contenir un nombre (`120`) ou un texte (`"Ines"`, avec guillemets).
- Le nom : des lettres, des chiffres et `_` ; **pas d'espace**, **pas de chiffre au début**, et on évite les accents : `nb_amis` ✔, `nb amis` ✘, `2amis` ✘.
:::

::: dire
Dessiner au tableau une boîte avec l'étiquette `abonnes` et y écrire 120. Faire dire à voix haute « abonnes **reçoit** 120 » (et jamais « abonnes égale 120 ») : c'est cette lecture qui débloque la suite de l'heure. Démonstration sur Basthon des trois lignes, en faisant deviner. Montrer ensuite `print(abonne)` (faute de frappe) → `NameError` : « une seule lettre de différence, et ce n'est plus la même boîte ».
:::

::: activite 8 min | Ranger dans des boîtes | individuel
Efface tout à gauche (**Ctrl + A**, puis **Suppr**). Réponds d'abord **sans** Basthon à la question 2 a), puis vérifie en tapant le programme.
:::

::: question 2 [4 pt]
**Je montre que je sais créer et utiliser une variable.**

**a)** Qu'affiche ce programme ? Écris les deux lignes.

```python
prenom = "Ines"
age = 15
print(prenom, "a", age, "ans")
print("prenom")
```

**b)** Sur Basthon, écris **seul** un programme qui crée deux variables, `sport` qui reçoit `"hand"` et `membres` qui reçoit `18`, puis affiche `Le club de hand a 18 membres` **en utilisant les deux variables** dans le `print` (les mots « hand » et « 18 » ne doivent pas être écrits dans le `print`). Recopie tes lignes.

☐ Validé par le professeur sur l'écran (b).
:::

::: reponse 5
a) `Ines a 15 ans`, puis `prenom` (avec guillemets : le mot, pas le contenu). b) `sport = "hand"`, `membres = 18`, `print("Le club de", sport, "a", membres, "membres")`. **Acquis** : a) juste et b) qui marche avec les deux variables. **En cours** : un seul des deux, ou « hand » et « 18 » écrits directement dans le `print`. **Maîtrisé** : du premier coup, sans aide.
:::

## Changer ce qu'il y a dans la boîte

::: slide 5 min | La boîte change : abonnes = abonnes + 30 | fiche
![](img/python/variable-pas-a-pas.svg){width=88%}

**Méthode du tableau de suivi** : une ligne par instruction, une colonne par variable ; on écrit ce qu'il y a dans chaque boîte **après** la ligne.

| Ligne | abonnes |
| :---: | :---: |
| 1 | 120 |
| 2 | 150 |
| 3 | 300 |
:::

::: dire
C'est **le** moment difficile de l'heure : prendre le temps. Lire la ligne 2 lentement : « à droite d'abord : je regarde dans la boîte, j'y trouve 120, j'ajoute 30, ça fait 150 ; ensuite je range 150 dans la boîte `abonnes`. Le 120 est effacé. » Faire la ligne 3 avec la classe, à main levée. Remplir le tableau de suivi au tableau, puis exécuter le programme sur Basthon : `300`. Question piège à poser : « en maths, `x = x + 30` est impossible. Pourquoi est-ce que ça marche ici ? » (Parce que `=` veut dire « reçoit ».)
:::

::: activite 9 min | Suivre une variable à la trace | individuel
**D'abord sur la fiche, écran éteint** : remplis le tableau de suivi de la question 3. **Ensuite**, tape le programme sur Basthon pour vérifier le dernier nombre. Si tu t'es trompé, cherche à quelle ligne.
:::

::: tableau Remplis le tableau de suivi, puis vérifie
```python
likes = 10
likes = likes + 5
bonus = 3
likes = likes * bonus
likes = likes - 1
print(likes)
```

1. **Écran éteint** : ce qu'il y a dans `likes` et `bonus` après chaque ligne.
2. **Puis Basthon** : le dernier nombre est-il le même ?
:::

::: question 3 [4 pt]
**Je montre que je sais suivre une variable pas à pas.** Remplis le tableau de suivi : ce qu'il y a dans chaque boîte **après** chaque ligne (laisse vide si la boîte n'existe pas encore). Puis écris ce que le programme affiche.

```python
likes = 10
likes = likes + 5
bonus = 3
likes = likes * bonus
likes = likes - 1
print(likes)
```

| Ligne | `likes` | `bonus` |
| :---: | :---: | :---: |
| 1 | <span style="display:inline-block;width:2.5cm;height:0.6cm"></span> | <span style="display:inline-block;width:2.5cm;height:0.6cm"></span> |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |

Le programme affiche : <span style="display:inline-block;width:3cm;border-bottom:1px solid #999"></span>
:::

::: reponse 0
| Ligne | `likes` | `bonus` |
| :---: | :---: | :---: |
| 1 | 10 | |
| 2 | 15 | |
| 3 | 15 | 3 |
| 4 | 45 | 3 |
| 5 | 44 | 3 |

Affiche `44`. Pour le niveau (avec la question 4) : tableau juste, ou une seule erreur de calcul qui se propage correctement (la méthode est comprise).
:::

## Je montre que je sais

::: activite 10 min | Le compteur d'abonnés | individuel
Deux questions, seul. La question 4 sur Basthon ; la question 5 sur la fiche, **écran éteint**.
:::

::: tableau Le compte de Yanis
1. **250** abonnés.
2. **40** s'abonnent.
3. Vidéo virale : ça **double**.
4. **15** se désabonnent.
5. Afficher `Le compte a ... abonnés`.

Une ligne par événement. **Tu ne calcules rien à la main.** Puis question 5, écran éteint.
:::

::: question 4 [6 pt]
**Je montre que je sais modifier une variable.** Écris **seul** sur Basthon le programme du compte de Yanis. Une ligne par événement, et **tu ne calcules rien à la main** : c'est Python qui calcule.

1. Le compte a **250** abonnés.
2. **40** personnes s'abonnent.
3. Une vidéo devient virale : le nombre d'abonnés **double**.
4. **15** personnes se désabonnent.
5. Le programme affiche `Le compte a ... abonnés`, avec le bon nombre.

Recopie ton programme, et le nombre affiché.

☐ Validé par le professeur sur l'écran.
:::

::: reponse 6
```python
abonnes = 250
abonnes = abonnes + 40
abonnes = abonnes * 2
abonnes = abonnes - 15
print("Le compte a", abonnes, "abonnés")
```
Affiche `Le compte a 565 abonnés` ((250 + 40) × 2 − 15). Accepter tout nom de variable correct. **Acquis** (avec la question 3) : le programme marche, une ligne par événement, sans résultat calculé à la main. **En cours** : `print(565)` ou résultat écrit à la main, ou une seule ligne de calcul `(250 + 40) * 2 - 15` (juste, mais sans modifier la variable), ou un programme qui ne marche qu'avec beaucoup d'aide. **Maîtrisé** : tableau de la question 3 juste et programme juste du premier coup, sans aide.
:::

::: question 5 [3 pt]
**Je montre que je sais lire un message d'erreur.** Écran éteint. Pour chaque programme : ce qui ne va pas, en une phrase, et la ligne corrigée.

| Programme | Message de Python | Ce qui ne va pas | Ligne corrigée |
| :--- | :--- | :--- | :--- |
| `print(Salut)` | `NameError: name 'Salut' is not defined` | <span style="display:inline-block;width:4cm;height:1.2cm"></span> | <span style="display:inline-block;width:3.4cm;height:1.2cm"></span> |
| `abonnes = 120`<br>`print(abonne)` | `NameError: name 'abonne' is not defined` | <span style="display:inline-block;width:4cm;height:1.2cm"></span> | <span style="display:inline-block;width:3.4cm;height:1.2cm"></span> |
| `nb amis = 3` | `SyntaxError: invalid syntax` | <span style="display:inline-block;width:4cm;height:1.2cm"></span> | <span style="display:inline-block;width:3.4cm;height:1.2cm"></span> |
:::

::: reponse 0
1\. Il manque les **guillemets** : sans eux, Python cherche une boîte `Salut`, qui n'existe pas → `print("Salut")`. 2. **Faute de frappe** : la boîte s'appelle `abonnes`, avec un s → `print(abonnes)`. 3. **Espace dans le nom** de la variable, interdit → `nb_amis = 3`. **Acquis** : deux sur trois expliquées et corrigées. **En cours** : une seule, ou des corrections sans explication. **Maîtrisé** : les trois.
:::

::: retenir 4 min | projeter
- `print(...)` [[affiche]]. Entre [[guillemets]] : un texte, affiché tel quel ; sans guillemets : Python calcule, ou affiche le contenu d'une variable.
- Une [[variable]] est une boîte avec une étiquette. `abonnes = 120` se lit « abonnes [[reçoit]] 120 ».
- `abonnes = abonnes + 30` : on calcule d'abord à droite avec l'ancienne valeur, puis on range le résultat dans la boîte ; l'ancienne valeur est [[effacée]].
- Pour comprendre un programme, on le suit ligne par ligne avec un [[tableau de suivi]].
- Un message d'erreur se lit par sa [[dernière ligne]] : `NameError` = Python ne connaît pas ce nom (guillemets oubliés, faute de frappe).
:::

::: dire
Faire lire la trace écrite **projetée** par trois élèves (elle n'est pas sur la fiche, pour tenir en 4 pages : elle est dans le PDF des diapos, à déposer sur l'ENT). Annoncer la suite : « La prochaine fois, une boîte ne suffira plus : pour ranger **tous** vos amis, il faudra une **liste**. » Ramasser les fiches.
:::
