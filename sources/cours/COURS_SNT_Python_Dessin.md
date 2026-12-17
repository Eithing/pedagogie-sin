---
titre: "Dessiner avec Python : variable, fonction, boucle"
niveau: SNT (2nde)
sequence: S3
court: Python Bonus Dessin
pronote:
  pour: "2nde, TP du 1er demi-groupe (vendredi 18 décembre, 8 h)"
  titre: "S3 Les réseaux sociaux — Séance : Python, variables, fonctions et boucles avec le module turtle"
  description: "S3, demi-groupe sur poste (Basthon, Python 3, module turtle) : réinvestir les variables, définir et appeler une fonction avec paramètre, répéter avec une boucle bornée. Compétences observées sur poste."
  modalites: "Séance guidée en demi-groupe, travail individuel sur poste informatique (Basthon, ou atelier Python hors ligne), progression en quatre étapes : variable, fonction, boucle, puis condition en approfondissement. Démarche : écrire, exécuter, observer, corriger. Chaque étape est validée sur le poste par le professeur."
  objectifs:
    - "Utiliser une variable pour paramétrer un programme"
    - "Définir une fonction avec un paramètre, et l'appeler avec des valeurs différentes"
    - "Répéter des instructions avec une boucle bornée (for … in range)"
    - "Choisir les valeurs d'un programme pour obtenir un résultat attendu"
    - "Approfondissement : instruction conditionnelle (if … else)"
  deroule:
    - "Introduction : objectif de la séance et les quatre étapes"
    - "Apport : instructions de déplacement ; activité 1 (individuel) : tracer un carré dont le côté est une variable"
    - "Apport : définir et appeler une fonction ; activité 2 (individuel) : une fonction carre(cote), appelée trois fois"
    - "Apport : la boucle bornée ; activité 3 (individuel) : raccourcir la fonction, puis répéter ses appels"
    - "Activité 4 (individuel) : choisir les valeurs pour obtenir un dessin donné, puis programme personnel ; approfondissement : condition"
    - "Bilan : présentation de quelques réalisations, trace écrite projetée"
type: cours
duree: 55 min
bareme: 20
note_masquee: true
illustration: img/python/escalier-dessin.svg
accroche: "Un carré, puis trois, puis douze : à chaque étape, une idée de programmation de plus, et toujours moins de lignes à écrire."
competences: [PY.1]
grille:
  - competence: "Utiliser une variable"
    bo: PY.1
    questions: [1]
    acquis: "termine le carré et change sa taille en modifiant une seule ligne"
    maitrise: "explique seul pourquoi une seule ligne suffit"
  - competence: "Définir et appeler une fonction"
    bo: PY.1
    questions: [2]
    acquis: "écrit def carre(cote): avec les lignes décalées, et l'appelle avec trois valeurs différentes"
    maitrise: "trouve seul pourquoi def seul ne dessine rien"
  - competence: "Répéter avec une boucle"
    bo: PY.1
    questions: [3]
    acquis: "remplace les huit lignes du carré par une boucle de quatre tours, puis répète l'appel pour la rosace"
    maitrise: "rosace juste du premier coup, indentation correcte"
  - competence: "Choisir les valeurs pour obtenir un dessin"
    bo: PY.1
    questions: [4]
    acquis: "trouve 8 tours et un angle de 45, et obtient le dessin demandé"
    maitrise: "explique le calcul 360 ÷ 8"
objectifs:
  - Utiliser une variable pour régler un dessin
  - Ranger des instructions dans une fonction, et l'appeler
  - Répéter avec une boucle au lieu de recopier
  - Choisir les bons nombres pour obtenir le dessin voulu
prerequis:
  - "« Python pas à pas (1) » : print et les variables"
fichiers: [fichiers/dessin_python/dessin_neon.py, fichiers/dessin_python/atelier_python_dessin.html]
preparation:
  - "Déposer `dessin_neon.py` et `atelier_python_dessin.html` sur Pronote ; imprimer la fiche (1 par élève)"
  - "Vérifier sur un poste du labo que Basthon s'ouvre et que la vue graphique (bouton image) affiche un `forward(100)`. Sinon, plan B : ouvrir `atelier_python_dessin.html` d'un double-clic"
  - "Ouvrir les diapos (F : plein écran, T : minuteur) et Basthon sur le poste du professeur ; avoir la grille (fiche prof) sous la main pour cocher les étapes validées"
---

::: prof
**Pourquoi cette séance.** Séance **bonus**, dernier TP avant les vacances, pour le **groupe 1** : il a fait « Python pas à pas (1) » le 4 décembre. Le groupe 2 la fera à son tour. Elle monte **une marche à la fois** : variable, puis fonction, puis boucle ; la condition n'est qu'un défi ★ pour ceux qui vont vite. À chaque marche, le programme est **plus court** que le précédent pour un dessin plus riche : c'est le fil de la séance.

**Évaluer sans le dire.** La fiche élève n'affiche **aucune note**. Chaque mission se termine par « Montre au professeur » : en passant, on regarde l'écran, on demande une modification ou une explication, et on coche un niveau dans la grille (fin de la fiche prof, tableur `GRILLE_` du dossier prof). On décidera plus tard d'en faire une note ou non : si oui, elle se calcule seule ; si les deux groupes n'ont pas fait la séance dans les mêmes conditions, garder seulement le bilan des compétences.

**Rythme.** Ne pas attendre que tout le monde ait fini une mission pour faire l'apport suivant : les élèves en retard reprennent la marche suivante avec le code de la fiche, qui marche tel quel. Un élève qui n'a validé que la mission 1 a quand même appris quelque chose : c'est la bonne marche pour lui.

**Le piège de Basthon** : après « Exécuter », rien n'apparaît tant qu'on n'a pas cliqué sur le bouton de la **vue graphique** (l'image, sous la console).

**Si Basthon ne s'ouvre pas** (site bloqué, pas d'Internet) : **plan B**, `atelier_python_dessin.html`, déposé sur Pronote avec la fiche (ou copié sur clé USB). Un double-clic suffit : il marche **sans Internet**, sans installation, dans n'importe quel navigateur. Le dessin s'affiche tout seul à droite, **sans bouton image**, et les erreurs sont expliquées en français. Tout le code de la fiche y a été exécuté le 17 décembre. **Plan C** (non vérifié sur les postes) : IDLE, si Python est installé.
:::

::: prof Barème
<!-- grille -->

Les défis ★ (condition, spirale) ne comptent pas : ils servent à départager « acquis » et « maîtrisé » si besoin.
:::

## La tortue

::: slide 3 min | Quatre marches, quatre dessins
![](img/python/escalier-dessin.svg){width=96%}
:::

::: dire
« Aujourd'hui, vous dessinez avec du code, **une marche à la fois**. Marche 1 : un carré, avec une **variable**. Marche 2 : une **fonction**, et trois carrés en trois lignes. Marche 3 : une **boucle**, et douze carrés. La marche 4, c'est pour ceux qui vont vite. À chaque marche, vous me montrez votre écran : je passe. » Rappeler en une phrase : « La boîte qui reçoit une valeur, c'est une variable. »
:::

::: slide 3 min | Une tortue qui tient un crayon | fiche
![](img/python/tortue-ordres.svg){width=84%}

Sur Basthon (`console.basthon.fr`) : on écrit à gauche, **Exécuter**, puis le bouton **image** (vue graphique). Basthon ne s'ouvre pas ? Ouvre `atelier_python_dessin.html` (Pronote) : le dessin s'affiche tout seul.
:::

::: dire
Faire jouer la tortue par un élève, debout : « avance de 3 pas, tourne à droite de 90, avance de 3 pas… ». Faire trouver combien de fois il faut recommencer pour revenir au départ (4). Puis montrer sur Basthon `from turtle import *`, un `forward(100)`, `done()`, et **le bouton image** : le montrer deux fois.
:::

::: activite 8 min | Mission 1 : une variable pour la taille | individuel
**Tape** ce programme. Il ne trace que **deux** côtés.

```python
from turtle import *
taille = 100
forward(taille)
right(90)
forward(taille)
right(90)
done()
```

`taille` est une boîte qui contient 100 : `forward(taille)` avance de 100 pas. `done()` reste **toujours la dernière ligne**.
:::

::: objectif
**Je vais** tracer un carré dont la taille est rangée dans une variable.

**Je commence par** taper les 7 lignes, puis **Exécuter** (et le bouton **image** dans Basthon).

**C'est réussi quand** le carré est fermé, et je change sa taille en modifiant **une seule** ligne.
:::

::: question 1 [5 pt]
**a)** Termine le carré : ajoute les lignes qui manquent, **avant** `done()`.

**b)** Fais un carré de **150** pas. Quelle ligne as-tu modifiée ?

**Montre au professeur** ton carré de 150 pas.
:::

::: reponse 2
**a)** Deux fois de plus `forward(taille)` et `right(90)`, avant `done()` (le dernier `right(90)` est facultatif). **b)** Seulement `taille = 150` : les quatre `forward` utilisent la variable. **En cours** : carré fermé mais taille changée dans chaque `forward`, ou lignes ajoutées après `done()`. **Acquis** : carré fermé, une seule ligne modifiée. **Maîtrisé** : explique que la valeur n'est écrite qu'à un endroit.
:::

::: tableau Mission 1 : une variable pour la taille
Termine le carré, **avant** `done()`.

Puis carré de **150** : une seule ligne à changer. Montre-le.
:::

::: dire
Ce qu'on doit voir : un carré fermé. Erreurs probables : lignes ajoutées après `done()`, vue graphique pas ouverte, majuscule à `Forward`. Valider en passant : « montre-moi 150… pourquoi une seule ligne ? »
:::

## Une fonction

::: slide 3 min | Une fonction : donner un nom à un morceau de programme | fiche
```python
from turtle import *

def carre(cote):
    forward(cote)
    right(90)
    forward(cote)
    right(90)
    forward(cote)
    right(90)
    forward(cote)
    right(90)

carre(50)
carre(100)
done()
```

`def` **définit** la fonction (rien ne se dessine) · les lignes **décalées** sont son contenu · `carre(50)` l'**appelle**, avec `cote` = 50.
:::

::: dire
« Recopier huit lignes à chaque carré, c'est long. On leur donne un nom, une fois pour toutes : `carre`. Ensuite, une seule ligne suffit : `carre(50)`. » Montrer en direct : avec seulement le bloc `def`, **rien** ne se dessine. Ajouter `carre(50)` : le carré apparaît. « Définir, ce n'est pas faire : il faut appeler. » Montrer la touche Tab pour le décalage.
:::

::: activite 10 min | Mission 2 : ma fonction carre | individuel
**Tape** le programme de l'encadré « Une fonction », puis exécute : deux carrés emboîtés, partis du même coin.
:::

::: objectif
**Je vais** ranger les lignes du carré dans une fonction, puis l'appeler plusieurs fois.

**Je commence par** taper `def carre(cote):`, puis les huit lignes **décalées** (touche Tab), sans oublier les deux-points.

**C'est réussi quand** deux carrés emboîtés s'affichent, puis trois, en ajoutant **une seule** ligne.
:::

::: question 2 [5 pt]
**a)** Ajoute un **troisième** carré de **150** pas, **sans** toucher à la fonction. Écris la ligne ajoutée.

**b)** Un élève n'a écrit que le bloc `def carre(cote):` et ses lignes décalées. Il exécute : rien ne s'affiche. Pourquoi ?

**Montre au professeur** tes trois carrés emboîtés.
:::

::: reponse 2
**a)** `carre(150)`, avant `done()`. **b)** La fonction est **définie**, mais jamais **appelée** : il manque une ligne comme `carre(100)`. **En cours** : troisième carré obtenu en recopiant les huit lignes, ou fonction écrite mais lignes non décalées (`IndentationError`). **Acquis** : `def` juste, trois appels avec trois valeurs. **Maîtrisé** : répond seul au b).
:::

::: tableau Mission 2 : ma fonction carre
Tape le programme, puis ajoute un **troisième** carré de **150**.

`IndentationError` ? Les lignes sous `def` sont décalées de 4 espaces. Les deux-points `:` après `)` ?
:::

::: dire
Erreurs les plus probables : les deux-points oubliés, les lignes non décalées, `carre(150)` placé après `done()` ou décalé dans la fonction. Poser la question b) à l'oral à ceux qui ont fini.
:::

## Une boucle

::: slide 3 min | Une boucle : répéter sans recopier | fiche
```python
def carre(cote):
    for i in range(4):
        forward(cote)
        right(90)
```

- `for i in range(4):` veut dire « **répète 4 fois** les lignes décalées en dessous ».
- Huit lignes deviennent trois. Et pour répéter le carré lui-même :

```python
for n in range(12):
    carre(100)
    right(30)
```
:::

::: dire
« Dans `carre`, je dis quatre fois la même chose : avance, tourne. Python sait répéter. » Faire compter à voix haute les tours de la boucle au tableau. Puis : « Et si je répète le carré, en tournant un peu entre deux ? 12 carrés, 30 degrés entre chacun : 12 fois 30, ça fait ? » (360, un tour complet). Montrer les **deux** niveaux de décalage : 4 espaces dans la fonction, 8 dans la boucle.
:::

::: activite 10 min | Mission 3 : la rosace | individuel
**Remplace** les huit lignes de ta fonction par la boucle de l'encadré « Une boucle », puis exécute : tes trois carrés doivent s'afficher **comme avant**.

**Puis** efface les trois appels `carre(…)`, et mets à la place la boucle `for n in range(12):` de l'encadré. 12 × 30° = 360° : un tour complet.
:::

::: objectif
**Je vais** répéter des instructions avec une boucle au lieu de les recopier.

**Je commence par** remplacer les huit lignes de `carre` par les trois lignes de la boucle `for i in range(4):`.

**C'est réussi quand** les trois carrés s'affichent comme avant, puis la rosace de 12 carrés.
:::

::: question 3 [5 pt]
**a)** Écris ta fonction `carre` raccourcie avec la boucle.

**b)** **Montre au professeur** ta rosace de 12 carrés.
:::

::: reponse 4
```python
def carre(cote):
    for i in range(4):
        forward(cote)
        right(90)

for n in range(12):
    carre(100)
    right(30)
```
**En cours** : boucle écrite mais lignes mal décalées (un seul côté tracé, ou un carré qui ne tourne pas), ou rosace sans le `right(30)`. **Acquis** : fonction raccourcie juste et rosace affichée. **Maîtrisé** : du premier coup, et explique les deux niveaux de décalage.
:::

::: tableau Mission 3 : la rosace
1. Huit lignes → `for i in range(4):` dans `carre`
2. Les appels → `for n in range(12):`, `carre(100)`, `right(30)`

Un seul côté tracé ? `right(90)` n'est pas décalé comme `forward`.
:::

::: dire
Erreur la plus probable : `right(90)` pas décalé dans la boucle (un trait seul), ou `right(30)` décalé avec la fonction. Faire comparer deux écrans voisins pour trouver la différence.
:::

## Ton dessin

::: activite 10 min | Mission 4 : le dessin demandé, puis le tien | individuel
**Le dessin demandé.** Modifie **seulement** les nombres de ta rosace pour obtenir ce dessin : **8** carrés de **80** pas, qui font un tour complet.

![](img/python/rosace-8-carres.svg){width=19%}

**Puis ton dessin.** Change les nombres, la couleur (`color("hotpink")`), l'épaisseur (`width(3)`), le fond (`bgcolor("navy")`). Garde-le : **Télécharger le script**.

**★ Défi 1 : une condition.** Fais les 6 premiers carrés en bleu et les 6 autres en rose. Place ces lignes **au début** de la boucle `for n in range(12):`, décalées comme `carre(100)`.

```python
    if n < 6:
        color("deepskyblue")
    else:
        color("hotpink")
```

**★ Défi 2 : la spirale.** Ouvre `dessin_neon.py`, puis change `angle = 90` en 91, 121, 144.
:::

::: objectif
**Je vais** choisir moi-même les nombres pour obtenir le dessin que je veux.

**Je commence par** chercher l'angle : 8 carrés pour un tour complet de 360°.

**C'est réussi quand** le dessin à 8 carrés est à l'écran, puis le mien, différent de celui de mes voisins.
:::

::: question 4 [5 pt]
Quels nombres as-tu mis pour le dessin demandé ? Explique le calcul de l'angle. **Montre-le au professeur.**
:::

::: reponse 2
`for n in range(8):`, `carre(80)`, `right(45)` : 8 carrés doivent faire un tour complet, 360 ÷ 8 = 45. **En cours** : nombre de carrés ou taille juste, angle trouvé au hasard. **Acquis** : les trois nombres justes, dessin obtenu. **Maîtrisé** : explique 360 ÷ 8 sans aide.
:::

::: tableau Mission 4 : le dessin demandé, puis le tien
**8** carrés de **80** pas, un tour complet : quel angle ?

Puis ton dessin : `color`, `width`, `bgcolor`. ★ Défis sur la fiche.
:::

::: dire
Pour les bloqués : « 12 carrés, c'était 30. 8 carrés, ça tourne plus ou moins à chaque fois ? » Deux minutes avant la fin : « Dessin à l'écran, on ne touche plus à rien. »
:::

::: prof Corrigé des défis
**Défi 1** : les quatre lignes `if … else` au début de la boucle, décalées de 4 espaces, `color` décalé de 8. La tortue change de crayon avant chaque carré : `n` vaut 0 à 5 (bleu), puis 6 à 11 (rose). **Défi 2** : 91 fait pivoter le carré à chaque tour, 121 un triangle qui tourne sur lui-même, 144 une étoile à cinq branches. Testés dans l'atelier le 17 décembre.
:::

::: activite 3 min | La galerie | classe
Tout le monde se lève et passe devant les écrans. Choisis un dessin (pas le tien) et devine combien de carrés il a.
:::

::: tableau La galerie
Choisis un dessin, et **devine combien de carrés** il a.
:::

::: retenir 2 min
- Une [[variable]] range une valeur : on la change à **un seul** endroit, et tout le dessin suit.
- Une [[fonction]] donne un nom à des instructions : `def carre(cote):` la [[définit]], `carre(50)` l'[[appelle]] avec la valeur 50.
- Une [[boucle]] `for i in range(4):` [[répète]] 4 fois les lignes décalées en dessous.
- Les lignes [[décalées]] de 4 espaces appartiennent à la fonction ou à la boucle juste au-dessus.
:::

::: dire
Lire le bilan en une minute, puis : « Gardez votre fichier. Rangez, vous avez l'interrogation à 9 h. »
:::
