---
titre: "Mon site 2/3 : des zones, un menu, une deuxième page"
niveau: Term STI2D SIN
sequence: TW
court: D3 Page 2 Pages reliees
pronote:
  pour: "TSTI2D3 (mardi 12 janvier)"
  titre: "TW Créer un site web pour la journée portes ouvertes — TP 2 : structurer une page et relier deux pages"
  description: "TW, TP sur poste : ranger le contenu dans header, nav, main et footer, créer une deuxième page, relier les pages par un menu, diagnostiquer une erreur 404. Compétences observées."
  modalites: "TP individuel ou en binôme sur poste informatique, éditeur de site hors ligne. Mise en pratique du cours du 8 janvier."
type: tp
duree: 55 min
bareme: 20
note_masquee: true
illustration: img/web_site/etapes-page.svg
accroche: "Une page, c'est une affiche. Deux pages reliées, c'est un site."
competences: [CO3.2, 2.4.4c, 4.3.5b, 4.3.5c]
grille:
  - competence: "Ranger le contenu dans les bonnes zones"
    bo: CO3.2
    questions: [1]
    acquis: "les quatre zones existent et le contenu est à la bonne place"
    maitrise: "explique pourquoi une balise va dans une zone plutôt qu'une autre"
  - competence: "Créer une page et la relier"
    bo: 4.3.5b
    questions: [2, 3]
    acquis: "deux pages, le même menu, aller et retour sans erreur ; un lien vers un autre site"
    maitrise: "sans aide, avec un nom de fichier correct du premier coup"
  - competence: "Diagnostiquer une erreur 404"
    bo: 4.3.5c
    questions: [4]
    acquis: "lit dans le journal le nom demandé et trouve la différence avec le vrai nom"
    maitrise: "propose les deux corrections possibles et choisit la plus simple"
materiel: [Poste élève avec navigateur, "Fichier fourni : atelier_ma_page.html (le même que mardi dernier)", "Le site commencé le 5 janvier (.zip)"]
---

::: prof
**Mise en œuvre (TSTI2D3, mardi 12 janvier).** On refait, sur son propre site, ce qu'on a fait le vendredi 8 sur le site du tournoi : zones, menu, deuxième page, 404. Aucune notion nouvelle.

**L'atelier** `atelier_ma_page.html` est celui de la semaine dernière, déjà déposé sur Pronote : rattacher le document existant, ne pas le renvoyer. Sur le même poste, le travail est retrouvé tout seul ; sinon, **Ouvrir un site (.zip)**.

**Élève absent le 5** : il part d'une page très courte (un titre, un paragraphe) et fait les mêmes missions.

**Noter ou non.** Rien n'est annoncé ; cocher les niveaux en passant. Les questions non faites restent vides dans le tableur.

**Évaluer sur le poste** : « Ajoute un troisième lien dans ton menu, devant moi, même si la page n'existe pas : que va répondre le serveur ? » (404).

**L'erreur probable** : le menu ajouté dans une seule page. L'élève va sur la page 2, et ne peut plus revenir. Ne pas corriger : demander « Comment tu reviens ? ».

**Si le temps manque** : la mission 4 se fait à l'oral au tableau, avec le journal d'un élève volontaire.
:::

## 1. Contextualisation & Système Étudié

::: contexte D'une affiche à un site
![](img/web_site/etapes-page.svg)

Ta page contient déjà des informations. Aujourd'hui, tu la ranges en quatre zones, puis tu lui ajoutes une deuxième page. À la fin, on passe de l'une à l'autre en un clic.
:::

::: problematique
Comment faire pour qu'un visiteur puisse se déplacer dans mon site, et toujours revenir ?
:::

## 2. Activité / Travail Demandé

### Mission 1 — Quatre zones

::: objectif
**Je vais** ranger ma page dans quatre zones.

**Je commence par** rouvrir mon site, puis entourer mon `h1` avec `<header>` et `</header>`.

**C'est réussi quand** la page s'affiche **comme avant**, avec en plus un menu et un pied de page.
:::

```html
<body>
  <header> … le nom de mon site … </header>
  <nav> <a href="index.html">Accueil</a> </nav>
  <main> … tout mon contenu … </main>
  <footer> … mon prénom, la date … </footer>
</body>
```

::: question 1 [6 pt]
Range ta page dans ces quatre zones, sans rien effacer de ton contenu, puis clique sur **Vérifier cette page**.

**Montre au professeur.** Où as-tu placé ton image ? Pourquoi pas dans `header` ?
:::

::: reponse 3
L'image va dans `main` : elle fait partie du contenu de **cette** page. Un logo, présent sur toutes les pages, irait dans `header`. **En cours** : une zone manque, ou `main` fermé trop tôt. **Acquis** : quatre zones, contenu bien placé. **Maîtrisé** : le choix est expliqué.
:::

### Mission 2 — La deuxième page

::: objectif
**Je vais** créer une deuxième page avec le même menu.

**Je commence par** choisir son nom de fichier : minuscules, sans accent, sans espace.

**C'est réussi quand** je fais l'aller **et** le retour entre mes deux pages, sans ligne rouge.
:::

::: info La méthode
1. Copie tout le code de `index.html` (Ctrl + A, Ctrl + C).
2. **+ Nouveau fichier**, donne son nom, puis colle à la place du modèle.
3. Change le `title` et le contenu de `main`. Garde le reste.
4. Dans le menu des **deux** pages, ajoute le lien vers la nouvelle.
:::

::: question 2 [6 pt]
Crée ta deuxième page (« La formation », « Le matériel », « Les règles »…) avec un sous-titre et un paragraphe au moins. Relie les deux pages.

**Montre au professeur** l'aller et le retour. Recopie ton menu complet.
:::

::: reponse 4
```html
<nav>
  <a href="index.html">Accueil</a>
  <a href="formation.html">La formation</a>
</nav>
```

Le même dans les deux fichiers. **En cours** : la page existe, mais on ne peut pas revenir. **Acquis** : aller et retour. **Maîtrisé** : seul, nom de fichier correct du premier coup.
:::

### Mission 3 — Un lien vers l'extérieur

::: objectif
**Je vais** envoyer le visiteur vers un vrai site qui en dit plus.

**Je commence par** choisir un site fiable, et copier son adresse complète.

**C'est réussi quand** le journal annonce « Lien vers un autre site ».
:::

::: question 3 [4 pt]
Ajoute, dans `main`, un lien vers un site utile pour ton sujet. Recopie ta ligne. Quelle différence avec le lien vers ta deuxième page ?
:::

::: reponse 3
`<a href="https://www.onisep.fr">Les métiers sur le site de l'Onisep</a>`. Vers un autre site, il faut l'**adresse complète**, avec `https://`. Dans son propre site, le **nom du fichier** suffit. Avec Q2, pour la compétence « créer une page et la relier ».
:::

### Mission 4 — La panne

::: objectif
**Je vais** trouver pourquoi un lien ne marche pas.

**Je commence par** lire le nom demandé dans la ligne rouge du journal.

**C'est réussi quand** je peux donner **deux** façons de réparer.
:::

::: question 4 [4 pt]
Un camarade a créé le fichier `materiel.html`. Il clique sur son lien, et le journal affiche :

```text
GET /Matériel.html   →   404 Not Found
```

Quelles sont les **deux** différences ? Donne deux façons de réparer. Laquelle choisis-tu ?
:::

::: reponse 4
La **majuscule** et l'**accent**. Réparer : corriger le lien, `href="materiel.html"`, ou renommer le fichier en `Matériel.html`. Mieux vaut corriger le **lien** : un nom de fichier s'écrit en minuscules et sans accent, sinon la panne reviendra. **En cours** : « le fichier n'existe pas ». **Acquis** : les deux différences. **Maîtrisé** : deux réparations et un choix justifié.
:::

**★ Fini en avance ?** Ajoute une troisième page, ou un lien qui descend dans la page : `<h2 id="prix">` et `<a href="#prix">Voir les prix</a>`.

::: info Avant de partir
**Télécharger mon site (.zip)**, dans le dossier de la classe. Mardi prochain : les couleurs, et la présentation.
:::

## 3. Bilan & Synthèse des Acquis

::: retenir
- `header`, `nav`, `main`, `footer` : quatre zones, et une seule qui [[change]] d'une page à l'autre.
- Le [[menu]] est dans **toutes** les pages : le visiteur peut toujours revenir.
- Vers mon site : le [[nom du fichier]]. Vers un autre site : l'[[adresse complète]], avec `https://`.
- Un [[404]] ? Je compare le nom demandé et le nom du fichier, lettre par lettre.
:::

## 4. Barème & Grille d'Évaluation

<!-- grille -->
