---
titre: "Mettre en forme : classes, boîtes et lisibilité"
niveau: Term STI2D SIN
sequence: TW
court: 3 Mettre en forme
pronote:
  - pour: "TSTI2D1 (vendredi 15 janvier, 12 h)"
    titre: "TW Créer un site web pour la journée portes ouvertes — Cours : mise en forme avec CSS (classes, modèle de boîte)"
    description: "Troisième séance web : sélecteurs CSS de balise et de classe, marges et bordures, contraste et lisibilité. Reproduction d'une maquette sur poste, en binôme. Compétences observées."
    modalites: "apports courts au tableau, puis travail en binôme sur poste informatique avec un éditeur de site hors ligne ; une fiche par élève."
    objectifs: &objectifs
      - "Appliquer un style à une balise, puis à un groupe d'éléments avec une classe"
      - "Régler les espaces et les bordures d'un élément"
      - "Contrôler la lisibilité d'une page (contraste, taille)"
      - "Reproduire une maquette en modifiant seulement la feuille de style"
  - pour: "TSTI2D2 + TSTI2D3, heure commune (vendredi 15 janvier, 13 h)"
    titre: "CW Le web en classe commune — Cours : mise en forme avec CSS (classes, modèle de boîte)"
    description: "Troisième séance web, heure commune D2 + D3 : sélecteurs CSS de balise et de classe, marges et bordures, contraste et lisibilité. Reproduction d'une maquette sur poste, en binôme. Compétences observées."
type: cours
duree: 55 min
bareme: 20
note_masquee: true
illustration: img/web-site/maquette-cartes.svg
accroche: "Le contenu est écrit, les images sont là, et pourtant personne n'a envie de lire cette page. Vous allez la transformer sans toucher à une seule ligne de HTML."
competences: [CO4.1, 4.3.5b, 4.3.5c]
grille:
  - competence: "Prévoir l'effet d'une feuille de style"
    bo: 4.3.5c
    questions: [1, 4]
    acquis: "relie chaque règle aux bons éléments, avec une erreur au plus"
    maitrise: "tout juste, y compris l'élément qui a deux classes"
  - competence: "Écrire des règles CSS (classe, boîte)"
    bo: 4.3.5b
    questions: [2, 5]
    acquis: "les trois cartes ont un fond, un cadre et un espace intérieur grâce à une règle .carte"
    maitrise: "en plus, la carte vedette se distingue par sa propre règle"
  - competence: "Reproduire une maquette lisible"
    bo: CO4.1
    questions: [3]
    acquis: "au moins cinq points de la liste sur sept, texte lisible sur son fond"
    maitrise: "les sept points, et explique un choix de couleurs par le contraste"
objectifs:
  - "Viser une balise, ou un groupe d'éléments avec une classe"
  - "Régler les espaces et les bordures d'une boîte"
  - "Choisir des couleurs lisibles"
  - "Reproduire une maquette avec la feuille de style seulement"
prerequis:
  - "Écrire une règle CSS : sélecteur, propriété, valeur (cours du 18 décembre)"
fichiers: [fichiers/web_style/atelier_style_salon.html]
preparation:
  - "Imprimer la fiche (1 par élève), si possible avec la maquette en couleur au tableau"
  - "Déposer `atelier_style_salon.html` sur Pronote ou dans le dossier partagé"
  - "Ouvrir `csszengarden.com` avant l'entrée des élèves et préparer trois styles dans trois onglets"
  - "Ouvrir les diapos (F : plein écran, T : minuteur) et l'atelier sur le poste du professeur"
---

::: prof
**Place de la séance.** Troisième cours web, le même pour les D1 (12 h) et l'heure commune D2 + D3 (13 h), sur poste à deux. Les D2 s'en servent l'après-midi même dans leur site ; les D3 le mardi 19.

**L'atelier** `atelier_style_salon.html` : même outil que la semaine dernière, sans Internet. Le HTML et les images sont terminés, seul `style.css` est presque vide.

**Noter ou non.** Rien n'est annoncé sur la fiche ; la grille est à la fin de la fiche prof et dans le tableur `GRILLE_`.

**Évaluer sur le poste.** Au moment de valider Q3, demander à **un** élève : « Change l'espace à l'intérieur des cartes, devant moi » (`padding` dans `.carte`), et à **l'autre** : « Pourquoi un point devant `carte` et pas devant `h2` ? » (`carte` est une classe, un nom de groupe choisi par nous ; `h2` est une balise).

**Sans poste** : Q1 et Q2 se font sur la fiche ; pour Q3, la classe dicte et le professeur tape dans l'atelier projeté.

**Lancement.** `csszengarden.com` présente le même fichier HTML avec des dizaines de feuilles de style différentes : c'est exactement le sujet. Le site est en anglais, ce n'est pas gênant. Solution de secours : la maquette de la fiche, à côté de l'atelier non mis en forme.

**Si le temps manque** : s'arrêter aux cartes côte à côte ; l'en-tête et le pied de page deviennent le défi.
:::

::: prof Barème
<!-- grille -->
:::

::: prof Corrigé des défis
**★ 1** : `.carte:hover { background-color: lightyellow; }`. **★ 2** : ajouter `border-radius: 50%;` à `img` donne un ovale ; pour un vrai rond, l'image doit être aussi haute que large. **★ 3** : ajouter `flex-wrap: wrap;` à `.galerie` : les cartes passent à la ligne au lieu de se serrer.
:::

## Viser les bons éléments

::: slide 3 min | Trois sites… ou un seul ?
<div style="font-size:1.25em">

**Regardez ces trois pages, puis répondez :**

1. Le **contenu** est-il différent ?
2. Combien de **fichiers** a-t-il fallu changer pour passer de l'une à l'autre ?

</div>

▶ [csszengarden.com](https://csszengarden.com), trois styles au choix
:::

::: dire
Lire les deux questions, puis montrer les trois onglets. Les élèves croient voir trois sites. Réponse : le texte est le même, seule la feuille de style change, donc **un** fichier. « Aujourd'hui, vous faites pareil. Interdiction de toucher au HTML. »

**Si le site ne s'ouvre pas** : montrer l'atelier non mis en forme, puis la maquette de la fiche, et poser les deux mêmes questions.
:::

::: slide 4 min | Une classe : un nom de groupe | fiche
![](img/web-site/classe.svg){width=72%}
:::

::: dire
« `h2 { … }` change **tous** les `h2`. Et si je veux n'en changer que quelques-uns ? Je leur donne un nom de groupe : une **classe**. Dans le HTML : `class="carte"`. Dans le CSS : un **point**, puis le nom. » Insister sur la voiture rouge : « Elle a **deux** classes, séparées par un espace. Elle reçoit les deux règles. »
:::

::: activite 8 min | Qui reçoit quel style ? | individuel
Question 1 : d'abord sur la fiche, écran éteint. Puis vérifie à deux dans l'atelier.
:::

::: objectif
**Je vais** prévoir quels éléments changent quand j'écris une règle.

**Je commence par** regarder le **début** de chaque règle : avec un point, c'est une classe ; sans point, une balise.

**C'est réussi quand** ma prévision est la même que l'affichage de l'atelier.
:::

::: tableau Qui reçoit quel style ?
<div class="grand-code">

```css
h2       { color: navy; }
.carte   { background-color: white; }
.vedette { border: 4px solid gold; }
```

</div>

Citadine : `class="carte"` · Sportive : `class="carte vedette"` · Familiale : `class="carte"`
:::

:::: question 1 [4 pt]
Dans la page du salon, chaque voiture est dans un `<article>` avec un titre `h2`. La citadine et la familiale ont `class="carte"`, la sportive a `class="carte vedette"`.

```css
h2       { color: navy; }
.carte   { background-color: white; }
.vedette { border: 4px solid gold; }
```

| | Titre bleu marine ? | Fond blanc ? | Cadre doré ? |
| :--- | :---: | :---: | :---: |
| La citadine | <span style="display:inline-block;width:2.4cm;height:0.55cm"></span> | <span style="display:inline-block;width:2.4cm;height:0.55cm"></span> | <span style="display:inline-block;width:2.4cm;height:0.55cm"></span> |
| La sportive | | | |
| La familiale | | | |

Un élève écrit `carte { background-color: white; }` et rien ne change. Pourquoi ?

::: zone 1
:::
::::

::: reponse 0
Titre bleu : oui, oui, oui. Fond blanc : oui, oui, oui. Cadre doré : non, **oui**, non. Sans le point, le navigateur cherche une balise `<carte>`, qui n'existe pas : aucune erreur affichée, mais aucun effet. **En cours** : la sportive ne reçoit qu'une des deux classes. **Acquis** : une erreur au plus dans le tableau. **Maîtrisé** : tout juste, et le point expliqué.
:::

## Tout est une boîte

::: slide 4 min | Dedans, le trait, autour | fiche
![](img/web-site/boite.svg){width=74%}
:::

::: dire
« Pour le navigateur, **chaque** élément est une boîte. Trois réglages : `padding`, l'espace **dedans** ; `border`, le **trait** ; `margin`, l'espace **autour**. » Image utile : un tableau accroché au mur. Le passe-partout, c'est le `padding` ; le cadre, c'est le `border` ; l'espace jusqu'au tableau voisin, c'est la `margin`.
:::

::: activite 10 min | Trois cartes | binome
À deux sur un poste, dans `atelier_style_salon.html` : ouvrez le fichier **style.css** et répondez à la question 2.
:::

::: objectif
**Vous allez** transformer les trois voitures en cartes.

**Vous commencez par** écrire `.carte { background-color: white; }` sous « Mes regles », puis **▶ Afficher**.

**C'est réussi quand** les trois cartes ont un fond, un cadre et de l'espace, et la sportive se remarque.
:::

::: tableau Trois cartes
Dans **style.css** seulement :

1. `.carte` : un fond, un cadre fin, un espace **dedans**, des coins arrondis
2. `.vedette` : un cadre plus épais, d'une autre couleur
3. **▶ Afficher** après **chaque** ligne (Ctrl + Entrée)

Rien ne change ? Le point, les accolades, le point-virgule.
:::

::: question 2 [6 pt]
Dans `style.css`, écrivez **a)** une règle `.carte` : fond blanc, cadre fin gris clair (`lightgray`), 20 pixels d'espace à l'intérieur, coins arrondis ; **b)** une règle `.vedette` : cadre doré plus épais. Recopiez vos deux règles.
:::

::: reponse 8
```css
.carte {
  background-color: white;
  border: 2px solid lightgray;
  padding: 20px;
  border-radius: 12px;
}

.vedette {
  border: 5px solid gold;
}
```

`.vedette` doit venir **après** `.carte` : à égalité, la dernière règle écrite gagne. Le fond blanc ne se voit pas encore, car la page est blanche aussi : c'est normal, on règle le fond à la question 3. **En cours** : une règle qui marche en partie (point oublié, `padding` et `margin` confondus). **Acquis** : `.carte` juste. **Maîtrisé** : les deux.
:::

::: slide 3 min | Joli, mais est-ce qu'on peut le lire ?
<div style="display:flex;gap:24px;font-size:1.15em">
<div style="background:#fde047;color:#fff;padding:22px;flex:1;text-align:center">Inscription avant vendredi</div>
<div style="background:#1e3a8a;color:#1d4ed8;padding:22px;flex:1;text-align:center">Inscription avant vendredi</div>
<div style="background:#1e3a8a;color:#fff;padding:22px;flex:1;text-align:center">Inscription avant vendredi</div>
</div>

- Fond **foncé**, texte **clair** ; ou fond **clair**, texte **foncé**.
- Texte courant : **16 pixels** au moins.
- Deux ou trois couleurs, pas plus.
:::

::: dire
Demander aux élèves du fond de lire les trois cadres : ils ne lisent bien que le troisième. « À la journée portes ouvertes, des grands-parents liront vos pages. » Pour information : les règles d'accessibilité demandent un contraste d'au moins 4,5 pour 1 pour le texte courant ; les outils du navigateur (F12) l'affichent quand on choisit une couleur.
:::

::: activite 13 min | De la maquette à la page | binome
À deux, dans le même atelier : question 3. La maquette est sur la fiche.
:::

::: objectif
**Vous allez** reproduire la maquette sans toucher au HTML.

**Vous commencez par** mettre les cartes côte à côte : `.galerie { display: flex; gap: 20px; justify-content: center; }`.

**C'est réussi quand** votre page ressemble à la maquette, et qu'on la lit sans effort à deux mètres.
:::

::: tableau De la maquette à la page
![](img/web-site/maquette-cartes.svg){width=74%}

Cartes côte à côte : `.galerie { display: flex; gap: 20px; justify-content: center; }`
:::

:::: question 3 [6 pt]
Reproduisez cette maquette en modifiant **seulement** `style.css`.

![](img/web-site/maquette-cartes.svg){width=66%}

**Pour mettre les cartes côte à côte**, on règle la boîte qui les contient :

```css
.galerie { display: flex; gap: 20px; justify-content: center; }
```

Cochez au fur et à mesure, puis **montrez au professeur** :

- [ ] cartes côte à côte, avec un espace entre elles
- [ ] fond de page gris très clair (`whitesmoke`)
- [ ] textes centrés
- [ ] en-tête à fond foncé, texte clair
- [ ] pied de page comme l'en-tête
- [ ] phrase d'introduction (classe `intro`) plus grande
- [ ] tout se lit à deux mètres de l'écran

**★ Défi 1** : la carte change de couleur au passage de la souris (`.carte:hover`).

**★ Défi 2** : des images rondes. **★ Défi 3** : rétrécissez la fenêtre ; comment éviter que les cartes se serrent ?
::::

::: reponse 0
```css
body {
  font-family: Arial, sans-serif;
  margin: 0;
  background-color: whitesmoke;
  text-align: center;
}
header, footer {
  background-color: midnightblue;
  color: white;
  padding: 10px;
}
.intro { font-size: 20px; }
.galerie { display: flex; gap: 20px; justify-content: center; }
```

Une virgule entre deux sélecteurs applique la règle aux deux. Accepter toute couleur lisible. **En cours** : trois ou quatre points. **Acquis** : au moins cinq, et le texte se lit bien. **Maîtrisé** : les sept, et un choix de couleurs expliqué.
:::

## Bilan

::: retenir 3 min
- Un sélecteur vise une [[balise]] (`h2`), une [[classe]] (`.carte`, avec un point) ou un seul élément par son id (`#menu`).
- Chaque élément est une boîte : [[padding]] (dedans), [[border]] (le trait), [[margin]] (autour).
- `display: flex;` sur la boîte qui contient met ses éléments [[côte à côte]].
- Une page se lit si le [[contraste]] est fort entre le texte et le fond.
:::

::: activite 7 min | Quiz de sortie | individuel
Seul, sur la fiche, écran éteint. La fiche se rend à la porte.
:::

::: objectif
**Je vais** vérifier ce que j'ai compris, sans l'atelier.

**Je commence par** la question 4 : je relis la règle en cherchant le point.

**C'est réussi quand** j'ai répondu aux deux questions sans regarder l'écran.
:::

::: question 4 [2 pt]
`p { color: gray; }` et `.important { color: red; }`. Dans la page : `<p class="important">Entrée libre</p>`. De quelle couleur est ce texte ? Et les autres paragraphes ?
:::

::: reponse 2
**Rouge** : une classe est plus précise qu'une balise, elle l'emporte. Les autres paragraphes restent **gris**.
:::

::: question 5 [2 pt]
Le texte d'une carte touche le bord de son cadre. Quelle ligne faut-il ajouter à la règle `.carte` ?
- [ ] `margin: 15px;`
- [x] `padding: 15px;`
- [ ] `font-size: 15px;`
{.ligne}
:::

::: reponse 0
`padding` : l'espace à l'intérieur du cadre. `margin` éloignerait la carte des autres.
:::
