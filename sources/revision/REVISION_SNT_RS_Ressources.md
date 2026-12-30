---
titre: "Dossier ressources : les réseaux sociaux et Python"
niveau: SNT (2nde)
sequence: S3
court: Dossier ressources
pronote:
  titre: "S3 Les réseaux sociaux — Dossier ressources : rappels de cours, graphes, Python, aide"
  description: "S3 : dossier de rappels et d'aide pour tout le thème (identité numérique, modèle économique, graphes, cyberviolence, variables et listes en Python), avec vidéos et liens. Non noté."
type: revision
competences: [RS.1, RS.3, RS.4, RS.5, RS.6, PY.1]
---

::: info À quoi sert ce dossier ?
Tu as manqué une séance, ou tu as oublié une notion ? Cherche ici d'abord.

| Je cherche… | Partie |
| :--- | :--- |
| Les mots du cours : identité numérique, e-réputation… | 1 |
| Comment trouver un diamètre, un rayon, un centre | 2 |
| Quoi faire en cas de cyberviolence | 3 |
| Une instruction Python, ou le sens d'une erreur | 4 |
| Une vidéo, un site | 5 |
:::

## 1. Mon identité, et l'argent du réseau

- **Identité numérique** : toutes les traces qui parlent de moi en ligne. Celles que j'écris, celles que les **autres** écrivent, celles que les **applications** enregistrent.
- **E-réputation** : l'image que ces traces donnent de moi.
- **S'identifier** : dire qui je suis (pseudo, adresse). **S'authentifier** : le prouver (mot de passe, code, empreinte).
- **Double authentification** : le mot de passe **et** un code reçu. Un voleur de mot de passe reste dehors.
- **Modèle économique** : un réseau gratuit vit surtout de la **publicité ciblée**. Plus j'y passe de temps, plus il gagne.

![](../cours/img/reseaux_sociaux/qui-paie.svg){width=74%}

## 2. Lire un graphe

Un rond est une **personne** (sommet), un trait est un **lien** (arête).

![](../cours/img/reseaux_sociaux/graphe-club.svg){width=56%}

::: info Trouver le diamètre, le rayon et le centre
1. **Distance** entre deux personnes : le plus petit nombre de **traits** à suivre. D'Ana à Dina : 2.
2. Pour chaque personne, j'écris sa distance à **toutes** les autres.
3. J'entoure la **plus grande** : c'est son écartement. Pour Ana, 4 (jusqu'à Gabin). Pour Dina, 2.
4. **Diamètre** : le plus grand écartement. Ici, 4.
5. **Rayon** : le plus petit écartement. Ici, 2.
6. **Centre** : la ou les personnes qui ont ce plus petit écartement. Ici, Dina.
:::

**Petit monde** : même dans un réseau immense, il y a peu d'étapes entre deux personnes. En 1967, Stanley Milgram l'a étudié avec des courriers transmis de main en main : ceux qui sont arrivés étaient passés par environ six personnes.

## 3. Cyberviolence : quoi faire

![](../cours/img/reseaux_sociaux/reagir.svg){width=80%}

::: attention Besoin d'aide, maintenant ?
Le **3018** : gratuit, anonyme, tous les jours de 9 h à 23 h, par téléphone, par tchat ou avec l'application 3018. Pour les victimes, les témoins, et ceux qui regrettent ce qu'ils ont fait. Au lycée : la CPE, l'infirmière, un professeur. **En danger immédiat : le 17 ou le 112.**
:::

La loi : le harcèlement est un **délit** (code pénal, article 222-33-2-2). En groupe, **un seul** message peut suffire, si on sait que d'autres s'y mettent aussi.

## 4. Python : mémo

| Je veux… | J'écris |
| :--- | :--- |
| afficher un texte | `print("Bonjour")` |
| créer une variable | `abonnes = 120` |
| la modifier | `abonnes = abonnes + 30` |
| créer une liste | `amis = ["Lea", "Tom", "Ines"]` |
| lire la première case | `amis[0]` |
| compter les éléments | `len(amis)` |
| ajouter à la fin | `amis.append("Sam")` |
| remplacer une case | `amis[1] = "Thomas"` |
| retirer un élément | `amis.remove("Lea")` |

| Message (dernière ligne) | Ce qu'il faut regarder |
| :--- | :--- |
| `NameError` | guillemets oubliés, ou faute de frappe dans un nom |
| `IndexError` | numéro de case trop grand : on compte à partir de **0** |
| `SyntaxError` | parenthèse, crochet, virgule ou guillemet manquant ; espace dans un nom |

**Pour t'entraîner** : [console.basthon.fr](https://console.basthon.fr), sans compte. Sans Internet : ouvre `atelier_python_listes.html` ou `atelier_python_variables.html`, déposés avec les fiches de TP.

## 5. Vidéos et liens

- **4 min** : [« Réseaux sociaux, le monde est-il si petit ? »](https://www.youtube.com/watch?v=nn1mIqW9oYQ) (Inria, MOOC SNT)
- **7 min** : [« Comment le web est devenu social ? »](https://www.youtube.com/watch?v=Tt7dat0QbbE) (Inria)
- **Aide et conseils** : [e-enfance.org](https://e-enfance.org), l'association qui gère le 3018
- **Mes droits** : [service-public.gouv.fr](https://www.service-public.gouv.fr), chercher « cyberharcèlement »
