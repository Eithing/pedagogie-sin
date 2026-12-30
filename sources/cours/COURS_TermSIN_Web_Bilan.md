---
titre: "Que se passe-t-il derrière la page ? HTTP, pages dynamiques et bilan"
niveau: Term STI2D SIN
sequence: TW
court: 4 HTTP et bilan
pronote:
  - pour: "TSTI2D1 (vendredi 22 janvier, 12 h)"
    titre: "TW Créer un site web pour la journée portes ouvertes — Cours : protocole HTTP, pages dynamiques, bilan de la séquence"
    description: "Quatrième séance web : lecture d'une requête et d'une réponse HTTP, page statique ou dynamique, HTTPS. Puis bilan écrit individuel sur toute la séquence. Compétences observées."
    modalites: "apports courts au tableau et exercices sur table, puis bilan écrit individuel, sans document ni poste informatique."
  - pour: "TSTI2D2 + TSTI2D3, heure commune (vendredi 22 janvier, 13 h)"
    titre: "CW Le web en classe commune — Cours : protocole HTTP, pages dynamiques, bilan de la séquence"
    description: "Quatrième séance web, heure commune D2 + D3 : lecture d'une requête et d'une réponse HTTP, page statique ou dynamique, HTTPS. Puis bilan écrit individuel sur toute la séquence. Compétences observées."
type: cours
duree: 55 min
bareme: 20
note_masquee: true
illustration: img/web-site/statique-dynamique.svg
accroche: "Le menu de la cantine est le même pour tout le monde. Tes notes, non. Pourtant, c'est la même adresse pour toute la classe : qui fabrique ta page ?"
competences: [CO4.2, 2.4.4c, 3.4.3d, 4.3.5b, 4.3.5c]
grille:
  - competence: "Décrire le dialogue entre le client et le serveur"
    bo: 2.4.4c
    questions: [1, 2, 3]
    acquis: "lit une requête et son code de réponse, et distingue page statique et page dynamique"
    maitrise: "explique aussi le rôle du programme et de la base de données côté serveur"
  - competence: "Lire le code d'une page et corriger ses erreurs"
    bo: 4.3.5c
    questions: [4]
    acquis: "corrige au moins trois erreurs sur quatre"
    maitrise: "les quatre, avec l'effet de chacune sur la page"
  - competence: "Écrire une page HTML et son style"
    bo: 4.3.5b
    questions: [5, 6]
    acquis: "page à quatre zones, balises fermées, et au moins une règle de classe juste"
    maitrise: "page complète et bien emboîtée, deux règles justes"
objectifs:
  - "Lire une requête et une réponse HTTP"
  - "Expliquer ce qu'est une page dynamique"
  - "Savoir ce que garantit HTTPS, et ce qu'il ne garantit pas"
  - "Faire le point sur toute la séquence"
prerequis:
  - "Cours web 1 à 3"
preparation:
  - "Imprimer la fiche : pages de cours et bilan séparés, pour distribuer le bilan au bon moment"
  - "Ouvrir un site connu, puis les outils du navigateur (F12), onglet Réseau"
  - "Ouvrir les diapos (F : plein écran, T : minuteur)"
---

::: prof
**Place de la séance.** Dernier cours web, sur table, le même pour les D1 (12 h) et l'heure commune D2 + D3 (13 h). La première moitié finit le cours, la seconde est un **bilan écrit individuel** sur les quatre séances. Il reprend les trois compétences du 18 décembre dans des situations nouvelles : on peut comparer les deux tableurs et mesurer le progrès.

**Noter ou non.** Le bilan est la meilleure occasion d'une note de séquence, mais la fiche ne l'annonce pas. Pour l'annoncer, le dire à l'oral le vendredi 15. Pour l'afficher sur la fiche, retirer la ligne `note_masquee: true` de la source.

**Deux groupes à une heure d'écart.** Ramasser **tous** les bilans des D1 à la porte. Le bilan commence sur une nouvelle page : on peut ne distribuer cette feuille qu'au moment voulu.

**Différenciation.** Pour un élève en grande difficulté, donner le mémo des balises du dossier ressources pendant Q6, et le noter à côté de sa copie.

**Si le temps manque** : la diapo HTTPS se dit en une phrase. Garder tout le temps du bilan.
:::

::: prof Barème
<!-- grille -->
:::

## Derrière la page

::: slide 3 min | Combien de demandes pour une seule page ?
<div style="font-size:1.25em">

On ouvre un site connu avec les outils du navigateur (**F12**, onglet **Réseau**).

1. Avant de regarder : à votre avis, **combien de fichiers** sont demandés ?
2. Voyez-vous un code **autre que 200** ?

</div>
:::

::: dire
Faire écrire une estimation à chacun, puis recharger la page avec l'onglet Réseau ouvert : le compteur en bas dépasse souvent la cinquantaine. « Vous avez vu la même chose dans le journal de l'atelier, en plus petit. »

**Si le réseau ne marche pas** : ouvrir l'atelier du salon auto et faire compter les lignes du journal (cinq : la page, le style, trois images).
:::

::: slide 4 min | Lire un échange HTTP | fiche
![](img/web-site/http-lecture.svg){width=88%}
:::

::: dire
Lire la requête à voix haute : « Donne-moi `/projets.html`, chez `www.monlycee.fr`. » Puis la réponse : « 200, c'est bon, et c'est du HTML. » Faire retrouver les codes déjà vus. Pour 301 : « La Poste fait suivre ton courrier. » Pour 500 : « Ce n'est pas ta faute, c'est le serveur. »
:::

::: activite 7 min | Qui a un problème ? | individuel
Seul, sur la fiche : question 1.
:::

::: objectif
**Je vais** lire des échanges HTTP et dire d'où vient le problème.

**Je commence par** le **premier chiffre** du code : 2, 3, 4 ou 5.

**C'est réussi quand** j'ai dit, pour chaque ligne, ce que voit le visiteur et qui doit agir.
:::

::: tableau Qui a un problème ?
| Requête | Réponse |
| :--- | :--- |
| `GET /index.html` | `200 OK` |
| `GET /photos/remise-prix.jpg` | `404 Not Found` |
| `GET /ancien-menu.html` | `301 Moved Permanently` |
| `GET /inscription.php` | `500 Internal Server Error` |

Que voit le visiteur ? Qui doit agir ?
:::

::: question 1 [2 pt]
Voici un extrait du journal d'un serveur. Complète.

| Requête | Réponse | Que voit le visiteur ? | Que faut-il faire, et qui ? |
| :--- | :--- | :--- | :--- |
| `GET /index.html` | `200 OK` | la page | rien |
| `GET /remise-prix.jpg` | `404 Not Found` | <span style="display:inline-block;width:3.8cm;height:0.9cm"></span> | <span style="display:inline-block;width:4.6cm;height:0.9cm"></span> |
| `GET /ancien-menu.html` | `301 Moved Permanently` | <span style="display:inline-block;width:3.8cm;height:0.9cm"></span> | |
| `GET /inscription.php` | `500 Internal Server Error` | <span style="display:inline-block;width:3.8cm;height:0.9cm"></span> | |
:::

::: reponse 0
**404** : le texte de remplacement à la place de l'image ; l'auteur du site corrige le nom ou remet le fichier. **301** : la nouvelle page, sans rien remarquer ; rien à faire (au mieux, l'auteur met le lien à jour). **500** : un message d'erreur ; le responsable du serveur corrige son programme, le visiteur n'y peut rien.
:::

::: slide 4 min | La même page pour tous, ou une page pour chacun ? | fiche
![](img/web-site/statique-dynamique.svg){width=86%}
:::

::: dire
« Vos pages des dernières semaines sont **statiques** : le fichier existe, le serveur le donne. Mais une page de notes ? Il n'y a pas un fichier par élève. » Suivre le schéma du bas : le programme reçoit la demande, reconnaît l'élève, interroge la base de données, **fabrique** le HTML, l'envoie. « Et le navigateur, lui, reçoit… du HTML. Il ne voit pas la différence. »
:::

::: activite 6 min | Statique ou dynamique ? | individuel
Seul : question 2.
:::

::: objectif
**Je vais** dire si une page est la même pour tous ou fabriquée pour chacun.

**Je commence par** me demander : « Deux personnes qui l'ouvrent au même moment voient-elles la même chose ? »

**C'est réussi quand** les quatre cas ont une réponse, et j'explique celui du panier.
:::

::: tableau Statique ou dynamique ?
**a)** Le règlement intérieur du lycée · **b)** Ton panier sur un site de vente · **c)** Ta messagerie · **d)** Ta page pour la journée portes ouvertes

Pour le panier : que fait le serveur quand tu l'ouvres ?
:::

::: question 2 [2 pt]
Écris **S** (statique) ou **D** (dynamique) : **a)** le règlement intérieur du lycée ; **b)** ton panier sur un site de vente ; **c)** ta messagerie ; **d)** ta page pour la journée portes ouvertes. Pour le panier, explique ce que fait le serveur.
:::

::: reponse 3
**a)** S · **b)** D · **c)** D · **d)** S. Le serveur reconnaît le client, son programme cherche les articles du panier dans une **base de données**, fabrique la page HTML, puis l'envoie.
:::

::: slide 2 min | HTTPS : le même dialogue, dans une enveloppe fermée
![](img/web-site/https.svg){width=88%}

Le cadenas ne dit **pas** que le site est honnête : un site d'arnaque peut aussi l'avoir.
:::

::: dire
« Sans le S, toute machine sur le trajet peut lire ce que tu envoies. Avec le S, elle ne voit que du charabia, et tu es sûr de parler au site dont le nom est dans la barre d'adresse. Mais c'est à toi de vérifier que c'est le **bon** nom. »
:::

::: retenir 2 min
- Une requête HTTP dit [[quoi]] et [[à qui]] ; la réponse commence par un [[code]] : 2 tout va bien, 3 ailleurs, 4 demande fausse, 5 serveur en panne.
- Page [[statique]] : un fichier, le même pour tous. Page [[dynamique]] : fabriquée à chaque demande par un [[programme]] du serveur, souvent avec une base de données.
- [[HTTPS]] chiffre l'échange et garantit le nom du site, pas son honnêteté.
:::

## Le bilan

::: activite 27 min | Je fais le point sur la séquence | individuel
Seul, sans document, sans poste.
:::

::: objectif
**Je vais** montrer ce que je sais faire depuis le premier cours web.

**Je commence par** lire les quatre questions, puis je choisis la plus facile pour moi.

**C'est réussi quand** j'ai écrit quelque chose à chaque question, et relu mes balises : dernière ouverte, première fermée.
:::

::: tableau Je fais le point sur la séquence
- **Q3** : le dialogue client / serveur
- **Q4** : quatre erreurs à corriger
- **Q5** : écrire deux règles CSS
- **Q6** : écrire une page à partir d'une description

Commence par celle que tu préfères. Relis tes balises.
:::

:::: question 3 [4 pt]
Une famille ouvre `www.lycee-demo.fr/visite.html`. La page contient un lien vers `style.css` et deux images : `atelier.jpg` et `foyer.jpg`. Le fichier `foyer.jpg` a été oublié.

**a)** Écris les requêtes envoyées par le navigateur, et le code de chaque réponse.

::: zone 4
:::

**b)** La page doit maintenant afficher « Il reste 12 places pour la visite de 10 h », avec le vrai nombre. Pourquoi un simple fichier HTML ne suffit-il plus ? De quoi a-t-on besoin sur le serveur ?

::: zone 2
:::
::::

::: reponse 0
**a)** `GET /visite.html` → 200 ; `GET /style.css` → 200 ; `GET /atelier.jpg` → 200 ; `GET /foyer.jpg` → 404. **b)** Le nombre change à chaque inscription : la page doit être fabriquée au moment de la demande, par un **programme** sur le serveur, à partir d'une **base de données** où sont gardées les inscriptions. Avec Q1 et Q2 : **en cours**, les rôles sont confondus ou une seule requête est citée ; **acquis**, les requêtes et codes sont justes, une oubliée au plus ; **maîtrisé**, a) et b) justes.
:::

:::: question 4 [4 pt]
Cette page s'affiche mal. Il y a **quatre** erreurs. Souligne-les, puis écris les lignes corrigées. La page de contact s'appelle `contact.html`.

```html
<header>
  <h1>Atelier robotique<h1>
</header>
<nav>
  <a href="index.html">Accueil</a>
  <a>Contact</a>
</nav>
<main>
  <p>Chaque jeudi, <strong>salle 112</p></strong>
  <img alt="Le robot suiveur de ligne">
</main>
```

::: zone 4
:::
::::

::: reponse 0
**1.** `<h1>Atelier robotique</h1>` : balise non fermée, toute la suite est énorme. **2.** `<a href="contact.html">Contact</a>` : le lien ne mène nulle part. **3.** `<p>Chaque jeudi, <strong>salle 112</strong></p>` : balises croisées. **4.** `<img src="robot.jpg" alt="Le robot suiveur de ligne">` : sans `src`, aucune image (tout nom de fichier image est accepté). **En cours** : une ou deux. **Acquis** : trois. **Maîtrisé** : les quatre, avec leur effet.
:::

:::: question 5 [3 pt]
Dans la page, chaque métier est écrit dans `<article class="metier">`. Écris la règle qui donne à **tous** les métiers un fond bleu clair (`lightblue`), un cadre et 15 pixels d'espace à l'intérieur. Puis celle qui met les `h2` en bleu marine (`navy`).

::: zone 6
:::
::::

::: reponse 0
```css
.metier {
  background-color: lightblue;
  border: 1px solid navy;
  padding: 15px;
}
h2 { color: navy; }
```

Exiger le point devant `metier`, les accolades et les points-virgules entre propriétés.
:::

:::: question 6 [5 pt]
Écris le contenu de `<body>` pour la page « Vie du lycée » : le nom du site « Lycée Baggio » en haut ; un menu avec deux liens (`index.html` et `clubs.html`) ; un titre « Les clubs », une phrase, une liste de deux clubs ; en bas, « Page écrite par la TSTI2D ». Utilise les **quatre zones**.

::: zone 14
:::
::::

::: reponse 0
```html
<header>
  <h1>Lycée Baggio</h1>
</header>
<nav>
  <a href="index.html">Accueil</a>
  <a href="clubs.html">Clubs</a>
</nav>
<main>
  <h2>Les clubs</h2>
  <p>Ils sont ouverts à tous les élèves.</p>
  <ul>
    <li>Club robotique</li>
    <li>Club musique</li>
  </ul>
</main>
<footer>
  <p>Page écrite par la TSTI2D</p>
</footer>
```

Avec Q5 : **en cours**, des zones manquent ou les balises sont souvent mal fermées ; **acquis**, quatre zones, balises fermées et une règle CSS juste ; **maîtrisé**, page bien emboîtée et deux règles justes.
:::

::: dire
Ramasser à la porte. « La prochaine fois : comment ces requêtes trouvent leur chemin jusqu'au serveur. C'est la séquence réseau. »
:::
