---
titre: "Écrire une page web : HTML, CSS, client / serveur"
niveau: Term STI2D SIN
sequence: TW
court: Premiere page web
pronote:
  - pour: "TSTI2D1 (vendredi 18 décembre, 12 h)"
    titre: "TW Créer un site web pour la journée portes ouvertes — Cours : HTML, CSS et dialogue client / serveur"
    description: "Première séance de la séquence web, cours et exercices sur table : architecture client / serveur et requête HTTP, structure d'une page HTML, règle CSS. Fiche notée /20 par compétences."
    modalites: "séance sur table, sans poste informatique. Courte vidéo de lancement, puis alternance d'apports courts au tableau et d'exercices individuels, chacun corrigé avant la notion suivante."
    deroule:
      - "Activation : extrait vidéo sur le fonctionnement du Web, deux questions posées avant, mise en commun à l'oral"
      - "Le dialogue client / serveur : apport au tableau, exercice individuel (ordonner les étapes, code 404)"
      - "HTML, le contenu : apport au tableau, deux exercices individuels (lire une page, corriger des erreurs de balises)"
      - "CSS, l'apparence : apport au tableau, exercice individuel (prévoir et écrire un style)"
      - "Production : écrire une page et son style à partir d'une maquette"
      - "Trace écrite et quiz de sortie"
  - pour: "TSTI2D2 + TSTI2D3, heure commune (vendredi 18 décembre, 13 h)"
    titre: "CW Le web en classe commune — Cours : HTML, CSS et dialogue client / serveur"
    description: "Première séance de la séquence web, heure commune D2 + D3, cours et exercices sur table : architecture client / serveur et requête HTTP, structure d'une page HTML, règle CSS. Fiche notée /20 par compétences."
type: cours
duree: 55 min
bareme: 20
illustration: img/web-jpo/couverture.svg
accroche: "À la journée portes ouvertes, des familles liront des pages écrites par les élèves de Terminale. Aujourd'hui : de quoi une page est faite, et comment elle arrive sur leur écran."
competences: [CO3.2, CO4.2, 2.4.4c, 3.4.3d, 4.3.5b, 4.3.5c]
grille:
  - competence: "Décrire le dialogue entre le client et le serveur"
    bo: 2.4.4c
    questions: [1, 6]
    acquis: "remet les quatre étapes dans l'ordre et attribue chacune au client ou au serveur, avec une erreur au plus"
    maitrise: "tout juste, et explique le code 404 par un fichier que le serveur ne trouve pas"
  - competence: "Lire le code d'une page et corriger ses erreurs"
    bo: 4.3.5c
    questions: [2, 3, 7]
    acquis: "relie les balises à ce qui s'affiche et corrige au moins deux erreurs sur trois"
    maitrise: "trouve aussi les trois fichiers demandés au serveur et corrige les trois erreurs"
  - competence: "Écrire une page HTML et son style à partir d'une maquette"
    bo: 4.3.5b
    questions: [4, 5, 8]
    acquis: "page avec titre, paragraphe, liste et lien, balises fermées, et au moins une règle CSS juste"
    maitrise: "page complète et bien emboîtée, deux règles CSS justes, et sait qu'un seul fichier CSS règle tout le site"
objectifs:
  - "Décrire le dialogue entre un navigateur et un serveur web (requête, réponse, codes 200 et 404)"
  - "Lire le code HTML d'une page et prévoir ce qui s'affiche"
  - "Repérer et corriger des erreurs de balises"
  - "Écrire une page simple et deux règles CSS à partir d'une maquette"
prerequis:
  - "Notions de 2nde (SNT, thème Web) : navigateur, lien, adresse d'une page. Aucun souvenir précis du code n'est nécessaire."
preparation:
  - "Imprimer la fiche d'activités (1 par élève, 15 pour les D1 et 26 pour l'heure commune, plus quelques-unes), noms écrits en haut, et la poser sur les tables avant l'entrée"
  - "Ouvrir le HTML des diapos (F : plein écran)"
  - "Ouvrir la vidéo de lancement avant l'entrée des élèves (lien sur la diapo 4), passer la publicité, la mettre en pause à 1:23 et vérifier le son"
  - "Déposer le dossier ressources sur Pronote (fiche + deux fichiers d'exemple), et en imprimer quelques exemplaires"
  - "Garder un coin du tableau libre pour la phrase « dernière ouverte, première fermée »"
  - "Préparer des stylos verts pour la correction"
---

::: prof
**Place de la séance.** Première séance de la séquence web, identique pour les D1 (12 h) et pour l'heure commune D2 + D3 (13 h), afin que les trois classes partent ensemble en janvier. Elle donne le vocabulaire et les gestes de base dont les élèves auront besoin dès le premier TP site web.

**Format.** Le même que le 4 décembre : un apport court au tableau, un exercice individuel, une correction courte, puis la notion suivante.

| Au tableau | Puis, sur la fiche |
| :--- | :--- |
| Vidéo de lancement, puis le dialogue client / serveur | Q1, qui fait quoi ? |
| La structure d'une page HTML | Q2, lire une page |
| Les balises s'emboîtent | Q3, trois erreurs à corriger |
| La règle CSS | Q4, prévoir et écrire un style |
| De la maquette au code | Q5, la page de la MDL |
| À retenir | Quiz de sortie |

**Différenciation.** Un mémo des balises est imprimé sur la fiche : personne n'est bloqué par un oubli de vocabulaire. Pour un élève qui a tout oublié de la 2nde, le **dossier ressources** (`REVISION_TermSIN_Web_Ressources`, sur Pronote) reprend les bases avec un exemple complet ; garder un exemplaire papier à prêter. Les défis ★ occupent ceux qui finissent en avance : +0,5 chacun, +2 au plus, note plafonnée à 20. Pour un élève en difficulté sur Q5, donner la première ligne (`<h1>Maison des lycéens</h1>`) et faire continuer.

**Deux groupes à une heure d'écart.** Ramasser toutes les fiches des D1 à la porte : le groupe de 13 h a la même.

**Gérer le temps.** Les étapes sont dans l'ordre, sans horaire : c'est l'avancée de la classe qui décide du passage à la suite, quand la plupart ont fini l'exercice. Si l'heure avance trop vite, Q4 b) peut se faire à l'oral au tableau. Garder Q5 entière : c'est la production de la séance.
:::

::: prof Barème
<!-- grille -->

Défis ★ : +0,5 chacun, ajoutés à la note du tableur, sans dépasser 20.
:::

::: prof Corrigé des défis
- **★ 1** : la page s'affiche quand même. À la place de l'image, le visiteur lit « L'équipe de futsal » (le texte de `alt`). Pour ce fichier, le serveur répond 404.
- **★ 2** : il manque `alt="…"`. Ce texte est lu par les lecteurs d'écran des personnes malvoyantes, et affiché si l'image ne charge pas.
- **★ 3** : `<img src="local.jpg" alt="Le local de la MDL">`, placé entre `</h1>` et `<p>`.
- **★ 4** : non. Un fichier HTML est le même pour tous. La page doit être **fabriquée par un programme sur le serveur** au moment de la demande, à partir de l'élève connecté et d'une base de données (page dynamique, par exemple en PHP).
:::

## Le dialogue client / serveur

::: slide 1 min | Une page pour la journée portes ouvertes
![](img/web-jpo/couverture.svg){width=86%}
:::

::: dire
**L'accroche** : « À la journée portes ouvertes, des familles vont découvrir le lycée. Vous allez écrire des pages pour elles : la spécialité STI2D, l'association sportive, la MDL. Avant d'écrire, il faut savoir de quoi une page est faite. » Montrer les trois blocs de droite : « Du HTML pour le contenu, du CSS pour l'apparence, et un serveur pour l'envoyer. »

**Le cadre** : « J'explique, vous essayez, on corrige. Pendant l'exercice : seul, en silence, au bleu. La correction se fait en vert. »
:::

::: slide 3 min | Que se passe-t-il quand on ouvre une page ?
<div style="font-size:1.25em">

**Regardez l'extrait, puis répondez :**

1. Qui **demande** la page ? Qui la **fournit** ?
2. À quoi sert le **HTML** ? Et le **CSS** ?

</div>

▶ [youtube.com/watch?v=GqD6AiaRo3U](https://www.youtube.com/watch?v=GqD6AiaRo3U&t=83s), de **1:23** à **3:08**

*« Le web, site internet ou site web ? », MOOC SNT, Inria / Class'Code*
:::

::: dire
**Avant de lancer** : lire les deux questions à voix haute. « Vous les avez en tête, vous regardez, on en parle juste après. »

**L'extrait** : de 1:23 (« Mon site, il est où ? ») à 3:08. Il présente le serveur, le client, la requête HTTP, puis le HTML et le CSS.

**Mise en commun**, à l'oral, sans corriger longuement : le navigateur demande, le serveur fournit ; le HTML donne la structure et le contenu, le CSS la mise en forme. « On va reprendre tout ça, étape par étape. »

**Si la vidéo ne passe pas** (réseau, filtrage, son) : poser les deux mêmes questions à partir d'un cas vécu : « Vous ouvrez le site du lycée sur votre téléphone. Où est la page avant que vous cliquiez ? »
:::

::: slide 3 min | Le client demande, le serveur répond
![](img/web-jpo/dialogue.svg){width=88%}
:::

::: dire
**Au tableau**, suivre les flèches une par une et s'appuyer sur les réponses données après la vidéo. « Une famille tape l'adresse. Son navigateur est le **client** : il demande. La machine qui garde le site est le **serveur** : il répond. »

1. « GET, c'est "donne-moi". Donne-moi sti2d.html. »
2. « 200 : tout va bien, voici le code. Juste du texte, pas encore d'image. »
3. « Le navigateur lit ce texte. Il y trouve un style et une image : il doit les **redemander**. » Insister : une page, plusieurs requêtes.
4. « Il assemble, il affiche. »

**Question à la classe** : « Qui dessine la page à l'écran, le client ou le serveur ? » (le client ; le serveur n'envoie que des fichiers).

Si un élève demande comment le navigateur trouve la machine : « Par son adresse IP, donnée par un serveur DNS. C'est le sujet de la séquence réseau, fin janvier. »
:::

::: tableau Le client demande, le serveur répond | papier
![](img/web-jpo/dialogue.svg){width=78%}
:::

::: activite 4 min | Qui fait quoi ? | individuel
Seul, en silence : Q1.
:::

::: objectif
**Je vais** retrouver qui agit, du client ou du serveur, quand on clique sur un lien.

**Je commence par** repérer la **première** étape : qui envoie la demande ?

**C'est réussi quand** les quatre étapes sont numérotées, avec C ou S, et j'explique le 404.
:::

::: tableau Qui fait quoi ?
Un visiteur clique sur un lien vers `sport.html`.

**a)** Remets les quatre étapes **dans l'ordre**, puis note **C** (client) ou **S** (serveur).

**b)** Le fichier a été renommé, mais pas le lien : que répond le serveur ?
:::

:::: question 1 [3 pt]
Un visiteur clique sur un lien vers `sport.html`, la page de l'association sportive.

**a)** Numérote les étapes de 1 à 4, puis écris qui agit : **C** (client) ou **S** (serveur).

| Étape | Ordre | C ou S ? |
| :--- | :---: | :---: |
| Il affiche la page à l'écran. | | |
| Il envoie la requête `GET /sport.html`. | | |
| Il répond `200 OK` et envoie le code HTML. | | |
| Il cherche le fichier `sport.html` sur son disque. | | |

**b)** Le lendemain, quelqu'un renomme le fichier en `as.html`, mais oublie de changer le lien. Que répond le serveur au visiteur ? Pourquoi ?

::: zone 2
:::
::::

::: reponse 0
**a)** Affiche : 4, C. Envoie la requête : 1, C. Répond 200 OK : 3, S. Cherche le fichier : 2, S. **b)** Il répond **404 Not Found** : la requête demande toujours `sport.html`, et ce fichier n'existe plus sur le serveur. Avec Q6 : **en cours**, les rôles sont justes mais l'ordre est faux (ou l'inverse) ; **acquis**, ordre et rôles justes avec une erreur au plus ; **maîtrisé**, tout juste et le 404 expliqué.
:::

## HTML : le contenu

::: slide 5 min | Une page HTML : deux parties, des balises
![](img/web-jpo/page-html.svg){width=92%}
:::

::: dire
**Corriger Q1** : quatre élèves, une étape chacun. Sur b) : « Le serveur fonctionne très bien. C'est le fichier qui manque. »

**Au tableau**, code à gauche, résultat à droite :

- « Une **balise** s'ouvre et se ferme : `<h1>`, puis `</h1>` avec la barre. Entre les deux, le contenu. »
- « Deux parties. **head** : pour le navigateur. Le titre de l'onglet, le fichier de style. **body** : ce que le visiteur voit. »
- Faire trouver les correspondances : « Où est le `h1` à droite ? Et `title` ? » (dans l'onglet, pas dans la page : c'est la confusion classique).
- « Certaines balises ont besoin d'une information en plus, un **attribut** : `href` dit où mène le lien, `src` dit quel fichier image prendre. `img` n'a pas de contenu, donc pas de balise fermante. »
:::

::: tableau Mémo des balises | papier
| Balise | Rôle | Balise | Rôle |
| :--- | :--- | :--- | :--- |
| `<h1>…</h1>` | grand titre | `<ul>…</ul>` | liste à puces |
| `<p>…</p>` | paragraphe | `<li>…</li>` | un élément de la liste |
| `<strong>…</strong>` | texte important | `<a href="page.html">…</a>` | lien vers `page.html` |
| `<title>…</title>` | titre de l'onglet | `<img src="a.jpg" alt="…">` | image `a.jpg` et son texte de secours |
:::

::: activite 6 min | Lire une page | individuel
Seul, en silence : Q2. Fini ? Le défi ★ 1.
:::

::: objectif
**Je vais** lire du code HTML et prévoir ce qui s'affiche.

**Je commence par** chercher la balise `<title>` dans le code.

**C'est réussi quand** j'ai répondu aux trois lignes, dont la liste des fichiers demandés au serveur.
:::

::: tableau La page de l'association sportive
<div class="grand-code">

```html
<head>
  <title>AS du lycée</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Association sportive</h1>
  <p>Ouverte à <strong>tous</strong> les élèves.</p>
  <img src="equipe.jpg" alt="L'équipe de futsal">
  <a href="inscription.html">S'inscrire</a>
</body>
```

</div>
:::

:::: question 2 [3 pt]
Voici l'essentiel du fichier `sport.html` :

```html
<head>
  <title>AS du lycée</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Association sportive</h1>
  <p>Ouverte à <strong>tous</strong> les élèves.</p>
  <img src="equipe.jpg" alt="L'équipe de futsal">
  <a href="inscription.html">S'inscrire</a>
</body>
```

| Question | Ma réponse |
| :--- | :--- |
| **a)** Quel texte s'affiche dans l'**onglet** du navigateur ? | <span style="display:inline-block;width:7cm;height:0.6cm"></span> |
| **b)** Sur quel mot le visiteur clique-t-il, et quelle page s'ouvre ? | <span style="display:inline-block;width:7cm;height:0.6cm"></span> |
| **c)** Quels **fichiers** le navigateur demande-t-il au serveur pour afficher cette page ? | <span style="display:inline-block;width:7cm;height:0.6cm"></span> |

**★ Défi 1** : le fichier `equipe.jpg` a été effacé du serveur. Que voit le visiteur ?

::: zone 1
:::
::::

::: reponse 0
**a)** « AS du lycée » (`<title>`), et non « Association sportive ». **b)** « S'inscrire » ; la page `inscription.html`. **c)** Trois fichiers : `sport.html`, `style.css` et `equipe.jpg`. La page `inscription.html` n'est demandée que si le visiteur clique. Erreur typique en c) : citer seulement `sport.html`, ou ajouter `inscription.html`.
:::

::: slide 4 min | Les balises s'emboîtent comme des boîtes
![](img/web-jpo/boites.svg){width=88%}
:::

::: dire
**Corriger Q2** : s'arrêter sur c). « Trois fichiers, donc trois requêtes. Et inscription.html ? Seulement si on clique. »

**Au tableau** : « Une balise est une boîte. `strong` est ouverte **dans** `p` : elle se ferme **dans** `p`. » Montrer le dessin de droite : « Ici, la petite boîte dépasse de la grande. » Écrire dans le coin du tableau, pour toute l'heure : **dernière ouverte, première fermée.**

« Attention : en Python, une erreur arrête le programme et affiche un message. **En HTML, rien.** Le navigateur devine, et la page s'affiche de travers. C'est donc à vous de relire. »
:::

::: activite 5 min | Trois erreurs à corriger | individuel
Seul, en silence : Q3. Une erreur par ligne. Fini ? Le défi ★ 2.
:::

::: objectif
**Je vais** trouver et corriger des erreurs de balises.

**Je commence par** relire chaque ligne avec la règle « dernière ouverte, première fermée ».

**C'est réussi quand** les trois lignes sont réécrites correctement.
:::

::: tableau La page du soutien scolaire : une erreur par ligne
<div class="grand-code">

```html
<h1>Soutien scolaire<h1>
<p>Chaque mardi, en <strong>salle 204</p></strong>
<a>Nous contacter</a>
```

</div>

Le lien doit ouvrir la page `contact.html`.
:::

:::: question 3 [3 pt]
La page du soutien scolaire s'affiche mal. Il y a **une erreur par ligne**. Le lien doit ouvrir la page `contact.html`.

```html
<h1>Soutien scolaire<h1>
<p>Chaque mardi, en <strong>salle 204</p></strong>
<a>Nous contacter</a>
```

| Ligne | Quelle est l'erreur ? | La ligne corrigée |
| :---: | :--- | :--- |
| 1 | <span style="display:inline-block;width:5cm;height:0.75cm"></span> | <span style="display:inline-block;width:8cm;height:0.75cm"></span> |
| 2 | <span style="display:inline-block;width:5cm;height:0.75cm"></span> | <span style="display:inline-block;width:8cm;height:0.75cm"></span> |
| 3 | <span style="display:inline-block;width:5cm;height:0.75cm"></span> | <span style="display:inline-block;width:8cm;height:0.75cm"></span> |

**★ Défi 2** : la ligne `<img src="affiche.jpg">` affiche bien l'image. Que faut-il quand même ajouter, et pour qui ?

::: zone 1
:::
::::

::: reponse 0
**Ligne 1** : la balise n'est pas fermée, il manque la barre : `<h1>Soutien scolaire</h1>`. Sans elle, toute la suite s'affiche en très gros. **Ligne 2** : les balises se croisent : `<p>Chaque mardi, en <strong>salle 204</strong></p>`. **Ligne 3** : le lien ne mène nulle part, il manque `href` : `<a href="contact.html">Nous contacter</a>`. Avec Q2 et Q7 : **en cours**, une seule erreur corrigée ou lecture confuse ; **acquis**, deux erreurs sur trois corrigées et page bien lue ; **maîtrisé**, les trois erreurs, et les trois fichiers de Q2 c).
:::

## CSS : l'apparence

::: slide 4 min | Une règle CSS : quoi, quelle propriété, quelle valeur
![](img/web-jpo/css.svg){width=88%}
:::

::: dire
**Corriger Q3** : trois élèves au tableau, une ligne chacun.

**Au tableau** : « Le HTML dit **ce que c'est** : un titre, un paragraphe. Le CSS dit **à quoi ça ressemble**. » Lire la règle à voix haute : « Pour tous les `h1` : la couleur est bleu marine, la taille est 40 pixels. » Pointer les accolades, les deux-points, le **point-virgule** : « Si on l'oublie, la règle suivante saute. »

Montrer les deux pages : « Le HTML n'a pas bougé d'une lettre. Seul le style a changé. Et `style.css` sert à **toutes** les pages du site. »

Donner les deux propriétés du jour : `color` pour le texte, `background-color` pour le fond. « Le fond de toute la page se règle sur `body`. »
:::

::: tableau Une règle CSS | papier
![](img/web-jpo/css.svg){width=52%}
:::

::: activite 4 min | Prévoir et écrire un style | individuel
Seul, en silence : Q4.
:::

::: objectif
**Je vais** lire une règle CSS, puis en écrire une.

**Je commence par** regarder **à quoi** s'applique chaque règle : le mot avant l'accolade.

**C'est réussi quand** j'ai donné les trois couleurs et écrit une règle complète, avec accolades et points-virgules.
:::

::: tableau Prévoir et écrire un style
<div class="grand-code">

```css
h1 { color: navy; }
a  { color: darkorange; }
```

</div>

**a)** De quelle couleur s'affichent un `h1`, un `p` et un `a` ?

**b)** Écris la règle : tous les **paragraphes** en gris (`gray`), taille 18 pixels.
:::

:::: question 4 [3 pt]
Le fichier `style.css` contient ces deux règles :

```css
h1 { color: navy; }
a  { color: darkorange; }
```

**a)** Dans la page, de quelle couleur s'affichent un `h1`, un `p` et un `a` ?

::: zone 1
:::

**b)** Écris la règle qui met tous les **paragraphes** en gris (`gray`), avec une taille de 18 pixels.

::: zone 2
:::
::::

::: reponse 0
**a)** `h1` en bleu marine, `a` en orange foncé, `p` en **noir** : aucune règle ne parle de `p`, il garde la couleur par défaut. **b)** `p { color: gray; font-size: 18px; }`. Exiger les accolades et un point-virgule entre les deux propriétés ; accepter l'oubli du dernier.
:::

## De la maquette à la page

::: slide 2 min | La méthode : de la maquette au code
![](img/web-jpo/maquette.svg){width=80%}

**1.** Nommer chaque élément · **2.** Écrire les balises de haut en bas · **3.** Vérifier que tout est fermé · **4.** Ajouter le style
:::

::: dire
**Corriger Q4** : « Et le paragraphe ? » (noir). Faire écrire la règle b) au tableau.

**Au tableau** : « Un site commence par un dessin, la **maquette**. Puis on nomme chaque morceau. » Faire nommer les balises à main levée, sans écrire le code : « Ce gros texte ? Cette liste ? » Rappeler que la liste demande **deux** balises : `ul` autour, `li` pour chaque élément. « À vous de l'écrire. »
:::

::: activite 8 min | La page de la MDL | individuel
Seul, en silence : Q5. Le mémo des balises est sur la fiche. Fini ? Les défis ★ 3 et 4.
:::

::: objectif
**Je vais** écrire une page HTML et son style à partir d'une maquette.

**Je commence par** nommer chaque élément de la maquette (titre, paragraphe, liste, lien), puis écrire la première ligne : `<h1>…</h1>`.

**C'est réussi quand** les quatre éléments sont écrits, toutes les balises sont fermées, et une règle CSS est juste.
:::

::: tableau La page de la MDL
![](img/web-jpo/maquette.svg){width=82%}

Couleurs : vert `green`, jaune clair `lightyellow`.
:::

:::: question 5 [5 pt]
Écris la page de la Maison des lycéens à partir de sa maquette.

![](img/web-jpo/maquette.svg){width=62%}

**a)** Le contenu de la page, en HTML :

```html
<body>
```

::: zone 7
:::

```html
</body>
```

**b)** Le style, dans `style.css` : le titre en vert (`green`), le fond de la page en jaune clair (`lightyellow`).

::: zone 2
:::

**★ Défi 3** : ajoute la photo `local.jpg` entre le titre et le paragraphe. Écris la ligne.

::: zone 1
:::

**★ Défi 4** : une page « Mes résultats » doit montrer à chaque élève **ses** notes. Un simple fichier HTML posé sur le serveur suffit-il ? Pourquoi ?

::: zone 2
:::
::::

::: reponse 0
**a)**

```html
<body>
  <h1>Maison des lycéens</h1>
  <p>Un lieu géré par les élèves.</p>
  <ul>
    <li>Club jeux</li>
    <li>Club musique</li>
  </ul>
  <a href="adhesion.html">Adhérer</a>
</body>
```

**b)**

```css
h1 { color: green; }
body { background-color: lightyellow; }
```

Erreurs typiques : `<li>` sans `<ul>`, guillemets de `href` oubliés, `color` au lieu de `background-color` pour le fond. Avec Q4 et Q8 : **en cours**, le titre et le paragraphe seulement, ou balises souvent non fermées ; **acquis**, les quatre éléments présents et fermés, une règle CSS juste ; **maîtrisé**, page bien emboîtée et deux règles justes.
:::

## Bilan

::: retenir 2 min
- Le [[client]] (navigateur) envoie une **requête** HTTP ; le [[serveur]] répond par un **code** (200 : trouvé, 404 : introuvable) et le fichier. Une page demande souvent [[plusieurs requêtes]].
- Le [[HTML]] décrit le **contenu** avec des balises. Dernière balise ouverte, [[première fermée]].
- Le [[CSS]] décrit l'**apparence** : `sélecteur { propriété: valeur; }`. Un seul fichier CSS sert à tout le site.
:::

::: dire
**Corriger Q5 a) à l'oral** : un élève dicte, balise par balise. Puis trois élèves lisent le bilan, une ligne chacun.
:::

::: activite 4 min | Quiz de sortie | individuel | projeter
Seul, sur la fiche. La fiche se rend à la porte.
:::


::: question 6 [1 pt]
Une famille lit la page du lycée sur son téléphone. Dans ce dialogue, le téléphone est :
- [x] le client
- [ ] le serveur
- [ ] les deux
{.ligne}
:::

::: reponse 0
Le téléphone demande la page et l'affiche : c'est le client.
:::

::: question 7 [1 pt]
Quelle ligne crée un lien correct vers `projets.html` ?
- [ ] `<a>projets.html</a>`
- [x] `<a href="projets.html">Projets</a>`
- [ ] `<a href="Projets">projets.html<a>`
:::

::: reponse 0
`href` contient la page à ouvrir, le texte cliquable est entre les balises, et la balise est fermée.
:::

::: question 8 [1 pt]
Le site a 12 pages, qui utilisent toutes `style.css`. Combien de fichiers faut-il modifier pour changer la couleur de tous les titres ?
- [x] 1
- [ ] 12
- [ ] 13
{.ligne}
:::

::: reponse 0
Un seul, `style.css` : c'est tout l'intérêt de séparer le contenu et l'apparence.
:::

::: dire
À la porte, chacun rend sa fiche. « Pendant les vacances, regardez un site d'association ou de lycée : qu'est-ce qui donne envie de lire, qu'est-ce qui fait partir ? En janvier, vous écrivez le vôtre. »
:::
