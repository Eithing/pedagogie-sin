# neons.py - PROGRAMME DE DEPART
# A copier dans Wokwi : onglet "main.py", tout remplacer par ce programme.
# 4 LED (broches 23, 22, 21, 19), un bouton MODE (broche 13), un buzzer (broche 5).
from machine import Pin, PWM
import time
import random

led_verte = Pin(23, Pin.OUT)
led_rouge = Pin(22, Pin.OUT)
led_bleue = Pin(21, Pin.OUT)
led_jaune = Pin(19, Pin.OUT)
bouton = Pin(13, Pin.IN, Pin.PULL_UP)       # 0 quand on appuie
buzzer = PWM(Pin(5), freq=440, duty=0)

VITESSE = 300       # duree d'un flash (ms) : a regler (mission 1)


def toutes(etat):
    # allume (1) ou eteint (0) les quatre LED
    led_verte.value(etat)
    led_rouge.value(etat)
    led_bleue.value(etat)
    led_jaune.value(etat)


def flash(led):
    # allume UNE LED pendant VITESSE ms, puis l'eteint
    led.value(1)
    time.sleep_ms(VITESSE)
    led.value(0)


def note(frequence, duree):
    # joue une note sur le buzzer pendant duree ms
    buzzer.freq(frequence)
    buzzer.duty(512)
    time.sleep_ms(duree)
    buzzer.duty(0)
    time.sleep_ms(40)


mode = 1
print("Neons allumes, mode", mode)

while True:
    # TODO mission 3 : si le bouton est appuye, passer au mode suivant

    if mode == 1:
        # mode 1 : tout clignote
        toutes(1)
        time.sleep_ms(VITESSE)
        toutes(0)
        time.sleep_ms(VITESSE)

    # TODO mission 2 : mode 2, le chenillard (elif)

    # TODO mission 3 : mode 3, une LED au hasard

    # TODO mission 4 : mode 4, la sirene (rouge, bleu, pin-pon)
