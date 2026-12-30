---
titre: "Mon site 1/3 : écrire une page sur un sujet que je connais"
niveau: Term STI2D SIN
sequence: TW
court: D3 Page 1 Contenu
pronote:
  pour: "TSTI2D3 (mardi 5 janvier)"
  titre: "TW Créer un site web pour la journée portes ouvertes — TP 1 : écrire le contenu d'une page (HTML)"
  description: "TW, TP sur poste : choisir un sujet, organiser ses idées, écrire une page HTML (titres, paragraphes, liste, image), relire et corriger ses balises. Compétences observées."
  modalites: "TP individuel ou en binôme sur poste informatique, éditeur de site hors ligne, sans compte. Mise en pratique du cours du 18 décembre."
type: tp
duree: 55 min
bareme: 20
note_masquee: true
illustration: img/web_site/etapes-page.svg
accroche: "Le sujet, c'est toi qui le choisis : un métier, un sport, une passion, une filière. En trois mardis, tu en fais un petit site."
competences: [CO4.1, 4.3.5b, 4.3.5c]
grille:
  - competence: "Organiser ses idées avant d'écrire"
    bo: CO4.1
    questions: [1]
    acquis: "un sujet, un public et trois informations précises"
    maitrise: "les informations sont classées de la plus utile à la moins utile"
  - competence: "Écrire une page HTML"
    bo: 4.3.5b
    questions: [2, 3]
    acquis: "titre, deux paragraphes, une liste et une image, balises fermées"
    maitrise: "en plus, sous-titres et mots importants bien choisis, code décalé"
  - competence: "Relire et corriger ses balises"
    bo: 4.3.5c
    questions: [4]
    acquis: "corrige sa page jusqu'à « aucune erreur » et explique une erreur"
    maitrise: "trouve l'erreur du voisin sans l'outil de vérification"
materiel: [Poste élève avec navigateur, "Fichier fourni : atelier_ma_page.html (éditeur de site, sans installation ni Internet)"]
fichiers: [fichiers/page_d3/atelier_ma_page.html]
---

::: prof
**Le fil des trois mardis (D3).** Chaque mardi met en pratique le cours du vendredi **précédent** : on refait avec les mains ce qu'on a vu à l'heure commune, sur un sujet personnel, sans notion nouvelle.

| Mardi | Cours mis en pratique | Ce que l'élève a en sortant |
| :--- | :--- | :--- |
| **5 janvier** | 18 décembre : HTML | une page avec du contenu |
| 12 janvier | 8 janvier : zones, liens | deux pages reliées |
| 19 janvier | 15 janvier : CSS | un site mis en forme, présenté en 1 min |

**Pourquoi pas le même TP que les D2 ?** Les D3 n'ont qu'une heure, et décrochent quand plusieurs notions arrivent ensemble. Un site **personnel** évite de perdre du temps à répartir le travail, et chacun repart avec quelque chose de fini.

**Mise en œuvre.** Un élève par poste si possible, sinon à deux sur un sujet commun. C'est la première séance après les vacances : commencer par trois minutes de rappel au tableau (une balise s'ouvre et se ferme ; `h1`, `p`, `ul` et `li`, `img`). Le **dossier ressources web** reste ouvert sur les postes.

**Noter ou non.** Rien n'est annoncé. Chaque mission se termine par « Montre au professeur » : cocher le niveau dans la grille en passant. Les questions non faites restent vides dans le tableur et ne comptent pas.

**Évaluer sur le poste** : « Ajoute un élément à ta liste devant moi », « Mets ce mot en évidence » ; puis « Que veut dire `alt` ? » (texte affiché si l'image manque, lu aux personnes malvoyantes), « Où s'affiche `title` ? » (dans l'onglet).

**Si le sujet bloque**, en proposer trois et laisser une minute : une voiture ou une moto de rêve, un métier après le bac, un jeu vidéo expliqué à quelqu'un qui n'y a jamais joué. **Pas de photo de personne reconnaissable.**

**Fin de séance** : télécharger le `.zip`, à déposer dans le dossier de la classe. Le travail reste aussi dans le navigateur, sur le même poste.
:::

## 1. Contextualisation & Système Étudié

::: contexte Trois mardis, un site à toi
![](img/web_site/etapes-page.svg)

Tu vas expliquer un sujet que **tu** connais à quelqu'un qui n'y connaît rien. Aujourd'hui, uniquement le contenu : la page sera très simple, et c'est normal. L'apparence, c'est pour le troisième mardi.

**Idées de sujets** : un métier ou une formation après le bac · la spécialité STI2D · un sport ou un club du lycée · une passion (mécanique, musique, cuisine, jeu vidéo…).
:::

::: problematique
Comment transformer ce que je sais en une page claire pour quelqu'un qui découvre le sujet ?
:::

## 2. Activité / Travail Demandé

### Mission 1 — Mes idées, avant le code

::: objectif
**Je vais** décider de quoi parle ma page et pour qui.

**Je commence par** écrire le sujet, puis imaginer une personne précise qui la lit.

**C'est réussi quand** j'ai trois informations que cette personne ne connaissait pas.
:::

::: question 1 [4 pt]
Remplis le tableau, écran éteint.

| À décider | Ma réponse |
| :--- | :--- |
| Mon sujet | <span style="display:inline-block;width:11cm;height:0.7cm"></span> |
| Qui va lire la page ? | |
| Trois informations à lui donner | <span style="display:inline-block;width:11cm;height:1.5cm"></span> |
| Une liste possible (étapes, matériel, prix, dates…) | <span style="display:inline-block;width:11cm;height:0.8cm"></span> |
:::

::: reponse 0
Exemple : « Devenir technicien de maintenance automobile », pour un élève de 3e ; ce qu'on fait dans la journée, la formation à suivre, ce qui est difficile ; liste : les qualités utiles. **En cours** : sujet seul, informations vagues (« c'est bien »). **Acquis** : public et trois informations précises. **Maîtrisé** : elles sont classées.
:::

### Mission 2 — J'écris ma page

::: objectif
**Je vais** écrire le contenu de ma page en HTML.

**Je commence par** ouvrir `atelier_ma_page.html`, écrire mon nom en haut, et remplacer « Mon titre » par mon vrai titre.

**C'est réussi quand** la page affiche un titre, deux paragraphes, un sous-titre et une liste.
:::

| Je veux | J'écris |
| :--- | :--- |
| un sous-titre | `<h2>La formation</h2>` |
| un paragraphe | `<p>Elle dure deux ans.</p>` |
| un mot important | `<strong>deux ans</strong>` |
| une liste | `<ul>` puis `<li>Rigueur</li>` pour chaque élément, puis `</ul>` |

::: question 2 [8 pt]
Écris ta page : le titre de l'onglet (`title`), un `h1`, **deux paragraphes**, un sous-titre `h2`, une **liste** de trois éléments, un mot important. **▶ Afficher** après chaque ajout (ou Ctrl + Entrée).

**Montre au professeur.** Recopie ta liste, avec ses balises.
:::

::: reponse 6
```html
<h1>Devenir technicien auto</h1>
<p>Un technicien trouve la panne, puis répare. Il travaille souvent avec un ordinateur.</p>
<h2>Les qualités utiles</h2>
<ul>
  <li>Être <strong>méthodique</strong></li>
  <li>Aimer chercher</li>
  <li>Savoir expliquer au client</li>
</ul>
<p>La formation peut commencer après la 3e ou après le bac.</p>
```

**En cours** : titre et un paragraphe, ou liste sans `ul`. **Acquis** : tous les éléments, balises fermées. **Maîtrisé** : sous-titres utiles, code décalé.
:::

### Mission 3 — Une image

::: objectif
**Je vais** ajouter une image à ma page.

**Je commence par** cliquer sur **+ Image ou fichier** et choisir une image sur le poste.

**C'est réussi quand** l'image s'affiche, et le journal indique `200 OK` pour son fichier.
:::

::: question 3 [4 pt]
Ajoute une image avec un `alt` qui la **décrit**. L'atelier te donne la ligne à recopier. Pas d'image sous la main ? Écris quand même la ligne avec le nom `photo.jpg`, et regarde ce qu'affiche la page.

Recopie ta ligne. Que répond le serveur, dans le journal, si le fichier n'existe pas ?
:::

::: reponse 3
`<img src="moteur.jpg" alt="Un moteur ouvert, vu de dessus">`. Sans le fichier : **404 Not Found**, et la page affiche le texte de `alt`. `img` n'a pas de balise fermante. Avec Q2, pour la compétence « écrire une page HTML ».
:::

### Mission 4 — Je relis, je corrige

::: objectif
**Je vais** trouver et corriger mes erreurs de balises.

**Je commence par** relire mon code avec la règle : dernière ouverte, première fermée.

**C'est réussi quand** le bouton **Vérifier cette page** répond « aucune erreur ».
:::

::: question 4 [4 pt]
Relis d'abord **sans** l'outil, puis clique sur **Vérifier cette page** et corrige. Écris une erreur que tu as trouvée (ou celle d'un voisin), et comment on la corrige.

**Montre au professeur** : il te demandera de modifier un élément devant lui.
:::

::: reponse 3
Exemples : « ligne 17, `<li>` n'est pas fermée : j'ajoute `</li>` » ; « `<h2>` fermé par `</h1>` ». **En cours** : erreurs signalées, corrigées avec de l'aide. **Acquis** : page sans erreur, une erreur expliquée. **Maîtrisé** : la trouve chez un voisin sans l'outil.
:::

**★ Fini en avance ?** Ajoute un tableau : `<table>` autour, `<tr>` pour une ligne, `<td>` pour une case. Par exemple : un planning, des prix, une comparaison.

::: info Avant de partir
**Télécharger mon site (.zip)**, et dépose le fichier dans le dossier de la classe. Mardi prochain, tu ajoutes une deuxième page.
:::

## 3. Bilan & Synthèse des Acquis

::: retenir
- On organise ses [[idées]] avant d'écrire le code.
- `h1` : le titre ; `h2` : les sous-titres ; `p` : un paragraphe ; `ul` et `li` : une [[liste]].
- Une image a besoin de `src` (le [[fichier]]) et de `alt` (sa [[description]]).
- En HTML, une erreur n'affiche [[aucun message]] : on relit, on vérifie.
:::

## 4. Barème & Grille d'Évaluation

<!-- grille -->
