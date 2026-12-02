# jeu_reflexes_reprise_mission5.py - PROGRAMME DE REPRISE (vendredi 4 decembre)
# Pour ceux qui ont perdu leur programme ou qui sont restes avant la mission 5.
# Les missions 2, 3 et 4 sont deja faites : il reste la mission 5 (le record) et la mission 6.
# A copier dans Wokwi : onglet "main.py", tout remplacer par ce programme.
# Circuit : diagram_jeu_reflexes.json (le meme que la semaine derniere).
from machine import Pin
import time
import random

led_go = Pin(18, Pin.OUT)                # LED verte : "appuie !"
led_triche = Pin(19, Pin.OUT)            # LED rouge : "triche !"
bouton = Pin(15, Pin.IN, Pin.PULL_UP)    # bouton : 1 au repos, 0 quand on appuie

NB_MANCHES = 5          # mission 2 : 5 manches
ATTENTE_MIN = 1000      # attente la plus courte avant la LED verte (ms)
ATTENTE_MAX = 5000      # mission 2 : attente de 1 a 5 secondes


def attendre_appui():
    # attend que le joueur appuie, puis renvoie l'instant de l'appui (ms)
    while bouton.value() == 1:
        pass
    return time.ticks_ms()


def attendre_relache():
    # attend que le joueur lache le bouton
    while bouton.value() == 0:
        pass
    time.sleep_ms(100)


def attendre_et_surveiller(duree):
    # attend duree ms ; renvoie True si le joueur appuie trop tot, False sinon
    debut = time.ticks_ms()
    while time.ticks_diff(time.ticks_ms(), debut) < duree:
        if bouton.value() == 0:
            return True
    return False


print("=== JEU DES REFLEXES ===")
led_go.value(0)
led_triche.value(0)

# TODO mission 5 : creer ici les variables meilleur et total

manche = 1
while manche <= NB_MANCHES:
    print("Manche", manche, ": attention...")
    attente = random.randint(ATTENTE_MIN, ATTENTE_MAX)

    triche = attendre_et_surveiller(attente)    # mission 4 : l'anti-triche
    if triche:
        led_triche.value(1)
        print("TRICHE ! 2000 ms de penalite")
        penalite = 2000
        attendre_relache()
        led_triche.value(0)
    else:
        penalite = 0

    led_go.value(1)             # GO !
    depart = time.ticks_ms()
    arrivee = attendre_appui()
    led_go.value(0)
    temps = time.ticks_diff(arrivee, depart) + penalite
    print("Temps de reaction :", temps, "ms")

    if temps < 250:             # mission 3 : le commentateur
        print("Eclair !")
    elif temps < 400:
        print("Pas mal")
    else:
        print("Tortue...")

    # TODO mission 5 : mettre a jour meilleur et total

    attendre_relache()
    manche = manche + 1
    time.sleep(1)

print("=== FIN DE LA PARTIE ===")
# TODO mission 5 : afficher le meilleur temps et la moyenne
