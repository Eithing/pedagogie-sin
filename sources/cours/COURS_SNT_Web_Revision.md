---
titre: "Le Web : retour sur le TP et interrogation blanche"
niveau: 2nde SNT
sequence: S2
court: Revision Web
pronote:
  titre: "S2 Le Web — Séance : retour sur le TP « coulisses » et interrogation blanche"
  description: "S2, classe entière, révision avant l'interrogation du 11 décembre : retour sur les erreurs du TP « coulisses d'une page », interrogation blanche du même format que l'interrogation, corrigée en classe. Fiche de révision distribuée. Non noté."
type: cours
duree: 55 min
illustration: img/web/dialogue-http.svg
accroche: "Vendredi prochain, c'est pour de vrai. Aujourd'hui, on s'entraîne sans risque : rien n'est noté."
competences: [WEB.2, WEB.3, WEB.4, WEB.5, WEB.7, WEB.8, WEB.9]
objectifs:
  - Corriger les erreurs fréquentes du TP « coulisses d'une page »
  - S'entraîner, seul et en temps limité, sur le format de l'interrogation du 11 décembre
  - Savoir rédiger une réponse courte avec les mots du cours
prerequis:
  - "S2 : TP « coulisses d'une page » (20 et 27 novembre), séances du 20 et du 27 novembre"
preparation:
  - "Imprimer la fiche d'activités (1 par élève) **et** la fiche de révision `REVISION_SNT_Web_Essentiel` (dossier `output/Eval/2nde/`, 1 par élève), puisque Pronote ne permet pas de la déposer cette semaine"
  - "Avoir sous la main les TP « coulisses » corrigés, pour les rendre en début d'heure"
  - "Adapter la diapo « Retour sur le TP » aux erreurs vues en corrigeant (voir la note prof)"
  - "Ouvrir le HTML de projection des diapos (F : plein écran, T : minuteur)"
  - "Prévoir des stylos verts (correction au vert)"
---

::: prof
**Pourquoi cette séance.** Le cours du 4 décembre apparaît annulé dans Pronote : la fiche de révision n'a pas pu y être déposée. L'interrogation passe donc au **vendredi 11 décembre**, et cette heure sert à réviser (décision de l'enseignant, 2 décembre). Les élèves repartent avec la fiche de révision **sur papier**.

**Déroulé** : rendre les TP « coulisses » corrigés, revenir sur 4 erreurs fréquentes, puis une **interrogation blanche** de 20 minutes, **du même format** que la vraie (QCM sur une ligne, tableau des licences, adresse, code HTML, puis quatre réponses rédigées), avec **d'autres exemples**. Correction au vert. **Rien n'est noté** : le dire dès le début, c'est ce qui permet aux élèves d'oser écrire.

**La diapo « Retour sur le TP »** : les élèves ne sont pas allés plus loin que la question 5 du TP (bilan du 30 novembre). Les trois premières lignes reprennent les questions 1 à 5 (code source, modification « chez soi », requêtes) ; les deux dernières, le cadenas et les cookies, n'ont **pas été pratiquées en TP** mais seront à l'interrogation : prendre le temps de les expliquer. Si d'autres erreurs sont revenues souvent dans les copies, les dire en plus, à l'oral.
:::

## Le contrat

::: slide 4 min | L'interrogation passe au vendredi 11 décembre
- Aujourd'hui, **on s'entraîne** : rien n'est noté.
- Retour sur le TP, puis une **interrogation blanche** de 20 minutes, **seul et en silence**, comme le jour J.
- Correction **au vert** : chacun voit ce qu'il sait déjà et ce qu'il doit revoir.
- Vous repartez avec la **fiche de révision**.
:::

::: dire
**En distribuant les TP corrigés** : « L'interrogation est décalée d'une semaine, au 11. Vous avez donc une heure pour vous entraîner sans risque : rien de ce que vous écrirez aujourd'hui n'est noté. Mais la semaine prochaine, ce sera exactement le même genre de questions. »

**Le contrat, en 1 minute** : « Interro blanche : seul, en silence, stylo bleu. Correction : stylo vert. Celui qui a tout bon au bleu sait qu'il est prêt. »
:::

## Retour sur le TP « coulisses »

::: slide 5 min | Retour sur le TP, et deux points qu'il n'a pas eu le temps de voir
| Ce qu'on croit souvent | Ce qui est juste |
| :--- | :--- |
| « Le code source, c'est le code du serveur. » | C'est ce que le serveur m'a **envoyé** (HTML). Le programme qui l'a **fabriqué** reste sur le serveur. |
| « J'ai modifié la page avec F12, tout le monde voit ma modification. » | C'est fait **seulement dans mon navigateur**. Le serveur n'a pas changé : à l'actualisation, tout revient. |
| « Pour une page, le navigateur fait une seule demande. » | Il envoie **une requête par fichier** : la page HTML, le CSS, chaque image. |
| *Pas vu en TP :* « Le cadenas veut dire que le site est fiable. » | Le cadenas (`https`) veut dire que les échanges sont **chiffrés**. Un site pirate peut avoir un cadenas. |
| *Pas vu en TP :* « Les cookies, ce sont des virus. » | Un cookie est un **petit fichier** déposé par un site pour **me reconnaître**. Le cookie **tiers** (publicité) me **suit** d'un site à l'autre. |
:::

::: dire
Pour les trois premières lignes, demander d'abord à la classe : « Qui avait écrit ça ? Mains levées, sans honte. » Pour les deux dernières : « Le TP s'est arrêté avant, mais ce sera à l'interrogation. » Puis : « Pourquoi c'est faux ? » avant de dévoiler la colonne de droite. Pour la ligne 1, faire le geste au vidéoprojecteur si un poste est disponible : F12, changer un titre, F5, le titre revient.
:::

::: activite 6 min | Vrai ou faux ? | individuel | projeter
Répondez sur la fiche, sans parler. Main levée au signal : « Vrai » d'un côté, « Faux » de l'autre.
:::

::: question 1
Si je modifie le texte d'une page avec les outils de développement (F12), tous les visiteurs du site voient ma modification.

- [ ] Vrai
- [x] Faux
{.ligne}
:::

::: reponse 0
**Faux** : la modification est faite seulement dans mon navigateur ; la page du serveur n'a pas changé.
:::

::: question 2
Pour afficher une seule page, le navigateur envoie **plusieurs** requêtes au serveur (la page HTML, le fichier CSS, les images…).

- [x] Vrai
- [ ] Faux
{.ligne}
:::

::: reponse 0
**Vrai** : c'est ce qu'on voyait dans l'onglet « Réseau » du TP, une ligne par fichier demandé.
:::

::: question 3
Un site dont l'adresse commence par `https` est forcément un site honnête.

- [ ] Vrai
- [x] Faux
{.ligne}
:::

::: reponse 0
**Faux** : `https` garantit seulement que les échanges sont chiffrés. Un faux site peut avoir un cadenas.
:::

::: question 4
Un cookie déposé par une régie publicitaire peut me reconnaître sur plusieurs sites différents.

- [x] Vrai
- [ ] Faux
{.ligne}
:::

::: reponse 0
**Vrai** : c'est un cookie **tiers**. La régie est présente sur de nombreux sites et relit son cookie sur chacun.
:::

## L'interrogation blanche

::: slide 2 min | Répondre à une question rédigée | fiche
1. Une **phrase complète**, qui reprend les mots de la question.
2. Le **mot du cours** : requête, serveur, index, cookie, chiffré…
3. Une **justification** : « parce que… ».

Exemple : « La page est sécurisée **parce que** l'adresse commence par `https` : les échanges sont **chiffrés**. »
:::

::: dire
« Le 11, la moitié des points vient de réponses écrites. Pas besoin d'en écrire beaucoup : une phrase, le bon mot, et un "parce que". » Puis distribuer le signal : « 20 minutes, seul, en silence, stylo bleu. Ceux qui ont fini relisent la question 1 à 8, puis retournent leur fiche. »
:::

::: activite 20 min | Interrogation blanche | individuel
Seul, en silence, au stylo bleu. Répondez directement sur la fiche. Question 5 : une case par ligne. Ailleurs : une ou deux phrases.
:::

::: tableau Interrogation blanche : 20 minutes
- **Seul**, en **silence**, au **stylo bleu**.
- Questions 9 à 12 : une phrase, **le mot du cours**, un **« parce que »**.
- Fini avant la fin ? Relisez vos réponses, puis retournez votre fiche.
:::

:::: question 5
Coche la bonne réponse.

**a)** Emma envoie un message sur une application de messagerie. Elle utilise…

- [ ] le Web
- [x] Internet, mais pas le Web
- [ ] ni l'un ni l'autre
{.ligne}

**b)** Pour changer la **police** de toute une page, on modifie le fichier…

- [ ] HTML
- [x] CSS
- [ ] URL
{.ligne}

**c)** Le lien mène à une page **supprimée**. Le serveur répond…

- [ ] 200 OK
- [x] 404
- [ ] https
{.ligne}

**d)** La navigation privée…

- [ ] me rend invisible
- [x] n'efface que ce qui est sur mon appareil
- [ ] bloque les publicités
{.ligne}
::::

::: reponse 0
a) Internet sans le Web (une application de messagerie n'est pas une page web) ; b) CSS ; c) 404 ; d) elle n'efface que l'historique et les cookies de mon appareil.
:::

:::: question 6
Lis le tableau des licences, puis réponds pour chaque situation : **Oui** ou **Non**, et **quelle règle** du tableau le dit.

| Licence | Citer l'auteur | Usage commercial (pub, vente) | Modifier (recadrer, recolorier) |
| :---: | :---: | :---: | :---: |
| **CC BY** | obligatoire | ✔ permis | ✔ permis |
| **CC BY-NC** | obligatoire | ✘ interdit | ✔ permis |
| **CC BY-ND** | obligatoire | ✔ permis | ✘ interdit |
| **CC BY-NC-ND** | obligatoire | ✘ interdit | ✘ interdit |

| Situation | A-t-on le droit ? | Quelle règle ? |
| :--- | :---: | :--- |
| Musique **CC BY-ND**, sans la modifier, dans la vidéo du club théâtre, auteur cité | <span style="display:inline-block;width:1.6cm;height:0.75cm"></span> | <span style="display:inline-block;width:6cm;height:0.75cm"></span> |
| Photo **CC BY-NC** sur le site d'une agence qui vend des maisons | <span style="display:inline-block;width:1.6cm;height:0.75cm"></span> | <span style="display:inline-block;width:6cm;height:0.75cm"></span> |
| Dessin **CC BY** recadré pour le journal du lycée, auteur cité | <span style="display:inline-block;width:1.6cm;height:0.75cm"></span> | <span style="display:inline-block;width:6cm;height:0.75cm"></span> |
::::

::: reponse 0
**Oui** (on ne modifie pas, l'auteur est cité ; ND n'interdit que la modification) ; **Non** (NC : une agence qui vend, c'est un usage commercial) ; **Oui** (CC BY permet de modifier, l'auteur est cité).
:::

:::: question 7
Adresse : `https://www.mediatheque-exemple.fr/catalogue`. Quel est le **nom de domaine** ? Cette page est-elle **sécurisée** ? Justifie.

::: zone 2
:::
::::

::: reponse 0
`www.mediatheque-exemple.fr`. **Oui**, parce que l'adresse commence par `https` : les échanges sont chiffrés.
:::

:::: question 8
Voici le code d'une page :

```html
<h1>Le club échecs</h1>
<p>Tournoi le jeudi à 12 h 30.</p>
<a href="https://www.echecs-exemple.fr">Les résultats</a>
```

| Je cherche… | Ma réponse |
| :--- | :--- |
| le **titre** de la page | <span style="display:inline-block;width:7cm;height:0.75cm"></span> |
| le **texte du lien** (ce sur quoi on clique) | <span style="display:inline-block;width:7cm;height:0.75cm"></span> |
| l'**adresse** où mène le lien | <span style="display:inline-block;width:7cm;height:0.75cm"></span> |
::::

::: reponse 0
Titre : « Le club échecs » (`<h1>`). Texte du lien : « Les résultats » (`<a>`). Adresse : `https://www.echecs-exemple.fr` (`href`).
:::

:::: question 9
Tu cliques sur « Les résultats ». Explique en **deux étapes** ce qui se passe entre ton navigateur et le serveur. Mots à utiliser : *requête*, *serveur*, *page*, *afficher*.

::: zone 2
:::
::::

::: reponse 0
1\. Le navigateur (le client) envoie une **requête** au **serveur** `www.echecs-exemple.fr` pour demander la page. 2. Le serveur **envoie la page** et le navigateur l'**affiche**.
:::

:::: question 10
Sur le site de la cantine, la page « Mon solde » n'est pas la même pour toi et pour ton voisin. **Qui** fabrique cette page, et **pourquoi** n'est-elle pas la même pour tout le monde ?

::: zone 2
:::
::::

::: reponse 0
C'est le **serveur** qui la fabrique, **au moment de la demande**, avec les informations de la personne connectée : son solde à elle.
:::

:::: question 11
Lucas a cherché un séjour au ski sur un site de voyages. Le soir, sur un site d'actualités, il voit **des publicités pour des stations de ski**. Explique comment c'est possible.

::: zone 3
:::
::::

::: reponse 0
Sur le site de voyages, une régie publicitaire a déposé un **cookie** (tiers) dans son navigateur. Sur le site d'actualités, la même régie **relit ce cookie**, le reconnaît et lui montre une publicité ciblée.
:::

:::: question 12
Le blog de Jade est en ligne, mais **aucune autre page** ne contient de lien vers lui. Pourquoi risque-t-il de ne jamais apparaître dans un moteur de recherche ?

::: zone 2
:::
::::

::: reponse 0
Les **robots** du moteur parcourent le Web **de lien en lien**. Sans lien vers le blog, ils ne le trouvent pas : il n'entre pas dans l'**index**, où le moteur cherche les résultats.
:::

## La correction

::: activite 13 min | Correction au vert | classe
Stylo vert. Pour chaque question, on lit une réponse d'élève, puis la réponse attendue. Corrigez ou complétez votre réponse au vert.
:::

::: dire
**Questions 5 à 8 (4 min)** : réponses à main levée, rapides. Sur la question 6, insister : « On ne vous demande pas d'apprendre le tableau, il sera donné. On vous demande de le **lire** : quelle colonne regarder ? »

**Questions 9 à 12 (8 min)** : pour chacune, demander à un volontaire de **lire sa réponse**, puis demander à la classe : « Est-ce qu'il y a le mot du cours ? Est-ce qu'il y a un "parce que" ? » Écrire au tableau la réponse attendue (dans le corrigé), en entourant les mots clés.

**Dernière minute** : « Comptez vos questions justes **au bleu**. 10 ou plus sur 12 : vous êtes prêts. Moins : la fiche de révision, partie par partie. »
:::

## Bilan

::: retenir 5 min
- Le **Web** est un service d'**Internet** : des pages reliées par des [[liens]].
- Le **navigateur** (le client) envoie une [[requête]] ; le **serveur** envoie la page, le navigateur l'**affiche**. Une page personnelle est [[fabriquée par le serveur]] au moment de la demande.
- `https` : les échanges sont [[chiffrés]], ce qui ne veut pas dire que le site est honnête.
- Une licence se **lit** : NC interdit l'usage [[commercial]], ND interdit la [[modification]].
- Un cookie **tiers** permet à une régie de me [[suivre]] d'un site à l'autre.
- Les robots d'un moteur parcourent le Web de lien en lien et rangent les mots dans un [[index]].
:::

::: dire
Lire et commenter la trace écrite (2 min). Puis **distribuer la fiche de révision** : « Tout ce qui sera demandé le 11 est sur cette fiche. Relisez-la deux fois d'ici là : une fois ce week-end, une fois la veille. » Ramasser les fiches d'activités **à la porte** (elles ne sont pas notées, mais elles montrent qui a besoin d'aide) ou les laisser aux élèves pour réviser, au choix.
:::
