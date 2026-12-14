---
titre: "Écho : programmer un jeu de mémoire sur ESP32"
niveau: Term STI2D SIN
sequence: T2
court: Jeu de memoire
pronote:
  pour: "TSTI2D2 (vendredi 4 décembre, 2 h, après l'heure de fin du jeu des réflexes)"
  titre: "T2 Traiter l'information par programme — TP : Écho, programmer un jeu de mémoire sur ESP32 (listes et boucles for, Wokwi)"
  description: "T2, sur Wokwi en MicroPython, suite du jeu des réflexes : un jeu de mémoire à quatre couleurs (LED, boutons, buzzer), complété mission par mission : listes, append, boucle for, vérification de la réponse ; score, vitesse et amélioration personnelle en bonus. Noté /20."
type: tp
duree: 2 h 00 min
bareme: 20
illustration: img/jeu/echo.svg
accroche: "Quatre couleurs, quatre notes. Le jeu joue une suite, vous la répétez ; à chaque manche, une couleur de plus. Jusqu'où irez-vous ? Pour le savoir, il faut d'abord finir le programme."
competences: [CO5.8-SIN2, 2.4.3b, 4.3.5a, 4.3.5b, 4.3.5c]
grille:
  - competence: "Lire un programme qui utilise des listes"
    bo: 2.4.3b
    questions: [1, 2]
    acquis: "lit juste une case (NOMS[1], leds[2]) et explique, en citant le code, pourquoi le jeu montre toujours le vert"
    maitrise: "tout juste, et relie ce qu'il voit en jouant à la ligne qui le provoque"
  - competence: "Remplir et parcourir une liste"
    bo: 4.3.5a
    questions: [3, 4]
    acquis: "liste vide, append d'une couleur au hasard et boucle for qui montre toute la séquence, validés à l'écran"
    maitrise: "en plus, explique pourquoi une boucle et pas une ligne par couleur (la longueur change à chaque manche)"
  - competence: "Programmer une vérification avec for, if et break"
    bo: CO5.8-SIN2
    questions: [5]
    acquis: "vérification qui marche à l'écran : une erreur déclenche le game over, une suite juste passe à la manche suivante"
    maitrise: "message avec le nom de la bonne couleur, en_jeu = False et break à leur place, sans carte indice"
materiel: [Poste élève avec navigateur, Wokwi en MicroPython sur ESP32 (sans compte), "Fichiers fournis : diagram_jeu_memoire.json et jeu_memoire.py"]
fichiers: [fichiers/jeu_memoire/diagram_jeu_memoire.json, fichiers/jeu_memoire/jeu_memoire.py]
---

::: prof
**Mise en œuvre (TSTI2D2, vendredi 4 décembre, 2 h)** : la **1re heure** du bloc sert à finir le jeu des réflexes (missions 5 et 6). Puis, **2 heures** pour Écho, ramené à 5 missions notées (le 2 décembre, à la demande de l'enseignant : un TP plus léger) : un démarrage de **10 minutes au tableau** sur les listes (l'« Écho humain », voir la fiche contexte), puis le TP. Les binômes qui ont fini les réflexes avant l'heure commencent Écho tout de suite, sans attendre le démarrage au tableau : la mission 0 et le tableau DR1 suffisent. En binôme sur un poste, **une fiche chacun** (notée). Chaque mission se **valide à l'écran** : vous cochez la fiche et votre liste.

**Nouveau par rapport aux réflexes** : la **liste** (une boîte à cases numérotées à partir de 0), `append`, `len`, et la boucle **`for`** (« pour chaque couleur de la liste »). Le reste est connu : variables, `if / elif / else`, `while`, hasard.

**Pour les relancer** : le **tableau des records** au tableau. Dès qu'un binôme a fini la mission 4, il vient écrire son meilleur score (la longueur de la suite réussie). La finale (10 dernières minutes) se joue entre les trois meilleurs scores, sur le poste projeté. **Pour les rapides** : deux **missions bonus** (score et vitesse, puis amélioration personnelle) : **+1 point chacune**, la note ne dépasse pas 20 ; on peut avoir 20 sans elles. Puis les défis ★, non notés, pour le tableau des records.

**Évaluation par compétences** (règle du 3 décembre) : un **niveau par compétence** (0 non acquis, 1 en cours, 2 acquis, 3 maîtrisé), fixé surtout grâce aux **validations à l'écran** pendant la séance. Le tableur `GRILLE_TP_TermSIN_Python_Memoire.xlsx` (dossier prof) calcule la note sur 20 et donne le tableau des compétences par élève. Les bonus (+1 chacun, plafond 20) s'ajoutent à la main sur la note du tableur. Les missions et les fichiers ne changent pas.

**Cartes indices** (à donner à l'oral, sans pénalité) :

1. Mission 2 : « `liste.append(x)` colle `x` au bout de la liste. Et `random.randint(0, 3)` donne un numéro de couleur. »
2. Mission 3 : « `for couleur in sequence:` : la variable `couleur` prend chaque valeur de la liste, l'une après l'autre. Que faut-il faire avec chaque couleur ? »
3. Mission 4 : « Même boucle `for`. Pour chaque couleur attendue, on lit l'appui du joueur. S'il est différent (`!=`), c'est perdu. »

**Pronote** : déposer `diagram_jeu_memoire.json` et `jeu_memoire.py` (noms nouveaux).
:::

## 1. Contextualisation & Système Étudié

::: contexte Le stand de la MDL, deuxième jeu
![](img/jeu/echo.svg){width=70%}

Le jeu des réflexes a eu du succès : la Maison des lycéens veut un **deuxième jeu** pour les portes ouvertes. C'est un jeu de mémoire à quatre couleurs, baptisé **Écho**. Le jeu allume une suite de couleurs, chacune avec sa note ; le joueur la répète sur les boutons. À chaque manche réussie, la suite s'allonge d'une couleur. Une erreur : game over.

Pour retenir la suite, le programme a besoin d'un nouvel outil : la **liste**.
:::

::: problematique
Comment un programme peut-il retenir une suite de couleurs qui s'allonge, la rejouer, puis vérifier celle du joueur ?
:::

:::: doc DR1 | Les listes et les instructions utiles
| Instruction | Ce qu'elle fait |
| :--- | :--- |
| `NOMS = ["VERT", "ROUGE", "BLEU", "JAUNE"]` | une **liste** de 4 cases, numérotées **0, 1, 2, 3** |
| `NOMS[2]` | la case numéro 2 : `"BLEU"` (on compte à partir de 0) |
| `len(NOMS)` | le nombre de cases : 4 |
| `sequence = []` | une liste **vide** |
| `sequence.append(3)` | ajoute 3 **au bout** de la liste |
| `for couleur in sequence:` | répète les lignes décalées **pour chaque** valeur de la liste, rangée dans `couleur` |
| `break` | sort tout de suite de la boucle `for` ou `while` |
| `random.randint(0, 3)` | un entier au hasard entre 0 et 3 (compris) |
| `allumer(i, duree)` | allume la LED `i` et joue sa note pendant `duree` ms (déjà écrite) |
| `lire_appui()` | attend un appui et renvoie le numéro du bouton, de 0 à 3 (déjà écrite) |
| `perdu()` | fait clignoter les LED : game over (déjà écrite) |

::: rappel Le mémo des réflexes
`if … :` / `elif … :` / `else :` avec les **deux-points** et **4 espaces** ; `=` range, `==` compare, `!=` veut dire « différent de » ; `while condition :` répète tant que la condition est vraie.
:::
::::

## 2. Activité / Travail Demandé

### Mission 0 — Lancer le jeu (10 min)

::: info Démarrer, tous ensemble
1. Barre d'adresse : `wokwi.com/projects/new/micropython-esp32`. Pas de compte.
2. Ouvrez `diagram_jeu_memoire.json` avec le Bloc-notes : **Ctrl + A**, **Ctrl + C**. Dans Wokwi, onglet `diagram.json` : **Ctrl + A**, **Ctrl + V**.
3. Même chose avec `jeu_memoire.py`, dans l'onglet `main.py`.
4. **▶** lance, **■** arrête. On modifie le code **à l'arrêt**. Pour appuyer sur un bouton, on **clique** dessus. Le son se coupe avec l'icône du haut-parleur.
:::

::: question 1 [2 pt]
Jouez une partie. **a)** Quelle couleur le jeu montre-t-il à chaque manche ? **b)** Que se passe-t-il si vous appuyez sur un mauvais bouton ? **c)** Combien de manches dure la partie ?

☐ Validé par le professeur sur l'écran : une partie jouée.
:::

::: reponse 3
a) Toujours le vert, une seule couleur (la case 0 de `[0, 1, 2]`) ; b) rien : le jeu ne vérifie pas, il affiche juste le bouton appuyé ; c) 3 manches, puis game over quoi qu'on fasse.
:::

### Mission 1 — Lire le code (10 min)

::: question 2 [3 pt]
Répondez en citant les lignes du programme.

**a)** Que vaut `NOMS[1]` ? et `NOTES[3]` ?

**b)** Sur quelle broche est branchée `leds[2]` ? Quelle est sa couleur ?

**c)** Au départ, `sequence = [0, 1, 2]`. Que vaut `len(sequence)` ? Que vaut `sequence[0]`, et pourquoi le jeu montre-t-il toujours la même couleur ?
:::

::: reponse 4
a) `"ROUGE"` ; 523 (Hz). b) Broche 21, la LED bleue : `leds[2]` est la 3e case de la liste `leds`, et le bleu est le numéro 2 dans `NOMS`. c) 3 ; `sequence[0]` vaut 0 ; le programme fait seulement `allumer(sequence[0], VITESSE)` : il ne montre que la première case, le vert. Q1 et Q2 ensemble : **en cours**, la partie jouée et une ou deux cases lues ; **acquis**, les cases justes et le « toujours vert » expliqué par `sequence[0]` ; **maîtrisé**, tout juste, en reliant chaque observation de Q1 à sa ligne.
:::

### Mission 2 — La séquence grandit (20 min)

::: question 3 [4 pt]
**a)** Remplacez `sequence = [0, 1, 2]` par une liste **vide**. **b)** À la place de `# TODO mission 2`, ajoutez au bout de la liste une couleur tirée au hasard, puis affichez la liste avec `print(sequence)`. **c)** Lancez : recopiez la liste affichée aux manches 1, 2 et 3.

☐ Validé par le professeur sur l'écran : la liste s'allonge d'une couleur à chaque manche.
:::

::: reponse 4
```python
sequence = []
...
    sequence.append(random.randint(0, 3))
    print(sequence)
```
c) Trois listes de 1, 2 puis 3 couleurs, chacune commençant comme la précédente, par exemple `[2]`, `[2, 0]`, `[2, 0, 3]`.
:::

### Mission 3 — Montrer toute la séquence (25 min)

::: question 4 [5 pt]
Pour l'instant, le jeu ne montre que `sequence[0]`. Remplacez la ligne `allumer(sequence[0], VITESSE)` par une **boucle `for`** qui allume **chaque** couleur de la séquence, dans l'ordre. **Recopiez** vos lignes, puis **expliquez** pourquoi on ne peut pas écrire une ligne `allumer` par couleur.

☐ Validé par le professeur sur l'écran : à la manche 3, trois couleurs s'allument l'une après l'autre.
:::

::: reponse 4
```python
    for couleur in sequence:
        allumer(couleur, VITESSE)
```
On ne sait pas à l'avance combien de couleurs aura la séquence : elle grandit à chaque manche ; la boucle s'adapte toute seule à la longueur de la liste. Q3 et Q4 ensemble : **en cours**, la liste se remplit mais la boucle n'est pas validée (ou l'inverse) ; **acquis**, les deux validées à l'écran ; **maîtrisé**, en plus, l'explication de la boucle.
:::

### Mission 4 — Vérifier le joueur (35 min)

::: question 5 [6 pt]
Remplacez les lignes de `# TODO mission 4` (la lecture d'un seul appui, et les deux lignes `if manche > 3` à supprimer). Pour **chaque** couleur de la séquence : on lit l'appui du joueur ; s'il est **différent** de la couleur attendue, on affiche `Rate ! Il fallait` et le nom de la bonne couleur, on appelle `perdu()`, on met `en_jeu = False` et on sort de la boucle avec `break`. **Recopiez** vos lignes.

☐ Validé par le professeur sur l'écran : une erreur déclenche le game over ; une suite juste passe à la manche suivante.
:::

::: reponse 8
```python
    for couleur in sequence:
        reponse = lire_appui()
        if reponse != couleur:
            print("Rate ! Il fallait", NOMS[couleur])
            perdu()
            en_jeu = False
            break
```
Accepter un drapeau ou un `while` équivalent s'il fonctionne. **En cours** : la boucle lit les appuis mais l'erreur n'arrête pas le jeu (ou une suite juste est refusée). **Acquis** : validé à l'écran. **Maîtrisé** : validé, message avec `NOMS[couleur]`, `en_jeu = False` et `break` à leur place, sans carte indice.
:::

### ★ Missions bonus : seulement si la mission 4 est validée

::: info Le bonus
Chaque mission bonus validée à l'écran rapporte **+1 point**. La fiche est sur 20 **sans** elles, et la note ne dépasse pas 20.
:::

**★ Bonus 1 — Score et vitesse.** **a)** Après `=== GAME OVER ===`, affichez le **score** : le nombre de couleurs de la plus longue suite réussie (pensez à `len`). Puis un commentaire : 8 et plus, `Memoire d'elephant !` ; 4 et plus, `Pas mal !` ; sinon `Poisson rouge...`. **b)** Le jeu doit **accélérer** : à chaque manche réussie, la durée d'allumage diminue de 50 ms, sans descendre sous 200 ms. Recopiez vos lignes.

☐ Validé par le professeur sur l'écran.

::: zone 7
:::

**★ Bonus 2 — Votre amélioration.** Améliorez le jeu à votre idée, par exemple : un **meilleur score** gardé sur plusieurs parties ; un **mode difficile** (choisi au départ avec un bouton) où la suite est entièrement nouvelle à chaque manche ; une **mélodie de victoire** tous les 5 niveaux ; un **chronomètre** : perdu si le joueur met plus de 3 secondes à appuyer. **Décrivez** votre amélioration en une phrase et **recopiez** les lignes ajoutées.

☐ Validé par le professeur sur l'écran.

::: zone 5
:::

::: prof Corrigé des bonus
**Bonus 1** (+1 si les deux parties marchent à l'écran, +0,5 pour une seule) :

```python
score = len(sequence) - 1
print("Score :", score)
if score >= 8:
    print("Memoire d'elephant !")
elif score >= 4:
    print("Pas mal !")
else:
    print("Poisson rouge...")
```
Score avec `len(sequence) - 1` : la dernière couleur n'a pas été réussie. b) Une variable `vitesse = VITESSE` avant la boucle, `allumer(couleur, vitesse)`, et après une manche réussie `vitesse = max(200, vitesse - 50)` ou un `if vitesse > 200:`.

**Bonus 2** (+1) : une idée décrite clairement et qui fonctionne à l'écran.
:::

::: info ★ Défis pour ceux qui ont tout fini (non notés, mais au tableau des records)
1. **Mode deux joueurs** : chaque joueur ajoute lui-même la couleur suivante au lieu du hasard.
2. **Le numéro de manche en binaire** sur les quatre LED, entre deux manches.
3. **Écho inversé** : le joueur doit répéter la suite **à l'envers** (indice : `sequence[::-1]` donne la liste retournée).
:::

::: prof Programme complet (solution)
Testé le 29 novembre : dans Wokwi (circuit fourni, MicroPython 1.28), une manche réelle jouée en cliquant (« Bravo ! ») ; puis la partie complète avec Python 3 et un faux module `machine` (manches 1 à 5 réussies, erreur à la manche 6 : « Rate ! Il fallait ROUGE », score 5, « Pas mal ! »). La partie avant `print("=== ECHO ===")` est celle du programme de départ, inchangée.

```python
print("=== ECHO ===")
sequence = []                   # mission 2 : la liste vide
manche = 1
en_jeu = True
vitesse = VITESSE               # mission 5 : la vitesse qui augmente

while en_jeu:
    print("Manche", manche)
    sequence.append(random.randint(0, 3))       # mission 2
    print(sequence)                             # mission 2 : pour verifier

    for couleur in sequence:                    # mission 3
        allumer(couleur, vitesse)

    for couleur in sequence:                    # mission 4
        reponse = lire_appui()
        if reponse != couleur:
            print("Rate ! Il fallait", NOMS[couleur])
            perdu()
            en_jeu = False
            break

    if en_jeu:
        print("Bravo !")
        manche = manche + 1
        vitesse = max(200, vitesse - 50)        # mission 5
        time.sleep_ms(800)

score = len(sequence) - 1                       # mission 5
print("=== GAME OVER ===")
print("Score :", score)
if score >= 8:
    print("Memoire d'elephant !")
elif score >= 4:
    print("Pas mal !")
else:
    print("Poisson rouge...")
```
:::

## 3. Bilan & Synthèse des Acquis

::: retenir
- Une **liste** range plusieurs valeurs dans une seule variable ; les cases sont numérotées à partir de [[0]].
- `liste.append(x)` ajoute `x` [[au bout]] de la liste ; `len(liste)` donne le [[nombre de cases]].
- `for x in liste:` répète les lignes décalées [[pour chaque]] valeur de la liste, quelle que soit sa longueur.
- `break` [[sort]] de la boucle tout de suite.
- Un programme qui doit **se souvenir** d'une suite d'événements (mesures, appuis, messages) utilise une liste.
:::

## 4. Barème & Grille d'Évaluation

<!-- grille -->

| Mission | Questions | Compétence |
| :--- | :--- | :--- |
| 0 et 1. Lancer le jeu, lire le code | Q1, Q2 | Lire un programme qui utilise des listes |
| 2 et 3. La séquence grandit, la montrer | Q3, Q4 | Remplir et parcourir une liste |
| 4. Vérifier le joueur | Q5 | Programmer une vérification avec for, if et break |
| ★ Bonus 1 et 2 | | +1 chacun, ajoutés à la note, plafond 20 |
