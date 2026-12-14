-- main_voiture.lua : le PROGRAMME PRINCIPAL
-- Il utilise la classe Voiture, ecrite dans le fichier voiture.lua.

local Voiture = require("voiture")      -- on recupere le plan

-- On fabrique deux OBJETS (deux instances) avec le meme plan
local v1 = Voiture.new("Peugeot", "grise", 180)
local v2 = Voiture.new("Renault", "rouge", 160)

v1:demarrer()
v1:accelerer(90)
v2:accelerer(50)        -- v2 n'a pas demarre : elle refuse
v2:demarrer()
v2:accelerer(200)       -- bloquee a sa vitesse max

v1:afficher()
v2:afficher()

v1:freiner(30)          -- seule v1 ralentit
v1:afficher()
v2:afficher()
