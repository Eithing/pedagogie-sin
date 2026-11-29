# reseau_amis_classe.py - TP SNT : qui me propose des amis ?
# A coller dans Basthon (console.basthon.fr), dans la partie de gauche, puis bouton "Executer".

# Le reseau : pour chaque personne, la liste de ses amis
amis = {
    "Lea":  ["Tom", "Ines"],
    "Tom":  ["Lea", "Ines", "Noah"],
    "Ines": ["Lea", "Tom", "Noah"],
    "Noah": ["Tom", "Ines", "Jade", "Adam"],
    "Jade": ["Noah", "Adam"],
    "Adam": ["Noah", "Jade", "Lina"],
    "Lina": ["Adam", "Hugo"],
    "Hugo": ["Lina"],
}


def degre(nom):
    # le nombre d'amis de nom
    return len(amis[nom])


def suggestions(nom):
    # les amis de mes amis, qui ne sont pas deja mes amis : "Vous connaissez peut-etre..."
    resultat = []
    for ami in amis[nom]:
        for ami_d_ami in amis[ami]:
            if ami_d_ami != nom and ami_d_ami not in amis[nom] and ami_d_ami not in resultat:
                resultat.append(ami_d_ami)
    return resultat


print("Lea a", degre("Lea"), "amis :", amis["Lea"])
print("Vous connaissez peut-etre :", suggestions("Lea"))

# TODO mission 2 : afficher le nombre d'amis de chaque personne


# TODO mission 3 : ajouter Sam au reseau, puis afficher ses suggestions
