---
titre: "Dessiner avec Python : un programme, des centaines de dessins"
niveau: SNT (2nde)
sequence: S3
court: Python Bonus Dessin
pronote:
  pour: "2nde, TP du 1er demi-groupe (vendredi 18 décembre, 8 h)"
  titre: "S3 Les réseaux sociaux — Séance : Python, réinvestir les variables avec le module turtle"
  description: "S3, demi-groupe sur Basthon, séance d'approfondissement : réinvestir les variables (créer, modifier, suivre) dans un programme de tracé, première rencontre avec la répétition. Non noté."
  modalites: "Séance guidée en demi-groupe, travail individuel sur poste informatique (Basthon, Python 3, module turtle), programme de départ fourni. Démarche : modifier un paramètre, exécuter, observer, expliquer à l'oral."
  objectifs:
    - "Réinvestir la notion de variable : créer, modifier, utiliser dans une instruction"
    - "Lire et modifier un programme fourni, et relier la valeur d'une variable au résultat obtenu"
    - "Découvrir une boucle bornée toute faite (for … in range) et l'effet du nombre de répétitions"
    - "Écrire un programme personnel à partir d'un modèle"
  deroule:
    - "Introduction (3 min) : présentation de l'objectif, un même programme et plusieurs tracés"
    - "Apport (4 min) : les instructions de déplacement et de rotation ; activité 1 (8 min, individuel) : tracer un carré dont le côté est une variable"
    - "Apport (4 min) : répéter des instructions ; activité 2 (10 min, individuel) : faire varier l'angle et observer"
    - "Apport (4 min) : une variable modifiée à chaque répétition ; activité 3 (7 min, individuel) : faire varier les paramètres, superposer deux tracés"
    - "Activité 4 (10 min, individuel) : programme personnel"
    - "Mise en commun (3 min, classe) : présentation des réalisations ; bilan (2 min) : trace écrite projetée"
type: cours
duree: 55 min
illustration: img/python/galerie-neon.svg
accroche: "Quatre dessins, un seul programme. Entre les deux premiers, une seule chose a changé : 90 est devenu 91."
competences: [PY.1]
objectifs:
  - Réutiliser les variables dans un programme qui dessine
  - Voir l'effet d'une variable en changeant sa valeur
  - Rencontrer la boucle « répéter » (donnée toute faite)
  - Créer son propre dessin
prerequis:
  - "« Python pas à pas (1) » : print et les variables"
fichiers: [fichiers/dessin_python/dessin_neon.py, fichiers/dessin_python/atelier_python_dessin.html]
preparation:
  - "Déposer `dessin_neon.py` et `atelier_python_dessin.html` sur Pronote ; imprimer la fiche (1 par élève)"
  - "Vérifier sur un poste du labo que Basthon s'ouvre, et que `dessin_neon.py` dessine une fois la vue graphique affichée. Sinon, plan B : ouvrir `atelier_python_dessin.html` d'un double-clic et cliquer sur « Charger dessin_neon.py », puis « Exécuter »"
  - "Ouvrir les diapos (F : plein écran, T : minuteur) et Basthon sur le poste du professeur"
---

::: prof
**Pourquoi cette séance.** Séance **bonus**, dernier TP avant les vacances, pour le **groupe 1 seulement** : il a déjà fait « Python pas à pas (1) » le 4 décembre. Le groupe 2 ne l'a pas faite (11 décembre, professeur absent) ; il la fera à son prochain TP. Cette séance n'introduit donc **rien d'obligatoire pour la suite** : elle réutilise les variables, et la boucle est donnée toute faite. Les deux groupes seront au même point en janvier.

**Non notée**, pour ne pas créer d'écart entre les deux groupes. Rien à rendre. À 9 h, ils ont l'interrogation sur le Web : arrêter à l'heure.

**Testé le 17 décembre dans Basthon** : tracés, superposition de deux dessins et couleurs de la fiche fonctionnent. **Le piège** : après « Exécuter », rien n'apparaît tant qu'on n'a pas cliqué sur le bouton de la **vue graphique** (l'image, sous la console).

**Si Basthon ne s'ouvre pas** (site bloqué, pas d'Internet) : **plan B**, `atelier_python_dessin.html`, déposé sur Pronote avec la fiche (ou copié sur clé USB, dans le dossier partagé). Un double-clic suffit : il marche **sans Internet**, sans installation, dans n'importe quel navigateur. Le dessin s'affiche tout seul à droite, **sans bouton image**. « Charger dessin_neon.py » remplace l'ouverture du fichier ; « Télécharger le script » garde le dessin. Tout le code de la fiche y a été exécuté le 17 décembre (carré, néon, deux dessins superposés, flocon, couleurs, `width`, `bgcolor`), ainsi que les erreurs fréquentes, expliquées en français sous le dessin. Moteur : Skulpt, bibliothèque libre intégrée au fichier.

**Plan C** (non vérifié sur les postes) : si Python est installé, IDLE exécute ce code tel quel, `turtle` comprise ; le dessin s'ouvre dans une fenêtre à part.

**Si un élève va très vite** : le défi du flocon, en fin de fiche.
:::

## La tortue

::: slide 3 min | Un seul programme, quatre dessins
![](img/python/galerie-neon.svg){width=96%}
:::

::: dire
« Ces quatre dessins viennent du **même programme**. Entre le premier et le deuxième, j'ai changé **un seul nombre** : 90 est devenu 91. Aujourd'hui, pas de note : vous dessinez avec du code. À la fin de l'heure, chacun a son dessin à l'écran. » Rappeler en une phrase : « La boîte qui reçoit une valeur, c'est une variable. On ne va utiliser que ça. »
:::

::: slide 4 min | Une tortue qui tient un crayon | fiche
![](img/python/tortue-ordres.svg){width=84%}

Sur Basthon (`console.basthon.fr`) : on écrit à gauche, **Exécuter**, puis on clique sur le bouton **image** (vue graphique) sous la partie droite.

Basthon ne s'ouvre pas ? Ouvre `atelier_python_dessin.html` (Pronote) : même code, sans Internet, le dessin s'affiche tout seul.
:::

::: dire
Faire jouer la tortue par un élève, debout : « avance de 3 pas, tourne à droite de 90, avance de 3 pas… ». Faire trouver combien de fois il faut recommencer pour revenir au départ (4). Puis montrer sur Basthon `from turtle import *`, un `forward(100)`, `done()`, et **le bouton image** : le montrer deux fois.
:::

::: activite 8 min | Mission 1 : le carré | individuel
**Tape** ce programme dans Basthon. Il ne trace que deux côtés : **termine le carré**.

```python
from turtle import *
taille = 100
forward(taille)
right(90)
forward(taille)
right(90)
done()
```

**Ce qui se passe.** La tortue suit tes lignes de haut en bas. `taille` est une boîte qui contient 100 : `forward(taille)` avance donc de 100 pas.

**Et si… ?** Change `taille = 100` en `taille = 200`. Combien de lignes as-tu modifiées pour agrandir **tout** le carré ?
:::

::: objectif
**Je vais** faire tracer un carré à la tortue, en donnant des ordres l'un après l'autre.

**Je commence par** ouvrir Basthon (ou l'atelier), taper les 7 lignes, cliquer sur **Exécuter**, puis sur le bouton **image** dans Basthon.

**C'est réussi quand** le carré est fermé à l'écran, et je l'agrandis en changeant **un seul** nombre.
:::

::: tableau Mission 1 : terminer le carré
```python
from turtle import *
taille = 100
forward(taille)
right(90)
forward(taille)
right(90)
done()
```

Puis agrandis-le en changeant **un seul** nombre.
:::

::: dire
Ce qu'on doit voir : un carré fermé (quatre fois `forward` et `right`, **avant** `done()`). Erreurs probables : lignes ajoutées après `done()`, vue graphique pas ouverte, majuscule à `Forward`. À l'oral : « une seule ligne changée, parce que la valeur est dans une variable ».
:::

## Répéter

::: slide 4 min | for tour in range(80) : répète 80 fois | fiche
```python
taille = 5
angle = 90
for tour in range(80):
    forward(taille)
    right(angle)
    taille = taille + 3
```

- `for tour in range(80):` veut dire « **répète 80 fois** les lignes décalées ».
- À chaque tour, `taille` **reçoit** sa valeur + 3 : la tortue avance un peu plus loin à chaque fois.
:::

::: dire
« Recopier 80 fois `forward` et `right`, personne ne le fait : on demande à Python de répéter. Cette ligne, je vous la donne ; on l'étudiera en détail plus tard dans l'année. » Faire suivre les trois premiers tours au tableau : `taille` vaut 5, puis 8, puis 11. « Donc le carré… ne se ferme jamais : il grandit. »
:::

::: activite 10 min | Mission 2 : le labo des angles | individuel
**Charge** le fichier `dessin_neon.py` (bouton dossier sous l'éditeur ; dans l'atelier : « Charger dessin_neon.py »), puis exécute-le.

**Essaie.** Change seulement `angle = 90` et relance. Essaie **91**, **121**, **144**, **170**, puis tes propres nombres entre 1 et 179.

| Mon angle | À quoi ressemble le dessin ? |
| :---: | :--- |
| 91 | <span style="display:inline-block;height:0.6cm"></span> |
| 144 | <span style="display:inline-block;height:0.6cm"></span> |
| <span style="display:inline-block;height:0.6cm"></span> | |
| <span style="display:inline-block;height:0.6cm"></span> | |

**Ce qui se passe.** Avec 90, la tortue refait toujours les mêmes quatre directions. Avec 91, elle tourne **1 degré de trop** à chaque fois : après 80 tours, le dessin entier a pivoté.

**Et si… ?** Ton dessin est trop petit ou sort de l'écran ? Change le **80** de `range(80)`.
:::

::: objectif
**Je vais** voir qu'en changeant **une seule** variable, on obtient un tout autre dessin.

**Je commence par** charger `dessin_neon.py`, l'exécuter tel quel, puis changer seulement `angle = 90`.

**C'est réussi quand** j'ai essayé au moins quatre angles et rempli le tableau.
:::

::: tableau Mission 2 : change seulement l'angle
Essaie **91**, **121**, **144**, **170**, puis les tiens.

Note tes deux meilleurs angles : tu en auras besoin à la fin.
:::

::: dire
Passer dans les rangs : « à ton avis, 89, ça donne quoi par rapport à 91 ? » (le même, qui pivote dans l'autre sens). « Pourquoi 120 fait un triangle ? » (trois fois 120 = 360, un tour complet ; 4 fois 90 aussi). Le tableau se remplit en deux mots : « étoile », « spirale »…
:::

::: slide 4 min | Superposer deux dessins | fiche
Ajoute ces lignes **avant** `done()` : la tortue revient au centre sans tracer, et on change les réglages.

```python
penup()
home()
pendown()
color("hotpink")
taille = 5
angle = 121
for tour in range(60):
    forward(taille)
    right(angle)
    taille = taille + 3
```

**Couleurs** : `cyan`, `hotpink`, `lime`, `yellow`, `orange`, `red`, `magenta`, `gold`, `deepskyblue`, `white`.
:::

::: dire
« `penup`, on lève le crayon ; `home`, retour au centre ; `pendown`, on le repose. » Question : « Pourquoi faut-il réécrire `taille = 5` ? » (après 80 tours, la boîte contient 245 : sans cette ligne, le deuxième dessin commencerait énorme).
:::

::: activite 7 min | Mission 3 : deux dessins en un | individuel
**Tape** les lignes de l'encadré juste au-dessus, avant `done()`, puis exécute.

**Ce qui se passe.** Les boîtes `taille` et `angle` reçoivent de nouvelles valeurs : les anciennes sont effacées. Le même dessin recommence, avec d'autres réglages.

**Et si… ?** Enlève la deuxième ligne `taille = 5` : que devient le deuxième dessin, et pourquoi ?
:::

::: objectif
**Je vais** superposer deux dessins en donnant de nouvelles valeurs aux variables.

**Je commence par** taper les lignes de l'encadré **juste avant** `done()`.

**C'est réussi quand** deux dessins de couleurs différentes sont l'un sur l'autre.
:::

::: tableau Mission 3 : deux dessins en un
Les lignes s'ajoutent **avant** `done()`.

`IndentationError` ? Les trois lignes sous `for` sont décalées de 4 espaces.
:::

::: dire
Erreur la plus probable : l'indentation, ou les deux-points oubliés après `range(60)`. Faire expliquer à l'oral la question du « Et si ».
:::

## Ton dessin

::: activite 10 min | Mission 4 : ton dessin | individuel
Crée **ton** dessin : à toi de choisir les angles, les couleurs, le nombre de dessins superposés, l'épaisseur du trait (`width(4)`), le fond (`bgcolor("navy")`).

Garde-le : bouton **Télécharger le script** (Basthon et l'atelier). Le fichier `.py` se rouvre chez toi sur Basthon, même sur un téléphone.

**★ Défi : le flocon.** Ce programme trace **une** branche. Il en faut **six**, et la tortue revient au centre à la fin de chaque branche. Place ces lignes dans une boucle qui répète 6 fois, et trouve l'angle à ajouter à la fin pour faire un tour complet.

```python
forward(60)
right(45)
forward(30)
backward(30)
left(90)
forward(30)
backward(30)
right(45)
forward(40)
backward(100)
```
:::

::: objectif
**Je vais** créer **mon** dessin en choisissant moi-même les valeurs.

**Je commence par** repartir de la mission 3 et changer un angle ou une couleur.

**C'est réussi quand** mon dessin est à l'écran, différent de celui de mes voisins, et je l'ai téléchargé.
:::

::: tableau Mission 4 : ton dessin
Tes angles · tes couleurs · `width(4)` · `bgcolor("navy")`

À la fin : vue graphique ouverte à l'écran, pour la galerie.
:::

::: dire
Deux minutes avant la fin : « Vue graphique ouverte, on ne touche plus à rien. »
:::

::: prof Corrigé du défi
`for branche in range(6):`, les dix lignes décalées, puis `right(60)` à la fin de la boucle (360 ÷ 6 = 60). Testé dans Basthon.
:::

::: activite 3 min | La galerie | classe
Tout le monde se lève et passe devant les écrans. Choisis un dessin (pas le tien) et essaie de deviner son angle.
:::


::: tableau La galerie
Choisis un dessin, et **devine son angle**.
:::

::: retenir 2 min | projeter
- Une [[variable]] règle tout le dessin : on change **une** ligne, et tout change.
- `taille = taille + 3` : à chaque tour, la boîte reçoit une [[nouvelle valeur]].
- `for tour in range(80):` [[répète]] 80 fois les lignes décalées.
:::

::: dire
Lire le bilan en une minute, puis : « Gardez votre fichier. Rangez, vous avez l'interrogation à 9 h. »
:::
