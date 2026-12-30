---
titre: "Notre site 1/3 : choisir, dessiner, écrire"
niveau: Term STI2D SIN
sequence: TW
court: D2 Site 1 Concevoir
pronote:
  pour: "TSTI2D2 (vendredi 8 janvier, après-midi)"
  titre: "TW Créer un site web pour la journée portes ouvertes — TP 1 : concevoir le site (plan, maquette) et écrire les pages"
  description: "TW, TP en groupes de trois : analyse de sites existants, plan et maquette, écriture d'une page HTML structurée par élève, assemblage du site. Compétences observées."
  modalites: "Première heure à deux par poste : analyse de sites et conception sur papier. Deux heures au laboratoire, un poste par élève : écriture des pages et assemblage. Éditeur de site hors ligne, sans compte. Chaque étape est validée par le professeur."
type: tp
duree: 3 h 00 min
bareme: 20
note_masquee: true
illustration: img/web_site/etapes-groupe.svg
accroche: "Dans quelques semaines, des familles ouvriront votre site. Aujourd'hui, vous décidez de quoi il parle, vous le dessinez, et chacun en écrit une page."
competences: [CO4.1, CO5.1, 4.3.5b, 4.3.5c]
grille:
  - competence: "Définir le site et partager le travail"
    bo: CO5.1
    questions: [1, 2]
    acquis: "sujet, visiteur et message sont clairs, chaque élève a une page à écrire"
    maitrise: "le choix des pages est justifié par les questions que se pose le visiteur"
  - competence: "Représenter le site par un plan et une maquette"
    bo: CO4.1
    questions: [3]
    acquis: "le plan montre les pages et leurs fichiers, la maquette place les quatre zones"
    maitrise: "un autre élève pourrait écrire la page à partir de la maquette seule"
  - competence: "Écrire une page HTML structurée"
    bo: 4.3.5b
    questions: [4]
    acquis: "quatre zones, un titre, deux paragraphes, une liste, balises fermées"
    maitrise: "code bien décalé et commenté, texte personnel et sans faute gênante"
  - competence: "Vérifier et corriger sa page"
    bo: 4.3.5c
    questions: [5]
    acquis: "corrige sa page jusqu'à « aucune erreur », et modifie un élément devant le professeur"
    maitrise: "explique une erreur trouvée et comment il l'a corrigée"
  - competence: "Assembler un site à plusieurs"
    bo: CO5.1
    questions: [6]
    acquis: "les trois pages sont dans le même site et le menu marche partout, sans erreur 404"
    maitrise: "menu, en-tête et pied de page sont exactement les mêmes sur les trois pages"
materiel: ["Petite salle : un poste pour deux", "Laboratoire : un poste par élève", "Fichier fourni : atelier_site_groupe.html (éditeur de site, sans installation ni Internet)"]
fichiers: [fichiers/site_d2/atelier_site_groupe.html]
---

::: prof
**Mise en œuvre (TSTI2D2, vendredi 8 janvier, après-midi).** Premier des trois TP du site, dans la suite directe du cours de 13 h (zones, noms de fichiers, liens). Même objectif que le TP des D1 avec la tutrice : un petit site à montrer à la journée portes ouvertes.

**Trois heures, deux salles.**

| Où | Missions | Conseil |
| :--- | :--- | :--- |
| Petite salle (1 h), un PC pour deux | 1 à 3 : regarder deux sites, choisir, dessiner | Pas de nouveau cours : ils sortent de celui de 13 h. Ouvrir par un rappel à l'oral, avec les questions ci-dessous. Le PC ne sert qu'à la mission 1. |
| Laboratoire (2 h), un PC par élève | 4 à 6 : écrire sa page, la vérifier, réunir les trois | Lancer l'assemblage quand deux pages du groupe sont prêtes. |

Rien n'est à transporter d'une salle à l'autre : la première heure se fait sur la fiche.

**Rappel à l'oral**, fiches fermées : quelles sont les quatre zones d'une page ? Pourquoi `index.html` ? Pourquoi ni accent ni espace dans un nom de fichier ? Que répond le serveur si le fichier n'existe pas ?

**Mission 1** : le site du lycée, puis celui d'un club ou d'une association. **Sans Internet** : `exemple_club_echecs.html` (dossier ressources) et le site du tournoi du cours de 13 h.

**Si le temps manque** : garder l'assemblage (mission 6) pour le début du labo, la semaine suivante. Une question non traitée reste vide dans le tableur `GRILLE_` et ne compte pas.

**Les groupes.** Trois élèves, chacun **sa** page ; un groupe de deux fait deux pages, un groupe de quatre en fait quatre. Placer dans chaque groupe un élève à l'aise. Deux groupes ne prennent pas le même sujet.

**Noter ou non.** Rien n'est annoncé aux élèves. Q1, Q2, Q3 et Q6 donnent le même niveau au binôme ou au groupe ; Q4 et Q5 sont **individuelles**.

**L'assemblage** est le moment délicat. Le montrer au tableau avant la mission 6 : ouvrir le `.zip` de l'accueil, puis **+ Image ou fichier** pour ajouter les pages des deux autres, sorties de leurs `.zip` (clic droit, « Extraire tout »). Ne pas ajouter les `index.html` des camarades, ils remplaceraient l'accueil (l'atelier demande une confirmation).

**Évaluer sur le poste**, à la mission 5 : chaque élève modifie un élément devant vous, puis répond à une question.

| « Modifie devant moi… » | Question de cours | Réponse attendue |
| :--- | :--- | :--- |
| ajoute un élément à ta liste | À quoi sert `main` ? | au contenu propre à la page, un seul par page |
| mets un mot en évidence | Où s'affiche `title` ? | dans l'onglet, pas dans la page |
| ajoute un lien vers l'accueil | Pourquoi `index.html` ? | c'est la page que le serveur envoie en premier |
| ajoute un sous-titre | Que voit-on si le lien est faux ? | une page 404 |

**À la fin** : un `.zip` du site assemblé par groupe, et une copie pour chaque élève. L'atelier garde le travail, mais seulement sur ce poste et dans ce navigateur.

**Contenu et droit à l'image** : pas de photo d'élève reconnaissable sans accord écrit (celui des parents pour un mineur). Faire valider le texte par l'association concernée avant la journée portes ouvertes. **Date et hébergement : à fixer.**
:::

## 1. Contextualisation & Système Étudié

::: contexte Un site pour la journée portes ouvertes
![](img/web_site/etapes-groupe.svg)

Des collégiens et leurs parents viennent découvrir le lycée. Ils ont peu de temps et beaucoup de questions. Votre groupe prépare un petit site sur **un** sujet : trois pages, une par élève, reliées par un menu. Vous avez trois séances.
:::

::: problematique
Comment organiser à trois un site clair, que chacun peut écrire de son côté sans que tout se mélange ?
:::

::: doc DR1 | Le plan et la maquette
![](img/web_site/plan-maquette.svg){width=84%}
:::

## 2. Activité / Travail Demandé

::: info Première heure : petite salle, à deux par PC
Missions 1 à 3. On regarde, on choisit, on dessine. Tout s'écrit sur cette fiche.
:::

### Mission 1 — Regarder deux sites

::: objectif
**Vous allez** repérer ce qui rend un site clair, avant de faire le vôtre.

**Vous commencez par** ouvrir le site du lycée, et chercher une information que voudrait un élève de 3e.

**C'est réussi quand** vous avez deux idées à reprendre et une erreur à éviter.
:::

:::: question 1 [2 pt]
Comparez le site du lycée et celui d'un club ou d'une association (au choix, ou donné par le professeur).

| À observer | Site du lycée | Site 2 : ……………………… |
| :--- | :--- | :--- |
| À qui s'adresse-t-il ? | <span style="display:inline-block;width:5cm;height:0.7cm"></span> | <span style="display:inline-block;width:5cm;height:0.7cm"></span> |
| L'information cherchée, trouvée en combien de clics ? | | |
| Le menu change-t-il d'une page à l'autre ? | | |

Deux idées à reprendre, une erreur à éviter :

::: zone 2
:::
::::

::: reponse 0
On attend des faits, pas « c'est beau ». Idées à reprendre : menu identique partout, titre qui dit le sujet, information en deux clics. À éviter : textes trop longs, trop de couleurs, informations dépassées. **En cours** : avis sans raison. **Acquis** : tableau rempli, deux idées et une erreur précises. **Maîtrisé** : chaque idée est reliée au visiteur.
:::

### Mission 2 — Votre sujet et vos visiteurs

::: objectif
**Vous allez** choisir un sujet et partager le travail.

**Vous commencez par** lire la liste des sujets, et chacun en propose un avec une raison.

**C'est réussi quand** chaque membre du groupe a sa page, avec un nom de fichier correct.
:::

**Sujets proposés** : Baggio asso solidarité · association sportive · Maison des lycéens · spécialité STI2D · soutien scolaire · résultats du bac · poursuite d'études · semaine de l'orientation · une autre passion, avec l'accord du professeur.

::: question 2 [3 pt]
Remplissez la fiche d'identité du site.

| À décider | Votre réponse |
| :--- | :--- |
| Le sujet et le nom du site | <span style="display:inline-block;width:10cm;height:0.7cm"></span> |
| Qui va le lire ? | |
| Trois questions que ce visiteur se pose | <span style="display:inline-block;width:10cm;height:1.7cm"></span> |
| Ce qu'il doit retenir en partant | |

| Page | Nom du fichier | Contenu | Écrite par |
| :--- | :--- | :--- | :--- |
| Accueil | `index.html` | <span style="display:inline-block;width:5.4cm;height:0.8cm"></span> | <span style="display:inline-block;width:2.6cm;height:0.8cm"></span> |
| Page 2 | <span style="display:inline-block;width:3cm;height:0.8cm"></span> | | |
| Page 3 | <span style="display:inline-block;width:3cm;height:0.8cm"></span> | | |

**Montrez au professeur** avant de continuer.
:::

::: reponse 0
Exemple, spécialité STI2D : visiteur, un élève de 2nde et ses parents ; questions, « qu'est-ce qu'on y fait ? », « faut-il être fort en maths ? », « et après le bac ? » ; pages `index.html`, `projets.html`, `apres-bac.html`. Vérifier surtout les **noms de fichiers** (minuscules, sans accent ni espace) et que le sujet tient en trois pages. **En cours** : sujet choisi, mais visiteur vague (« tout le monde ») ou travail mal partagé. **Acquis** : tout est rempli et cohérent. **Maîtrisé** : les pages répondent aux questions du visiteur.
:::

### Mission 3 — Le plan et la maquette

::: objectif
**Vous allez** dessiner le site avant de l'écrire.

**Vous commencez par** le plan : une boîte par page, avec le nom du fichier, et des flèches pour les liens (DR1).

**C'est réussi quand** la maquette montre les quatre zones et ce qu'il y a dans chacune.
:::

::: question 3 [4 pt]
**a)** Dessinez le **plan** du site : les pages, leurs fichiers, les liens. **b)** Dessinez la **maquette** de la page d'accueil : les quatre zones, la place du titre, du texte, de l'image. L'en-tête, le menu et le pied de page seront **les mêmes** sur les trois pages : écrivez leur texte exact.

<div style="display:flex;gap:10px"><div style="flex:1;height:7.2cm;border:1px solid #888;padding:6px">Plan du site</div><div style="flex:1;height:7.2cm;border:1px solid #888;padding:6px">Maquette de la page d'accueil</div></div>
:::

::: reponse 0
Plan : trois boîtes nommées, reliées dans tous les sens par le menu. Maquette : `header` (nom du site), `nav` (trois liens), `main` (titre, texte, image, liste), `footer` (auteurs, date). **En cours** : une zone manque, ou un simple cadre vide. **Acquis** : plan avec fichiers, maquette à quatre zones. **Maîtrisé** : textes et emplacements assez précis pour qu'un autre élève écrive la page.
:::

::: info Les deux heures suivantes : laboratoire, un PC par élève
Missions 4 à 6. Gardez cette fiche sous les yeux : la maquette vous dit quoi écrire.
:::

### Mission 4 — Chacun écrit sa page

::: objectif
**Je vais** écrire ma page en HTML, avec les quatre zones.

**Je commence par** ouvrir `atelier_site_groupe.html`, écrire mon nom en haut, puis changer le titre `h1` (le même pour tout le groupe).

**C'est réussi quand** ma page s'affiche avec un titre, deux paragraphes, une liste, et un texte que j'ai écrit moi-même.
:::

::: info Démarrer
1. Ouvre `atelier_site_groupe.html` d'un double-clic. La page de départ a déjà ses quatre zones, expliquées par des commentaires `<!-- … -->`.
2. Tu écris l'accueil ? Reste dans `index.html`. Sinon : copie tout son code, clique sur **+ Nouveau fichier**, donne **ton** nom de fichier, et colle.
3. Après chaque modification : **▶ Afficher** (ou **Ctrl + Entrée**).
4. Une balise oubliée ? Ouvre le **dossier ressources web** sur Pronote.
:::

::: question 4 [5 pt]
**Seul, sur ton poste.** Écris ta page : `title`, en-tête et menu du groupe (trois liens), puis dans `main` un titre `h2`, **deux paragraphes**, une **liste** d'au moins trois éléments et un mot important. Écris avec tes mots : pas de copier-coller d'un autre site.

Note ici le nom de ton fichier et la phrase dont tu es le plus content.

**Montre ta page au professeur.**
:::

::: reponse 3
Le menu est identique dans les trois pages. Exemple de contenu :

```html
<main>
  <h2>Nos projets de l'année</h2>
  <p>En terminale, on passe <strong>72 heures</strong> sur un projet en équipe.</p>
  <p>Chaque groupe part d'un besoin réel et construit un prototype.</p>
  <ul>
    <li>Une serre qui s'arrose toute seule</li>
    <li>Un compteur de vélos</li>
    <li>Une alarme pour la salle de musique</li>
  </ul>
</main>
```

**En cours** : une zone manque, ou un seul paragraphe. **Acquis** : tous les éléments, balises fermées. **Maîtrisé** : code décalé et commenté, texte personnel et utile au visiteur.
:::

### Mission 5 — Vérifier sa page

::: objectif
**Je vais** trouver et corriger mes erreurs avant de rendre ma page.

**Je commence par** cliquer sur **Vérifier cette page** et lire la première ligne de la liste.

**C'est réussi quand** l'atelier répond « aucune erreur », sauf pour les pages que mes camarades n'ont pas encore jointes.
:::

::: question 5 [3 pt]
**Seul.** Corrige tout ce que signale **Vérifier cette page**. Les liens vers les pages de tes camarades restent signalés : c'est normal, leurs fichiers ne sont pas encore dans ton atelier.

Quelle erreur as-tu trouvée, et comment l'as-tu corrigée ? Aucune ? Fais relire ton code à un voisin, et note sa remarque.

**Montre au professeur** : il te demandera de modifier un élément devant lui.
:::

::: reponse 4
Erreurs fréquentes : `</li>` ou `</p>` oublié, `h2` fermé par `</h1>`, lien sans `href`. **En cours** : erreurs signalées mais non comprises. **Acquis** : page sans erreur et modification réussie devant le professeur. **Maîtrisé** : l'erreur, son effet et sa correction sont expliqués.
:::

### Mission 6 — Réunir les trois pages

::: objectif
**Vous allez** mettre les trois pages dans un seul site.

**Vous commencez par** télécharger chacun votre site, puis ouvrir sur **un** poste le `.zip` de celui qui a écrit l'accueil (**Ouvrir un site**).

**C'est réussi quand** on fait le tour des trois pages avec le menu, sans ligne rouge dans le journal.
:::

::: info Assembler, dans l'ordre
1. Décompressez les `.zip` des deux autres : clic droit, **Extraire tout**.
2. Dans l'atelier : **+ Image ou fichier**, puis choisissez leurs pages. **Pas** leur `index.html` !
3. Copiez l'en-tête, le menu et le pied de page de l'accueil dans les deux autres pages.
4. **Télécharger mon site** : ce `.zip` est la version commune.
:::

::: question 6 [3 pt]
Testez chaque lien depuis **chaque** page. Qu'est-ce qui ne marchait pas, et qu'avez-vous corrigé ?

**Montrez au professeur** le tour complet du site.
:::

::: reponse 3
Pannes habituelles : nom de fichier différent de celui du menu (`apres-bac.html` et `apresbac.html`), ancien menu resté dans une page, accueil remplacé par erreur. Avec trois pages et trois liens chacune, il y a neuf liens à essayer. **En cours** : les pages sont réunies mais un lien donne 404. **Acquis** : tous les liens marchent. **Maîtrisé** : trois zones communes strictement identiques.
:::

::: info Avant de partir
Le `.zip` du site commun va dans le dossier du groupe, et **chacun** en garde une copie. La prochaine fois : les couleurs et les images.
:::

**★ Fini en avance ?** Prépare une image pour ta page : une photo que **tu** as prise, sans visage reconnaissable, ou une image libre dont tu notes l'auteur et la licence.

## 3. Bilan & Synthèse des Acquis

::: retenir
- Avant de coder : un [[public]], un [[plan]], une [[maquette]].
- Le nom d'un fichier : [[minuscules]], sans accent ni espace. La page d'accueil est `index.html`.
- L'en-tête, le menu et le pied de page sont [[identiques]] sur toutes les pages ; seul `main` change.
- On [[vérifie]] sa page, puis on teste [[tous les liens]] du site assemblé.
:::

## 4. Barème & Grille d'Évaluation

<!-- grille -->
