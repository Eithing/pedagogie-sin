---
titre: "Notre site 3/3 : animer, tester, présenter"
niveau: Term STI2D SIN
sequence: TW
court: D2 Site 3 Verifier
pronote:
  pour: "TSTI2D2 (vendredi 22 janvier, après-midi)"
  titre: "TW Créer un site web pour la journée portes ouvertes — TP 3 : ajouter une interaction, tester le site, présenter"
  description: "TW, TP en groupes de trois : interaction en JavaScript (événement clic, condition), test du site par un autre groupe avec un protocole, corrections, présentation orale. Compétences observées."
  modalites: "Première heure à deux par poste : rappels de JavaScript sur un programme court. Deux heures au laboratoire, un poste par élève : tests croisés entre groupes, corrections, puis présentation orale de trois minutes par groupe."
type: tp
duree: 3 h 00 min
bareme: 20
note_masquee: true
illustration: img/web_site/etapes-groupe.svg
accroche: "Votre site marche… chez vous. Un autre groupe va essayer de le mettre en défaut avant que les visiteurs ne le fassent."
competences: [CO4.3, CO5.1, CO5.8-SIN2, 4.3.5b, 4.3.5c]
grille:
  - competence: "Programmer une réaction à un clic"
    bo: CO5.8-SIN2
    questions: [1, 4]
    acquis: "prévoit ce que fait le programme, et le bouton marche sur sa page avec un texte adapté au site"
    maitrise: "le bouton affiche puis cache le texte, et l'élève explique la condition"
  - competence: "Tester un site avec méthode"
    bo: 4.3.5c
    questions: [2]
    acquis: "tous les points du protocole sont vérifiés, les défauts sont notés précisément"
    maitrise: "chaque défaut peut être retrouvé grâce à la description, et une amélioration est proposée"
  - competence: "Corriger à partir d'un rapport de test"
    bo: 4.3.5b
    questions: [3]
    acquis: "les défauts importants sont corrigés et le site ouvert hors de l'atelier fonctionne"
    maitrise: "tous les défauts corrigés, ou un choix expliqué pour ceux qui restent"
  - competence: "Présenter son travail et ses choix"
    bo: CO4.3
    questions: [5]
    acquis: "présentation claire, chacun parle, un choix technique est expliqué"
    maitrise: "répond avec précision à une question, sans lire ses notes"
materiel: ["Petite salle : un poste pour deux", "Laboratoire : un poste par élève, vidéoprojecteur", "Fichier fourni : atelier_bouton_visiteur.html (première heure)", "Fichier fourni : atelier_site_groupe.html (le même qu'aux séances 1 et 2)", "Le site du groupe (.zip)"]
fichiers: [fichiers/bouton_visiteur/atelier_bouton_visiteur.html]
---

::: prof
**Mise en œuvre (TSTI2D2, vendredi 22 janvier, après-midi).** Dernier TP du site. À la fin, chaque groupe a un site terminé, à montrer à la journée portes ouvertes.

**L'atelier** `atelier_site_groupe.html` est celui de la séance 1, déjà déposé sur Pronote : rattacher le document existant, ne pas le renvoyer.

**Trois heures, deux salles.**

| Où | Missions | Conseil |
| :--- | :--- | :--- |
| Petite salle (1 h), un PC pour deux | 1 : le bouton, à partir d'un programme qui marche ; puis préparer l'oral (notes de la question 5) | Rappel du jeu de clics du 18 décembre : événement, fonction, condition. Corriger la condition au tableau avant de partir. |
| Laboratoire (2 h), un PC par élève | 2 à 5 : test croisé, corrections, bouton sur sa page, présentation | Garder la dernière demi-heure pour les présentations. |

Le programme de la mission 1 est recopié sur la fiche : rien d'autre à transporter.

**Si le temps manque** : la mission 4 devient un bonus et la présentation passe à deux minutes. Une question non traitée reste vide dans le tableur et ne compte pas.

**Noter ou non.** Rien n'est annoncé. Q1 vaut pour le binôme, Q2 et Q3 pour le groupe ; Q4 et Q5 sont **individuelles** : pendant la présentation, poser une question à chacun.

| Question à poser pendant l'oral | Réponse attendue |
| :--- | :--- |
| Montre-moi, dans le code, ce qui fait la couleur du menu. | la règle `nav` de `style.css` |
| Que se passe-t-il si je renomme cette page ? | 404 sur tous les liens qui y mènent |
| Votre site est-il statique ou dynamique ? | statique : les mêmes fichiers pour tous |
| Où s'exécute votre bouton ? | dans le navigateur, chez le client |
| Pourquoi ces couleurs ? | contraste, lisibilité, identité du sujet |

**Ouvrir le site hors de l'atelier** (mission 3) : décompresser le `.zip`, puis double-clic sur `index.html`. Windows ne fait pas de différence entre majuscules et minuscules, l'atelier si : un site sans erreur dans l'atelier marchera aussi en ligne.

**Pour la suite** : garder un `.zip` par groupe dans un dossier « JPO ». Faire valider les textes par les associations. **Date et mode de présentation à fixer** avec la tutrice.
:::

## 1. Contextualisation & Système Étudié

::: contexte Avant l'ouverture au public
![](img/web_site/etapes-groupe.svg)

Aucun site n'est mis en ligne sans avoir été testé par quelqu'un d'**autre** que son auteur : celui qui l'a écrit sait où cliquer, et ne voit plus ses propres erreurs. Aujourd'hui, vous préparez une animation, puis vous êtes testeurs, auteurs et présentateurs.
:::

::: problematique
Comment être sûr que le site marche pour un visiteur qui le découvre, et le lui présenter en trois minutes ?
:::

## 2. Activité / Travail Demandé

::: info Première heure : petite salle, à deux par PC
Mission 1 : on reprend le JavaScript du jeu de clics, sur un programme court. Puis le groupe prépare son oral.
:::

### Mission 1 — Un bouton qui répond

::: objectif
**Vous allez** comprendre un petit programme, puis l'améliorer.

**Vous commencez par** lire le programme sur la fiche, **sans** cliquer, et prévoir ce qu'il fait.

**C'est réussi quand** un clic affiche la réponse, et un deuxième clic la cache.
:::

La page contient `<button id="boutonReponse">Faut-il être fort en maths ?</button>` et un paragraphe vide, `<p id="texteReponse"></p>`. Voici `reponse.js` :

```js
const bouton = document.getElementById("boutonReponse");
const texte = document.getElementById("texteReponse");

function repondre() {
  texte.textContent = "Il faut surtout aimer chercher et construire.";
}
bouton.addEventListener("click", repondre);
```

::: question 1 [3 pt]
**a)** Avant d'essayer : que se passe-t-il au premier clic ? et au deuxième ? Sur quelle machine ce programme s'exécute-t-il ?

**b)** Ouvrez `atelier_bouton_visiteur.html` et vérifiez. Puis modifiez `repondre` : **si** le paragraphe est vide, on affiche la réponse ; **sinon**, on la cache. Recopiez votre fonction.

**Montrez au professeur** avant de changer de salle.
:::

::: reponse 9
**a)** Premier clic : la réponse s'affiche. Deuxième clic : rien ne change, le même texte est réécrit. Le programme s'exécute dans le navigateur, chez le **client**.

```js
function repondre() {
  if (texte.textContent === "") {
    texte.textContent = "Il faut surtout aimer chercher et construire.";
  } else {
    texte.textContent = "";
  }
}
```

**En cours** : a) seulement, ou condition fausse. **Acquis** : a) juste et condition écrite avec un peu d'aide. **Maîtrisé** : les deux seuls, avec l'explication de `===`.
:::

**★ Fini en avance ?** Le bouton change aussi de texte : « Voir la réponse », puis « Cacher la réponse ».

**Avant de changer de salle**, en groupe : décidez qui présente quoi, et commencez vos notes (question 5, dernière page).

::: info Les deux heures suivantes : laboratoire, un PC par élève
Missions 2 à 5 : tester, corriger, ajouter le bouton, présenter. Prévoyez le `.zip` de votre site.
:::

### Mission 2 — Tester le site d'un autre groupe

::: objectif
**Vous allez** chercher les défauts du site d'un autre groupe, avec méthode.

**Vous commencez par** ouvrir leur `.zip` dans l'atelier (**Ouvrir un site**), puis lire l'accueil pendant 20 secondes sans rien toucher.

**C'est réussi quand** les sept lignes sont remplies, avec une description précise de chaque défaut.
:::

:::: question 2 [4 pt]
Site testé : …………………………………  Testeurs : …………………………………

| À vérifier | Oui / non | Si non : où, et que se passe-t-il ? |
| :--- | :---: | :--- |
| 1. En 20 secondes, on comprend de quoi parle le site | <span style="display:inline-block;width:1.4cm;height:0.8cm"></span> | <span style="display:inline-block;width:7cm;height:0.8cm"></span> |
| 2. Tous les liens marchent, depuis toutes les pages | | <span style="display:inline-block;width:7cm;height:0.8cm"></span> |
| 3. Le journal n'affiche aucune ligne rouge | | <span style="display:inline-block;width:7cm;height:0.8cm"></span> |
| 4. **Vérifier cette page** : aucune erreur sur les trois pages | | <span style="display:inline-block;width:7cm;height:0.8cm"></span> |
| 5. Le texte se lit à deux mètres de l'écran | | <span style="display:inline-block;width:7cm;height:0.8cm"></span> |
| 6. Les trois pages ont l'air du même site | | <span style="display:inline-block;width:7cm;height:0.8cm"></span> |
| 7. Chaque image a un auteur | | <span style="display:inline-block;width:7cm;height:0.8cm"></span> |

Une chose réussie, et **une** amélioration à proposer :

::: zone 2
:::
::::

::: reponse 0
Un défaut bien décrit peut être retrouvé sans explication : « page `projets.html`, menu, le lien Contact donne 404 ». **En cours** : des oui / non sans description. **Acquis** : sept points vérifiés, défauts localisés. **Maîtrisé** : une amélioration utile au visiteur en plus.
:::

### Mission 3 — Corriger votre site

::: objectif
**Vous allez** corriger votre site à partir du rapport reçu.

**Vous commencez par** classer les défauts : d'abord ce qui **bloque** le visiteur, ensuite ce qui est moins beau.

**C'est réussi quand** le site marche **sans l'atelier** : `.zip` décompressé, double-clic sur `index.html`.
:::

::: question 3 [4 pt]
Listez les défauts signalés, du plus gênant au moins gênant. Pour chacun : corrigé, ou laissé, et pourquoi. Puis téléchargez le site, décompressez-le et ouvrez `index.html`.

**Montrez au professeur** le site ouvert directement dans le navigateur.
:::

::: reponse 6
D'abord les 404 et les textes illisibles, puis les différences d'apparence, puis les détails. Laisser un défaut est acceptable si le choix est expliqué (manque de temps, désaccord argumenté). **En cours** : corrections au hasard. **Acquis** : défauts bloquants corrigés, site ouvert hors de l'atelier. **Maîtrisé** : tout est traité ou justifié.
:::

### Mission 4 — Le bouton sur ma page

::: objectif
**Je vais** ajouter à ma page le bouton préparé en première heure.

**Je commence par** écrire le bouton et le paragraphe vide à la fin de `main`, puis `<script src="reponse.js"></script>` juste avant `</body>`.

**C'est réussi quand** un clic affiche ma réponse, un deuxième clic la cache, et le journal reste sans ligne rouge.
:::

::: question 4 [3 pt]
**Seul, sur ta page.** Choisis **une** question que se pose vraiment ton visiteur, et sa réponse. Crée ton fichier avec **+ Nouveau fichier** (par exemple `reponse.js`, un nom différent pour chaque élève du groupe).

Ta question et ta réponse :

**Montre au professeur.** Il te demandera ce que fait une ligne de ton programme.
:::

::: reponse 3
Programme de la question 1, avec le texte de l'élève. Erreurs typiques : `script` placé avant le bouton (le bouton n'existe pas encore : erreur dans le journal), `id` différents entre le HTML et le JavaScript, un seul `=` dans la condition, deux élèves qui utilisent le même nom de fichier. **En cours** : bouton visible mais sans effet. **Acquis** : le bouton marche avec un texte utile. **Maîtrisé** : il affiche et cache, et l'élève explique la condition.
:::

### Mission 5 — Trois minutes pour convaincre

::: objectif
**Vous allez** présenter votre site comme à un visiteur de la journée portes ouvertes.

**Vous commencez par** décider qui dit quoi : une minute chacun, chacun sa page.

**C'est réussi quand** le public sait à qui s'adresse le site, ce qu'il y trouve, et comment vous l'avez fait.
:::

::: question 5 [6 pt]
Préparez, puis présentez le site au vidéoprojecteur : **à qui** il s'adresse et **pourquoi** ce sujet ; la visite des pages ; **un choix technique** expliqué par chacun, code à l'écran ; ce que vous feriez avec une séance de plus.

Notes pour ma partie (des mots, pas des phrases) :
:::

::: reponse 6
Niveau **individuel**. **En cours** : lit ses notes, ne sait pas montrer ce qu'il a écrit. **Acquis** : partie claire, un choix technique expliqué avec le code. **Maîtrisé** : parle au public, répond précisément à une question. Exemples de choix : une classe réutilisée, un nom de fichier, une couleur pour la lisibilité, le bouton.
:::

## 3. Bilan & Synthèse des Acquis

::: retenir
- Un site se teste avec un [[protocole]], par quelqu'un d'[[autre]] que son auteur.
- On corrige d'abord ce qui [[bloque]] le visiteur.
- Un clic est un [[événement]] : il appelle une fonction JavaScript, qui s'exécute chez le [[client]].
- Présenter, c'est dire [[pour qui]], [[quoi]] et [[pourquoi ce choix]].
:::

## 4. Barème & Grille d'Évaluation

<!-- grille -->
