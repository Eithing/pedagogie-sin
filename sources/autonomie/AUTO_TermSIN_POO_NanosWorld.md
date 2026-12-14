---
titre: "La programmation objet en Lua : de l'éditeur en ligne à nanos world"
niveau: Term STI2D SIN
sequence: T2
court: POO en Lua
pronote:
  pour: "TSTI2D3, deux ou trois volontaires (parcours hors cadre)"
  titre: "T2 Traiter l'information par programme — Travail en autonomie : initiation à la programmation orientée objet en Lua (approfondissement)"
  description: "T2, parcours d'approfondissement facultatif pour les élèves avancés : programmation orientée objet en Lua (classe, constructeur, objet, attributs, méthodes, modules), étude d'un exemple commenté puis conception d'un programme en trois classes réparties dans des fichiers séparés. Non noté."
  modalites: "Travail en autonomie, individuel, en classe pour les élèves en avance ou à la maison, sur un éditeur Lua fourni (navigateur, sans installation). Parcours guidé : l'élève exécute, observe, lit l'explication, puis modifie le code. Différenciation pour les élèves qui programment déjà en Lua."
  objectifs:
    - "Distinguer une classe (le modèle) et un objet (une instance) ; écrire un constructeur"
    - "Définir des attributs propres à chaque objet et des méthodes qui les utilisent (self)"
    - "Organiser un programme en modules : une classe par fichier, require et return"
    - "Concevoir plusieurs classes qui coopèrent : un objet qui contient un autre objet, une liste d'objets parcourue par une boucle"
    - "Mettre au point : lire un message d'erreur (appel de méthode, module non renvoyé) et le corriger"
  deroule:
    - "Étape 1, étude d'un exemple commenté (20 min) : une classe et son programme principal, vocabulaire de la POO (classe, constructeur, objet, attribut, méthode, self)"
    - "Étape 2, modification de l'exemple (20 min) : créer un nouvel objet, ajouter une méthode et un attribut, provoquer et expliquer deux erreurs courantes"
    - "Étape 3, conception (60 min) : à partir d'un programme principal vide, écrire trois classes dans trois fichiers (données caractéristiques, objet qui contient un autre objet, gestion d'une liste d'objets), puis des méthodes qui modifient l'état des objets (boucle while, conditions)"
    - "Étape 4, prolongement facultatif à la maison (60 min) : réutiliser les classes écrites dans un environnement de programmation Lua extérieur, à partir de sa documentation technique en anglais"
type: autonomie
duree: 2 h 00 min
illustration: img/nanos/classes-partie.svg
accroche: "Un joueur rejoint le serveur : le programme fabrique son personnage, orc, elfe ou nain, avec sa vie et sa force. Ce sont des objets, et c'est toi qui écris leurs plans."
competences: [CO5.8-SIN2, 2.4.3b]
materiel: ["Un navigateur, avec Internet (éditeur Lua en ligne fourni, sans compte, sans installation)", "Travail maison facultatif : un PC avec nanos world (Steam)"]
fichiers: [fichiers/editeur_lua.html, fichiers/poo_lua/voiture.lua, fichiers/poo_lua/main_voiture.lua, fichiers/poo_lua/main_partie.lua, fichiers/poo_lua/partie_nanos.lua]
consignes:
  - "Parcours facultatif, pour ceux qui ont envie d'aller plus loin. Rien n'est noté, rien n'est à écrire sur papier : tu codes, tu lances, tu regardes."
  - "Tout se fait dans editeur_lua.html : ouvre-le avec Chrome, Edge ou Firefox. Tes fichiers restent dans le navigateur, mais enregistre-les quand même (bouton « Enregistrer ce fichier »)."
  - "Les étapes 1 à 3 se font en classe ou chez toi. L'étape 4, dans nanos world, est le travail maison : facultatif."
rendu:
  - "Facultatif : tes fichiers .lua (et une capture de la console du serveur nanos world, si tu as fait l'étape 4) sur la messagerie de l'ENT."
  - "Pas de date limite. Ce travail n'est pas noté."
aide:
  - "Une erreur que tu ne comprends pas ? Envoie-moi sur la messagerie de l'ENT une capture de la console (le message en rouge) et tes fichiers."
  - "La documentation officielle de nanos world, en anglais : docs.nanos-world.com (rubriques Getting Started, puis Scripting Reference)."
---

::: prof
**Pourquoi ce parcours.** Le 14 décembre, l'enseignant a appris que deux ou trois élèves de TSTI2D3 codent déjà en Lua (Garry's Mod, nanos world) et veut les amener à la programmation orientée objet. Parcours **hors cadre**, **facultatif**, **non noté**, compté dans T2. Version du 14 au soir, à la demande de l'enseignant : un exemple très simple et commenté (une classe `Voiture`, un programme principal), puis un exercice où, à partir d'un programme principal vide, l'élève écrit **ses propres classes dans des fichiers séparés** (un serveur de jeu : joueurs, races) ; le portage dans nanos world devient le **travail maison facultatif**. Format guidé, sans questions : on code, on lance, on lit « Ce qui se passe ».

**L'éditeur.** `editeur_lua.html` est un outil maison (même principe que `editeur_web.html`) : un onglet par fichier, « Lancer » exécute l'onglet affiché, les autres onglets se chargent avec `require("nom")`. Lua tourne dans le navigateur grâce à **Fengari** (Lua 5.3), chargé depuis Internet (cdn.jsdelivr.net) : **il faut Internet**. Les fichiers sont gardés dans le navigateur (localStorage) ; une boucle infinie est arrêtée au bout de quelques secondes. Testé le 14 décembre : l'exemple, le corrigé complet de l'exercice, une boucle infinie et une erreur s'affichent comme prévu. À vérifier au labo : que le filtrage du lycée laisse passer cdn.jsdelivr.net.

**nanos world (étape 4).** API tirée de la documentation officielle (docs.nanos-world.com, lue le 14 décembre) : `Package.Require`, `Console.Log` (format à la `string.format`), `Player.Subscribe("Spawn", ...)`, `Character(location, rotation, mesh, collision_type, gravity_enabled, max_health)`, `SetSpeedMultiplier` (1 = normal), `player:Possess`, la création d'un package et la connexion à `127.0.0.1:7777`. **Rien n'a été exécuté dans le jeu.** À vérifier : que remplacer `require` et `print` en tête d'`Index.lua` fonctionne (sinon, dans les trois fichiers, remplacer `require("x")` par `Package.Require("x.lua")` et `print(...)` par `Console.Log("%s", ...)`) ; le prix du jeu sur Steam et l'option `--steam_app` (playtest ou game) du serveur.
:::

::: info Comment travailler
1. Télécharge depuis l'ENT **`editeur_lua.html`** et les fichiers **`.lua`**, dans un même dossier.
2. Double-clique sur `editeur_lua.html` : il s'ouvre dans le navigateur. En haut à droite, « Lua prêt » doit s'afficher (il faut Internet).
3. **Ouvrir des fichiers .lua** charge tes fichiers dans des onglets. **▶ Lancer ce fichier** (ou **Ctrl + Entrée**) exécute l'onglet affiché ; le résultat s'écrit dans la console, à droite.
:::

## Étape 1 — Un exemple : la classe Voiture (20 min)

Ouvre `voiture.lua` et `main_voiture.lua` dans l'éditeur, affiche l'onglet **`main_voiture.lua`** et lance-le. La console affiche :

```text
Peugeot : moteur allume
Renault : impossible, le moteur est eteint
Renault : moteur allume
Peugeot grise : 90 km/h
Renault rouge : 160 km/h
Peugeot grise : 60 km/h
Renault rouge : 160 km/h
```

Lis maintenant les deux fichiers, en commençant par `voiture.lua` : chaque ligne est commentée.

::: retenir
| Mot | Ce que c'est | Dans l'exemple |
| :--- | :--- | :--- |
| **classe** | le plan de fabrication | la table `Voiture`, dans `voiture.lua` |
| **constructeur** | la fonction qui fabrique un objet | `Voiture.new(marque, couleur, vitesse_max)` |
| **objet** (instance) | une voiture fabriquée avec le plan | `v1`, `v2` |
| **propriété** (attribut) | ce que l'objet **a** ; chaque objet a les siennes | `self.marque`, `self.vitesse` |
| **méthode** | ce que l'objet **sait faire** | `Voiture:demarrer()`, `Voiture:accelerer(combien)` |
| **`self`** | l'objet sur lequel on appelle la méthode | dans `v1:accelerer(90)`, `self` est `v1` |

- `setmetatable({}, Voiture)` relie le nouvel objet à sa classe : quand on demande `v1:demarrer()`, Lua ne trouve pas `demarrer` dans `v1`, il va le chercher dans `Voiture` (c'est le rôle de `Voiture.__index = Voiture`).
- Le fichier de la classe se termine par `return Voiture` ; le programme principal la récupère avec `local Voiture = require("voiture")`. **Une classe par fichier**, c'est la règle des vrais projets.
:::

**Ce qui se passe.** `v1` et `v2` sont fabriquées avec le même plan, mais chacune a **ses** propriétés : quand `v1` freine, `v2` ne bouge pas. Et le code de `freiner` n'est écrit **qu'une fois**, dans la classe. `v2:accelerer(50)` est refusé parce que **sa** propriété `moteur_allume` vaut encore `false` : l'objet se souvient de son état.

## Étape 2 — Modifier l'exemple (20 min)

Fais ces essais un par un, en relançant `main_voiture.lua` à chaque fois.

**Essaie.** Dans `main_voiture.lua`, fabrique une **troisième** voiture (`local v3 = Voiture.new(...)`), démarre-la, fais-la accélérer, affiche-la. Tu n'as pas touché à `voiture.lua` : le plan sert pour toutes.

**Essaie.** Dans `voiture.lua`, ajoute une **méthode** `Voiture:klaxonner()` qui affiche `"Peugeot : pouet pouet"` (avec la marque de la voiture, grâce à `self.marque`). Appelle-la sur `v1` puis sur `v2` dans `main_voiture.lua`.

**Essaie.** Ajoute une **propriété** `self.kilometres = 0` dans le constructeur, et une méthode `Voiture:rouler(km)` qui l'augmente et l'affiche. Fais rouler `v1` et `v2` de distances différentes : chacune garde son compteur.

**Et si… ?** Écris `v1.demarrer()` avec un **point** au lieu des deux-points. La console affiche une erreur : avec le point, Lua n'envoie pas l'objet, donc `self` est vide (`nil`). Retiens : **une méthode s'appelle avec les deux-points**.

**Et si… ?** Supprime la ligne `return Voiture` à la fin de `voiture.lua`. `require` ne récupère plus rien : `Voiture.new` n'existe pas pour `main_voiture.lua`. Remets la ligne.

::: prof Étape 2 : ce qu'on attend
```lua
function Voiture:klaxonner()
  print(self.marque .. " : pouet pouet")
end

function Voiture:rouler(km)
  self.kilometres = self.kilometres + km
  print(self.marque .. " : " .. self.kilometres .. " km au compteur")
end
```
`v1.demarrer()` : erreur « attempt to index a nil value (local 'self') ». Sans `return Voiture` : `require` renvoie `true`, et `Voiture.new` provoque « attempt to index a boolean value ».
:::

## Étape 3 — À toi : le serveur de jeu (60 min)

::: contexte
Sur un serveur de jeu, chaque joueur qui se connecte choisit une **race** : humain, elfe, nain ou orc. La race fixe ses points de vie de départ, sa force (les dégâts de ses attaques) et son agilité. Le serveur tient la **liste des joueurs connectés**. Tu vas programmer ce système **en objets**, en partant d'un programme principal vide : `main_partie.lua`.
:::

![](img/nanos/classes-partie.svg){width=95%}

Les quatre races, à fabriquer dans `main_partie.lua` :

| Race | Vie | Force | Agilité | Talent |
| :--- | :---: | :---: | :---: | :--- |
| Humain | 100 | 10 | 10 | polyvalent |
| Elfe | 80 | 8 | 16 | tir à l'arc |
| Nain | 120 | 12 | 6 | résistant |
| Orc | 140 | 15 | 4 | rage |

**Avance mission par mission** et lance `main_partie.lua` après chacune. Pour chaque classe : un **nouveau fichier** (bouton « + Nouveau fichier »), écrit sur le modèle de `voiture.lua` (la table, `__index`, `new` avec `setmetatable`, les méthodes avec `:`, `return` à la fin).

**Mission A — La classe Race** (`race.lua`). Le constructeur `Race.new(nom, vie, force, agilite, talent)` range les cinq propriétés ; la méthode `decrire()` les affiche. Dans `main_partie.lua`, récupère la classe avec `require`, fabrique les quatre races et range-les dans une table : `local races = { humain = Race.new("Humain", 100, 10, 10, "polyvalent"), ... }`. Puis `races.orc:decrire()` doit afficher :

```text
Orc : 140 PV, force 15, agilite 4 (rage)
```

**Mission B — La classe Joueur** (`joueur.lua`). Un joueur a un `pseudo`, une `race` (un **objet** `Race` : un objet peut en contenir un autre), une `vie` qui démarre à la vie de sa race (`race.vie`) et un `niveau` qui démarre à 1. La méthode `presenter()` affiche `Ylan (Orc, niveau 1) : 140 PV`. Fabrique deux joueurs de races différentes dans `main_partie.lua` et présente-les.

**Mission C — La classe Serveur** (`serveur.lua`). Le serveur a un `nom`, la table des `races` et une liste `joueurs`, vide au départ (`{}`). Ses méthodes :

- `connecter(pseudo, nom_race)` cherche la race (`self.races[nom_race]`), fabrique le `Joueur`, l'ajoute à la liste (`table.insert(self.joueurs, joueur)`), affiche `>> Ylan a rejoint Serveur Baggio (Orc)` et **renvoie** le joueur. Si la race n'existe pas, elle affiche un message et renvoie `nil`.
- `afficher()` affiche le nombre de joueurs (`#self.joueurs`) puis présente chacun (`for _, j in ipairs(self.joueurs) do ... end`).

`serveur.lua` a besoin de la classe `Joueur` : il commence par `local Joueur = require("joueur")`. Dans `main_partie.lua`, tu ne fabriques plus les joueurs toi-même : c'est le serveur qui le fait quand ils se connectent.

**Mission D — Le combat** (dans `joueur.lua`). Ajoute `est_vivant()` (vrai si la vie est au-dessus de 0), `recevoir_degats(degats)` (la vie baisse, sans descendre sous 0) et `attaquer(cible)` : la cible reçoit autant de dégâts que la force de la race de l'attaquant. Quand la cible tombe à 0, l'attaquant gagne un niveau. Fais combattre deux joueurs avec une boucle `while cible:est_vivant() do ... end`.

**Ce que tu dois obtenir** à la fin, à peu près (tes pseudos et tes phrases peuvent changer) :

```text
Le serveur demarre...
Orc : 140 PV, force 15, agilite 4 (rage)
>> Ylan a rejoint Serveur Baggio (Orc)
>> Ines a rejoint Serveur Baggio (Elfe)
>> Sami a rejoint Serveur Baggio (Nain)
Race inconnue : dragon. Max ne peut pas rejoindre.
=== Serveur Baggio : 3 joueur(s) ===
  Ylan (Orc, niveau 1) : 140 PV
  Ines (Elfe, niveau 1) : 80 PV
  Sami (Nain, niveau 1) : 120 PV
Ylan attaque Ines : -15 PV (reste 65 PV)
...
Ylan attaque Ines : -15 PV (reste 0 PV)
Ines est KO ! Ylan passe au niveau 2
```

**Ce qui se passe.** Tu as **trois classes dans trois fichiers**, et un programme principal très court qui ne fait que les utiliser : c'est l'organisation de tous les jeux. Ajouter une race, c'est **une ligne** dans `main_partie.lua` ; le reste du code ne change pas. Chaque joueur a **sa** vie : quand Ines prend des dégâts, Sami ne perd rien.

**Pour aller plus loin.** Une méthode `deconnecter(joueur)` dans `Serveur` qui retire le joueur de la liste (`table.remove`) ; une race de ton invention ; un coup critique au hasard (`math.random(1, 100) <= 10` : dégâts doublés) ; un tournoi où tout le monde affronte tout le monde.

::: prof Corrigé de l'étape 3 (testé dans l'éditeur le 14 décembre)
Quatre fichiers. `race.lua` :

```lua
-- race.lua : la classe Race (ce qui est commun a tous les orcs, a tous les elfes...)
local Race = {}
Race.__index = Race

function Race.new(nom, vie, force, agilite, talent)
  local self = setmetatable({}, Race)
  self.nom = nom
  self.vie = vie            -- points de vie de depart
  self.force = force        -- degats d'une attaque
  self.agilite = agilite    -- vitesse (10 = normale)
  self.talent = talent
  return self
end

function Race:decrire()
  print(self.nom .. " : " .. self.vie .. " PV, force " .. self.force
        .. ", agilite " .. self.agilite .. " (" .. self.talent .. ")")
end

return Race
```

`joueur.lua` :

```lua
-- joueur.lua : la classe Joueur (un joueur connecte, avec SA race et SA vie)
local Joueur = {}
Joueur.__index = Joueur

function Joueur.new(pseudo, race)
  local self = setmetatable({}, Joueur)
  self.pseudo = pseudo
  self.race = race          -- un objet Race
  self.vie = race.vie       -- il demarre avec la vie de sa race
  self.niveau = 1
  return self
end

function Joueur:presenter()
  print("  " .. self.pseudo .. " (" .. self.race.nom .. ", niveau " .. self.niveau
        .. ") : " .. self.vie .. " PV")
end

function Joueur:est_vivant()
  return self.vie > 0
end

function Joueur:recevoir_degats(degats)
  self.vie = math.max(self.vie - degats, 0)
end

function Joueur:attaquer(cible)
  if not self:est_vivant() then
    print(self.pseudo .. " est KO : impossible d'attaquer")
    return
  end
  cible:recevoir_degats(self.race.force)
  print(self.pseudo .. " attaque " .. cible.pseudo .. " : -" .. self.race.force
        .. " PV (reste " .. cible.vie .. " PV)")
  if not cible:est_vivant() then
    print(cible.pseudo .. " est KO ! " .. self.pseudo .. " passe au niveau " .. (self.niveau + 1))
    self.niveau = self.niveau + 1
  end
end

return Joueur
```

`serveur.lua` :

```lua
-- serveur.lua : la classe Serveur (la liste des joueurs connectes)
local Joueur = require("joueur")

local Serveur = {}
Serveur.__index = Serveur

function Serveur.new(nom, races)
  local self = setmetatable({}, Serveur)
  self.nom = nom
  self.races = races        -- table : "orc" -> objet Race
  self.joueurs = {}         -- liste des joueurs connectes
  return self
end

function Serveur:connecter(pseudo, nom_race)
  local race = self.races[nom_race]
  if race == nil then
    print("Race inconnue : " .. nom_race .. ". " .. pseudo .. " ne peut pas rejoindre.")
    return nil
  end
  local joueur = Joueur.new(pseudo, race)
  table.insert(self.joueurs, joueur)
  print(">> " .. pseudo .. " a rejoint " .. self.nom .. " (" .. race.nom .. ")")
  return joueur
end

function Serveur:deconnecter(joueur)
  for i, j in ipairs(self.joueurs) do
    if j == joueur then
      table.remove(self.joueurs, i)
      print("<< " .. joueur.pseudo .. " a quitte " .. self.nom)
      return
    end
  end
end

function Serveur:afficher()
  print("=== " .. self.nom .. " : " .. #self.joueurs .. " joueur(s) ===")
  for _, j in ipairs(self.joueurs) do
    j:presenter()
  end
end

return Serveur
```

`main_partie.lua` :

```lua
-- main_partie.lua : CORRIGE
local Race = require("race")
local Serveur = require("serveur")

print("Le serveur demarre...")

local races = {
  humain = Race.new("Humain", 100, 10, 10, "polyvalent"),
  elfe   = Race.new("Elfe", 80, 8, 16, "tir a l'arc"),
  nain   = Race.new("Nain", 120, 12, 6, "resistant"),
  orc    = Race.new("Orc", 140, 15, 4, "rage"),
}
races.orc:decrire()

local serveur = Serveur.new("Serveur Baggio", races)

local ylan = serveur:connecter("Ylan", "orc")
local ines = serveur:connecter("Ines", "elfe")
local sami = serveur:connecter("Sami", "nain")
serveur:connecter("Max", "dragon")
serveur:afficher()

-- un duel : Ylan attaque Ines jusqu'au KO
while ines:est_vivant() do
  ylan:attaquer(ines)
end
ines:attaquer(ylan)

serveur:deconnecter(ines)
serveur:afficher()
```

Points à faire dire à l'oral : pourquoi `serveur.lua` fait `require("joueur")` mais pas `main_partie.lua` (c'est le serveur qui fabrique les joueurs) ; pourquoi `self.vie = race.vie` et non `self.race.vie` pour la vie courante (la race est **partagée** par tous les orcs : si on y retirait des PV, tous les orcs les perdraient). C'est la différence entre ce qui appartient à l'objet et ce qui est commun.
:::

## Étape 4 — Travail maison facultatif : ta partie dans nanos world (60 min)

::: contexte
Dans nanos world, les scripts sont en **Lua**, le langage que tu viens d'utiliser. Tes trois classes peuvent donc passer **telles quelles** dans le jeu : quand un vrai joueur rejoint ton serveur, ton `Serveur` lui fabrique un `Joueur` avec une race au hasard, et son personnage prend la vie et la vitesse de cette race. Il te faut nanos world sur ton PC.
:::

**1. Ton serveur.** Dans le dossier d'installation de nanos world, ouvre le dossier **`Server`** : tu y trouves **`NanosWorldServer.exe`**. Lance-le une fois puis ferme-le : il crée son fichier de réglages **`Config.toml`**.

**2. Ton package** (ton mod). Dans ce dossier `Server`, ouvre un terminal (clic droit, « Ouvrir dans le terminal ») et tape :

```text
.\NanosWorldServer.exe --cli add package serveur-races
```

Choisis le type **`script`**. Le dossier `Packages/serveur-races/` apparaît, avec un sous-dossier `Server`. Dans `Config.toml`, partie `[game]`, ajoute ton package à la liste : `packages = [ "serveur-races", ]`.

**3. Tes classes dans le jeu.** Enregistre `race.lua`, `joueur.lua` et `serveur.lua` depuis l'éditeur (« Enregistrer ce fichier ») et copie-les dans `Packages/serveur-races/Server/`. Remplace le contenu de `Index.lua`, dans ce même dossier, par celui de **`partie_nanos.lua`** (le fichier garde le nom `Index.lua`).

**4. Lance.** `NanosWorldServer.exe`, puis le jeu : **Find Servers**, **Quick Connect**, adresse **`127.0.0.1:7777`**. Dans la console du serveur : `>> Joueur 1 a rejoint Serveur Baggio (Nain)`. Après une modification, tape `package reload serveur-races` dans la console du serveur.

**Ce qui se passe.** `Player.Subscribe("Spawn", function(player) ... end)` : le jeu appelle cette fonction chaque fois qu'un joueur arrive ; c'est le même principe que ton `serveur:connecter`, mais déclenché par le jeu. `Character(...)` fabrique un objet de la classe `Character` du jeu ; `player:Possess(perso)` donne le personnage au joueur. Les deux lignes en haut d'`Index.lua` adaptent ton code : dans nanos world, on charge un fichier avec `Package.Require("race.lua")` et on écrit dans la console avec `Console.Log`.

**À toi.** Il reste deux `TODO` dans `Index.lua` :

- le personnage doit naître avec **la vie de sa race** : c'est le 6ᵉ paramètre de `Character(...)` (100 pour l'instant) ;
- sa vitesse dépend de **l'agilité** : `perso:SetSpeedMultiplier(...)` attend 1 pour la vitesse normale ; une agilité de 10 doit donner 1, une agilité de 16 doit donner 1,6.

Connecte-toi plusieurs fois (en quittant et en revenant) : un elfe court nettement plus vite qu'un orc.

**Pour aller plus loin.** Quand un joueur quitte le jeu, `Player.Subscribe("Destroy", function(player) ... end)` est appelé : retire-le de ton serveur avec `deconnecter` (il faut retrouver son `Joueur` : range-les dans une table indexée par `player`). Quand le personnage meurt, l'événement `"Death"` est déclenché sur lui : `perso:Subscribe("Death", function(self) ... end)`. Tout est dans la documentation officielle, docs.nanos-world.com, rubrique Scripting Reference.

::: prof Corrigé de l'étape 4 (non exécuté dans le jeu)
```lua
  local perso = Character(Vector(0, 0, 100), Rotator(0, 0, 0), "nanos-world::SK_Male",
                          CollisionType.Auto, true, joueur.race.vie)
  perso:SetSpeedMultiplier(joueur.race.agilite / 10)
```

Pour aller plus loin :

```lua
local joueurs_du_jeu = {}       -- player -> objet Joueur
-- dans Player.Subscribe("Spawn", ...), apres connecter :
--   joueurs_du_jeu[player] = joueur
--   perso:Subscribe("Death", function(self)
--     Console.Log("%s est KO", joueur.pseudo)
--   end)

Player.Subscribe("Destroy", function(player)
  local joueur = joueurs_du_jeu[player]
  if joueur then
    serveur:deconnecter(joueur)
    joueurs_du_jeu[player] = nil
  end
end)
```

À vérifier en vrai : le remplacement de `require` et `print` (sinon, modifier les trois fichiers) ; `connecter` renvoie `nil` si la race n'existe pas (ici, impossible : la race est tirée dans la liste). Les dégâts de la race dans le jeu (`SetPunchDamage`, nom présent dans la documentation de `Character`, paramètres non vérifiés) : piste pour les plus motivés.
:::
