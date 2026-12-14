# club_hand_amis.py - TP SNT : premiers pas en Python, mission 5
# A coller dans Basthon (console.basthon.fr), dans la partie de gauche, puis bouton "Executer".

# Le reseau du club de hand : pour chaque personne, la liste de ses amis
amis = {
    "Yanis": ["Chloe", "Mehdi"],
    "Chloe": ["Yanis", "Mehdi", "Zoe"],
    "Mehdi": ["Yanis", "Chloe"],
    "Zoe":   ["Chloe", "Rayan"],
    "Rayan": ["Zoe"],
}

print(amis["Chloe"])
print(len(amis["Zoe"]))

# TODO mission 5 : afficher le nombre d'amis de chaque personne

