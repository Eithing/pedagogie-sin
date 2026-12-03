# lampadaire_minuterie.py - PROGRAMME DE DEPART
# A copier dans Wokwi : onglet "main.py", tout remplacer par ce programme.
# Circuit : circuit_lampadaire_jour_nuitv2.json (le meme que la semaine derniere).
# Capteur de lumiere sur la broche 34, detecteur de presence (PIR) sur la broche 27, lampe sur la broche 2.
from machine import ADC, Pin, PWM
import time

capteur = ADC(Pin(34))          # capteur de lumiere
capteur.atten(ADC.ATTN_11DB)    # plage d'entree du CAN : 0 a 3,3 V
pir = Pin(27, Pin.IN)           # detecteur de presence : 0 ou 1
lampe = PWM(Pin(2), freq=1000)  # lampe commandee en PWM

N_SEUIL = 3413      # au-dessus : il fait nuit (grand N = nuit)
DUREE = 10          # la lampe reste a 100 % pendant DUREE secondes apres le passage
t_passage = -100    # heure du dernier passage (au depart : il y a tres longtemps)


def regler_lampe(pourcent):
    # pourcent : 0 a 100 -> la lampe eclaire de 0 a 100 %
    lampe.duty_u16(int(pourcent * 65535 / 100))


while True:
    n = capteur.read()          # code du CAN : grand quand il fait sombre (lecture du capteur)
    presence = pir.value()      # 1 si quelqu'un passe, 0 sinon
    maintenant = time.time()    # l'heure de la carte, en secondes

    if presence == 1:
        pass                    # TODO etape 3 : noter l'heure du passage dans t_passage

    if n < N_SEUIL:
        regler_lampe(0)         # jour : lampe eteinte
    elif presence == 1:         # TODO etape 3 : remplacer presence == 1 par le test du chronometre
        regler_lampe(100)       # quelqu'un est passe il y a moins de DUREE secondes
    else:
        regler_lampe(30)        # nuit, personne : lumiere d'ambiance

    print("N =", n, "  presence =", presence, "  t =", maintenant)
    time.sleep(0.2)
