---
titre: "Notre site 2/3 : le mettre en forme"
niveau: Term STI2D SIN
sequence: TW
court: D2 Site 2 Construire
pronote:
  pour: "TSTI2D2 (vendredi 15 janvier, après-midi)"
  titre: "TW Créer un site web pour la journée portes ouvertes — TP 2 : écrire la feuille de style commune et illustrer les pages"
  description: "TW, TP en groupes de trois : recherche d'erreurs dans une feuille CSS, charte graphique, feuille de style commune, images et droits d'auteur, relecture croisée. Compétences observées."
  modalites: "Première heure à deux par poste : rappels de CSS par la recherche d'erreurs, puis choix de la charte. Deux heures au laboratoire, un poste par élève : feuille de style commune, page personnelle, relecture."
type: tp
duree: 3 h 00 min
bareme: 20
note_masquee: true
illustration: img/web_site/etapes-groupe.svg
accroche: "Trois pages écrites par trois personnes : il faut maintenant qu'on croie qu'une seule équipe les a faites."
competences: [CO4.1, CO5.1, 4.3.5b, 4.3.5c]
grille:
  - competence: "Trouver et corriger des erreurs de style"
    bo: 4.3.5c
    questions: [1]
    acquis: "au moins quatre pannes sur cinq trouvées, avec leur ligne et leur correction"
    maitrise: "les cinq pannes, et l'effet de chacune sur la page est expliqué"
  - competence: "Décider ensemble d'une charte"
    bo: CO5.1
    questions: [2]
    acquis: "couleurs lisibles et police choisies, travail partagé entre les trois"
    maitrise: "chaque choix est justifié par le visiteur ou par le sujet"
  - competence: "Écrire une feuille de style commune"
    bo: 4.3.5b
    questions: [3]
    acquis: "un seul style.css pour les trois pages : fond, titres, menu ; texte lisible"
    maitrise: "au moins une classe réutilisée sur plusieurs pages, règles commentées"
  - competence: "Enrichir sa page (image, bloc mis en forme)"
    bo: CO4.1
    questions: [4]
    acquis: "image affichée avec un alt utile et son auteur, bloc mis en forme par une classe"
    maitrise: "la mise en page aide vraiment le visiteur à trouver l'information"
  - competence: "Relire et corriger le code d'un autre"
    bo: 4.3.5c
    questions: [5]
    acquis: "deux remarques précises, et prise en compte des remarques reçues"
    maitrise: "chaque remarque dit la ligne, le problème et la correction"
materiel: ["Petite salle : un poste pour deux", "Laboratoire : un poste par élève", "Fichier fourni : atelier_css_pannes.html (première heure)", "Fichier fourni : atelier_site_groupe.html (le même qu'à la séance 1)", "Le site commun du groupe (.zip de la séance 1)"]
fichiers: [fichiers/css_pannes/atelier_css_pannes.html]
---

::: prof
**Mise en œuvre (TSTI2D2, vendredi 15 janvier, après-midi).** Deuxième TP du site, juste après le cours sur les classes et les boîtes.

**L'atelier** `atelier_site_groupe.html` est celui de la séance 1, déjà déposé sur Pronote : rattacher le document existant, ne pas le renvoyer.

**Trois heures, deux salles.**

| Où | Missions | Conseil |
| :--- | :--- | :--- |
| Petite salle (1 h), un PC pour deux | 1 et 2 : réparer une feuille de style, choisir la charte | La mission 1 remplace un rappel de cours : corriger les cinq pannes au tableau avant la mission 2. |
| Laboratoire (2 h), un PC par élève | 3 à 5 : style commun, sa page, relecture | Le `.zip` du site commun doit être accessible au labo (dossier du groupe ou clé). |

La charte se note sur la fiche : rien d'autre à transporter d'une salle à l'autre.

**Site pas encore assemblé** la semaine dernière : le faire au début du labo (mission 6 de la fiche 1).

**Si le temps manque** : la relecture (mission 5) se fait à l'oral, à deux devant l'écran. Une question non traitée reste vide dans le tableur et ne compte pas.

**Élève absent la semaine dernière** : il prend la page d'un absent, ou écrit une page courte « Contact et accès ».

**Fichier perdu** : ouvrir l'atelier sur le **même poste** qu'à la séance 1, le travail y est encore, sauf si les postes sont nettoyés à la déconnexion.

**Noter ou non.** Rien n'est annoncé. Q1 vaut pour le binôme, Q2 et Q3 pour le groupe ; Q4 et Q5 sont **individuelles**.

**Évaluer sur le poste**, à la mission 4 : « Change l'espace à l'intérieur de ce bloc » (`padding`), « Change la couleur de tous les titres du site » (`style.css`, une fois), puis une question : « Pourquoi un seul fichier CSS pour trois pages ? » (une modification suffit pour tout le site), « À quoi sert `alt` ? » (affiché si l'image manque, lu aux personnes malvoyantes).

**Images** : leurs propres photos, ou des images libres (Wikimedia Commons, par exemple) avec l'auteur et la licence. Pas de visage reconnaissable sans accord écrit.
:::

::: prof Corrigé des bonus
**Bonus 1** : dans `nav a`, ajouter `text-decoration: none; padding: 8px 14px;`, puis `nav a:hover { background-color: white; color: midnightblue; }`. **Bonus 2** : dans chaque page, `class="actif"` sur le lien de la page ouverte, puis `.actif { font-weight: bold; border-bottom: 3px solid white; }`.
:::

## 1. Contextualisation & Système Étudié

::: contexte Trois pages, un seul site
![](img/web_site/etapes-groupe.svg)

Vos trois pages sont réunies, mais elles n'ont pas encore de style. Un visiteur, lui, passera de l'une à l'autre en un clic : même en-tête, même menu, mêmes couleurs. S'il a l'impression de changer de site, il s'en va.
:::

::: problematique
Comment donner à trois pages, écrites par trois personnes, l'air d'un seul site ?
:::

::: doc DR1 | Mémo CSS
| Je veux… | J'écris |
| :--- | :--- |
| les mêmes couleurs partout | `body { background-color: whitesmoke; color: black; }` |
| un menu coloré | `nav { background-color: midnightblue; padding: 12px; }` |
| des liens clairs dans le menu | `nav a { color: white; margin: 0 12px; }` |
| un bloc encadré (`class="bloc"`) | `.bloc { border: 2px solid gray; padding: 16px; border-radius: 10px; }` |
| des blocs côte à côte | `.ligne { display: flex; gap: 20px; }` |
| une image pas trop grande | `img { max-width: 320px; }` |
:::

## 2. Activité / Travail Demandé

::: info Première heure : petite salle, à deux par PC
Missions 1 et 2 : on se remet le CSS en tête, puis le groupe choisit son style.
:::

### Mission 1 — Cinq pannes de style

::: objectif
**Vous allez** réparer une feuille de style écrite trop vite.

**Vous commencez par** ouvrir `atelier_css_pannes.html`, puis comparer la page affichée avec la liste « Ce que l'auteur voulait ».

**C'est réussi quand** la page correspond à toute la liste, et chaque panne a sa ligne dans le tableau.
:::

::: info Ce que l'auteur voulait
En-tête bleu foncé, texte blanc · titres `h2` verts · trois cartes blanches encadrées, avec de l'espace à l'intérieur · la carte du milieu avec un cadre orange · pied de page gris foncé, texte blanc.
:::

::: question 1 [4 pt]
Il y a **cinq** pannes, toutes dans `style.css`. Ne touchez pas au HTML. Affichez après chaque correction.

| Ce qui ne va pas à l'écran | Ligne | Correction |
| :--- | :---: | :--- |
| <span style="display:inline-block;width:6.4cm;height:0.7cm"></span> | <span style="display:inline-block;width:1.2cm;height:0.7cm"></span> | <span style="display:inline-block;width:6.8cm;height:0.7cm"></span> |
| <span style="display:inline-block;width:6.4cm;height:0.7cm"></span> | | |
| <span style="display:inline-block;width:6.4cm;height:0.7cm"></span> | | |
| <span style="display:inline-block;width:6.4cm;height:0.7cm"></span> | | |
| <span style="display:inline-block;width:6.4cm;height:0.7cm"></span> | | |
:::

::: reponse 0
| À l'écran | Ligne | Correction |
| :--- | :---: | :--- |
| En-tête sans fond, texte noir | 8 | `;` oublié : la ligne 9 est perdue avec la 8 |
| Titres noirs | 15 | `colour` n'existe pas : `color` |
| Cartes sans fond ni cadre | 23 | un point devant la classe : `.carte` |
| Texte collé au cadre des cartes | 26 | pas d'espace : `16px` |
| Pied de page sans style | 30-31 | `}` oubliée : la règle `footer` est avalée par `.vedette` |

La quatrième panne n'apparaît qu'une fois la troisième corrigée. **En cours** : deux ou trois pannes. **Acquis** : quatre, avec la ligne et la correction. **Maîtrisé** : les cinq, et leur effet expliqué.
:::

### Mission 2 — La charte du groupe

::: objectif
**Vous allez** choisir l'apparence du site, tous les trois.

**Vous commencez par** proposer chacun une couleur qui va avec le sujet.

**C'est réussi quand** le tableau est rempli et que chacun sait quelles règles il va écrire au labo.
:::

::: question 2 [3 pt]
Essayez vos couleurs dans l'atelier des pannes, puis décidez.

| Pour tout le site | Notre choix (nom ou code) | Pourquoi ? |
| :--- | :--- | :--- |
| Couleur principale (en-tête, menu) | <span style="display:inline-block;width:4.6cm;height:0.7cm"></span> | <span style="display:inline-block;width:5.6cm;height:0.7cm"></span> |
| Fond de la page, couleur du texte | <span style="display:inline-block;width:4.6cm;height:0.7cm"></span> | |
| Police | <span style="display:inline-block;width:4.6cm;height:0.7cm"></span> | |
| Nom de notre classe, et à quoi elle sert | <span style="display:inline-block;width:4.6cm;height:0.7cm"></span> | |

Qui écrit quoi ? **Page et titres** : ……………………  **En-tête et menu** : ……………………  **Notre classe et le pied de page** : ……………………

**Montrez au professeur** avant de changer de salle.
:::

::: reponse 0
Vérifier surtout la **lisibilité** : clair sur foncé ou foncé sur clair, deux ou trois couleurs au plus. Police courante : Arial, Verdana, Georgia. Nom de classe utile : `.important`, `.temoignage`, `.date`, plutôt que `.bleu`. **En cours** : couleurs choisies sans raison, travail non partagé. **Acquis** : tableau rempli, choix lisibles, chacun a sa partie. **Maîtrisé** : choix justifiés par le sujet ou par le visiteur.
:::

::: info Les deux heures suivantes : laboratoire, un PC par élève
Missions 3 à 5. Chacun ouvre le site commun du groupe : **Ouvrir un site (.zip)** dans `atelier_site_groupe.html`.
:::

### Mission 3 — Une seule feuille de style

::: objectif
**Vous allez** donner la même apparence aux trois pages avec **un seul** fichier `style.css`.

**Vous commencez par** écrire chacun, sur votre poste, les règles prévues à la mission 2.

**C'est réussi quand** changer une couleur dans `style.css` change les trois pages d'un coup.
:::

::: question 3 [4 pt]
Écrivez chacun votre partie, puis réunissez les trois parties dans **un seul** `style.css`, avec un commentaire `/* … */` devant chacune. La classe doit servir sur au moins deux pages.

Quelle partie as-tu écrite ? Recopie une de tes règles, et dis ce qu'elle change à l'écran.

**Montrez au professeur** les trois pages.
:::

::: reponse 5
```css
/* La page */
body { font-family: Arial, sans-serif; margin: 0; background-color: whitesmoke; }

/* L'en-tete et le menu */
header { background-color: midnightblue; color: white; padding: 16px; text-align: center; }
nav { background-color: royalblue; padding: 12px; text-align: center; }
nav a { color: white; margin: 0 12px; }

/* Les titres */
h2 { color: midnightblue; }

/* Un bloc a remarquer */
.bloc { background-color: white; border: 2px solid royalblue; border-radius: 10px; padding: 16px; }
```

Lisible : texte clair sur fond foncé, ou l'inverse. Réunir : recopier les quelques lignes des deux autres dans le même fichier. **En cours** : style écrit dans une seule page, ou texte difficile à lire. **Acquis** : fichier commun, fond, titres et menu réglés. **Maîtrisé** : classe réutilisée et règles commentées.
:::

**Partagez** cette version : téléchargez le `.zip`, chacun l'ouvre sur son poste avant la mission 4.

### Mission 4 — Chacun améliore sa page

::: objectif
**Je vais** rendre ma page agréable à lire, avec une image et un bloc mis en valeur.

**Je commence par** ajouter mon image avec **+ Image ou fichier** : l'atelier m'affiche la ligne à recopier.

**C'est réussi quand** l'image s'affiche, son auteur est écrit dessous, et l'information importante saute aux yeux.
:::

::: question 4 [5 pt]
**Seul, sur ta page.** **a)** Ajoute une image avec un texte `alt` qui la décrit, et son **auteur** en dessous (« Photo : … »). **b)** Mets une information importante dans un bloc : `<div class="…">` et la classe du groupe. Ne change pas `style.css` sans prévenir les autres.

Recopie ta ligne `<img …>`. D'où vient l'image, et as-tu le droit de l'utiliser ?

**Montre au professeur** : il te demandera de modifier un élément devant lui.
:::

::: reponse 4
`<img src="serre.jpg" alt="Une serre en bois avec un capteur d'humidité">` puis `<p>Photo : Inès, TSTI2D2</p>`. Droit d'usage : photo prise par l'élève sans personne reconnaissable, ou image sous licence libre avec auteur cité ; « trouvée sur Google » n'est pas une autorisation. **En cours** : image sans `alt` ou sans auteur. **Acquis** : image, `alt`, auteur, bloc avec classe. **Maîtrisé** : le visiteur trouve l'information clé en trois secondes.
:::

### Mission 5 — Relire la page d'un autre

::: objectif
**Je vais** aider un camarade à améliorer sa page.

**Je commence par** lire sa page comme un visiteur, puis son code, balise par balise.

**C'est réussi quand** j'ai écrit deux remarques qui disent **où** est le problème et **comment** le corriger.
:::

::::: question 5 [4 pt]
**Seul.** Relis la page d'un membre du groupe et remplis le tableau. Puis lis les remarques qu'on t'a faites, et corrige ta page.

| Où ? (ligne ou zone) | Le problème, ou ce qui manque | Ma proposition |
| :--- | :--- | :--- |
| <span style="display:inline-block;width:3.4cm;height:1cm"></span> | <span style="display:inline-block;width:5.4cm;height:1cm"></span> | <span style="display:inline-block;width:5.4cm;height:1cm"></span> |
| <span style="display:inline-block;width:3.4cm;height:1cm"></span> | | |

Page relue : ………………………  Ce que j'ai changé dans **ma** page après relecture :

::: zone 2
:::
:::::

::: reponse 0
Remarques utiles : « ligne 24, il manque `</li>` », « le titre ne dit pas de quoi parle la page », « le texte gris clair ne se lit pas ». « C'est bien » ne suffit pas. **En cours** : une remarque vague. **Acquis** : deux remarques précises, une correction faite. **Maîtrisé** : ligne, problème et correction à chaque fois.
:::

### ★ Bonus

**★ Bonus 1 — Un menu qui réagit.** Les liens du menu changent de couleur au passage de la souris (`nav a:hover`).

**★ Bonus 2 — Vous êtes ici.** Dans le menu, le lien de la page ouverte est différent des autres.

::: info Avant de partir
Réunissez les pages et les images de chacun dans le site commun (**+ Image ou fichier**), testez, puis gardez **un seul** `.zip` par groupe. La prochaine fois, un autre groupe teste votre site.
:::

## 3. Bilan & Synthèse des Acquis

::: retenir
- Un site a [[un seul]] fichier CSS : on change une règle, toutes les pages suivent.
- Rien ne change à l'écran ? On vérifie le [[point]] de la classe, les [[accolades]] et le [[point-virgule]].
- Une image a toujours un [[alt]], un [[auteur]] et une [[autorisation]].
- Une remarque utile dit [[où]], [[quoi]] et [[comment corriger]].
:::

## 4. Barème & Grille d'Évaluation

<!-- grille -->
