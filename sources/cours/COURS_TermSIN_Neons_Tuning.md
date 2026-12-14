---
titre: "Les néons de la voiture : quatre effets, un bouton, une sirène"
niveau: Term STI2D SIN
sequence: T2
court: Neons de la voiture
pronote:
  pour: "TSTI2D3 (mardi 15 décembre)"
  titre: "T2 Traiter l'information par programme — TP guidé : structures conditionnelles, compteur et sorties d'un microcontrôleur (MicroPython, simulation Wokwi)"
  description: "T2, séance de fin de séquence, TP guidé en binôme sur simulateur : programmation d'un ESP32 en MicroPython (sorties TOR, entrée bouton, sortie PWM sur buzzer), structure if / elif / else, compteur d'événements, tirage aléatoire. Non noté."
  modalites: "TP guidé en binôme sur poste informatique, simulateur Wokwi (ESP32, MicroPython), montage fourni. Chaque mission suit la démarche : écrire le code, l'exécuter, observer, expliquer, puis modifier un paramètre et prévoir l'effet. Le professeur passe dans les rangs et fait expliquer le fonctionnement à l'oral."
  objectifs:
    - "Modifier un paramètre d'un programme et relier la valeur à l'effet observé (temporisation en millisecondes, fréquence)"
    - "Utiliser une structure if / elif / else pour sélectionner un seul traitement parmi plusieurs"
    - "Programmer un compteur d'événements sur une entrée logique (bouton en PULL_UP) avec remise à zéro"
    - "Utiliser une fonction de tirage aléatoire et une sortie PWM (fréquence, durée)"
    - "Mettre au point un programme : lire et corriger les erreurs de syntaxe et d'indentation"
    - "Pour les élèves les plus avancés : découvrir la programmation orientée objet (classe, objet, attributs, méthodes) en Python, puis la même classe en Lua"
  deroule:
    - "Introduction (3 min) : présentation de l'objectif de la séance et démonstration du programme final au vidéoprojecteur"
    - "Prise en main du simulateur (3 min) : chargement du schéma de câblage et du programme de départ, exécution, arrêt"
    - "Activité 1, sorties logiques et temporisation (8 min, binôme) : modifier la constante de temporisation, mesurer l'effet, notion de persistance rétinienne"
    - "Apport au tableau, structure if / elif (3 min), puis activité 2 (9 min, binôme) : ajouter un cas elif qui allume les sorties en séquence ; un seul cas exécuté par tour de boucle"
    - "Apport au tableau, entrée logique et compteur (4 min), puis activité 3 (12 min, binôme) : compter les appuis sur un bouton (mode = mode + 1, retour à 1), tirage aléatoire random.randint et chaîne if / elif / else"
    - "Apport au tableau, signal PWM et fréquence (2 min), puis activité 4 (8 min, binôme) : générer deux sons de fréquences différentes synchronisés avec deux sorties"
    - "Bilan (2 min) : trace écrite projetée (if / elif, compteur, aléatoire, fréquence)"
    - "Approfondissement facultatif pour les élèves en avance : programmation orientée objet en Python, transposition en Lua"
type: cours
duree: 55 min
illustration: img/neons/neons-voiture.svg
accroche: "Quatre LED sous une voiture, un bouton sur le tableau de bord : à chaque appui, l'effet lumineux change. Le dernier, c'est la sirène."
competences: [CO5.8-SIN2, 2.4.3b, 4.3.5a, 4.3.5c]
objectifs:
  - Modifier un programme existant et voir tout de suite l'effet (vitesse, ordre des LED)
  - Comprendre comment elif choisit un seul cas parmi plusieurs
  - Comprendre comment un compteur retient les appuis sur un bouton
  - "Volontaires : découvrir une classe et des objets (POO), en Python puis en Lua"
prerequis:
  - "T2 : variables, if / elif / else, Wokwi (« le lampadaire pas à pas »)"
fichiers: [fichiers/neons/diagram_neons.json, fichiers/neons/neons.py]
preparation:
  - "Imprimer la fiche (1 par élève) ; déposer `diagram_neons.json` et `neons.py` sur l'ENT ou dans le dossier partagé (noms nouveaux)"
  - "Vérifier sur un poste du labo que Wokwi s'ouvre (`wokwi.com/projects/new/micropython-esp32`) et que le programme de départ fait clignoter les quatre LED"
  - "Ouvrir les diapos (F : plein écran, T : minuteur) et Wokwi sur le poste du professeur, circuit et **solution** chargés (pour la démonstration du début)"
  - "En binôme sur un poste ; une fiche chacun, rien à rendre"
  - "Pour le bonus Lua : vérifier que `www.lua.org/demo.html` (interpréteur Lua en ligne, sans compte) s'ouvre au labo"
---

::: prof
**Pourquoi cette séance.** Le 14 décembre, l'enseignant a décidé que les D3 **finissent T2** le mardi 15, avant les vacances, avec quelque chose de **simple et ludique** ; le web ne commence qu'en janvier. Deux thèmes écartés : une guirlande de sapin (« trop enfant, ils ont 17 ans »), puis un vocabulaire trop familier (« caisse ») : on reste à l'école. La séance réutilise ce qu'ils ont vu avec le lampadaire (sorties, `if / elif / else`, boucle `while`) et remet en jeu le **`elif`** qui leur a posé problème au crépuscule.

**Un TP guidé, sans questions.** Rien n'est noté, donc rien n'est à écrire : la fiche donne le code mission par mission, l'élève le tape, le lance, regarde ce qui se passe, puis lit le « Ce qui se passe » qui explique. Les « Et si… ? » sont des essais à faire sur l'écran, pas des questions à rédiger. Le travail de l'enseignant : passer dans les rangs, faire expliquer à l'oral (« pourquoi la jaune s'allume ici ? »), débloquer. Le circuit est fourni : personne ne câble. Le volume du buzzer est bas, mais prévoir que le labo va faire « pin-pon ».

**Pour les 2 ou 3 qui codent déjà en Lua (Garry's Mod, nanos world) : la POO.** Le bonus « ★ La voiture devient un objet » (fin de fiche) est **hors cadre**, pour ceux qui ont fini et qui en ont envie. Il part de Python (sur Wokwi), puis montre **la même classe en Lua**, et fait le lien avec les objets de leurs jeux. Pour aller plus loin : le parcours `AUTO_TermSIN_POO_NanosWorld`.

**Programmes relus, pas lancés** (ni Wokwi, ni Lua : pas d'interpréteur sur ce poste) : à tester une fois sur le poste du professeur, en particulier la sirène (mode 4). Le circuit reprend celui d'Écho (D2), avec un seul bouton.
:::

## Les néons

::: slide 3 min | Des néons sous la voiture
![](img/neons/neons-voiture.svg){width=92%}
:::

::: dire
**L'accroche (2 min)** : « Dernière séance avant les vacances. Dans les jeux de course, on peut poser des néons sous la voiture. Aujourd'hui, c'est vous qui les programmez : quatre LED, un bouton, un buzzer. Chaque appui change l'effet : tout clignote, ça défile, stroboscope… et le mode 4, la sirène. » Faire tourner **la solution** sur le poste professeur, appuyer trois fois, finir sur la sirène. « À la fin de l'heure, c'est la vôtre qui tourne. »

**Le cadre (1 min)** : « En binôme. Rien n'est noté, rien à rendre, rien à écrire. La fiche vous guide : vous tapez, vous lancez, vous regardez, et vous lisez ce qui se passe. Quand une mission marche, appelez-moi : je viens voir, et vous m'expliquez. »
:::

::: slide 3 min | Wokwi en quatre gestes | fiche
1. **Barre d'adresse** : `wokwi.com/projects/new/micropython-esp32`. Pas de compte.
2. `diagram_neons.json` (Bloc-notes, **Ctrl + A**, **Ctrl + C**) dans l'onglet `diagram.json` (**Ctrl + A**, **Ctrl + V**).
3. Même chose : `neons.py` dans l'onglet `main.py`.
4. **▶** lance, **■** arrête. On modifie **à l'arrêt**. Pour appuyer sur le bouton : **cliquer et garder** une demi-seconde.
:::

::: dire
Faire les quatre gestes **en même temps qu'eux**, au vidéoprojecteur. Mains levées quand les quatre LED clignotent. Aller d'abord aux postes où rien ne clignote.
:::

::: activite 8 min | Mission 1 : allumer et régler | binome
**Essaie.** Lance le programme : les quatre LED clignotent ensemble. Arrête-le (■), cherche la ligne `VITESSE = 300`, remplace 300 par **50**, relance. Puis essaie **800**.

**Ce qui se passe.** `VITESSE` est une durée en **millisecondes** (300 ms = 0,3 s). Le mode 1 allume tout, attend `VITESSE` ms, éteint tout, attend encore `VITESSE` ms, et recommence. Avec 250, un clignotement dure 250 + 250 = 500 ms : deux par seconde. Plus le nombre est petit, plus ça clignote vite.

**Et si… ?** Tu mets `VITESSE = 10` : est-ce que tu vois encore clignoter ? (Ton œil ne suit plus : les LED ont l'air allumées en continu, un peu moins fort.)
:::

::: tableau Mission 1 : à vous
| | |
| :--- | :--- |
| 1 | Chargez, lancez : les quatre LED clignotent. |
| 2 | Changez `VITESSE` : 50, puis 800. |
| 3 | Gardez le réglage qui vous plaît. |
:::

::: dire
Ce qu'on doit voir : la fréquence de clignotement change avec `VITESSE`. En passant, faire dire à un binôme : « 300, c'est en quoi ? » (millisecondes).
:::

## Ajouter des effets avec elif

::: slide 3 min | Mode 2 : le défilement, une LED après l'autre | fiche
```python
    if mode == 1:
        ...                      # tout clignote
    elif mode == 2:              # mode 2, seulement si mode vaut 2
        flash(led_verte)         # la verte s'allume, puis s'eteint
        flash(led_rouge)         # puis la rouge...
```

- `flash(led)` allume **une** LED pendant `VITESSE` ms, puis l'éteint : la fonction est déjà écrite.
- Pour tester le mode 2 tout de suite : en haut du programme, `mode = 2`.
:::

::: dire
**Au tableau (2 min)** : « Un `elif`, vous connaissez : c'est le crépuscule du lampadaire. Ici, chaque effet est un cas. Le programme lit `mode` et fait **un seul** des cas. » Écrire les quatre lignes `flash` dans l'ordre vert, rouge, bleu, jaune, et demander : « Et pour un aller-retour, comme un scanner ? » (ajouter bleu, rouge à la fin).
:::

::: activite 9 min | Mission 2 : le défilement | binome
**Tape.** À la place de `# TODO mission 2`, au même niveau que `if mode == 1:` :

```python
    elif mode == 2:
        flash(led_verte)
        flash(led_rouge)
        flash(led_bleue)
        flash(led_jaune)
```

**Essaie.** Plus haut, remplace `mode = 1` par `mode = 2`, puis lance : les LED s'allument l'une après l'autre.

**Ce qui se passe.** À chaque tour de la boucle `while`, le programme regarde `mode`. S'il vaut 1, il fait le bloc du `if` ; sinon, s'il vaut 2, celui du `elif`. **Jamais les deux** : un seul cas par tour. Les lignes décalées sous `elif` sont « dans » le cas 2.

**Et si… ?** Ajoute `flash(led_bleue)` et `flash(led_rouge)` à la fin : la lumière fait l'aller-retour, comme un scanner. Change l'ordre des lignes pour inventer ton propre motif. Quand c'est fini, remets `mode = 1`.
:::

::: tableau Si ça ne marche pas | fiche
| Ce que je vois | Ce que je fais |
| :--- | :--- |
| `SyntaxError` | Les deux-points à la fin de `elif mode == 2:` ; `==` et pas `=`. |
| `IndentationError` | `elif` est au **même** niveau que `if` ; les `flash` sont décalés de 4 espaces en plus. |
| Rien ne change | `mode = 2` en haut du programme ? Programme relancé (■ puis ▶) ? |
| Une LED ne s'allume jamais | Son nom : `led_verte`, `led_rouge`, `led_bleue`, `led_jaune`. |
:::

::: dire
Ce qu'on doit voir : les quatre LED à la suite, puis l'aller-retour. Erreur la plus probable : `elif` mal aligné (`IndentationError`). Faire expliquer à l'oral : « si `mode` vaut 2, est-ce que le mode 1 s'exécute aussi ? » (non).
:::

## Le bouton MODE

::: slide 4 min | Le bouton MODE : compter les appuis | fiche
```python
    if bouton.value() == 0:      # 0 = le bouton est appuye
        mode = mode + 1          # effet suivant
        if mode > 4:             # apres le 4...
            mode = 1             # ...on revient au 1
        print("Mode", mode)
        toutes(0)
        time.sleep_ms(300)       # le temps de lacher le bouton
```

**Mode 3, stroboscope au hasard** : `n = random.randint(1, 4)` tire un nombre entre 1 et 4. Puis une chaîne `if / elif / else` choisit la LED : 1 la verte, 2 la rouge, 3 la bleue, sinon la jaune.
:::

::: dire
**Au tableau (3 min)** : « Le bouton vaut 1 au repos et 0 quand on appuie : c'est le montage `PULL_UP`, comme dans le jeu des réflexes. » Montrer `mode = mode + 1` : « on lit le mode, on ajoute 1, on range. Et si on arrive à 5 ? » (retour à 1). Pour le hasard : « Tirer au sort, c'est `random.randint(1, 4)`. Ensuite, quatre cas : vous savez faire. Mettez `VITESSE` à 60 pour un vrai stroboscope. » Prévenir : « Le mode 4 n'est pas encore écrit : arrivé au 4, tout s'éteint, c'est normal. »
:::

::: activite 12 min | Mission 3 : le bouton et le stroboscope | binome
**Tape le bouton.** À la place du premier `# TODO mission 3`, recopie le bloc du bouton (il est sur la diapo et juste au-dessus). Lance, puis appuie sur MODE en gardant le clic une demi-seconde : la console affiche `Mode 2`, puis `Mode 3`…

**Ce qui se passe.** `mode` est un **compteur** : à chaque appui, on lit sa valeur, on ajoute 1, on la range. Le petit `if mode > 4` le ramène à 1 après le dernier effet. Le `sleep_ms(300)` laisse le temps de lâcher le bouton, sinon un seul appui compterait plusieurs fois.

**Tape le stroboscope.** À la place du deuxième `# TODO mission 3`, commence ainsi et ajoute toi-même les deux cas qui manquent (la bleue pour 3, la jaune sinon) :

```python
    elif mode == 3:
        n = random.randint(1, 4)
        if n == 1:
            flash(led_verte)
        elif n == 2:
            flash(led_rouge)
```

**Ce qui se passe.** À chaque tour, le programme tire un nombre de 1 à 4, et la chaîne `if / elif / else` allume la LED correspondante. Pour le dernier cas, `else:` suffit : si `n` ne vaut ni 1, ni 2, ni 3, il vaut forcément 4.

**Et si… ?** Mets `VITESSE = 60` : c'est un vrai stroboscope. Et si tu tires `random.randint(1, 8)` avec les mêmes quatre cas, que devient la LED jaune ? (Elle sort beaucoup plus souvent : 5 nombres sur 8 tombent dans le `else`.)
:::

::: tableau Mission 3 : à vous
| | |
| :--- | :--- |
| 1 | Le bloc du bouton, **en haut** de la boucle `while`. |
| 2 | Le mode 3 : tirage au sort, puis quatre cas. |
| 3 | Testez : un appui = un effet de plus. |
:::

::: dire
Ce qu'on doit voir : chaque appui change l'effet, la console affiche le numéro, le mode 3 allume les LED au hasard. Si le bouton « ne répond pas » : garder le clic une demi-seconde, car le programme ne lit le bouton qu'une fois par tour de boucle. Faire expliquer à l'oral pourquoi `else` suffit.
:::

## La sirène

::: slide 2 min | Mode 4 : la sirène, rouge et bleu | fiche
- Un son, c'est une **fréquence** : plus elle est grande, plus c'est aigu. `note(440, 300)` joue un son à 440 Hz pendant 300 ms.
- La sirène : **rouge** allumée + son grave, puis **bleue** allumée + son aigu. Et on recommence (la boucle `while` s'en charge).

| Son | grave | aigu |
| :--- | :---: | :---: |
| Fréquence (Hz) | 440 | 587 |
:::

::: dire
« Pin… pon. Deux sons, deux couleurs. » Faire tourner la sirène de la solution 3 secondes, pas plus. Pour les rapides : « Changez les fréquences, la durée, ajoutez un troisième son : faites **votre** sirène, ou un klaxon. »
:::

::: activite 8 min | Mission 4 : la sirène | binome
**Tape.** À la place de `# TODO mission 4`, la moitié rouge est donnée ; écris la moitié bleue sur le même modèle, avec le son aigu (587 Hz) :

```python
    elif mode == 4:
        led_rouge.value(1)
        note(440, 300)
        led_rouge.value(0)
```

**Ce qui se passe.** `note()` règle la fréquence du buzzer, le fait sonner pendant la durée demandée, puis le coupe. Pendant ce temps, la LED reste allumée : c'est pour ça qu'on l'allume avant la note et qu'on l'éteint après. La boucle `while` répète le tout : pin, pon, pin, pon…

**Et si… ?** Rapproche les deux fréquences (440 et 466) : la sirène devient plus inquiétante. Raccourcis les durées à 100 ms : elle s'affole. Ou invente un klaxon à trois notes.
:::

::: tableau Mission 4 : à vous
| | |
| :--- | :--- |
| 1 | La moitié rouge est donnée : écrivez la moitié bleue (587 Hz). |
| 2 | Testez : pin, pon, pin, pon… |
| 3 | Inventez votre sirène, ou un klaxon. |
:::

::: dire
Ce qu'on doit voir : rouge et grave, puis bleu et aigu, en boucle. Toute sirène qui alterne deux couleurs et deux sons est réussie.
:::

::: prof Programme complet (solution)
```python
from machine import Pin, PWM
import time
import random

led_verte = Pin(23, Pin.OUT)
led_rouge = Pin(22, Pin.OUT)
led_bleue = Pin(21, Pin.OUT)
led_jaune = Pin(19, Pin.OUT)
bouton = Pin(13, Pin.IN, Pin.PULL_UP)
buzzer = PWM(Pin(5), freq=440, duty=0)

VITESSE = 300

def toutes(etat):
    led_verte.value(etat)
    led_rouge.value(etat)
    led_bleue.value(etat)
    led_jaune.value(etat)

def flash(led):
    led.value(1)
    time.sleep_ms(VITESSE)
    led.value(0)

def note(frequence, duree):
    buzzer.freq(frequence)
    buzzer.duty(512)
    time.sleep_ms(duree)
    buzzer.duty(0)
    time.sleep_ms(40)

mode = 1
print("Neons allumes, mode", mode)

while True:
    if bouton.value() == 0:
        mode = mode + 1
        if mode > 4:
            mode = 1
        print("Mode", mode)
        toutes(0)
        time.sleep_ms(300)

    if mode == 1:
        toutes(1)
        time.sleep_ms(VITESSE)
        toutes(0)
        time.sleep_ms(VITESSE)
    elif mode == 2:
        flash(led_verte)
        flash(led_rouge)
        flash(led_bleue)
        flash(led_jaune)
    elif mode == 3:
        n = random.randint(1, 4)
        if n == 1:
            flash(led_verte)
        elif n == 2:
            flash(led_rouge)
        elif n == 3:
            flash(led_bleue)
        else:
            flash(led_jaune)
    elif mode == 4:
        led_rouge.value(1)
        note(440, 300)
        led_rouge.value(0)
        led_bleue.value(1)
        note(587, 300)
        led_bleue.value(0)
```
:::

## Bilan

::: retenir 2 min | projeter
- Chaque effet est un cas : `if`, puis des [[elif]] ; le programme n'en fait [[qu'un seul]] à chaque tour.
- Un [[compteur]] (`mode = mode + 1`) retient le nombre d'appuis ; un test le ramène à 1 après le dernier effet.
- `random.randint(1, 4)` tire un [[nombre au hasard]] ; un son, c'est une [[fréquence]] et une durée.
:::

::: dire
Faire tourner deux ou trois montages au vidéoprojecteur. « C'était la fin de la programmation du microcontrôleur. En janvier, on passe au web. Bonnes vacances. »
:::

::: slide 1 min | ★ Vous codez déjà en Lua ? La voiture devient un objet
Fini la mission 4 ? À la fin de la fiche : la **programmation orientée objet**, en Python puis **en Lua**, le langage de Garry's Mod et de nanos world.
:::

::: dire
Cette diapo ne sert qu'aux deux ou trois qui ont fini, en particulier ceux qui font du Lua. Aller les voir au poste, 3 minutes, avec le tableau du vocabulaire : « Jusqu'ici, la LED, c'était une variable, et `flash`, une fonction à part. Un **objet** range les deux ensemble : ce qu'il **a** (son nom, sa vitesse) et ce qu'il **sait faire** (accélérer, flasher). La **classe**, c'est le plan. Dans Garry's Mod, `ply:Health()` : `ply` est un objet, `Health` une de ses méthodes. » Pour la suite, leur donner le parcours `AUTO_TermSIN_POO_NanosWorld`.
:::

::: tableau ★ Bonus : la voiture devient un objet (pour les curieux) | papier
Une **classe** est un **plan de fabrication**. Avec le plan `Voiture`, on fabrique des **objets** : deux voitures, dix voitures… Chacune a **ses propres** données et sait faire ce que le plan prévoit.

| Mot | Ce que c'est | Dans le programme |
| :--- | :--- | :--- |
| classe | le plan de fabrication | `class Voiture:` |
| objet | une voiture fabriquée avec le plan | `rouge = Voiture("La rouge", Pin(22, Pin.OUT))` |
| attribut | ce que l'objet **a** | `self.nom`, `self.vitesse` |
| méthode | ce que l'objet **sait faire** | `def accelerer(self, combien):` |
| `self` | « moi-même » : l'objet qui agit | `self.vitesse = self.vitesse + combien` |

**En Python.** Nouveau projet Wokwi, même circuit, tape ce programme et lance-le :

```python
from machine import Pin
import time

class Voiture:
    def __init__(self, nom, neon):              # fabrique une voiture
        self.nom = nom                          # SON nom
        self.neon = neon                        # SON neon (une LED)
        self.vitesse = 0                        # SA vitesse

    def accelerer(self, combien):               # ce qu'elle sait faire
        self.vitesse = self.vitesse + combien
        print(self.nom, "roule a", self.vitesse, "km/h")

    def flash_neon(self, duree):
        self.neon.value(1)
        time.sleep_ms(duree)
        self.neon.value(0)

rouge = Voiture("La rouge", Pin(22, Pin.OUT))   # un objet
bleue = Voiture("La bleue", Pin(21, Pin.OUT))   # un autre, meme plan

rouge.accelerer(50)
bleue.accelerer(30)
while True:
    rouge.flash_neon(200)
    bleue.flash_neon(200)
```

**Ce qui se passe.** `rouge.accelerer(50)` veut dire : « voiture rouge, accélère de 50 ». Chaque objet a **sa** vitesse (`self.vitesse`) : quand la rouge accélère, la bleue ne bouge pas. Et le code d'`accelerer` n'est écrit qu'**une fois**, dans la classe.

**Essaie.** Ajoute une méthode `freiner(self, combien)` qui fait baisser la vitesse sans jamais descendre sous 0, puis fabrique une troisième voiture avec la LED verte (broche 23).

**La même chose en Lua.** En Lua, une classe se fabrique avec une **table** et une **métatable**. Colle ce code sur `www.lua.org/demo.html` (sans compte) et compare avec Python, ligne à ligne :

```lua
Voiture = {}
Voiture.__index = Voiture

function Voiture.new(nom)               -- fabrique une voiture
  local self = setmetatable({}, Voiture)
  self.nom = nom
  self.vitesse = 0
  return self
end

function Voiture:accelerer(combien)     -- ce qu'elle sait faire
  self.vitesse = self.vitesse + combien
  print(self.nom .. " roule a " .. self.vitesse .. " km/h")
end

local rouge = Voiture.new("La rouge")
local bleue = Voiture.new("La bleue")
rouge:accelerer(50)
bleue:accelerer(30)
```

**Ce qui se passe.** En Python, on appelle une méthode avec un point : `rouge.accelerer(50)`. En Lua, avec deux-points : `rouge:accelerer(50)`, qui passe l'objet lui-même comme `self` sans avoir à l'écrire. `Voiture.new` joue le rôle de `__init__`. Dans Garry's Mod, `ply:Health()` et `ply:SetHealth(100)`, c'est exactement ça : `ply` est un objet (un joueur), `Health` et `SetHealth` sont ses méthodes.

**Pour aller plus loin** : demande le parcours « la programmation objet en Lua » : tu y programmes un serveur de jeu avec des joueurs et des races (orc, elfe, nain…), puis, si tu veux, tu le fais tourner dans nanos world.
:::

::: prof Le bonus « la voiture devient un objet » : ce qu'on attend
Méthode `freiner` en Python :

```python
    def freiner(self, combien):
        self.vitesse = self.vitesse - combien
        if self.vitesse < 0:
            self.vitesse = 0
        print(self.nom, "roule a", self.vitesse, "km/h")
```

Troisième objet : `verte = Voiture("La verte", Pin(23, Pin.OUT))`, puis `verte.flash_neon(200)` dans la boucle. À faire dire à l'oral : pourquoi la vitesse de la rouge ne change pas celle de la bleue (chaque objet a son propre `self.vitesse`). La suite : `AUTO_TermSIN_POO_NanosWorld` (exemple Voiture, puis un serveur de jeu en trois classes, porté dans nanos world en travail maison). Code Python et Lua relu, **pas exécuté**.
:::
