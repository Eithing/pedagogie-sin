---
titre: "« Vous connaissez peut-être… » : comment un réseau social choisit vos amis"
niveau: SNT (2nde)
sequence: S3
court: Suggestions d'amis
pronote:
  - pour: "2nde, TP du 1er demi-groupe (vendredi 18 décembre, 8 h)"
    titre: "Les réseaux sociaux — TP : « Vous connaissez peut-être… », le graphe d'un réseau d'amis (Python)"
    description: "S3 Les réseaux sociaux, TP en demi-groupe : lire le graphe d'un réseau d'amis (nombre d'amis, distance, amis d'amis), puis le programme Python qui fait les suggestions d'amis, et le modifier sur Basthon. Noté /20."
  - pour: "2nde, TP du 2e demi-groupe (vendredi 8 janvier, 8 h)"
    titre: "Les réseaux sociaux — TP : « Vous connaissez peut-être… », le graphe d'un réseau d'amis (Python)"
    description: "S3 Les réseaux sociaux, TP en demi-groupe : lire le graphe d'un réseau d'amis (nombre d'amis, distance, amis d'amis), puis le programme Python qui fait les suggestions d'amis, et le modifier sur Basthon. Noté /20."
type: tp
duree: 55 min
bareme: 20
illustration: img/reseaux_sociaux/graphe-amis.svg
accroche: "Vous venez de créer un compte, et le réseau vous propose déjà des gens que vous connaissez. Comment fait-il ? Il n'a besoin que d'un dessin : des points et des traits."
competences: [RS.4, RS.5, PY.1]
materiel: [Poste élève avec navigateur, "Basthon, sans compte : console.basthon.fr", "Fichier fourni : reseau_amis_classe.py"]
fichiers: [fichiers/reseau_amis/reseau_amis_classe.py]
---

::: prof
**Mise en œuvre** : deuxième TP du thème « Réseaux sociaux », en demi-groupe, **noté /20**. Le 1er groupe le vendredi 18 décembre à 8 h, le 2e groupe le vendredi 8 janvier. Même sujet pour les deux groupes. Il vient **après** `TP_SNT_Python_PremiersPas` (groupe 1 le 4 décembre, groupe 2 le 11), qui fait découvrir `print`, les listes, la boucle `for`, l'indentation et le dictionnaire `amis[nom]` : rappeler au début que la question 5 est la même boucle que la mission 5 du club de hand. Aucun cours sur les graphes n'est nécessaire.

**Déroulé** : partie A sur la fiche, **écrans éteints** (20 min) ; partie B sur Basthon (30 min) ; bilan (5 min). Les cases « validé par le professeur » se donnent sur l'écran de l'élève.

**Notions** : RS.4 (graphe, distance entre deux sommets ; le rayon, le diamètre et le centre viendront en classe entière), RS.5 (« petit monde », l'information présentée dépend du choix préalable de ses amis), PY.1 (variables, listes, boucle `for`, appel de fonctions).

**À vérifier sur un poste du labo avant la séance** : que `console.basthon.fr` s'ouvre (pas filtré) et qu'un programme s'y exécute. **Sans Basthon** : faire la partie B en démonstration projetée ; les élèves écrivent sur la fiche ce qu'ils taperaient, et le professeur l'exécute.

**Programme et solution testés le 29 novembre avec Python 3** (Basthon exécute le même Python) : voir la fiche contexte (`CONTEXTE_SNT_RS_Suggestions`), avec la solution complète et ce qu'elle affiche.
:::

## 1. Contextualisation & Système Étudié

::: contexte « Vous connaissez peut-être… »
![](img/reseaux_sociaux/graphe-amis.svg)

Sur Instagram, Snapchat ou TikTok, une rubrique vous propose des comptes à suivre ou à ajouter. Le réseau ne lit pas dans vos pensées : il range les comptes et leurs liens dans un **graphe**. Chaque personne est un **sommet** (un rond) ; chaque amitié est une **arête** (un trait). Pour faire ses suggestions, il regarde un endroit précis du graphe. Aujourd'hui, vous trouvez lequel, à la main, puis dans le programme.
:::

::: problematique
Comment un réseau social choisit-il les personnes qu'il vous propose, et qu'est-ce que cela change à ce que vous voyez ?
:::

## 2. Activité / Travail Demandé

### Partie A — Lire le graphe, écrans éteints (20 min)

::: question 1 [3 pt]
Le **nombre d'amis** d'une personne (son **degré**) est le nombre de traits qui partent de son rond. Donnez le nombre d'amis de **Lea**, de **Noah** et de **Hugo**. Qui est le plus « populaire » du groupe ?
:::

::: reponse 2
Lea : 2 ; Noah : 4 ; Hugo : 1 (0,5 pt chacun). Le plus populaire : **Noah**, 4 amis (1,5 pt).
:::

::: question 2 [3 pt]
La **distance** entre deux personnes est le plus petit nombre de traits pour aller de l'une à l'autre. **a)** Quelle est la distance entre Lea et Noah ? **b)** Entre Lea et Hugo ? Écrivez le chemin, prénom par prénom.
:::

::: reponse 2
a) 2 (Lea → Tom → Noah, ou Lea → Ines → Noah) (1 pt). b) 5 : Lea → Tom → Noah → Adam → Lina → Hugo (1 pt pour la distance, 1 pt pour le chemin ; accepter Ines à la place de Tom).
:::

::: question 3 [2 pt]
Les **amis d'amis** d'une personne sont à distance 2 d'elle. Pour **Lea**, puis pour **Hugo**, écrivez les amis d'amis qui ne sont **pas déjà** leurs amis.
:::

::: reponse 2
Lea : **Noah** (ami de Tom et d'Ines) (1 pt). Hugo : **Adam** (ami de Lina) (1 pt).
:::

### Partie B — Le programme des suggestions, sur Basthon (30 min)

::: info Démarrer
1. Barre d'adresse : `console.basthon.fr`. Pas de compte.
2. Ouvrez `reseau_amis_classe.py` avec le Bloc-notes : **Ctrl + A**, **Ctrl + C**. Dans Basthon, partie de **gauche** : **Ctrl + A**, **Ctrl + V**.
3. Bouton **Exécuter** : le résultat s'affiche à droite. Après chaque modification, on exécute à nouveau.
:::

::: question 4 [2 pt]
Exécutez le programme. **a)** Recopiez les deux lignes qu'il affiche. **b)** Comparez avec vos réponses aux questions 1 et 3 : que fait la fonction `suggestions` ?

☐ Validé par le professeur sur l'écran.
:::

::: reponse 2
a) `Lea a 2 amis : ['Tom', 'Ines']` et `Vous connaissez peut-etre : ['Noah']` (1 pt). b) Elle cherche les **amis des amis** qui ne sont pas déjà amis : exactement ce qu'on a fait à la main à la question 3 (1 pt).
:::

::: question 5 [4 pt]
À la place de `# TODO mission 2`, faites afficher le nombre d'amis de **chaque** personne du réseau. Utilisez une boucle qui passe sur tous les prénoms :

```python
for nom in amis:
    print(nom, "a", ..., "amis")
```

**a)** Remplacez les `...` et recopiez votre ligne. **b)** Le programme confirme-t-il votre réponse à la question 1 ?

☐ Validé par le professeur sur l'écran : huit lignes, une par personne.
:::

::: reponse 3
a) `    print(nom, "a", degre(nom), "amis")` (2 pt ; accepter `len(amis[nom])`). b) Oui : Lea 2, Noah 4, Hugo 1, Noah est le plus populaire (1 pt). Validé à l'écran (1 pt).
:::

::: question 6 [4 pt]
**Sam** arrive dans le groupe : il devient ami avec **Hugo** et **Jade**. À la place de `# TODO mission 3` :

1. ajoutez Sam au réseau : `amis["Sam"] = ["Hugo", "Jade"]` ;
2. ajoutez aussi `"Sam"` à la liste des amis de Hugo et de Jade : `amis["Hugo"].append("Sam")`, et la même chose pour Jade ;
3. affichez `suggestions("Sam")`.

**a)** Recopiez les suggestions faites à Sam. **b)** Pourquoi faut-il aussi ajouter Sam dans la liste de Hugo et de Jade ?

☐ Validé par le professeur sur l'écran.
:::

::: reponse 3
a) `['Lina', 'Noah', 'Adam']` (l'ordre peut changer si l'élève ajoute Jade avant Hugo) (1 pt). b) L'amitié marche **dans les deux sens** : si Sam est ami de Hugo, Hugo est ami de Sam. Sinon, Hugo ne verrait pas Sam dans ses amis, et les suggestions de Hugo et de ses amis seraient fausses (1 pt). Code juste (1 pt), validé à l'écran (1 pt).
:::

::: question 7 [2 pt]
Le réseau propose à Sam Lina, Noah et Adam, mais **jamais** Lea, qui habite pourtant dans sa rue. **Expliquez pourquoi.** Qu'est-ce que cela montre sur les comptes et les contenus qu'un réseau social vous montre ?
:::

::: reponse 3
Lea est à distance 4 de Sam : ce n'est pas une amie d'ami, le programme ne regarde que les amis des amis (1 pt). Ce qu'un réseau vous montre dépend des **amis que vous avez déjà choisis** : on voit surtout des gens proches de ses amis, et rarement les autres (1 pt).
:::

## 3. Bilan & Synthèse des Acquis

::: retenir
- Un réseau social se représente par un [[graphe]] : les personnes sont des sommets, les liens sont des arêtes.
- Le [[degré]] d'un sommet est son nombre de liens ; la [[distance]] entre deux sommets est le plus petit nombre de liens pour aller de l'un à l'autre.
- Les suggestions « Vous connaissez peut-être » sont souvent les [[amis de vos amis]] (distance 2).
- Ce qu'un réseau vous montre dépend des amis que vous avez [[déjà choisis]].
:::

## 4. Barème & Grille d'Évaluation

| Partie | Question | Points |
| :--- | :---: | :---: |
| A. Nombre d'amis | Q1 | 3 |
| A. Distance et chemin | Q2 | 3 |
| A. Amis d'amis | Q3 | 2 |
| B. Lancer et comprendre | Q4 | 2 |
| B. La boucle sur tous les prénoms | Q5 | 4 |
| B. Ajouter Sam | Q6 | 4 |
| Comprendre les suggestions | Q7 | 2 |
| **Total** | | **20** |
