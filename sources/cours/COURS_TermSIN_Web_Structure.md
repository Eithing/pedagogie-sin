---
titre: "Un site, des pages : structurer et relier"
niveau: Term STI2D SIN
sequence: TW
court: 2 Structurer un site
pronote:
  - pour: "TSTI2D1 (vendredi 8 janvier, 12 h)"
    titre: "TW Créer un site web pour la journée portes ouvertes — Cours : structure d'une page et organisation d'un site"
    description: "Deuxième séance web : zones d'une page HTML (header, nav, main, footer), nommage des fichiers, liens entre pages, code 404. Mise au point d'un site sur poste, en binôme. Compétences observées."
    modalites: "apports courts au tableau, puis travail en binôme sur poste informatique avec un éditeur de site hors ligne ; une fiche par élève."
    deroule: &deroule
      - "Activation : observer un site réel, repérer ce qui ne change pas d'une page à l'autre"
      - "Apport : les balises de structure ; activité 1 (individuel) : placer les éléments d'une page dans la bonne zone"
      - "Apport : le dossier d'un site et le nom des fichiers ; activité 2 (binôme) : trouver et corriger quatre erreurs avec le journal du serveur"
      - "Activité 3 (binôme) : ajouter une page et la relier au site"
      - "Trace écrite et quiz de sortie"
  - pour: "TSTI2D2 + TSTI2D3, heure commune (vendredi 8 janvier, 13 h)"
    titre: "CW Le web en classe commune — Cours : structure d'une page et organisation d'un site"
    description: "Deuxième séance web, heure commune D2 + D3 : zones d'une page HTML (header, nav, main, footer), nommage des fichiers, liens entre pages, code 404. Mise au point d'un site sur poste, en binôme. Compétences observées."
type: cours
duree: 55 min
bareme: 20
note_masquee: true
illustration: img/web-site/zones.svg
accroche: "Le site du tournoi est presque prêt, mais la moitié des liens ne marchent pas. Vous avez une heure pour le réparer et lui ajouter une page."
competences: [CO3.2, 2.4.4c, 4.3.5b, 4.3.5c]
grille:
  - competence: "Repérer les zones d'une page"
    bo: CO3.2
    questions: [1, 4]
    acquis: "place correctement au moins cinq éléments sur six"
    maitrise: "tout juste, et explique ce qui est commun à toutes les pages"
  - competence: "Trouver et corriger les erreurs d'un site"
    bo: 4.3.5c
    questions: [2]
    acquis: "corrige au moins trois erreurs sur quatre en s'appuyant sur le journal du serveur"
    maitrise: "les quatre, et justifie s'il vaut mieux renommer le fichier ou changer les liens"
  - competence: "Écrire une page structurée et la relier au site"
    bo: 4.3.5b
    questions: [3, 5]
    acquis: "la page equipes.html existe, avec ses quatre zones, et on y accède par le menu de l'accueil"
    maitrise: "le menu est à jour sur toutes les pages, aucune erreur 404 dans le journal"
objectifs:
  - "Reconnaître et écrire les quatre zones d'une page : header, nav, main, footer"
  - "Nommer et ranger les fichiers d'un site"
  - "Se servir du journal du serveur (200, 404) pour trouver une erreur"
  - "Ajouter une page et la relier aux autres"
prerequis:
  - "Cours du 18 décembre : balises de base, lien, image, codes 200 et 404 (rappels dans le dossier ressources)"
fichiers: [fichiers/web_structure/atelier_site_tournoi.html]
preparation:
  - "Imprimer la fiche (1 par élève)"
  - "Déposer `atelier_site_tournoi.html` sur Pronote ou dans le dossier partagé, et l'ouvrir une fois sur un poste du labo (double-clic, sans Internet)"
  - "Ouvrir les diapos (F : plein écran, T : minuteur) et l'atelier sur le poste du professeur"
  - "Choisir un vrai site à montrer (celui du lycée, par exemple) et vérifier qu'il s'ouvre"
---

::: prof
**Place de la séance.** Deuxième cours web, le même pour les D1 (12 h) et l'heure commune D2 + D3 (13 h). Cette fois les élèves sont **sur poste, à deux** : la moitié de l'heure se passe dans l'atelier.

**L'atelier** `atelier_site_tournoi.html` s'ouvre d'un double-clic, sans Internet ni installation. À gauche les fichiers du site, à droite la page, et en dessous le **journal du serveur** : chaque fichier demandé y laisse une ligne, `200 OK` en vert ou `404 Not Found` en rouge. On suit les liens en cliquant dans la page. Le travail est gardé dans le navigateur ; le bouton **Télécharger mon site** donne un vrai dossier compressé.

**Noter ou non.** Rien n'est annoncé sur la fiche. Tout est prévu pour l'être : la grille est à la fin de la fiche prof et dans le tableur `GRILLE_`. Une question non traitée se laisse vide dans le tableur : elle ne compte pas.

**Évaluer sur le poste.** Au moment de valider Q3, demander à **un** élève du binôme : « Ajoute un lien dans le menu, devant moi », et à **l'autre** : « Que voit le visiteur si je renomme ce fichier ? Quel code répond le serveur ? » (la page 404, 404).

**Sans poste** (salle occupée, panne) : projeter l'atelier. Les élèves dictent où cliquer, notent le journal sur la fiche et écrivent les corrections ; Q3 se fait sur papier (le contenu de `main` et la ligne du menu).

**Vidéo.** La phase de lancement se fait sur un vrai site, faute d'une vidéo vérifiée sur ce sujet. Si la tutrice en propose une, elle prend la place de la première diapo.

**Si le temps manque** : s'arrêter à la page ajoutée et reliée depuis l'accueil ; mettre à jour le menu des autres pages devient le défi.
:::

::: prof Barème
<!-- grille -->
:::

::: prof Corrigé des défis
**★ 1** : `<a href="https://www.lycee.fr">` : une adresse complète, avec `https://`. Sans elle, le navigateur cherche un fichier de ce nom dans le dossier du site. **★ 2** : il faudrait modifier les 40 fichiers. Les vrais sites écrivent le menu une seule fois, et un programme du serveur l'ajoute à chaque page (page dynamique, vue au cours 4).
:::

## Les zones d'une page

::: slide 3 min | Qu'est-ce qui ne change jamais ?
<div style="font-size:1.25em">

On ouvre un vrai site, et on clique sur trois pages. **Regardez, puis répondez :**

1. Qu'est-ce qui reste **identique** d'une page à l'autre ?
2. Qu'est-ce qui **change** ?

</div>
:::

::: dire
Lire les deux questions **avant** d'ouvrir le site. Cliquer lentement sur trois pages du même site. Recueillir : le nom ou le logo en haut, le menu, le bas de page restent ; le milieu change. « Une page est faite de zones. Aujourd'hui, on les nomme, puis on répare un site. »

**Si le site ne s'ouvre pas** : passer directement à la diapo suivante et poser les deux questions sur le dessin.
:::

::: slide 4 min | Quatre zones, quatre balises | fiche
![](img/web-site/zones.svg){width=88%}
:::

::: dire
« Quatre balises de plus, et elles ne servent pas à faire joli : elles disent **à quoi sert** chaque partie. » Montrer les flèches une par une. « `nav` comme navigation : le menu. `main` : le principal, il n'y en a qu'un par page. » Faire trouver pourquoi c'est utile : le CSS peut viser le menu seul ; un lecteur d'écran, pour une personne malvoyante, peut sauter directement au contenu.
:::

::: activite 7 min | Chaque chose à sa place | individuel
Seul, sur la fiche : question 1.
:::

::: objectif
**Je vais** décider dans quelle zone va chaque élément d'une page.

**Je commence par** me demander : « Est-ce que je le retrouve sur toutes les pages du site ? »

**C'est réussi quand** les six éléments ont une balise, et je sais dire quelle zone change.
:::

::: tableau Chaque chose à sa place
Le site de l'association sportive : dans quelle balise placer chaque élément ?

`header`, `nav`, `main` ou `footer` ?

**a)** le nom de l'association · **b)** les horaires du futsal · **c)** les liens Accueil, Équipes, Contact · **d)** l'adresse mail et l'année · **e)** la photo de l'équipe de judo · **f)** le logo
:::

::: question 1 [4 pt]
Voici ce qu'on veut mettre sur la page « Équipes » du site de l'association sportive. Écris la **balise** de la zone où le placer.

| Élément | Balise | Élément | Balise |
| :--- | :---: | :--- | :---: |
| **a)** Le nom de l'association | <span style="display:inline-block;width:2.2cm;height:0.6cm"></span> | **d)** L'adresse mail et l'année | <span style="display:inline-block;width:2.2cm;height:0.6cm"></span> |
| **b)** Les horaires du futsal | | **e)** La photo de l'équipe de judo | |
| **c)** Les liens Accueil, Équipes, Contact | | **f)** Le logo, à côté du nom | |

Quand le visiteur passe à la page « Contact », quelle zone change ? Pourquoi garde-t-on les autres ?
:::

::: reponse 2
**a)** `header` · **b)** `main` · **c)** `nav` · **d)** `footer` · **e)** `main` · **f)** `header`. Seule `main` change : garder le reste identique permet au visiteur de savoir où il est et de se déplacer. **En cours** : trois ou quatre éléments bien placés. **Acquis** : au moins cinq. **Maîtrisé** : tout juste et l'explication.
:::

## Un dossier, des fichiers

::: slide 4 min | Le serveur ne devine pas | fiche
![](img/web-site/dossier-site.svg){width=90%}
:::

::: dire
« Un site, c'est un **dossier**. Un lien, c'est un **nom de fichier**. Le serveur cherche ce nom **exactement**. » Lire les quatre lignes de droite et faire trouver la différence. Prévenir : « Sur votre PC Windows, la majuscule passe. Sur la plupart des serveurs, non : le site marche chez vous et casse une fois en ligne. »

Montrer l'atelier au tableau : ouvrir le site, cliquer sur « Règlement », lire le journal à voix haute : « GET Reglement.html : 404. Le serveur nous dit **quel nom** il a cherché. »
:::

::: activite 14 min | Quatre pannes à réparer | binome
À deux sur un poste. Ouvrez `atelier_site_tournoi.html` d'un double-clic et écrivez vos noms en haut.
:::

::: objectif
**Vous allez** réparer un site en vous servant du journal du serveur.

**Vous commencez par** cliquer sur chaque lien du menu et chercher la première ligne **rouge** (404) du journal.

**C'est réussi quand** vous passez sur les trois pages sans une seule ligne rouge, avec l'image et les couleurs partout.
:::

::: tableau Quatre pannes à réparer
1. Cliquer sur **chaque** lien, lire le **journal** : quelle ligne est rouge ?
2. Comparer le nom **demandé** et le nom du **fichier**.
3. Corriger, puis **▶ Afficher** (Ctrl + Entrée). Bouton **Accueil** pour revenir.

Quatre pannes : deux liens, une image, un style.
:::

:::: question 2 [6 pt]
Il y a **quatre** pannes : deux liens, une image, une feuille de style. Pour chacune, notez le nom **demandé** (dans le journal), le **vrai nom** du fichier, et ce que vous avez corrigé.

| | Nom demandé (404) | Vrai nom du fichier | Votre correction |
| :---: | :--- | :--- | :--- |
| 1 | <span style="display:inline-block;width:3.6cm;height:0.8cm"></span> | <span style="display:inline-block;width:3.6cm;height:0.8cm"></span> | <span style="display:inline-block;width:5.6cm;height:0.8cm"></span> |
| 2 | <span style="display:inline-block;width:3.6cm;height:0.8cm"></span> | | |
| 3 | <span style="display:inline-block;width:3.6cm;height:0.8cm"></span> | | |
| 4 | <span style="display:inline-block;width:3.6cm;height:0.8cm"></span> | | |

Pour la page d'inscription, on peut changer les liens **ou** renommer le fichier. Que choisissez-vous, et pourquoi ?

::: zone 2
:::
::::

::: reponse 0
| | Demandé | Vrai nom | Correction |
| :---: | :--- | :--- | :--- |
| 1 | `affiche.jpg` | `affiche.svg` | dans `index.html` : `src="affiche.svg"` |
| 2 | `Reglement.html` | `reglement.html` | dans `index.html` : `href="reglement.html"` |
| 3 | `styles.css` | `style.css` | dans `reglement.html` : `href="style.css"` |
| 4 | `inscription.html` | `inscriptions.html` | bouton **Renommer** : `inscription.html` |

Mieux vaut **renommer le fichier** : une seule modification, alors que le lien est écrit dans le menu des trois pages. La panne 3 ne se voit qu'une fois la panne 2 réparée. **En cours** : une ou deux pannes corrigées. **Acquis** : trois. **Maîtrisé** : les quatre et le choix justifié.
:::

::: slide 2 min | Lire le journal, c'est déjà réparer
1. **404** : le fichier demandé n'existe pas **sous ce nom**.
2. Je compare **lettre par lettre** : majuscule, pluriel, extension.
3. Je corrige **là où il y a le moins à changer**.
4. Je **reteste tous** les liens.
:::

::: dire
Demander à deux binômes leur choix pour l'inscription. Faire compter : le lien est écrit dans trois pages, le fichier n'a qu'un nom. « En informatique, on corrige à un seul endroit quand c'est possible. »
:::

::: activite 13 min | Une page de plus | binome
Toujours à deux, dans le même site : question 3.
:::

::: objectif
**Vous allez** ajouter une page « Équipes » et la relier au site.

**Vous commencez par** copier tout le code de `reglement.html`, puis cliquer sur **+ Nouveau fichier** et le coller dans `equipes.html`.

**C'est réussi quand** on va de l'accueil à « Équipes » et retour, en cliquant, sans ligne rouge.
:::

::: tableau Une page de plus : equipes.html
1. Copier le code de `reglement.html` (Ctrl + A, Ctrl + C).
2. **+ Nouveau fichier** : `equipes.html`, coller à la place du modèle.
3. Changer **seulement** le `title` et le contenu de `main`.
4. Ajouter le lien « Équipes » dans le menu.
5. Tester l'aller **et** le retour.
:::

:::: question 3 [6 pt]
Ajoutez la page `equipes.html` : un titre, une phrase, et la liste de trois équipes inventées. Gardez `header`, `nav` et `footer` identiques, puis ajoutez le lien « Équipes » dans le menu. **Montrez au professeur** le trajet accueil → équipes → accueil.

**a)** Recopiez la ligne ajoutée dans le menu.

::: zone 1
:::

**b)** Dans combien de fichiers faut-il l'ajouter pour que le menu soit le même partout ?

::: zone 1
:::

**★ Défi 1** : ajoutez dans le pied de page un lien vers le **vrai** site du lycée. Qu'y a-t-il de différent dans ce `href` ?

**★ Défi 2** : un site a 40 pages. Que se passe-t-il quand on ajoute un lien au menu ? Imaginez une solution.
::::

::: reponse 0
**a)** `<a href="equipes.html">Équipes</a>`. **b)** Dans les **quatre** pages, celle qu'on vient de créer comprise.

```html
<main>
  <h2>Les équipes</h2>
  <p>Seize équipes sont déjà inscrites.</p>
  <ul>
    <li>Les Pixels du Nord</li>
    <li>Respawn</li>
    <li>Baggio Gaming</li>
  </ul>
</main>
```

Erreurs typiques : `main` recopié deux fois, `li` sans `ul`, lien ajouté seulement dans la nouvelle page (on ne peut pas y aller). **En cours** : la page existe mais n'est pas reliée. **Acquis** : page à quatre zones, accessible depuis l'accueil. **Maîtrisé** : menu à jour partout, aucun 404.
:::

## Bilan

::: retenir 3 min
- Une page a quatre zones : [[header]] (le nom du site), [[nav]] (le menu), [[main]] (le contenu, qui change à chaque page), [[footer]] (auteurs, contact).
- Un site est un [[dossier]]. La page d'accueil s'appelle [[index.html]]. Noms de fichiers en minuscules, sans accent ni espace.
- Un lien demande un fichier par son [[nom exact]]. S'il n'existe pas, le serveur répond [[404]].
- Après chaque modification, on [[teste tous les liens]].
:::

::: activite 5 min | Quiz de sortie | individuel | projeter
Seul, sur la fiche. La fiche se rend à la porte.
:::

::: question 4 [2 pt]
Le menu d'un site se place dans la balise :
- [ ] `<main>`
- [x] `<nav>`
- [ ] `<menu-site>`
{.ligne}
:::

::: reponse 0
`nav`, comme navigation.
:::

::: question 5 [2 pt]
Le fichier s'appelle `nos-projets.html`. Quel lien marchera sur le serveur ?
- [ ] `<a href="Nos-Projets.html">Projets</a>`
- [x] `<a href="nos-projets.html">Projets</a>`
- [ ] `<a href="nos projets.html">Projets</a>`
:::

::: reponse 0
Le nom doit être le même, lettre par lettre, majuscules comprises.
:::

::: dire
Avant de fermer les postes : « Télécharger mon site » pour ceux qui veulent garder leur travail. « La semaine prochaine, on s'occupe de l'apparence. »
:::
