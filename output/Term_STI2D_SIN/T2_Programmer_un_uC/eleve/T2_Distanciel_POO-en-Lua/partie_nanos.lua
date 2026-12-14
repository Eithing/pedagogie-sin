-- partie_nanos.lua : travail maison, ta partie dans nanos world
-- 1. Cree un package (type script) : Packages/serveur-races/
-- 2. Copie dans Packages/serveur-races/Server/ tes fichiers race.lua, joueur.lua, serveur.lua
-- 3. Copie CE fichier a la place de Packages/serveur-races/Server/Index.lua

-- Deux adaptateurs pour que tes classes marchent sans les modifier :
-- dans nanos world, on charge un fichier avec Package.Require("nom.lua")
-- et on ecrit dans la console du serveur avec Console.Log.
require = function(nom)
  return Package.Require(nom .. ".lua")
end
print = function(...)
  local morceaux = {}
  for i, v in ipairs({...}) do
    morceaux[i] = tostring(v)
  end
  Console.Log("%s", table.concat(morceaux, " "))
end

local Race = require("race")
local Serveur = require("serveur")

local races = {
  humain = Race.new("Humain", 100, 10, 10, "polyvalent"),
  elfe   = Race.new("Elfe", 80, 8, 16, "tir a l'arc"),
  nain   = Race.new("Nain", 120, 12, 6, "resistant"),
  orc    = Race.new("Orc", 140, 15, 4, "rage"),
}
local noms_races = { "humain", "elfe", "nain", "orc" }

local serveur = Serveur.new("Serveur Baggio", races)
local nombre_arrivees = 0

-- Quand un joueur rejoint le jeu : on cree SON objet Joueur avec une race au hasard,
-- puis un personnage du jeu qui prend les caracteristiques de cette race.
Player.Subscribe("Spawn", function(player)
  nombre_arrivees = nombre_arrivees + 1
  local nom_race = noms_races[math.random(#noms_races)]
  local joueur = serveur:connecter("Joueur " .. nombre_arrivees, nom_race)

  -- TODO : fabriquer le personnage avec la vie de la race (6e parametre)
  local perso = Character(Vector(0, 0, 100), Rotator(0, 0, 0), "nanos-world::SK_Male",
                          CollisionType.Auto, true, 100)

  -- TODO : regler sa vitesse selon l'agilite de la race (10 = vitesse normale)

  player:Possess(perso)
  serveur:afficher()
end)
