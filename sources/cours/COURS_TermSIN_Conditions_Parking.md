---
titre: "Le panneau du parking : if, elif, else sans se tromper"
niveau: Term STI2D SIN
sequence: T2
court: Panneau du parking
pronote:
  pour: "TSTI2D2 + TSTI2D3, heure commune (vendredi 4 décembre)"
  titre: "T2 Traiter l'information par programme — Séance : le panneau du parking, if / elif / else sans se tromper"
  description: "Reprise des conditions, heure commune D2 + D3, sur table, sans PC : exécuter à la main un if / elif / else, trouver pourquoi l'ordre des tests fait mentir le panneau du parking, écrire le calcul du tarif. Défis bonus pour ceux qui finissent tôt. Fiche notée /20 par compétences."
type: cours
duree: 55 min
bareme: 20
illustration: img/conditions/panneau-elif.svg
accroche: "Samedi, le parking du lycée était plein, et le panneau affichait « PRESQUE COMPLET ». Les voitures sont entrées, ont tourné, et sont ressorties. Le capteur comptait juste : c'est le programme qui mentait."
competences: [CO5.8-SIN2, 2.4.3b, 4.3.5b, 4.3.5c]
grille:
  - competence: "Prévoir ce qu'affiche un if / elif / else"
    bo: 2.4.3b
    questions: [1, 4]
    acquis: "donne le bon affichage pour au moins quatre valeurs sur cinq, y compris une valeur à la limite (10 ou 11)"
    maitrise: "les cinq valeurs justes, la question du quiz juste, et sait dire qu'un seul message s'affiche"
  - competence: "Trouver et corriger une erreur dans l'ordre ou l'enchaînement des tests"
    bo: 4.3.5c
    questions: [2, 5]
    acquis: "explique pourquoi le panneau ment avec 0 place (le premier test vrai gagne) et propose un ordre qui corrige"
    maitrise: "explique aussi pourquoi deux messages s'affichent avec deux if, corrige avec elif, et la question du quiz juste"
  - competence: "Écrire un if / elif / else à partir d'un cahier des charges"
    bo: CO5.8-SIN2
    questions: [3, 6, 7]
    acquis: "programme du tarif qui donne le bon prix pour au moins trois durées de test sur quatre, avec deux-points et indentation"
    maitrise: "les quatre durées justes, limites comprises (30 et 120 min), else sans condition, et les deux questions du quiz"
objectifs:
  - Prévoir ce qu'affiche un programme avec if / elif / else
  - Expliquer pourquoi l'ordre des tests change le résultat, et le corriger
  - Écrire un if / elif / else qui respecte un cahier des charges, bornes comprises
prerequis:
  - "Avoir déjà vu if / else (D2 : « le moteur des jeux vidéo » et le jeu des réflexes ; D3 : le lampadaire pas à pas)"
preparation:
  - "Imprimer la fiche d'activités (1 par élève) et **écrire le nom de chaque élève en haut de sa fiche**, puis poser les fiches sur les tables **avant** l'arrivée des élèves, en rangées face au tableau (plan de classe : séparer ceux qui se chamaillent, alterner D2 et D3, les rapides du 27 au premier rang) ; déposer le PDF sur l'ENT pour les absents"
  - "Prévoir des stylos verts pour la correction ; les réponses s'écrivent au bleu ou au noir"
  - "Écrire au tableau, avant l'entrée : « 3 missions + 1 quiz. Seul, en silence. Fini en avance ? Les défis ★ » et « Sacs par terre, téléphones dans le sac »"
  - "Pas de PC élèves (décision du 20 novembre) : tout se fait sur la fiche, le programme s'exécute à la main"
---

::: prof
**Pourquoi cette séance.** Le 3 décembre, l'enseignant a décidé de ne plus faire de réseau à l'heure commune et de revenir sur les conditions, parce que le `elif` pose problème. Les D3 butent sur l'étape du crépuscule du lampadaire, où tout se joue sur **l'ordre des tests**. Les D2 ont vu `if / elif / else` dans le jeu vidéo, sans toujours comprendre qu'**un seul** bloc s'exécute. Cette heure ne traite que de ça, dans le décor du parking que les deux classes connaissent.

**Trois idées, une par mission** :

1. on teste de haut en bas, le premier test vrai gagne, les autres ne sont pas lus ;
2. l'ordre compte : un test trop large placé en premier « vole » les cas suivants ; deux `if` à la suite, ce sont deux décisions, pas une ;
3. pour écrire : lister les cas, du plus étroit au plus large, puis `else` pour le reste.

**Le cadre du 27 novembre, inchangé** : seul, en silence, une mission à la fois, réponses au bleu, correction au vert (seul le bleu compte).

**Différenciation** : chaque mission se termine par un **défi ★**, et une **mission expert** (le crépuscule du lampadaire) suit la mission 3. La fiche est sur 20 sans les défis ; chaque défi réussi rapporte **+0,5**, jusqu'à **+2**, plafond 20 ; on ne commence un défi qu'une fois la mission finie.

**Évaluation par compétences** : un **niveau par compétence** (0 non acquis, 1 en cours, 2 acquis, 3 maîtrisé), à partir de la mission et des questions du quiz qui s'y rattachent. Le tableur `GRILLE_COURS_TermSIN_Conditions_Parking.xlsx` (dossier prof) calcule la note sur 20 et donne le tableau des compétences par élève, D2 et D3 mêlés. Les défis ★ ne changent pas les niveaux : on ajoute le bonus à la main sur la note du tableur.

**Code non exécuté sur ce poste** (Python n'y est pas installé) : programmes de quelques lignes, résultats vérifiés à la main.
:::

::: prof Barème
<!-- grille -->

| Mission | Questions | Compétence |
| :--- | :--- | :--- |
| 1. Le panneau, à la main | Q1, quiz Q4 | Prévoir ce qu'affiche un if / elif / else |
| 2. Le bug du samedi | Q2, quiz Q5 | Trouver et corriger une erreur dans l'ordre des tests |
| 3. Le tarif du parking | Q3, quiz Q6 et Q7 | Écrire un if / elif / else |
| Défis ★ (bonus) | défis 1 à 3 et mission expert | +0,5 chacun, ajoutés à la note, plafond 20 |
:::

::: prof Corrigé des défis
- **Défi 1** : « PRESQUE COMPLET » s'affiche pour `places` de **1 à 10**. Le 0 a déjà été pris par le premier test, et au-delà de 10 c'est `else`.
- **Défi 2** : par exemple `if places > 10:` LIBRE, `elif places > 0:` PRESQUE COMPLET, `else:` COMPLET. Accepter tout ordre qui donne les bons affichages pour 0, 7, 10, 11 et 40.
- **Défi 3** : le test `if abonne == True:` (ou `if abonne:`) se place **en premier**, `tarif = 0`. Placé plus bas, un abonné resté 3 h paierait 5 €, parce qu'un test de durée aurait gagné avant.
- **Mission expert** : `if n > 3413:` nuit, 100 % ; `elif n > 2500:` crépuscule, 10 % ; `else:` jour, 0 %. Si on teste `n > 2500` en premier, la nuit (3 800, qui est aussi plus grand que 2 500) tombe dans le crépuscule : la lampe reste à 10 % toute la nuit. C'est exactement l'étape où les D3 se sont arrêtés le 1er décembre.
:::

## Le panneau qui ment

::: slide 3 min | Samedi, le panneau a menti
![](img/conditions/panneau-elif.svg){width=88%}
:::

::: dire
**L'accroche (2 min)** : « Samedi, le parking du lycée était plein. Zéro place. Et le panneau à l'entrée affichait : PRESQUE COMPLET. Les voitures sont entrées, ont fait le tour, sont ressorties. Le capteur comptait juste : zéro. C'est le programme qui mentait, à cause de trois lignes dans le mauvais ordre. À la fin de l'heure, vous saurez pourquoi, et vous saurez l'écrire juste. »

**Le contrat, en 1 minute** : « Trois missions et un quiz, seul, en silence. Réponses au bleu, correction au vert : seul le bleu compte. La fiche est sur 20. Fini en avance ? Le défi ★ : un demi-point de bonus. Pas de défi tant que la mission n'est pas finie. »
:::

::: slide 5 min | if, elif, else : le premier test vrai gagne | fiche
```python
places = 7                     # donne par le capteur
if places == 0:                # test 1
    print("COMPLET")
elif places <= 10:             # test 2, lu seulement si le test 1 est faux
    print("PRESQUE COMPLET")
else:                          # aucun test vrai : tous les autres cas
    print("LIBRE")
```

- On lit les tests **de haut en bas**. Le **premier vrai** gagne : son bloc s'exécute, **les suivants ne sont même pas lus**.
- **Un seul** message s'affiche, toujours.
- `else` **n'a pas de test** : il prend tout ce qui reste.
- `==` compare (« est-ce égal ? »), `=` range dans une variable. `<=` veut dire « inférieur **ou égal** ».
:::

::: dire
**Au tableau**, exécuter à voix haute avec `places = 7` : « Test 1 : 7 égal 0 ? Faux, je descends. Test 2 : 7 inférieur ou égal à 10 ? Vrai : j'affiche PRESQUE COMPLET, et **je saute tout le reste**, le else n'est même pas lu. » Puis demander à la classe, en chœur : « Et avec 0 ? » (COMPLET, et on s'arrête là, même si 0 est aussi ≤ 10). Insister sur cette phrase, la laisser écrite au tableau toute l'heure : **le premier vrai gagne**.
:::

## Mission 1 : le panneau, à la main

::: activite 8 min | Mission 1 : le panneau, à la main | individuel
Seul, en silence, au stylo bleu. Exécutez le programme de la diapo à la main pour chaque valeur. Fini ? Le défi ★ 1.
:::

::: tableau Mission 1 : à vous
| `places` | 40 | 7 | 0 | 10 | 11 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Le panneau affiche | ? | ? | ? | ? | ? |

Pour chaque valeur : test 1 vrai ou faux ? test 2 vrai, faux, ou **pas lu** ?
:::

:::: question 1 [5 pt]
On reprend le programme du panneau (encadré ci-dessus). Pour chaque nombre de places donné par le capteur, écrivez le test qui gagne et ce qu'affiche le panneau.

| `places` | Test 1 `places == 0` : vrai ou faux ? | Test 2 `places <= 10` : vrai, faux, ou pas lu ? | Le panneau affiche |
| :---: | :---: | :---: | :--- |
| 40 | | | |
| 7 | | | |
| 0 | | | |
| 10 | | | |
| 11 | | | |

**★ Défi 1 (bonus) : seulement si la mission 1 est finie**

Pour quelles valeurs de `places` le panneau affiche-t-il « PRESQUE COMPLET » ? Donnez la plus petite et la plus grande, et expliquez.

::: zone 2
:::
::::

::: reponse 0
40 : faux, faux, LIBRE. 7 : faux, vrai, PRESQUE COMPLET. 0 : vrai, **pas lu**, COMPLET. 10 : faux, vrai, PRESQUE COMPLET (`<=` compte le 10). 11 : faux, faux, LIBRE. Erreurs typiques : 0 donne « COMPLET et PRESQUE COMPLET » (l'élève lit tous les tests) ; 10 donne LIBRE (confusion `<` et `<=`). **En cours** : deux ou trois lignes justes. **Acquis** : quatre lignes justes, dont 10 ou 11. **Maîtrisé** : les cinq, avec « pas lu » pour 0, et Q4 juste.
:::

::: dire
Correction au tableau à la fin des 8 minutes : « Stylos bleus posés, défis compris. » Faire dire chaque ligne par un élève différent, D2 puis D3. S'arrêter sur **0** (« le test 2 n'est même pas lu ») et sur **10** (« inférieur **ou égal** »). Les élèves corrigent au vert.
:::

## Mission 2 : le bug du samedi

::: slide 4 min | Pourquoi l'ordre compte | fiche
**Le programme de samedi** : le technicien a changé l'ordre des tests.

```python
if places <= 10:
    print("PRESQUE COMPLET")
elif places == 0:
    print("COMPLET")
else:
    print("LIBRE")
```

- Un test **large** placé en premier **vole** les cas des tests suivants.
- Règle : on range les tests **du plus étroit au plus large**.
- Deux `if` à la suite, ce sont **deux décisions séparées** : les deux peuvent s'exécuter. Avec `elif`, une seule.
:::

::: dire
**Ne pas donner la réponse.** « Voilà le programme qui tournait samedi. Le capteur dit 0. Qu'est-ce qui s'affiche ? Ne répondez pas : c'est la mission 2. » Montrer seulement du doigt la ligne `if places <= 10:` en disant « regardez bien ce test-là, et posez-vous la question : est-ce que 0 est inférieur ou égal à 10 ? »
:::

::: activite 10 min | Mission 2 : le bug du samedi | individuel
Seul, en silence. Trouvez pourquoi le panneau a menti, corrigez, puis analysez la deuxième version du technicien. Fini ? Le défi ★ 2.
:::

::: tableau Mission 2 : à vous
| | La question |
| :--- | :--- |
| **a)** | Programme de samedi, 0 place : qu'affiche le panneau ? Pourquoi ? |
| **b)** | Réécrivez-le dans le bon ordre. |
| **c)** | Version avec deux `if` : qu'affiche-t-elle avec 0 ? Quel mot changer ? |
:::

:::: question 2 [5 pt]
**a)** Avec le programme de samedi (encadré ci-dessus) et `places = 0` : qu'affiche le panneau ? Expliquez pourquoi le test `places == 0` ne sert jamais.

::: zone 3
:::

**b)** Réécrivez le programme dans le bon ordre.

::: zone 6
:::

**c)** Le technicien essaie une autre version, avec **deux `if`** :

```python
if places == 0:
    print("COMPLET")
if places <= 10:
    print("PRESQUE COMPLET")
else:
    print("LIBRE")
```

Avec `places = 0`, qu'affiche le panneau ? Pourquoi ? Quel mot faut-il changer, et en quoi ?

::: zone 3
:::

**★ Défi 2 (bonus) : seulement si la mission 2 est finie**

Écrivez une autre version juste, qui commence par `if places > 10:`.

::: zone 5
:::
::::

::: reponse 0
a) « PRESQUE COMPLET » : 0 est inférieur ou égal à 10, donc le premier test est vrai, il gagne, et `elif places == 0` n'est jamais lu. Tout cas où `places == 0` est vrai a déjà été pris par `places <= 10`. b) L'ordre de la diapo du début : `if places == 0` COMPLET, `elif places <= 10` PRESQUE COMPLET, `else` LIBRE. c) Les deux messages, « COMPLET » puis « PRESQUE COMPLET » : le deuxième `if` est une nouvelle décision, testée même si la première était vraie. Il faut changer le deuxième `if` en `elif`. **En cours** : l'affichage de a) est juste mais l'explication manque, ou bien seul b) est juste. **Acquis** : a) expliqué par « le premier test vrai gagne » et b) juste. **Maîtrisé** : en plus, c) expliqué et corrigé avec `elif`, et Q5 juste.
:::

::: dire
Correction au tableau : « Stylos bleus posés. » Pour a), faire venir un élève qui exécute à voix haute avec 0. Pour c), écrire au tableau, côte à côte, `if … if …` (« deux décisions ») et `if … elif …` (« une seule décision »). Dire : « C'est **le** bug des débutants, et aussi celui de professionnels fatigués. »
:::

## Mission 3 : le tarif du parking

::: slide 3 min | Écrire des conditions : la méthode | fiche
1. **Lister les cas** du cahier des charges, avec leurs **bornes** (« jusqu'à 30 min » : 30 est compris, donc `<=`).
2. **Ranger du plus étroit au plus large** : le premier `if`, puis les `elif`.
3. **`else`** pour le dernier cas, **sans condition**.
4. **Vérifier** avec des valeurs de test, surtout **les limites** (30, 31, 120…).

N'oubliez pas les **deux-points** `:` et le **décalage** (4 espaces) de chaque bloc.
:::

::: activite 12 min | Mission 3 : le tarif du parking | individuel
Seul, en silence. Écrivez le programme du tarif, puis vérifiez-le à la main avec les quatre durées. Fini ? Le défi ★ 3, puis la mission expert.
:::

::: tableau Le cahier des charges du tarif | fiche
| Durée de stationnement | Tarif |
| :--- | :---: |
| jusqu'à 30 min (compris) | gratuit, 0 € |
| de 31 min à 2 h (120 min, compris) | 2 € |
| de 121 min à 4 h (240 min, compris) | 5 € |
| plus de 4 h | 10 € |

La borne de sortie connaît la durée en minutes, dans la variable `duree`.
:::

:::: question 3 [6 pt]
**a)** Complétez le programme : il range le bon prix dans la variable `tarif`, puis l'affiche.

```python
duree = 95    # en minutes, donne par la borne de sortie
tarif = 0    # TODO : remplacer par le if / elif / else qui range le bon prix

print("A payer :", tarif, "euros")
```

::: zone 8
:::

**b)** Exécutez **votre** programme à la main.

| `duree` | Le test qui gagne | `tarif` |
| :---: | :--- | :---: |
| 30 | | |
| 31 | | |
| 120 | | |
| 500 | | |

**★ Défi 3 (bonus) : seulement si la mission 3 est finie**

Les **abonnés** ne paient jamais : la variable `abonne` vaut `True` ou `False`. Où placez-vous le test `if abonne == True:` dans votre programme ? Pourquoi à cet endroit ?

::: zone 3
:::

**★ Mission expert (bonus) : le crépuscule du lampadaire**

Le capteur du lampadaire donne $n$ (plus $n$ est grand, plus il fait sombre). Nuit si $n > 3\,413$ : lampe à 100 %. Crépuscule si $n > 2\,500$ (sans être la nuit) : 10 %. Sinon, jour : 0 %. Écrivez le `if / elif / else` qui range le bon pourcentage dans `lampe`, et dites ce qui se passe si on teste le crépuscule en premier.

::: zone 6
:::
::::

::: reponse 0
a) Une solution :

```python
duree = 95    # en minutes, donne par la borne de sortie
if duree <= 30:
    tarif = 0
elif duree <= 120:
    tarif = 2
elif duree <= 240:
    tarif = 5
else:
    tarif = 10
print("A payer :", tarif, "euros")
```

Accepter un `print` dans chaque bloc au lieu de la variable, et `duree < 31` pour `duree <= 30`. b) 30 : `duree <= 30`, 0 € ; 31 : `duree <= 120`, 2 € ; 120 : `duree <= 120`, 2 € ; 500 : `else`, 10 €. Le tableau doit suivre **le programme écrit par l'élève**, même faux. Erreurs typiques : `<` au lieu de `<=` (30 donne 2 €), tests du plus large au plus étroit (tout le monde paie 10 € ou 0 €), condition après `else`, deux-points oubliés. **En cours** : la structure est là, mais au moins deux durées de test donnent un faux tarif. **Acquis** : trois durées justes sur quatre, syntaxe correcte (deux-points, décalage). **Maîtrisé** : les quatre justes, limites comprises, et Q6 et Q7 justes.
:::

::: dire
Correction au tableau : « Stylos bleus posés, défis compris. » Écrire la solution en la **construisant avec la méthode** : « Le cas le plus étroit ? Jusqu'à 30. Je commence par lui. » Puis tester 30 et 31 avec la classe. Ne pas corriger les défis au tableau : sur les copies.
:::

## Bilan

::: retenir 4 min
- `if / elif / else` : on teste **de haut en bas**, le [[premier test vrai]] gagne, les suivants ne sont pas lus. Un [[seul bloc]] s'exécute.
- L'[[ordre des tests]] compte : on range du plus étroit au plus large. Un test trop large placé en premier vole les cas suivants.
- Deux `if` à la suite = [[deux décisions]] : les deux peuvent s'exécuter. Avec `elif`, une seule.
- `else` n'a [[pas de condition]] : il prend tous les cas qui restent. Vérifier toujours avec les [[valeurs limites]].
:::

::: activite 6 min | Quiz de sortie | individuel | projeter
Seul, sur la fiche. Puis on sort en me donnant sa fiche à la porte.
:::

:::: question 4 [1 pt]
Qu'affiche ce programme ?

```python
t = 25
if t > 30:
    print("A")
elif t > 20:
    print("B")
elif t > 10:
    print("C")
else:
    print("D")
```

- [ ] A
- [x] B
- [ ] B puis C
{.ligne}
::::

::: reponse 0
B : 25 > 30 est faux, 25 > 20 est vrai, il gagne. 25 > 10 est vrai aussi, mais ce test n'est pas lu.
:::

::: question 5 [1 pt]
On remplace tous les `elif` d'un programme par des `if`. Que se passe-t-il ?
- [ ] rien ne change
- [x] plusieurs blocs peuvent s'exécuter
- [ ] le programme ne démarre plus
{.ligne}
:::

::: reponse 0
Chaque `if` est une nouvelle décision, testée à chaque fois : plusieurs messages peuvent s'afficher.
:::

::: question 6 [1 pt]
Quelle ligne est juste ?
- [ ] `else places > 10:`
- [x] `else:`
- [ ] `elif:`
{.ligne}
:::

::: reponse 0
`else:` n'a jamais de condition ; `elif` en a toujours une.
:::

::: question 7 [1 pt]
Quelle ligne teste si le parking est plein ?
- [ ] `if places = 0:`
- [ ] `if places == 0`
- [x] `if places == 0:`
{.ligne}
:::

::: reponse 0
`==` pour comparer (`=` range dans une variable), et les deux-points à la fin.
:::

::: dire
Se placer à la porte : chacun sort en donnant sa fiche. « Retenez une phrase : le premier vrai gagne. Les D3, mardi, vous repartez du crépuscule du lampadaire : c'est exactement ça. »
:::
