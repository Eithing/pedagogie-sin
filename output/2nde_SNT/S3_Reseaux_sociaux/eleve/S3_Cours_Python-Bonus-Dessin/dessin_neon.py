from turtle import *

# --- Le decor ---
bgcolor("black")
color("cyan")
width(2)
speed(0)

# --- Les reglages : c'est ici que tu changes les nombres ---
taille = 5
angle = 90

# --- Le dessin : les lignes decalees sont repetees 80 fois ---
for tour in range(80):
    forward(taille)
    right(angle)
    taille = taille + 3

done()
