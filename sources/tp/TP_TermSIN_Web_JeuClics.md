---
titre: "Le jeu de clics : programmer un jeu dans le navigateur"
niveau: Term STI2D SIN
sequence: TW
court: Jeu de clics
pronote:
  pour: "TSTI2D2 (vendredi 18 décembre, après-midi)"
  titre: "TW Créer un site web — TP : programmer une page interactive (HTML, CSS, JavaScript)"
  description: "TW, TP en binôme : réinvestir HTML et CSS, puis rendre une page interactive en JavaScript (événements, variables, conditions, traitement périodique) ; client et serveur. Noté /20 par compétences."
  modalites: "TP en binôme sur poste informatique, éditeur web fourni (HTML, CSS, JavaScript, sans installation). Chaque mission : un exemple guidé, puis une question évaluée dans une situation nouvelle, validée à l'écran."
  objectifs:
    - "Compléter et mettre en forme une page web (HTML, CSS)"
    - "Associer une fonction à un événement (clic sur un bouton) et mettre la page à jour"
    - "Réinvestir les structures conditionnelles dans un nouveau langage (if / else if / else)"
    - "Lire un message d'erreur et corriger un programme"
    - "Distinguer ce qui est exécuté par le client et ce qui doit être contrôlé par le serveur"
  deroule:
    - "Prise en main de l'éditeur et du programme de départ"
    - "Mission 1 (binôme) : structure et style de la page"
    - "Mission 2 (binôme) : événements, fonctions et variables"
    - "Mission 3 (binôme) : structures conditionnelles"
    - "Mission 4 (binôme) : traitement périodique"
    - "Mission 5 (individuel) : mise au point d'un programme, client et serveur"
type: tp
duree: 2 h 00 min
bareme: 20
illustration: img/jeu_clics/jeu-clics.svg
accroche: "À midi, votre page affichait. Cet après-midi, elle réagit : on clique, on gagne, on achète, et le jeu continue à rapporter tout seul."
competences: [CO5.8-SIN2, 2.4.3b, 2.4.4c, 4.3.5b, 4.3.5c]
grille:
  - competence: "Compléter une page et son style"
    bo: 4.3.5b
    questions: [1]
    acquis: "paragraphe et mot important bien balisés, au moins deux règles CSS justes, validés à l'écran"
    maitrise: "tout est juste, et le bouton a son propre style grâce à son id"
  - competence: "Programmer une réaction à un clic"
    bo: CO5.8-SIN2
    questions: [2, 4]
    acquis: "au moins un des deux boutons marche entièrement (bouton, fonction, lien entre les deux), l'autre est bien commencé"
    maitrise: "les deux boutons marchent, sans carte indice"
  - competence: "Programmer des conditions"
    bo: 2.4.3b
    questions: [3]
    acquis: "les trois rangs s'affichent au bon moment"
    maitrise: "en plus, explique pourquoi l'ordre des tests compte"
  - competence: "Trouver et corriger une erreur"
    bo: 4.3.5c
    questions: [5]
    acquis: "explique et corrige au moins deux erreurs sur trois"
    maitrise: "les trois, dont celle qui n'affiche aucun message"
  - competence: "Distinguer le rôle du client et du serveur"
    bo: 2.4.4c
    questions: [6]
    acquis: "dit que le programme tourne chez le client, donc que le joueur peut le modifier"
    maitrise: "en plus, propose de garder et de vérifier les crédits sur le serveur"
materiel: [Poste élève avec navigateur, "Fichier fourni : atelier_jeu_clics.html (éditeur, sans installation ni Internet)"]
fichiers: [fichiers/jeu_clics/atelier_jeu_clics.html]
---

::: prof
**Mise en œuvre (TSTI2D2, vendredi 18 décembre, bloc de 3 h)**

| Étape | Contenu |
| :--- | :--- |
| 1 | Fin d'Écho (fiche du 4 décembre). Les binômes qui ont fini passent tout de suite au jeu de clics. |
| 2 | Ce TP, 2 h |
| 3 | Pour finir, le tournoi : chaque binôme laisse son jeu ouvert, on tourne de poste en poste. Épreuve : le plus de crédits en 30 secondes. |

En binôme, **une fiche chacun**. Les missions se valident **à l'écran** : fixez le niveau pendant la séance, il ne restera que les questions 5 et 6 à lire. Le tableur `GRILLE_` calcule la note.

**Au moment de valider, chacun répond.** Le binôme partage le poste, pas l'évaluation : à chaque passage, demandez à **un** élève de modifier un élément de la page devant vous, et à l'autre de répondre à une question du cours de midi. La réponse aide à fixer le niveau de la compétence (surtout 1 et 6).

| « Modifie devant moi… » | Réponse |
| :--- | :--- |
| la couleur du titre | règle `h1`, propriété `color` (CSS) |
| la couleur de fond de toute la page | règle `body`, propriété `background-color` (CSS) |
| la taille du paragraphe | règle `p`, propriété `font-size` (CSS) |
| un autre mot à mettre en évidence | `<strong>…</strong>` dans le paragraphe (HTML) |
| ajoute un lien vers le site du lycée | `<a href="adresse">texte</a>` (HTML) |

| Question sur le cours | Réponse attendue |
| :--- | :--- |
| Quelle différence entre HTML et CSS ? | HTML : le contenu et la structure ; CSS : l'apparence |
| Que fait le navigateur quand on tape une adresse ? | Il envoie une requête au serveur, reçoit le code et l'affiche |
| Que veut dire le code 404 ? | Le serveur ne trouve pas le fichier demandé |
| Dans quel ordre ferme-t-on les balises ? | La dernière ouverte est la première fermée |
| Où s'exécute le JavaScript de cette page ? | Dans le navigateur, donc chez le client |

**Dossier ressources** : `REVISION_TermSIN_Web_Ressources` (Pronote) rappelle le HTML, le CSS, les mots de JavaScript du TP et la méthode pour trouver une erreur. Les élèves y ont droit pendant tout le TP, sans pénalité.

**Pourquoi ce sujet** : il prolonge le cours web de 13 h (HTML, CSS, client) et réutilise ce qu'ils savent déjà en Python (variables, fonctions, `if`). **Nouveau** : le JavaScript et l'événement « clic ». Chaque mission donne un exemple complet à taper (« Je découvre », non noté), puis demande une variante (« Je montre que je sais », notée). Le TP site web en groupes commence comme prévu en janvier.

**Le fichier** `atelier_jeu_clics.html` s'ouvre d'un double-clic, sans Internet. Trois onglets, **▶ Lancer** (ou Ctrl + Entrée), les erreurs en dessous avec leur numéro de ligne. Le travail est gardé dans le navigateur, mais **il faut télécharger le jeu à la fin**. Le jeu téléchargé marche seul.

**Si le temps manque** : sautez la mission 4 et laissez la question 4 de côté (la compétence est évaluée sur la question 2). Gardez la question 6 : c'est le lien avec le cours de midi.

**Cartes indices**, à l'oral, sans pénalité :

1. Le bouton ne fait rien : « L'`id` est-il écrit exactement pareil dans le HTML et dans le JavaScript ? »
2. Question 3 : « Souvenez-vous du panneau du parking : quel cas tester en premier ? »
3. Question 4 : « C'est le turbo, avec un autre prix et une autre variable. »
:::

## 1. Contextualisation & Système Étudié

::: contexte Un jeu qui tient dans une page
![](img/jeu_clics/jeu-clics.svg)

Dans un jeu de clics, le principe est simple : chaque clic rapporte des crédits, les crédits paient des améliorations, et les améliorations rapportent encore plus. Vous programmez le vôtre. Le point de départ est un garage ; vous pouvez choisir **un autre thème** (sport, musique, cuisine, espace…) : il suffit de changer l'image du bouton et les textes.
:::

::: problematique
Comment une page web, qui n'est que du texte et des balises, peut-elle réagir aux actions du visiteur ?
:::

:::: doc DR1 | Du clic au programme
![](img/jeu_clics/trois-etapes.svg){width=92%}

| En Python | En JavaScript |
| :--- | :--- |
| `credits = 0` | `let credits = 0;` (le mot `let` à la création seulement) |
| `def cliquer():` puis un décalage | `function cliquer() { … }` |
| `if credits >= 20:` | `if (credits >= 20) { … }` |
| `elif …:` / `else:` | `else if (…) { … }` / `else { … }` |
| `==` compare | `===` compare |
| `# commentaire` | `// commentaire` |

**Écrire dans la page** : `message.textContent = "Bravo !";` remplace le texte de l'élément `message`.
::::

## 2. Activité / Travail Demandé

### Mission 0 — Lancer le jeu

::: objectif
**Vous allez** prendre en main l'éditeur et le jeu de départ.

**Vous commencez par** ouvrir `atelier_jeu_clics.html` et cliquer sur la voiture.

**C'est réussi quand** vous avez cliqué sur **▶ Lancer** et vu les trois onglets.
:::

::: info Démarrer
1. Ouvrez `atelier_jeu_clics.html` d'un double-clic. Écrivez vos **deux noms** en haut.
2. Cliquez sur la voiture : le message change, mais **les crédits restent à 0**. C'est normal, c'est à vous de le programmer.
3. Parcourez les trois onglets. Après chaque modification : **▶ Lancer** (ou **Ctrl + Entrée**).
4. Une erreur s'affiche en rouge sous le jeu, avec son numéro de ligne.
5. Bloqués, ou un oubli ? Ouvrez le **dossier ressources web** sur Pronote : vous y avez droit tout le temps.
6. Quand le professeur valide à l'écran, il demande à **chacun** de modifier un élément de la page ou de répondre à une question du cours.
:::

### Mission 1 — Votre page

::: objectif
**Vous allez** compléter la page (HTML) et changer son apparence (CSS).

**Vous commencez par** l'onglet **CSS** : recopier la règle `body` de l'exemple, puis lancer.

**C'est réussi quand** le fond a changé, votre paragraphe est affiché et le titre a sa couleur.
:::

**Je découvre.** Onglet **HTML** : changez le titre. Onglet **CSS** : ajoutez une couleur de fond et une couleur de texte dans `body`, puis lancez.

```css
body {
  font-family: Arial, sans-serif;
  text-align: center;
  background-color: midnightblue;
  color: white;
}
```

Pour changer l'image du bouton : **touche Windows + point**, puis choisissez un emoji.

::: question 1 [4 pt]
**Je montre que je sais compléter une page et son style.**

**a)** Sous le titre, ajoutez un **paragraphe** qui présente votre jeu, avec un **mot important**. **b)** Écrivez une règle qui change la couleur du titre. **c)** Dans la règle `#boutonClic`, donnez une taille de 100 pixels à l'image et une couleur de fond au bouton.

Recopiez la ligne HTML et la règle du titre.

☐ Validé par le professeur sur l'écran.
:::

::: reponse 4
```html
<p>Construisez le garage le <strong>plus rapide</strong> de Lille.</p>
```

```css
h1 { color: cyan; }

#boutonClic {
  font-size: 100px;
  background-color: gold;
}
```

Le `#` désigne un élément par son `id`. Toutes les couleurs sont acceptées. **En cours** : le paragraphe ou une seule règle. **Acquis** : paragraphe et `strong` bien fermés, deux règles justes. **Maîtrisé** : tout est juste.
:::

### Mission 2 — Le clic compte

::: objectif
**Vous allez** faire réagir la page à un clic : une fonction met à jour une variable, puis l'affichage.

**Vous commencez par** remplacer `// TODO mission 2` par les deux lignes de l'exemple.

**C'est réussi quand** les crédits montent à chaque clic, et le bouton « Nouvelle partie » les remet à 0.
:::

**Je découvre.** Onglet **JavaScript** : à la place de `// TODO mission 2`, écrivez ces deux lignes, puis lancez et cliquez.

```js
  credits = credits + parClic;
  afficher();
```

La première change la variable **en mémoire**. La seconde appelle la fonction `afficher`, qui recopie cette valeur **dans la page**. Sans elle, vous gagnez des crédits sans les voir.

::: question 2 [3 pt]
**Je montre que je sais programmer une réaction à un clic.** Ajoutez un bouton **« Nouvelle partie »** : il remet `credits` à 0 et `parClic` à 1, affiche un message, et met la page à jour. Aidez-vous du DR1 et du modèle de `boutonClic` : il faut une ligne de HTML et un peu de JavaScript. **Recopiez** vos lignes JavaScript.

☐ Validé par le professeur sur l'écran.
:::

::: reponse 8
```html
<button id="boutonPartie">Nouvelle partie</button>
```

```js
const boutonPartie = document.getElementById("boutonPartie");

function nouvellePartie() {
  credits = 0;
  parClic = 1;
  message.textContent = "Nouvelle partie !";
  afficher();
}
boutonPartie.addEventListener("click", nouvellePartie);
```

Erreurs typiques : `id` différent dans le HTML et le JavaScript, `afficher()` oublié, `nouvellePartie()` avec des parenthèses dans `addEventListener` (la fonction s'exécute alors tout de suite, pas au clic).
:::

### Mission 3 — La boutique

::: objectif
**Vous allez** faire choisir le programme selon une condition (`if` / `else`).

**Vous commencez par** recopier le bouton turbo, puis sa fonction, et tester avec 5 puis 20 crédits.

**C'est réussi quand** le turbo s'achète seulement s'il y a assez de crédits, et les trois rangs s'affichent au bon moment.
:::

**Je découvre.** Le turbo coûte 20 crédits et chaque clic rapporte 1 de plus. Onglet **HTML**, sous le message :

```html
<button id="boutonTurbo">Turbo : 20 crédits</button>
```

Onglet **JavaScript**, sous `// ----- Mission 3` :

```js
const boutonTurbo = document.getElementById("boutonTurbo");

function acheterTurbo() {
  if (credits >= 20) {
    credits = credits - 20;
    parClic = parClic + 1;
    message.textContent = "Turbo monté !";
  } else {
    message.textContent = "Pas assez de crédits.";
  }
  afficher();
}
boutonTurbo.addEventListener("click", acheterTurbo);
```

Testez les deux cas : avec 5 crédits, puis avec 20.

::: question 3 [4 pt]
**Je montre que je sais programmer des conditions.** Le jeu affiche maintenant le **rang** du joueur : **Débutant** en dessous de 50 crédits, **Mécano** à partir de 50, **Chef d'atelier** à partir de 200.

Ajoutez dans la page `<p>Rang : <strong id="rang"></strong></p>`, récupérez cet élément comme les autres en haut du programme (`const rang = …`), puis complétez **la fonction** `afficher`. **Recopiez** vos conditions, puis **expliquez** : que se passe-t-il si on teste `credits >= 50` avant `credits >= 200` ?

☐ Validé par le professeur sur l'écran : les trois rangs.
:::

::: reponse 8
En haut, avec les autres éléments : `const rang = document.getElementById("rang");`

```js
function afficher() {
  affichage.textContent = credits;
  if (credits >= 200) {
    rang.textContent = "Chef d'atelier";
  } else if (credits >= 50) {
    rang.textContent = "Mécano";
  } else {
    rang.textContent = "Débutant";
  }
}
```

Avec `>= 50` en premier, un joueur à 300 crédits reste Mécano : la première condition vraie gagne, les suivantes ne sont pas lues. **Pour tester vite** : dans la console sous le jeu, `credits = 199; afficher()`. Accepter l'ordre croissant avec `<` (`credits < 50`, puis `credits < 200`). **En cours** : deux rangs seulement, ou trois `if` séparés qui donnent un mauvais rang. **Acquis** : les trois rangs validés. **Maîtrisé** : l'explication en plus.
:::

### Mission 4 — Le jeu travaille tout seul

::: objectif
**Vous allez** faire exécuter une fonction toutes les secondes.

**Vous commencez par** recopier l'exemple sous `// ----- Mission 4`.

**C'est réussi quand** les crédits montent sans cliquer après l'achat d'un mécanicien.
:::

**Je découvre.** `setInterval` appelle une fonction à intervalle régulier, en millisecondes. Sous `// ----- Mission 4` :

```js
let parSeconde = 0;

function chaqueSeconde() {
  credits = credits + parSeconde;
  afficher();
}
setInterval(chaqueSeconde, 1000);
```

Lancez : rien ne change, car `parSeconde` vaut 0.

::: question 4 [3 pt]
**Je montre que je sais programmer une réaction à un clic.** Ajoutez un bouton **« Mécanicien : 50 crédits »** : s'il y a assez de crédits, on les retire et `parSeconde` augmente de 1 ; sinon, un message le dit. **Recopiez** votre fonction.

☐ Validé par le professeur sur l'écran : les crédits montent sans cliquer.
:::

::: reponse 8
```js
const boutonMecanicien = document.getElementById("boutonMecanicien");

function embaucher() {
  if (credits >= 50) {
    credits = credits - 50;
    parSeconde = parSeconde + 1;
    message.textContent = "Un mécanicien au travail !";
  } else {
    message.textContent = "Pas assez de crédits.";
  }
  afficher();
}
boutonMecanicien.addEventListener("click", embaucher);
```

Et dans le HTML : `<button id="boutonMecanicien">Mécanicien : 50 crédits</button>`. Pour que « Nouvelle partie » soit complète, elle doit aussi remettre `parSeconde` à 0 (à signaler, sans pénalité). **Niveau avec Q2** : **en cours**, aucun bouton complet mais la fonction ou le bouton HTML est juste ; **acquis**, un bouton marche et l'autre est bien commencé ; **maîtrisé**, les deux marchent sans carte indice.
:::

### Mission 5 — Réparer et tricher, chacun sur sa fiche

::: objectif
**Vous allez** lire un message d'erreur, et comprendre ce qui s'exécute chez le client.

**Vous commencez par** la première ligne du tableau : comparez-la avec un code qui marche.

**C'est réussi quand** les trois lignes sont corrigées et vous savez où vérifier les crédits dans un vrai jeu.
:::

::: question 5 [3 pt]
**Je montre que je sais trouver et corriger une erreur.** Trois lignes écrites par un autre binôme. Expliquez l'erreur et corrigez la ligne.

| La ligne | Ce qu'on observe | L'erreur | La ligne corrigée |
| :--- | :--- | :--- | :--- |
| `message.textContent = "Bravo;` | `SyntaxError: Invalid or unexpected token` | <span style="display:inline-block;width:3.4cm;height:1.3cm"></span> | <span style="display:inline-block;width:3.6cm;height:1.3cm"></span> |
| `credits = Credits + 1;` | `ReferenceError: Credits is not defined` | <span style="display:inline-block;width:3.4cm;height:1.3cm"></span> | <span style="display:inline-block;width:3.6cm;height:1.3cm"></span> |
| `if (credits = 20) {` | Aucun message, mais les crédits passent à 20 | <span style="display:inline-block;width:3.4cm;height:1.3cm"></span> | <span style="display:inline-block;width:3.6cm;height:1.3cm"></span> |
:::

::: reponse 0
**1.** Le guillemet fermant manque : `message.textContent = "Bravo";`. **2.** Majuscule : la variable s'appelle `credits` : `credits = credits + 1;`. **3.** Un seul `=` **range** 20 dans `credits` au lieu de comparer : `if (credits === 20) {` (accepter `==`, ou `>=` si l'élève l'explique).
:::

::: question 6 [3 pt]
**Je montre que je sais distinguer le client et le serveur.** Dans la console sous le jeu, tapez `credits = 9999; afficher()` puis **Entrée**.

**a)** Que se passe-t-il ? Sur quelle machine le programme s'exécute-t-il : chez le **client** ou sur le **serveur** ?

**b)** Dans un vrai jeu en ligne, avec de vrais achats, où faut-il garder et vérifier les crédits pour empêcher cette triche ? Pourquoi ?
:::

::: reponse 6
**a)** Les crédits passent à 9999. Le JavaScript s'exécute dans le navigateur, donc chez le **client** : le joueur a le programme sur sa machine, il peut le modifier. **b)** Sur le **serveur** : le joueur n'y a pas accès. Le navigateur envoie « je veux acheter un turbo », le serveur vérifie les crédits, puis répond oui ou non. **En cours** : la triche est constatée sans être expliquée. **Acquis** : a) juste et justifié. **Maîtrisé** : b) avec la vérification par le serveur.
:::

### ★ Missions bonus : seulement si la mission 3 est validée

::: info Le bonus
Chaque bonus validé à l'écran rapporte **+1 point**. La note ne dépasse pas 20.
:::

**★ Bonus 1 — Des prix qui montent.** Le prix du turbo est rangé dans une variable `prixTurbo`. Après chaque achat, il augmente de moitié (`Math.round(prixTurbo * 1.5)`), et le nouveau prix s'affiche **sur le bouton**.

**★ Bonus 2 — Le clic de chance.** `Math.random()` donne un nombre au hasard entre 0 et 1. Une fois sur dix, un clic rapporte **dix fois plus**, avec un message spécial.

**★ Bonus 3 — Votre idée.** Un troisième achat, une image qui change avec le rang, un compte à rebours de 30 secondes… Décrivez-la en une phrase :

::: zone 2
:::

::: info Avant de partir
Cliquez sur **Télécharger mon jeu**. Le fichier s'ouvre dans n'importe quel navigateur : vous pouvez le garder et le faire essayer.
:::

::: prof Corrigé des bonus
**Bonus 1**

```js
let prixTurbo = 20;

function acheterTurbo() {
  if (credits >= prixTurbo) {
    credits = credits - prixTurbo;
    parClic = parClic + 1;
    prixTurbo = Math.round(prixTurbo * 1.5);
    boutonTurbo.textContent = "Turbo : " + prixTurbo + " crédits";
    message.textContent = "Turbo monté !";
  } else {
    message.textContent = "Pas assez de crédits.";
  }
  afficher();
}
```

Les prix successifs : 20, 30, 45, 68, 102.

**Bonus 2**

```js
function cliquer() {
  if (Math.random() < 0.1) {
    credits = credits + parClic * 10;
    message.textContent = "Coup de chance !";
  } else {
    credits = credits + parClic;
    message.textContent = "Vroum !";
  }
  afficher();
}
```
:::

## 3. Bilan & Synthèse des Acquis

::: retenir
- Le [[HTML]] donne le contenu, le [[CSS]] l'apparence, le [[JavaScript]] le comportement.
- Un [[événement]] (un clic) appelle une [[fonction]] : `bouton.addEventListener("click", fonction);`
- Changer une variable ne change pas la page : il faut aussi [[mettre à jour l'affichage]].
- Dans une suite `if / else if / else`, la [[première]] condition vraie gagne.
- Le JavaScript de la page s'exécute chez le [[client]] : ce qui doit être sûr se vérifie sur le [[serveur]].
:::

## 4. Barème & Grille d'Évaluation

<!-- grille -->

Bonus : +1 chacun, ajoutés à la note du tableur, sans dépasser 20.
