-- voiture.lua : la CLASSE Voiture (le plan de fabrication)
-- Ce fichier ne fait rien tout seul : il decrit ce qu'est une voiture.

local Voiture = {}            -- une classe, en Lua, c'est une table
Voiture.__index = Voiture     -- les objets iront chercher leurs methodes ici


-- Le CONSTRUCTEUR : fabrique une nouvelle voiture et la renvoie
function Voiture.new(marque, couleur, vitesse_max)
  local self = setmetatable({}, Voiture)   -- un objet tout neuf, relie a sa classe

  -- les PROPRIETES (attributs) : chaque voiture a les siennes
  self.marque = marque
  self.couleur = couleur
  self.vitesse_max = vitesse_max
  self.vitesse = 0                         -- une voiture neuve est a l'arret
  self.moteur_allume = false

  return self
end


-- Les METHODES : ce qu'une voiture sait faire.
-- Avec les deux-points, self est la voiture sur laquelle on appelle la methode.

function Voiture:demarrer()
  self.moteur_allume = true
  print(self.marque .. " : moteur allume")
end

function Voiture:accelerer(combien)
  if not self.moteur_allume then
    print(self.marque .. " : impossible, le moteur est eteint")
    return
  end
  self.vitesse = math.min(self.vitesse + combien, self.vitesse_max)
end

function Voiture:freiner(combien)
  self.vitesse = math.max(self.vitesse - combien, 0)
end

function Voiture:afficher()
  print(self.marque .. " " .. self.couleur .. " : " .. self.vitesse .. " km/h")
end


return Voiture                -- on donne la classe a qui fait require("voiture")
