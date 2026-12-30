---
titre: "Le petit monde : dessiner un réseau pour le comprendre"
niveau: SNT (2nde)
sequence: S3
court: 2 Petit monde et graphes
pronote:
  pour: "2nde, classe entière (vendredi 15 janvier, 9 h)"
  titre: "S3 Les réseaux sociaux — Séance 2 : graphes et « petit monde »"
  description: "S3, classe entière : représenter un réseau social par un graphe, distance, rayon, diamètre et centre, expérience de Milgram, influence du choix de ses amis sur l'information reçue. Compétences observées."
  modalites: "Séance sur table en classe entière, sans poste informatique : courte vidéo de lancement, apports courts, exercices sur un graphe simple, mise en commun."
type: cours
duree: 55 min
bareme: 20
note_masquee: true
illustration: img/reseaux_sociaux/graphe-mesures.svg
accroche: "Entre toi et n'importe quel habitant de la planète, il y aurait une poignée de personnes. Pour le vérifier, il suffit de ronds et de traits."
competences: [RS.4, RS.5]
grille:
  - competence: "Lire un graphe : liens et distances"
    bo: RS.4
    questions: [1, 5]
    acquis: "donne le nombre d'amis et la distance entre deux personnes, avec une erreur au plus"
    maitrise: "tout juste, avec le chemin écrit"
  - competence: "Trouver le rayon, le diamètre et le centre"
    bo: RS.4
    questions: [2]
    acquis: "tableau des distances presque juste (deux erreurs au plus), diamètre et centre corrects d'après ce tableau"
    maitrise: "tout juste, et explique ce que veut dire « être au centre »"
  - competence: "Expliquer le « petit monde » et ses effets"
    bo: RS.5
    questions: [3, 4]
    acquis: "décrit l'effet d'un nouveau lien, et explique que nos amis choisissent en partie ce qu'on voit"
    maitrise: "propose un moyen concret de sortir de sa bulle"
objectifs:
  - "Représenter un réseau d'amis par un graphe"
  - "Trouver une distance, un diamètre, un rayon, un centre"
  - "Raconter l'expérience de Milgram"
  - "Expliquer pourquoi mes amis influencent ce que je vois"
prerequis:
  - "Aucun"
preparation:
  - "Imprimer la fiche (1 par élève)"
  - "Ouvrir la vidéo avant l'entrée des élèves, passer la publicité, la mettre en pause à 1:43 et vérifier le son"
  - "Ouvrir les diapos (F : plein écran, T : minuteur)"
  - "Une pelote de ficelle, si l'on veut faire le graphe avec les élèves (facultatif)"
---

::: prof
**Place de la séance.** Deuxième séance du thème en classe entière. Elle prépare le TP « suggestions d'amis », qui viendra à la fin de la série Python : les élèves y retrouveront les amis d'amis.

**Vocabulaire.** « Écartement » est le mot de la fiche ; en mathématiques, on dit *excentricité*. Le programme demande le **rayon**, le **diamètre** et le **centre** : ce sont les trois mots à retenir. Dans la vidéo, le diamètre est défini comme « le plus long des plus courts chemins ».

**Milgram.** 1967, États-Unis : des volontaires doivent faire parvenir un courrier à un inconnu de la région de Boston, en ne passant que par des gens qu'ils connaissent personnellement. Une partie seulement des envois est arrivée ; ceux-là étaient passés par environ **six** intermédiaires en moyenne. À dire honnêtement : beaucoup de courriers se sont perdus, donc « six » n'est pas une loi.

**Noter ou non.** Rien n'est annoncé. La grille est à la fin de la fiche prof et dans le tableur `GRILLE_` ; une question non traitée se laisse vide.

**Le moment difficile** est le tableau de la question 2. Faire la **première ligne** (Ana) avec toute la classe. Astuce à donner : on avance comme une rumeur, un trait par jour.

**Si le temps manque** : partager le tableau, deux lignes par rangée, puis mettre en commun.

**Si la vidéo ne passe pas** : demander « Qui connaît quelqu'un qui connaît un footballeur professionnel ? Combien de personnes entre vous et lui ? »
:::

::: prof Barème
<!-- grille -->
:::

::: prof Corrigé des distances
| | Ana | Bilal | Chloé | Dina | Enzo | Fatou | Gabin | Écartement |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **Ana** | 0 | 1 | 1 | 2 | 3 | 3 | 4 | **4** |
| **Bilal** | 1 | 0 | 1 | 2 | 3 | 3 | 4 | **4** |
| **Chloé** | 1 | 1 | 0 | 1 | 2 | 2 | 3 | **3** |
| **Dina** | 2 | 2 | 1 | 0 | 1 | 1 | 2 | **2** |
| **Enzo** | 3 | 3 | 2 | 1 | 0 | 1 | 2 | **3** |
| **Fatou** | 3 | 3 | 2 | 1 | 1 | 0 | 1 | **3** |
| **Gabin** | 4 | 4 | 3 | 2 | 2 | 1 | 0 | **4** |

Diamètre 4, rayon 2, centre : Dina. **Avec le lien Ana – Gabin** : diamètre 3, rayon 2, centre : Chloé, Dina et Gabin.
:::

## Des ronds et des traits

::: slide 3 min | Retrouver Chloé, au fond du Laos
<div style="font-size:1.2em">

**Regarde l'extrait, puis réponds :**

1. Dans le dessin, que représentent les **ronds** ? Et les **traits** ?
2. Pourquoi parle-t-on de « **petit** monde » ?

</div>

▶ [youtube.com/watch?v=nn1mIqW9oYQ](https://www.youtube.com/watch?v=nn1mIqW9oYQ&t=103s), de **1:43** à **3:05**

*« Réseaux sociaux, le monde est-il si petit ? », MOOC SNT, Inria / Class'Code*
:::

::: dire
Situer en une phrase : « Guillaume cherche une amie partie au Laos, sans téléphone. » Lire les deux questions, puis lancer. Mise en commun : un rond est une personne, un trait est une relation ; « petit », parce que même dans un réseau immense, il y a peu d'étapes entre deux personnes. Le mot « diamètre » passe vite dans la vidéo : « On va le comprendre sur un petit réseau. »
:::

::: slide 4 min | Le club photo du lycée | fiche
![](img/reseaux_sociaux/graphe-club.svg){width=72%}

Un rond : une personne (**sommet**). Un trait : deux personnes amies (**arête**). L'ensemble : un **graphe**.
:::

::: dire
« Sept élèves. Un trait, c'est "ils sont amis". » Poser deux questions à main levée : « Combien d'amis a Gabin ? » (un : Fatou). « Ana veut faire passer un message à Dina, de main en main : par qui passe-t-elle ? » (par Chloé). « Deux traits : la distance est 2. » Préciser qu'on prend toujours le chemin **le plus court**.
:::

::: activite 8 min | Lire le graphe | individuel
Seul : question 1. Le graphe est sur la fiche.
:::

::: objectif
**Je vais** lire un réseau d'amis sur un graphe.

**Je commence par** poser le doigt sur un rond et compter les traits qui en partent.

**C'est réussi quand** j'ai les nombres d'amis, et un chemin écrit prénom par prénom.
:::

::: tableau Lire le graphe
![](img/reseaux_sociaux/graphe-club.svg){width=60%}

**a)** Combien d'amis : Ana, Dina, Gabin ? · **b)** Distance Bilal → Enzo ? Le chemin ? · **c)** Distance Ana → Gabin ?
:::

::: question 1 [5 pt]
**a)** Combien d'amis ont Ana, Dina et Gabin ? **b)** Quelle est la distance entre Bilal et Enzo ? Écris le chemin. **c)** Et entre Ana et Gabin ?
:::

::: reponse 4
**a)** Ana 2, Dina 3, Gabin 1. **b)** **3** : Bilal → Chloé → Dina → Enzo. **c)** **4** : Ana → Chloé → Dina → Fatou → Gabin. Erreur typique : compter les personnes au lieu des traits. **En cours** : nombres d'amis justes, distances fausses. **Acquis** : une erreur au plus. **Maîtrisé** : tout, avec le chemin.
:::

## Mesurer un réseau

::: slide 4 min | Diamètre, rayon, centre | fiche
![](img/reseaux_sociaux/graphe-mesures.svg){width=92%}
:::

::: dire
« Imaginez une rumeur : elle avance d'un trait par jour. Si elle part d'Ana, combien de jours pour atteindre **tout le monde** ? » Suivre sur le graphe : jour 1 Bilal et Chloé, jour 2 Dina, jour 3 Enzo et Fatou, jour 4 Gabin. « L'écartement d'Ana est 4. » Puis : « Le **diamètre**, c'est le pire départ : le plus grand écartement. Le **rayon**, c'est le meilleur départ : le plus petit. Et la personne qui a ce meilleur départ est au **centre**. »
:::

::: activite 12 min | Qui est au centre ? | binome
À deux : question 2. La première ligne se fait ensemble, au tableau.
:::

::: objectif
**Vous allez** trouver qui est au centre du club photo.

**Vous commencez par** la ligne de Dina : la distance jusqu'à chaque personne, un trait à la fois.

**C'est réussi quand** la dernière colonne est remplie, et vous pouvez donner le diamètre, le rayon et le centre.
:::

::: tableau Qui est au centre ?
![](img/reseaux_sociaux/graphe-club.svg){width=56%}

1. Une ligne par personne : sa distance à chacun.
2. Dernière colonne : le **plus grand** nombre de la ligne.
3. Diamètre : le plus grand de la colonne. Rayon : le plus petit. Centre : qui ?
:::

::: question 2 [7 pt]
**a)** Complétez le tableau des distances. La dernière colonne reçoit le **plus grand** nombre de la ligne.

| | Ana | Bilal | Chloé | Dina | Enzo | Fatou | Gabin | Écartement |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **Ana** | 0 | 1 | 1 | 2 | 3 | 3 | 4 | **4** |
| **Bilal** | 1 | 0 | <span style="display:inline-block;width:0.8cm;height:0.55cm"></span> | | | | | |
| **Chloé** | 1 | | 0 | | | | <span style="display:inline-block;width:0.8cm;height:0.55cm"></span> | |
| **Dina** | 2 | | | 0 | | | <span style="display:inline-block;width:0.8cm;height:0.55cm"></span> | |
| **Enzo** | 3 | | | | 0 | | <span style="display:inline-block;width:0.8cm;height:0.55cm"></span> | |
| **Fatou** | 3 | | | | | 0 | <span style="display:inline-block;width:0.8cm;height:0.55cm"></span> | |
| **Gabin** | 4 | | | | | | 0 | |

**b)** Diamètre : ………  Rayon : ………  Centre : ………………  **c)** Le club veut prévenir tout le monde au plus vite, chacun ne parlant qu'à ses amis. À qui donner l'information en premier ? Pourquoi ?
:::

::: reponse 2
| | Ana | Bilal | Chloé | Dina | Enzo | Fatou | Gabin | Écartement |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **Bilal** | 1 | 0 | 1 | 2 | 3 | 3 | 4 | **4** |
| **Chloé** | 1 | 1 | 0 | 1 | 2 | 2 | 3 | **3** |
| **Dina** | 2 | 2 | 1 | 0 | 1 | 1 | 2 | **2** |
| **Enzo** | 3 | 3 | 2 | 1 | 0 | 1 | 2 | **3** |
| **Fatou** | 3 | 3 | 2 | 1 | 1 | 0 | 1 | **3** |
| **Gabin** | 4 | 4 | 3 | 2 | 2 | 1 | 0 | **4** |

**b)** Diamètre **4**, rayon **2**, centre **Dina**. **c)** À Dina : en deux étapes, tout le monde est prévenu. Astuce à faire remarquer : le tableau est symétrique, la distance d'Ana à Dina est celle de Dina à Ana. **En cours** : tableau rempli à moitié. **Acquis** : deux erreurs au plus, diamètre et centre cohérents. **Maîtrisé** : tout, et c) justifié.
:::

## Le petit monde

::: activite 8 min | Un seul lien de plus | binome
Ana et Gabin deviennent amis. À deux : question 3.
:::

::: objectif
**Vous allez** voir ce que change **un** nouveau lien dans tout le réseau.

**Vous commencez par** tracer le trait entre Ana et Gabin sur le graphe de la fiche.

**C'est réussi quand** vous pouvez comparer les distances avant et après.
:::

::: tableau Un seul lien de plus
Tracez le trait **Ana – Gabin** sur la fiche.

- La distance **Bilal → Gabin** : avant ? après ?
- Le **diamètre** : avant ? après ?

Et dans un vrai réseau, avec des milliards de liens ?
:::

::: question 3 [3 pt]
Ana et Gabin deviennent amis. **a)** Distance entre Bilal et Gabin, avant : ……… après : ……… **b)** Diamètre, avant : ……… après : ……… **c)** Expliquez avec cet exemple pourquoi, dans un très grand réseau, il suffit de peu d'étapes entre deux personnes.
:::

::: reponse 4
**a)** 4, puis **2** (Bilal → Ana → Gabin). **b)** 4, puis **3**. **c)** Un seul lien entre deux groupes éloignés raccourcit le chemin pour **tout le monde** ; dans un grand réseau, il y a énormément de ces raccourcis. C'est le « petit monde ».
:::

::: slide 3 min | 1967 : la lettre de Milgram
- Le chercheur **Stanley Milgram** confie un courrier à des volontaires des États-Unis.
- Il doit arriver chez un **inconnu**, près de Boston, en passant **seulement par des gens qu'on connaît**.
- Beaucoup de courriers se perdent. Ceux qui arrivent sont passés par environ **six** personnes.

**Mais** : nos amis nous ressemblent. Le réseau nous montre surtout ce qu'**eux** aiment.
:::

::: dire
Faire deviner le nombre avant de le donner. Puis poser le problème : « Le monde est petit, donc je devrais tout voir ? Non : sur mon fil, je vois ce que publient **mes** amis et les comptes que **je** suis. Si je choisis des amis qui pensent comme moi, je vois un monde qui pense comme moi. »
:::

::: activite 5 min | Dans quelle bulle ? | individuel
Seul : question 4.
:::

::: objectif
**Je vais** expliquer pourquoi deux élèves ne voient pas la même actualité.

**Je commence par** regarder qui sont les amis d'Ana, puis ceux de Fatou.

**C'est réussi quand** j'ai proposé une façon de voir autre chose.
:::

::: tableau Dans quelle bulle ?
Graphe de départ. Gabin partage une information avec ses amis seulement ; Fatou la repartage à ses amis, et ça s'arrête là.

**a)** Qui l'a vue ? Qui ne l'a pas vue ? · **b)** Pourquoi le choix de tes amis change-t-il ce que tu sais ? · **c)** Comment voir autre chose ?
:::

::: question 4 [3 pt]
Dans le graphe **de départ**, Gabin partage une information, visible par ses amis seulement. Fatou la repartage à ses amis, et cela s'arrête là. **a)** Qui l'a vue ? **b)** En quoi le choix de tes amis change-t-il l'information que tu reçois ? **c)** Donne un moyen de voir d'autres points de vue.
:::

::: reponse 4
**a)** Fatou, puis Dina et Enzo ; ni Chloé, ni Ana, ni Bilal. **b)** On voit surtout ce que nos amis publient et aiment, et ils nous ressemblent souvent : on croit que tout le monde pense pareil. **c)** Suivre des comptes variés, lire un média directement sur son site, chercher soi-même une information au lieu d'attendre qu'elle arrive.
:::

## Bilan

::: retenir 3 min
- Un réseau social est un [[graphe]] : des **sommets** (les personnes) et des **arêtes** (les liens).
- La [[distance]] : le plus petit nombre de liens entre deux personnes. Le [[diamètre]] : la plus grande distance du réseau.
- Le [[centre]] : la personne la moins éloignée de toutes les autres ; son écartement est le [[rayon]].
- [[Petit monde]] : peu d'étapes entre deux personnes, même dans un réseau immense (Milgram, 1967).
- Ce que je vois dépend des [[amis que j'ai choisis]].
:::

::: activite 5 min | Quiz de sortie | individuel
Seul : question 5. La fiche se rend à la porte.
:::

::: objectif
**Je vais** refaire seul, sur un tout petit graphe.

**Je commence par** dessiner les quatre ronds en ligne.

**C'est réussi quand** j'ai le diamètre et j'ai écrit pourquoi.
:::

::: question 5 [2 pt]
Quatre amis sont reliés en ligne : Léo – Mia – Nils – Omar. Dessine le graphe. Quel est son diamètre ? Qui est au centre ?
:::

::: reponse 3
Diamètre **3** (de Léo à Omar). Centre : **Mia et Nils** (écartement 2 chacun). Il peut y avoir plusieurs personnes au centre.
:::
