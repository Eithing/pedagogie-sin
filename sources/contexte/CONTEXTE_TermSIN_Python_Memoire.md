---
titre: "Amener la séance : fin des réflexes, puis Écho, le jeu de mémoire (D2, bloc de 3 h)"
niveau: Term STI2D SIN
sequence: T2
court: Jeu de memoire
type: contexte
competences: [CO5.8-SIN2, 2.4.3b, 4.3.5a, 4.3.5b, 4.3.5c]
accroche: "TSTI2D2, vendredi 4 décembre, bloc de 3 h : une heure pour finir le jeu des réflexes, puis 10 minutes au tableau sur les listes et Écho en 2 h. À lire avant : le plan de bataille pour les 3 heures, le démarrage « Écho humain », et de quoi raconter."
---

::: info En une phrase, pour les élèves
« La semaine dernière, votre jeu mesurait un temps. Aujourd'hui, il doit se souvenir d'une suite qui s'allonge à chaque manche : pour ça, il faut un nouvel outil, la liste. Et le record de la classe sera au tableau. »
:::

### Le démarrage au tableau : l'« Écho humain » (10 minutes, au début de la 2e heure)

Pas d'heure de cours cette fois : un démarrage court, **debout, sans écran**, qui donne le seul outil nouveau du TP, la liste.

1. **Le jeu (3 min).** Quatre volontaires reçoivent chacun une couleur (vert 0, rouge 1, bleu 2, jaune 3) et se mettent devant le tableau. Je montre du doigt une couleur : la classe la répète en chœur. Puis deux, puis trois, puis quatre. À cinq ou six, ça se trompe : rires garantis.
2. **La liste (3 min).** « Comment le programme se souvient-il ? » J'écris au tableau, manche après manche :

   `sequence = []` → `[2]` → `[2, 0]` → `[2, 0, 1]`

   « À chaque manche, on **colle** une couleur **au bout** : c'est `sequence.append(...)`. Les cases sont numérotées à partir de **0** : `sequence[0]` vaut 2. »
3. **La boucle `for` (3 min).** « Pour rejouer la suite, on ne sait pas d'avance combien elle a de couleurs. » J'écris :

   `for couleur in sequence:` / `    allumer(couleur, 600)`

   et je fais « exécuter » la boucle par la classe : à chaque tour, `couleur` prend la valeur suivante, et un volontaire lève son bras.
4. **Le défi (1 min).** « Le jeu est à moitié écrit. Vous avez 1 h 30 pour le finir. Le meilleur score de la classe gagne la finale, à la fin, sur le vidéoprojecteur. »

### Le plan de bataille pour les 3 heures

| Moment | Ce que je fais |
| :--- | :--- |
| **0 h 00 à 0 h 05 : on reprend** | Je rends à chacun sa fiche des réflexes du 27 (notée sur 20). Ceux qui ont perdu leur programme, ou qui ne sont pas allés au bout de la mission 4, chargent `jeu_reflexes_reprise_mission5.py` (missions 2 à 4 faites). |
| **0 h 05 à 0 h 55 : réflexes, missions 5 et 6** | Chaque mission se valide à l'écran. Ceux qui ont fini avant prennent la fiche Écho et commencent seuls la mission 0 (le tableau DR1 suffit). |
| **0 h 55 à 1 h 05 : pause, puis l'Écho humain** | Fiches des réflexes ramassées. Debout, écrans éteints (ci-dessus). |
| **1 h 05 à 1 h 20 : Écho, mission 0, tous ensemble** | Geste par geste, **mains levées** à chaque étape (« Main levée quand vous voyez les quatre LED »). Ceux qui sont déjà plus loin continuent. |
| **1 h 20 à 2 h 50 : missions 1 à 4** | Un binôme par poste, une fiche chacun. Chaque mission **se valide à l'écran** : je coche la fiche et ma liste. La mission 4 est la plus dure : je passe d'abord chez ceux qui n'ont pas commencé, avec la carte indice 3. Dès qu'un binôme a fini la mission 4, il écrit son meilleur score au tableau des records. |
| **2 h 50 à 3 h 00 : la finale** | Les trois meilleurs scores rejouent sur le poste projeté, la classe compte les manches à voix haute. Puis ramassage des fiches **à la porte**. |

**Pour les relancer sans menacer** (ils travaillent quand on passe, mais il faut passer souvent) : toutes les 10 minutes, à chaque poste, la même question : « Tu en es à quelle mission ? Montre-moi. » Les traits au tableau font le reste.

**Pour les rapides** : les deux missions bonus (score et vitesse, puis amélioration personnelle : +1 point chacune, note plafonnée à 20), puis les défis ★ de la fin de la fiche (deux joueurs, binaire, suite à l'envers), non notés mais affichés au tableau des records.

### Anecdotes vraies, à placer au bon moment

| Quand | Anecdote |
| :--- | :--- |
| En ouverture | Ce genre de jeu existe depuis longtemps : le jouet électronique **Simon** est sorti en **1978**, créé par **Ralph Baer** et Howard Morrison. Ralph Baer avait déjà inventé, en 1972, la **première console de jeux vidéo de salon**, la Magnavox Odyssey. |
| Sur la mémoire | Un humain retient en général **7 éléments, à 2 près**, dans sa mémoire immédiate : c'est l'« empan mnésique » mesuré par le psychologue George Miller en 1956. Au-delà, on se trompe : c'est pour ça que le jeu devient dur vers 7 ou 8 couleurs. La carte, elle, retient des milliers de couleurs sans effort. |
| Sur les listes | Dans les jeux, les listes sont partout : l'**inventaire** d'un personnage, la file des ennemis à l'écran, le tableau des meilleurs scores. Dans *Minecraft*, l'inventaire principal du joueur a **36 cases** : une liste de 36. |
| Sur `break` | Le même mot existe dans presque tous les langages (C, Java, JavaScript, Python) : sortir tout de suite d'une boucle, c'est l'un des gestes de base de tout programmeur. |

### Pourquoi c'est utile pour eux

- **Le bac** : les listes et la boucle `for` reviennent dans les sujets ; savoir parcourir une liste de mesures, c'est le quotidien d'un objet technique (moyenne, maximum, historique).
- **Le projet de janvier** : un capteur qui garde ses dix dernières mesures, une alarme qui se souvient de ses déclenchements : ce sont des listes.

### Ce qui bloque souvent, et comment débloquer

| Blocage | Ce que je dis ou je fais |
| :--- | :--- |
| « Pourquoi la case 0 et pas 1 ? » | « Le numéro dit de combien de cases on s'éloigne du début. La première, on ne s'en éloigne pas : 0. » |
| `sequence.append` écrit avant la boucle `while` | La liste ne grandit qu'une fois. « Ça doit arriver à **chaque** manche : donc dans la boucle. » |
| `for couleur in sequence:` puis `allumer(sequence, ...)` | « Dans la boucle, la couleur du tour, c'est `couleur`, pas toute la liste. » |
| Mission 4 : le jeu dit « Bravo » même quand on se trompe | Le `if reponse != couleur:` n'est pas **dans** la boucle `for` (décalage). |
| Mission 4 : le jeu continue après une erreur | `break` oublié, ou `en_jeu = False` oublié. |
| `IndentationError` | 4 espaces sous le `for` et sous le `if`. Sélectionner les lignes et appuyer sur Tab. |
| Pas de son | Le son peut être coupé dans le navigateur ou sur le poste : ce n'est pas noté, les LED suffisent. |

### Si la classe décroche

Écrans éteints 2 minutes. Je projette le jeu d'un binôme qui a fini la mission 4 (avec son accord) et je lance une manche à 6 couleurs : « Qui veut essayer ? » Puis : « Il reste 40 minutes. La finale se joue entre ceux qui ont la mission 4. » On rallume.
