---
titre: "Amener la séance : le piéton dans le noir, la minuterie (D3 mardi, D1 vendredi)"
niveau: Term STI2D SIN
sequence: T2
court: Lampadaire minuterie
type: contexte
competences: [CO5.8-SIN2, 2.4.3b, 4.3.5a, 4.3.5c]
accroche: "TSTI2D3, mardi 1er décembre, et TSTI2D1, vendredi 4 décembre, 12 h. Même séance, même format que « Panne dans l'allée ». À lire avant : la présentation au tableau, le plan de bataille, de quoi raconter, et le programme testé."
---

::: info En une phrase, pour les élèves
« Dans une cage d'escalier, la lumière reste allumée deux minutes après qu'on a appuyé. Notre lampadaire, lui, oublie le piéton dès qu'il ne le voit plus. Aujourd'hui, vous lui apprenez à compter le temps : c'est la dernière pièce, après il est complet. »
:::

### Le plan de bataille

| Moment | Ce que je fais |
| :--- | :--- |
| **La veille** | J'écris le nom de chaque élève en haut de sa fiche. Je recopie la grille des visas sur ma liste d'appel. Je vérifie que `circuit_lampadaire_jour_nuitv2.json` et `lampadaire_minuterie.py` sont sur l'ENT. |
| **Avant qu'ils entrent** | Fiches posées sur les tables : **c'est mon plan de classe** (deux par poste, je sépare les plus bavards). Écrans éteints. Au tableau : « 15 min de cours, 3 étapes, 3 visas ». Wokwi ouvert sur mon poste, prêt à projeter. |
| **Minute 1** | Debout, porte fermée, j'attends le silence. Le contrat, **une seule fois** : « Votre nom est sur la fiche. Trois étapes, un visa par étape. On sort en me donnant sa fiche. » |
| **Les 15 min de cours** | Écrans éteints, stylos en main. Le ticket de parking **dessiné** au tableau, et il y reste toute l'heure. Les deux questions éclair : tout le monde écrit avant de lever la main. |
| **Étape 1 (8 min)** | Je passe d'abord chez ceux qui n'ont rien écrit après 2 minutes. Le piège, c'est la ligne 212 : le ticket ne change pas. |
| **Étape 2 (5 min)** | Tournoi au tableau : la classe lève les fiches à chaque manche, un trait au tableau par bonne réponse. C'est court, ça les réveille avant l'écran. |
| **Étape 3 (17 min)** | Geste par geste, mains levées. Je montre **une fois** au vidéoprojecteur comment faire passer un piéton. Visa 3 devant l'écran : c'est moi qui fais passer le piéton et je compte 10 secondes à voix haute. |
| **Les rapides** | Question 6 (le compte à rebours dans le moniteur série). Ceux qui l'ont finie peuvent changer la durée et le pourcentage d'ambiance, et me montrer. |
| **Les 2 dernières minutes** | Je suis **à la porte**. On sort en me donnant sa fiche. Je coche « rendue ». |

### La présentation au tableau (3 minutes)

1. « Qui a déjà été dans une cage d'escalier où la lumière s'éteint toute seule ? » Laisser répondre. « Comment fait la lumière pour savoir quand s'éteindre ? » (Une minuterie.)
2. Dessiner l'allée : le lampadaire, un piéton qui marche. « Notre lampadaire voit le piéton, passe à 100 %… et dès que le détecteur ne le voit plus, il retombe à 30 %. Le piéton est au milieu de l'allée, dans le noir. »
3. « Il faut que la carte **se souvienne** de l'heure du passage et **compte** 10 secondes. Mais attention : pendant qu'elle compte, elle doit continuer à surveiller. C'est ce que vous allez programmer. »
4. « Après aujourd'hui, le lampadaire fait tout : il lit la lumière, il voit les piétons, il gère le temps. C'est un vrai objet technique, comme ceux des communes qui éteignent ou baissent l'éclairage la nuit pour économiser. »

### Pourquoi on fait ça (si un élève demande « à quoi ça sert ? »)

- **Partout autour d'eux** : minuterie d'escalier, essuie-glace intermittent, sèche-mains, veille de l'écran du téléphone, feu piéton : à chaque fois, un programme qui note une heure et fait une soustraction.
- **Le bac** : « temporisation non bloquante » et « mise au point » sont au programme ; lire un programme avec une condition sur une durée tombe à l'épreuve.
- **Le projet de janvier** : presque tous les objets du projet devront attendre quelque chose sans s'endormir (un capteur, un bouton, une donnée qui arrive).

### Anecdotes vraies, à placer au bon moment

| Quand | Anecdote |
| :--- | :--- |
| Sur `time.time()` | **Le bug de l'an 2038** : beaucoup d'ordinateurs comptent l'heure en secondes depuis le 1er janvier 1970, rangées dans une case de 32 bits. Cette case déborde le **19 janvier 2038** : l'heure repart en 1901. Les systèmes sont mis à jour depuis des années pour l'éviter. |
| Sur les compteurs de temps | En 2015, l'autorité américaine de l'aviation a demandé de **redémarrer les Boeing 787 au moins tous les 248 jours** : au-delà, un compteur de temps des boîtiers qui pilotent les générateurs électriques débordait, et ils pouvaient se couper. La parade officielle était… d'éteindre et rallumer. |
| Sur `sleep` bloquant | En 1997, le robot **Mars Pathfinder** redémarrait tout seul sur Mars : une tâche importante restait bloquée à attendre une ressource tenue par une autre tâche, et une minuterie de sécurité (« chien de garde ») relançait tout. Les ingénieurs ont corrigé le réglage **à distance, depuis la Terre**. |
| Sur le détecteur | Le détecteur de présence du circuit est un **PIR** (infrarouge passif) : il ne voit pas une forme, il voit la **chaleur** d'un corps qui **bouge**. Une personne immobile finit par devenir invisible pour lui : d'où l'intérêt de la minuterie. |

### Ce qui bloque souvent, et comment débloquer

| Blocage | Ce que je dis ou je fais |
| :--- | :--- |
| « `t_passage` vaut combien quand personne ne passe ? » | « Le ticket ne change pas : il garde la dernière heure notée. » Montrer le ticket dessiné au tableau. |
| 200 − (−100) | « Moins un moins, ça fait plus : 300. Ça veut dire : il y a très longtemps. » |
| La lampe reste toujours à 100 % | La ligne `t_passage = maintenant` n'est pas décalée sous le `if` : le ticket est refait à chaque tour. |
| La lampe ne passe jamais à 100 % | Le capteur de lumière est réglé sur le jour, ou le signe est `>`. |
| « Le piéton ne passe pas » | Cliquer sur le détecteur de présence **pendant** la simulation, puis **Simulate motion**. |
| `IndentationError` | 4 espaces sous le `if`. Faire sélectionner la ligne et appuyer sur Tab. |

### Si la classe décroche

Écrans éteints 2 minutes. Au vidéoprojecteur, je lance la solution et je fais passer un piéton : « Comptez avec moi. » Toute la classe compte jusqu'à 10 à voix haute et la lampe redescend pile. « Il vous manque deux lignes pour que le vôtre fasse ça. Il reste 10 minutes. » On rallume.

### Le programme complet (solution)

Il remplace les deux `TODO` de `lampadaire_minuterie.py` :

```python
    if presence == 1:
        t_passage = maintenant      # le ticket d'entree

    if n < N_SEUIL:
        regler_lampe(0)
    elif maintenant - t_passage < DUREE:
        regler_lampe(100)
        print("reste", DUREE - (maintenant - t_passage), "s")   # question 6
    else:
        regler_lampe(30)
```
