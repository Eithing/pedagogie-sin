# jeu_memoire.py - PROGRAMME DE DEPART
# A copier dans Wokwi : onglet "main.py", tout remplacer par ce programme.
# 4 LED (broches 23, 22, 21, 19), 4 boutons (broches 13, 12, 14, 27), un buzzer (broche 5).
from machine import Pin, PWM
import time
import random

# Les listes : la case 0 est la premiere, la case 3 la derniere
leds = [Pin(23, Pin.OUT), Pin(22, Pin.OUT), Pin(21, Pin.OUT), Pin(19, Pin.OUT)]
boutons = [Pin(13, Pin.IN, Pin.PULL_UP), Pin(12, Pin.IN, Pin.PULL_UP),
           Pin(14, Pin.IN, Pin.PULL_UP), Pin(27, Pin.IN, Pin.PULL_UP)]
NOMS = ["VERT", "ROUGE", "BLEU", "JAUNE"]
NOTES = [262, 330, 392, 523]        # frequence de la note de chaque couleur (Hz)
buzzer = PWM(Pin(5), freq=440, duty=0)

VITESSE = 600       # duree d'allumage d'une couleur (ms)


def allumer(i, duree):
    # allume la LED numero i (0 a 3) et joue sa note pendant duree ms
    leds[i].value(1)
    buzzer.freq(NOTES[i])
    buzzer.duty(512)
    time.sleep_ms(duree)
    leds[i].value(0)
    buzzer.duty(0)
    time.sleep_ms(150)


def lire_appui():
    # attend que le joueur appuie sur un bouton, puis renvoie son numero (0 a 3)
    while True:
        for i in range(4):
            if boutons[i].value() == 0:
                leds[i].value(1)
                buzzer.freq(NOTES[i])
                buzzer.duty(512)
                while boutons[i].value() == 0:      # on attend qu'il lache
                    pass
                leds[i].value(0)
                buzzer.duty(0)
                time.sleep_ms(100)
                return i


def perdu():
    # fait clignoter les quatre LED avec un son grave : game over
    for k in range(3):
        for led in leds:
            led.value(1)
        buzzer.freq(110)
        buzzer.duty(512)
        time.sleep_ms(300)
        for led in leds:
            led.value(0)
        buzzer.duty(0)
        time.sleep_ms(200)


print("=== ECHO ===")
sequence = [0, 1, 2]        # TODO mission 2 : partir d'une liste vide
manche = 1
en_jeu = True

while en_jeu:
    print("Manche", manche)

    # TODO mission 2 : ajouter une couleur au hasard a la fin de la sequence

    # TODO mission 3 : montrer TOUTE la sequence avec une boucle for
    allumer(sequence[0], VITESSE)

    # TODO mission 4 : verifier la reponse du joueur, couleur par couleur
    reponse = lire_appui()
    print("Tu as appuye sur", NOMS[reponse])

    manche = manche + 1
    time.sleep_ms(800)
    if manche > 3:          # TODO mission 4 : supprimer ces deux lignes
        en_jeu = False

print("=== GAME OVER ===")
# TODO mission 5 : afficher le score et un commentaire
