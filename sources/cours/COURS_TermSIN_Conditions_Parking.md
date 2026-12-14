---
titre: "Le panneau du parking : if, elif, else sans se tromper"
niveau: Term STI2D SIN
sequence: T2
court: Panneau du parking
pronote:
  pour: "TSTI2D2 + TSTI2D3, heure commune (vendredi 4 décembre)"
  titre: "T2 Traiter l'information par programme — Séance : le panneau du parking, if / elif / else sans se tromper"
  description: "Reprise des conditions, heure commune D2 + D3, sur table, sans PC : six temps au tableau avec schémas, chacun suivi d'une courte activité (exécuter à la main, trouver pourquoi l'ordre des tests fait mentir le panneau, écrire le calcul du tarif). Fiche notée /20 par compétences, défis bonus."
type: cours
duree: 55 min
bareme: 20
illustration: img/conditions/panneau-elif.svg
accroche: "Samedi, le parking du lycée était plein, et le panneau affichait « PRESQUE COMPLET ». Les voitures sont entrées, ont tourné, et sont ressorties. Le capteur comptait juste : c'est le programme qui mentait."
competences: [CO5.8-SIN2, 2.4.3b, 4.3.5b, 4.3.5c]
grille:
  - competence: "Prévoir ce qu'affiche un if / elif / else"
    bo: 2.4.3b
    questions: [1, 2, 6]
    acquis: "donne le bon affichage pour la barrière et pour au moins quatre valeurs sur cinq du panneau, dont une valeur limite (10 ou 11)"
    maitrise: "tout juste, avec « pas lu » pour 0, et la question du quiz juste"
  - competence: "Trouver et corriger une erreur dans l'ordre ou l'enchaînement des tests"
    bo: 4.3.5c
    questions: [3, 4, 7]
    acquis: "explique pourquoi le panneau ment avec 0 place (le premier test vrai gagne) et remet les tests dans le bon ordre"
    maitrise: "explique aussi pourquoi deux messages s'affichent avec deux if, corrige avec elif, et la question du quiz juste"
  - competence: "Écrire un if / elif / else à partir d'un cahier des charges"
    bo: CO5.8-SIN2
    questions: [5, 8]
    acquis: "programme du tarif qui donne le bon prix pour au moins trois durées de test sur quatre, avec deux-points et décalage"
    maitrise: "les quatre durées justes, limites comprises (30 et 120 min), else sans condition, et la question du quiz juste"
objectifs:
  - Prévoir ce qu'affiche un programme avec if / elif / else
  - Expliquer pourquoi l'ordre des tests change le résultat, et le corriger
  - Écrire un if / elif / else qui respecte un cahier des charges, bornes comprises
prerequis:
  - "Avoir déjà vu if / else (D2 : « le moteur des jeux vidéo » et le jeu des réflexes ; D3 : le lampadaire pas à pas)"
preparation:
  - "Imprimer la fiche d'activités (1 par élève) et **écrire le nom de chaque élève en haut de sa fiche**, puis poser les fiches sur les tables **avant** l'arrivée des élèves, en rangées face au tableau (plan de classe : séparer ceux qui se chamaillent, alterner D2 et D3, les rapides du 27 au premier rang) ; déposer le PDF sur l'ENT pour les absents"
  - "Prévoir des stylos verts pour la correction ; les réponses s'écrivent au bleu ou au noir"
  - "Écrire au tableau, avant l'entrée : « J'explique, vous essayez, on corrige. Seul, en silence. Fini en avance ? Les défis ★ » et « Sacs par terre, téléphones dans le sac »"
  - "Pas de PC élèves (décision du 20 novembre) : tout se fait sur la fiche, les programmes s'exécutent à la main"
  - "Ouvrir le HTML des diapos (F : plein écran, T : minuteur) ; garder un coin du tableau blanc libre pour écrire « le premier vrai gagne »"
---

::: prof
**Pourquoi cette séance.** Le 3 décembre, l'enseignant a décidé de ne plus faire de réseau à l'heure commune et de revenir sur les conditions, parce que le `elif` pose problème. Les D3 butent sur l'étape du crépuscule du lampadaire, où tout se joue sur **l'ordre des tests**. Les D2 ont vu `if / elif / else` dans le jeu vidéo, sans toujours comprendre qu'**un seul** bloc s'exécute.

**Format demandé par l'enseignant** : plus de temps de présentation au tableau, avec un support visuel, et de **petites activités entre deux**. La séance enchaîne donc **six temps au tableau** (un schéma par diapo, 2 à 5 min) et **cinq petites activités** (3 à 8 min), chacune corrigée en 1 minute avant la notion suivante :

| Au tableau | Puis, sur la fiche |
| :--- | :--- |
| if / else : la barrière | Q1, la barrière (3 min) |
| elif : le panneau à trois messages | Q2, le panneau à la main (4 min) |
| Piège n° 1 : l'ordre des tests | Q3, le bug du samedi (5 min) |
| Piège n° 2 : deux if, ce n'est pas elif | Q4, la version à deux if (4 min) |
| La méthode pour écrire | Q5, le tarif (8 min) |
| À retenir | Quiz de sortie (5 min) |

**Le cadre du 27 novembre, inchangé** : seul, en silence pendant les activités, réponses au bleu, correction au vert (seul le bleu compte). Pendant les temps au tableau, on écoute et on répond **à main levée** : faire participer D2 et D3 à tour de rôle.

**Différenciation** : défis ★ après Q2, Q3 et Q5, et une **mission expert** (le crépuscule du lampadaire). La fiche est sur 20 sans les défis ; chaque défi réussi rapporte **+0,5**, jusqu'à **+2**, plafond 20 ; on ne commence un défi qu'une fois l'activité finie, et tout le monde pose le stylo pendant les temps au tableau.

**Évaluation par compétences** : un **niveau par compétence** (0 non acquis, 1 en cours, 2 acquis, 3 maîtrisé). Le tableur `GRILLE_COURS_TermSIN_Conditions_Parking.xlsx` (dossier prof) calcule la note sur 20 et donne le tableau des compétences par élève, D2 et D3 mêlés. Les défis ★ ne changent pas les niveaux : on ajoute le bonus à la main sur la note du tableur.

**Code non exécuté sur ce poste** (Python n'y est pas installé) : programmes de quelques lignes, résultats vérifiés à la main.
:::

::: prof Barème
<!-- grille -->

| Activité | Questions | Compétence |
| :--- | :--- | :--- |
| La barrière, le panneau à la main | Q1, Q2, quiz Q6 | Prévoir ce qu'affiche un if / elif / else |
| Le bug du samedi, la version à deux if | Q3, Q4, quiz Q7 | Trouver et corriger une erreur dans l'ordre des tests |
| Le tarif du parking | Q5, quiz Q8 | Écrire un if / elif / else |
| Défis ★ (bonus) | défis 1 à 3 et mission expert | +0,5 chacun, ajoutés à la note, plafond 20 |
:::

::: prof Corrigé des défis
- **Défi 1** : « PRESQUE COMPLET » s'affiche pour `places` de **1 à 10**. Le 0 a déjà été pris par le premier test, et au-delà de 10 c'est `else`.
- **Défi 2** : par exemple `if places > 10:` LIBRE, `elif places > 0:` PRESQUE COMPLET, `else:` COMPLET. Accepter tout ordre qui donne les bons affichages pour 0, 7, 10, 11 et 40.
- **Défi 3** : le test `if abonne == True:` (ou `if abonne:`) se place **en premier**, `tarif = 0`. Placé plus bas, un abonné resté 3 h paierait 5 €, parce qu'un test de durée aurait gagné avant.
- **Mission expert** : `if n > 3413:` nuit, 100 % ; `elif n > 2500:` crépuscule, 10 % ; `else:` jour, 0 %. Si on teste `n > 2500` en premier, la nuit (3 800, qui est aussi plus grand que 2 500) tombe dans le crépuscule : la lampe reste à 10 % toute la nuit. C'est exactement l'étape où les D3 se sont arrêtés le 1er décembre.
:::

## Une décision : if / else

::: slide 2 min | Samedi, le panneau a menti
![](img/conditions/panneau-elif.svg){width=88%}
:::

::: dire
**L'accroche (1 min 30)** : « Samedi, le parking du lycée était plein. Zéro place. Et le panneau à l'entrée affichait : PRESQUE COMPLET. Les voitures sont entrées, ont fait le tour, sont ressorties. Le capteur comptait juste : zéro. C'est le programme qui mentait, à cause de trois lignes dans le mauvais ordre. À la fin de l'heure, vous saurez pourquoi. »

**Le contrat (30 s)** : « Aujourd'hui : j'explique au tableau, vous essayez sur la fiche, on corrige. Six fois. Quand j'explique, stylo posé, on répond à main levée. Quand vous essayez : seul, en silence, au bleu. »
:::

::: slide 4 min | if / else : la barrière choisit entre deux chemins
![](img/conditions/barriere-if-else.svg){width=92%}

```python
if places > 0:                     # le test : vrai ou faux ?
    print("Barriere ouverte")      # si vrai
else:
    print("COMPLET")               # si faux
```
:::

::: dire
**Au tableau (4 min)**, montrer le schéma : « Un programme qui décide, c'est un **aiguillage**. La voiture arrive, le programme pose **une question** : reste-t-il des places ? La réponse est vrai ou faux, jamais autre chose. Vrai : un chemin. Faux : l'autre. »

Puis le code, ligne par ligne, en le **pointant** : « `if`, c'est la question. Les **deux-points**, c'est le point d'interrogation. Les lignes **décalées** dessous, c'est ce qu'on fait si c'est vrai. `else`, "sinon" : **pas de question**, c'est tout le reste. »

Questions à main levée, une par élève : « 5 places ? » (ouverte) « 0 ? » (COMPLET) « Est-ce qu'on peut afficher les deux ? » (non, jamais : un seul chemin).
:::

::: activite 3 min | La barrière | individuel
Seul, en silence, au bleu : Q1. Pour chaque valeur, quel chemin prend le programme ?
:::

::: tableau La barrière : à vous
| `places` | 3 | 0 | 1 |
| :--- | :---: | :---: | :---: |
| Test `places > 0` | ? | ? | ? |
| Affiché | ? | ? | ? |
:::

::: question 1 [2 pt]
Exécutez le programme de la barrière (diapo ci-dessus) à la main.

| `places` | Test `places > 0` : vrai ou faux ? | Ce qui s'affiche |
| :---: | :---: | :--- |
| 3 | | |
| 0 | | |
| 1 | | |
:::

::: reponse 0
3 : vrai, « Barriere ouverte ». 0 : faux, « COMPLET ». 1 : vrai, « Barriere ouverte ». Le piège : 0 n'est pas plus grand que 0.
:::

## Trois cas : elif

::: slide 5 min | elif : le premier test vrai gagne | fiche
![](img/conditions/panneau-elif.svg){width=80%}

```python
if places == 0:                # test 1
    print("COMPLET")
elif places <= 10:             # test 2, lu seulement si le test 1 est faux
    print("PRESQUE COMPLET")
else:                          # aucun test vrai : tous les autres cas
    print("LIBRE")
```
:::

::: dire
**Corriger Q1 en 30 s** (« 0 n'est pas plus grand que 0 »), puis passer au panneau.

**Au tableau (4 min)** : « La barrière n'a que deux réponses. Le panneau en a **trois**. Il faut une question de plus : c'est `elif`, "sinon, si". » Suivre le schéma avec le doigt, `places = 7` : « Test 1 : 7 égal 0 ? Faux, je descends. Test 2 : 7 inférieur ou égal à 10 ? Vrai : j'affiche PRESQUE COMPLET… et je **saute tout le reste**. Le else n'est même pas lu. »

Écrire en gros dans le coin du tableau, et **le laisser toute l'heure** : **le premier vrai gagne.**

Deux questions à main levée : « Avec 0 ? » Attendre la réponse fausse classique, « COMPLET et PRESQUE COMPLET, parce que 0 est aussi ≤ 10 ». La reprendre : « 0 est bien ≤ 10. Mais le test 2 est-il **lu** ? Non : le test 1 a déjà gagné. » Puis : « `==` ou `=` ? » (`==` compare, `=` range).
:::

::: activite 4 min | Le panneau, à la main | individuel
Seul, en silence : Q2. Pour chaque valeur, quel test gagne ? Fini ? Le défi ★ 1.
:::

::: tableau Le panneau : à vous
| `places` | 40 | 7 | 0 | 10 | 11 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Le panneau affiche | ? | ? | ? | ? | ? |

Test 2 : vrai, faux, ou **pas lu** ?
:::

:::: question 2 [4 pt]
Exécutez le programme du panneau (encadré ci-dessus) à la main.

| `places` | Test 1 `places == 0` : vrai ou faux ? | Test 2 `places <= 10` : vrai, faux, ou pas lu ? | Le panneau affiche |
| :---: | :---: | :---: | :--- |
| 40 | | | |
| 7 | | | |
| 0 | | | |
| 10 | | | |
| 11 | | | |

**★ Défi 1 (bonus)** : pour quelles valeurs de `places` le panneau affiche-t-il « PRESQUE COMPLET » ? Donnez la plus petite et la plus grande.

::: zone 1
:::
::::

::: reponse 0
40 : faux, faux, LIBRE. 7 : faux, vrai, PRESQUE COMPLET. 0 : vrai, **pas lu**, COMPLET. 10 : faux, vrai, PRESQUE COMPLET (`<=` compte le 10). 11 : faux, faux, LIBRE. Erreurs typiques : 0 donne « COMPLET et PRESQUE COMPLET » (l'élève lit tous les tests) ; 10 donne LIBRE (confusion `<` et `<=`). Q1 et Q2 ensemble : **en cours**, la barrière juste mais deux ou trois lignes du panneau ; **acquis**, la barrière et quatre lignes du panneau, dont 10 ou 11 ; **maîtrisé**, tout juste avec « pas lu » pour 0, et Q6 juste.
:::

## Piège n° 1 : l'ordre des tests

::: slide 5 min | Piège n° 1 : un test trop large vole la place des autres | fiche
![](img/conditions/ordre-tests.svg){width=92%}

**Le programme de samedi** : le technicien a mis les tests dans l'autre ordre.

```python
if places <= 10:
    print("PRESQUE COMPLET")
elif places == 0:
    print("COMPLET")
else:
    print("LIBRE")
```
:::

::: dire
**Corriger Q2 en 1 min** : faire dire les cinq lignes par cinq élèves, D2 puis D3. S'arrêter sur 0 (« pas lu ») et sur 10 (« ou égal »).

**Au tableau (4 min)**, avec le schéma : « Imaginez les nombres de places sur une règle, de 0 à 40. Chaque test, dans l'ordre, **prend sa part** de la règle. Le premier test se sert en premier. » Montrer la règle du haut (bon ordre) : « `== 0` prend juste le 0. Puis `<= 10` prend ce qui reste jusqu'à 10 : de 1 à 10. Puis else prend tout le reste. Chacun a sa part. »

Puis la règle du bas, **sans conclure** : « Le technicien a inversé. `<= 10` se sert en premier : il prend tout de 0 à 10… le 0 compris. Qu'est-ce qui reste pour `== 0` ? » Laisser la question en l'air : c'est l'activité.
:::

::: activite 5 min | Le bug du samedi | individuel
Seul, en silence : Q3. Pourquoi le panneau a-t-il menti ? Corrigez. Fini ? Le défi ★ 2.
:::

::: tableau Le bug du samedi : à vous
| | La question |
| :--- | :--- |
| **a)** | Programme de samedi, 0 place : qu'affiche le panneau ? Pourquoi `== 0` ne sert jamais ? |
| **b)** | Réécrivez-le dans le bon ordre. |
:::

:::: question 3 [3 pt]
**a)** Avec le programme de samedi (encadré ci-dessus) et `places = 0` : qu'affiche le panneau ? Expliquez pourquoi le test `places == 0` ne sert jamais.

::: zone 3
:::

**b)** Réécrivez le programme dans le bon ordre.

::: zone 5
:::

**★ Défi 2 (bonus)** : écrivez une autre version juste, qui commence par `if places > 10:`.

::: zone 4
:::
::::

::: reponse 0
a) « PRESQUE COMPLET » : 0 est inférieur ou égal à 10, donc le premier test est vrai, il gagne, et `elif places == 0` n'est jamais lu. Tout cas où `places == 0` est vrai a déjà été pris par `places <= 10`. b) L'ordre du panneau : `if places == 0` COMPLET, `elif places <= 10` PRESQUE COMPLET, `else` LIBRE.
:::

## Piège n° 2 : deux if, ce n'est pas elif

::: slide 4 min | Piège n° 2 : deux if, ce sont deux décisions
![](img/conditions/deux-if.svg){width=92%}
:::

::: dire
**Corriger Q3 en 1 min** : un élève lit son explication ; montrer sur la règle du schéma précédent que le 0 « a été volé ». Phrase à faire répéter : **on range du plus étroit au plus large.**

**Au tableau (3 min)** : « Deuxième essai du technicien : il se dit "je vais mettre des `if` partout, comme ça chaque test est vérifié". » Montrer le schéma : à gauche, `if / elif / else` = **un seul** aiguillage, une seule sortie. À droite, deux `if` = **deux** barrières l'une après l'autre : la voiture passe la première, puis arrive à la deuxième, qui pose **sa** question à nouveau.

« Avec 0 place, à droite : première barrière, `== 0` ? Vrai : COMPLET. On continue ! Deuxième barrière : `<= 10` ? … » Laisser finir la phrase par la classe, puis : « Qu'affiche le panneau ? C'est l'activité. »
:::

::: activite 4 min | La version à deux if | individuel
Seul, en silence : Q4. Qu'affiche le panneau avec 0 ? Quel mot changer ?
:::

::: tableau La version à deux if : à vous
| | La question |
| :--- | :--- |
| **a)** | Avec `places = 0` : qu'affiche le panneau ? Pourquoi ? |
| **b)** | Quel mot faut-il changer, et en quoi ? |
:::

:::: question 4 [3 pt]
Le technicien essaie une version avec **deux `if`** :

```python
if places == 0:
    print("COMPLET")
if places <= 10:
    print("PRESQUE COMPLET")
else:
    print("LIBRE")
```

**a)** Avec `places = 0`, qu'affiche le panneau ? Pourquoi ?

::: zone 3
:::

**b)** Quel mot faut-il changer, et en quoi ?

::: zone 1
:::
::::

::: reponse 0
a) Les deux messages, « COMPLET » puis « PRESQUE COMPLET » : le deuxième `if` est une nouvelle décision, testée même si la première était vraie. b) Le deuxième `if` devient `elif`. Q3 et Q4 ensemble : **en cours**, l'affichage de Q3 a) est juste mais l'explication manque, ou bien seul Q3 b) est juste ; **acquis**, Q3 expliqué par « le premier test vrai gagne » et corrigé ; **maîtrisé**, en plus, Q4 expliqué et corrigé avec `elif`, et Q7 juste.
:::

## Écrire ses propres conditions

::: slide 4 min | La méthode : ranger les cas sur une règle
![](img/conditions/bornes-tarif.svg){width=92%}

1. **Lister les cas** et leurs **bornes**.
2. Du **plus étroit** au **plus large** : `if`, puis les `elif`.
3. **`else`** pour le reste, sans condition.
4. **Tester les limites** (30, 31, 120…).
:::

::: dire
**Corriger Q4 en 1 min** : écrire au tableau, côte à côte, `if … if …` (« deux décisions ») et `if … elif …` (« une seule décision »). « C'est **le** bug des débutants, et de professionnels fatigués. »

**Au tableau (3 min)**, avec le schéma : « Dernière étape : écrire soi-même. À la sortie du parking, la borne calcule le prix. On fait **toujours** pareil : on dessine la règle des durées et on coupe aux bornes. » Montrer les quatre zones, puis **écrire les deux premières lignes au tableau** devant eux : `if duree <= 30:` / `tarif = 0`. « Pourquoi `<=` et pas `<` ? » (30 min, c'est encore gratuit). « Et la ligne suivante, c'est quoi ? `elif duree <= 120`. Pourquoi pas `elif duree > 30 and duree <= 120` ? » (parce que si on arrive là, on sait déjà que la durée est plus grande que 30 : le premier vrai a gagné). Effacer, c'est à eux.
:::

::: activite 8 min | Le tarif du parking | individuel
Seul, en silence : Q5. Écrivez le programme du tarif, puis vérifiez-le à la main avec les quatre durées. Fini ? Le défi ★ 3, puis la mission expert.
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

:::: question 5 [5 pt]
**a)** Complétez le programme : il range le bon prix dans la variable `tarif`, puis l'affiche.

```python
duree = 95    # en minutes, donne par la borne de sortie
tarif = 0     # TODO : remplacer par le if / elif / else qui range le bon prix
print("A payer :", tarif, "euros")
```

::: zone 7
:::

**b)** Exécutez **votre** programme à la main.

| `duree` | Le test qui gagne | `tarif` |
| :---: | :--- | :---: |
| 30 | | |
| 31 | | |
| 120 | | |
| 500 | | |

**★ Défi 3 (bonus)** : les **abonnés** ne paient jamais (`abonne` vaut `True` ou `False`). Où placez-vous le test `if abonne == True:` ? Pourquoi ?

::: zone 2
:::

**★ Mission expert (bonus) : le crépuscule du lampadaire.** Le capteur donne $n$ (plus $n$ est grand, plus il fait sombre). Nuit si $n > 3\,413$ : lampe à 100 %. Crépuscule si $n > 2\,500$ (sans être la nuit) : 10 %. Sinon, jour : 0 %. Écrivez le `if / elif / else` qui range le pourcentage dans `lampe`. Que se passe-t-il si on teste le crépuscule en premier ?

::: zone 5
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

Accepter un `print` dans chaque bloc au lieu de la variable, et `duree < 31` pour `duree <= 30`. b) 30 : `duree <= 30`, 0 € ; 31 : `duree <= 120`, 2 € ; 120 : `duree <= 120`, 2 € ; 500 : `else`, 10 €. Le tableau doit suivre **le programme écrit par l'élève**, même faux. Erreurs typiques : `<` au lieu de `<=` (30 donne 2 €), tests du plus large au plus étroit (tout le monde paie 10 € ou 0 €), condition après `else`, deux-points oubliés. **En cours** : la structure est là, mais au moins deux durées donnent un faux tarif. **Acquis** : trois durées justes sur quatre, syntaxe correcte (deux-points, décalage). **Maîtrisé** : les quatre justes, limites comprises, et Q8 juste.
:::

## Bilan

::: retenir 3 min | projeter
- `if / elif / else` : on teste **de haut en bas**, le [[premier test vrai]] gagne, les suivants ne sont pas lus. Un [[seul bloc]] s'exécute.
- L'[[ordre des tests]] compte : on range du plus étroit au plus large. Un test trop large placé en premier vole les cas suivants.
- Deux `if` à la suite = [[deux décisions]] : les deux peuvent s'exécuter. Avec `elif`, une seule.
- `else` n'a [[pas de condition]] : il prend tous les cas qui restent. Toujours tester les [[valeurs limites]].
:::

::: dire
**Corriger Q5 en 1 min** en construisant la solution avec la méthode : « Le cas le plus étroit ? Jusqu'à 30. » Tester 30 et 31 avec la classe. Puis lire le « À retenir » : un élève par ligne, D2 puis D3.
:::

::: activite 4 min | Quiz de sortie | individuel | projeter
Seul, sur la fiche. Puis on sort en me donnant sa fiche à la porte.
:::

:::: question 6 [1 pt]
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

::: question 7 [1 pt]
On remplace tous les `elif` d'un programme par des `if`. Que se passe-t-il ?
- [ ] rien ne change
- [x] plusieurs blocs peuvent s'exécuter
- [ ] le programme ne démarre plus
{.ligne}
:::

::: reponse 0
Chaque `if` est une nouvelle décision, testée à chaque fois : plusieurs messages peuvent s'afficher.
:::

::: question 8 [1 pt]
Quelle ligne est juste ?
- [ ] `else places > 10:`
- [x] `else:`
- [ ] `elif:`
{.ligne}
:::

::: reponse 0
`else:` n'a jamais de condition ; `elif` en a toujours une.
:::

::: dire
Se placer à la porte : chacun sort en donnant sa fiche. « Une phrase à garder : le premier vrai gagne. Les D3, mardi, vous repartez du crépuscule du lampadaire : c'est exactement ça. »
:::
