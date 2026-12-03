---
titre: "Amener la séance : « Vous connaissez peut-être… », deuxième TP des réseaux sociaux (2nde)"
niveau: SNT (2nde)
sequence: S3
court: Suggestions d'amis
type: contexte
competences: [RS.4, RS.5, PY.1]
accroche: "2nde, TP en demi-groupe : groupe 1 le vendredi 18 décembre à 8 h, groupe 2 le vendredi 8 janvier, après le TP « Premiers pas en Python ». Premier contact avec les graphes, sans cours préalable. À lire avant : la présentation, le plan de bataille, de quoi raconter, et la solution testée."
---

::: info En une phrase, pour les élèves
« Quand vous créez un compte, le réseau vous propose tout de suite des gens que vous connaissez. Il ne lit pas dans vos pensées : il regarde un dessin, des ronds et des traits. Aujourd'hui, vous trouvez où il regarde, à la main puis dans son programme. »
:::

### Le plan de bataille

| Moment | Ce que je fais |
| :--- | :--- |
| **Avant qu'ils entrent** | Postes allumés, **écrans éteints**. Basthon ouvert sur mon poste. Fiches posées sur les tables. |
| **0 à 5 min : présentation** | Au tableau (ci-dessous). |
| **5 à 25 min : partie A, écrans éteints** | Sur la fiche, seul. Je dessine le graphe au tableau en grand et je fais la question 1 avec eux pour Lea (« on compte les traits »). Ensuite ils avancent seuls ; je passe d'abord chez ceux qui n'ont rien écrit. |
| **25 à 30 min : démarrage Basthon, ensemble** | Geste par geste, mains levées quand le programme s'est exécuté. |
| **30 à 50 min : missions** | Chaque question validée **à l'écran**. La question 6 est la plus longue : je la montre au tableau si plus de la moitié bloque. |
| **50 à 55 min : bilan** | Question 7 à l'oral avec toute la classe, puis lecture de la trace écrite. Fiches ramassées à la porte. |

**Le lien avec le TP précédent** (« Premiers pas en Python ») : au démarrage de Basthon, montrer que `amis` est le même genre de carnet que celui du club de hand, et que la boucle de la question 5 est celle de la mission 5. Le 18 décembre est le dernier jour avant les vacances : les laisser sortir à l'heure.

### La présentation au tableau (4 minutes)

1. « Levez la main si un réseau vous a déjà proposé quelqu'un que vous connaissiez vraiment. » (Presque toutes les mains.) « Comment il savait ? »
2. Laisser 3 ou 4 hypothèses (« il écoute le micro », « il a mes contacts »…). Ne pas trancher : « Aujourd'hui, on vérifie une explication beaucoup plus simple. »
3. Dessiner trois ronds reliés : Moi, Inès, Tom. « Inès est mon amie, Tom est l'ami d'Inès. Qui le réseau va-t-il me proposer ? » (Tom.) « C'est tout le secret : on appelle ça un **graphe**. Les ronds sont des **sommets**, les traits des **arêtes**. »
4. « Ce graphe, il décide aussi de ce que vous voyez dans votre fil. À la fin de l'heure, vous saurez dire pourquoi. »

### Pourquoi c'est utile pour eux

- **Comprendre leur fil** : ce qu'ils voient dépend des amis et des comptes qu'ils ont déjà choisis. C'est la notion clé du thème (« bulle de filtres »), qui revient dans toute la séquence.
- **La suite de S3** : rayon, diamètre et centre d'un graphe, puis le « petit monde » ; aujourd'hui, ils ont déjà le degré et la distance.
- **Python** : une liste, une boucle `for`, des fonctions déjà écrites qu'on appelle : les bases du programme de SNT.

### Anecdotes vraies, à placer au bon moment

| Quand | Anecdote |
| :--- | :--- |
| Sur la distance | En **1929**, l'écrivain hongrois **Frigyes Karinthy** imagine dans une nouvelle, *Chaînes*, que deux personnes quelconques sur Terre sont reliées par une chaîne de cinq intermédiaires au plus. C'est l'origine de l'expression « six degrés de séparation ». |
| Sur le petit monde | En **1967**, le psychologue américain **Stanley Milgram** demande à des habitants du Nebraska et du Kansas de faire parvenir une lettre à un inconnu de Boston, en la passant seulement à quelqu'un qu'ils connaissent personnellement. Une partie seulement des lettres est arrivée, mais celles-là avaient fait **environ six étapes** en moyenne. |
| Sur Facebook | En **2016**, une étude de Facebook sur ses utilisateurs a calculé qu'il y avait en moyenne **3,57 intermédiaires** entre deux comptes : le monde des réseaux sociaux est encore plus « petit » que celui de Milgram. |
| Sur les suggestions | Les « amis d'amis » ne sont pas la seule source : les réseaux utilisent aussi, quand on les autorise, les **contacts du téléphone**, les lieux, l'école déclarée. Le principe reste le même : chercher près de ce qu'on connaît déjà. |

### Ce qui bloque souvent, et comment débloquer

| Blocage | Ce que je dis ou je fais |
| :--- | :--- |
| Distance Lea → Hugo : ils comptent les ronds au lieu des traits | « Combien de **pas** ? Un pas, c'est un trait. » Faire suivre le chemin du doigt. |
| Ils trouvent un chemin plus long que 5 | « C'est **un** chemin. La distance, c'est le plus **court**. » |
| Basthon : rien ne s'affiche | Le bouton **Exécuter** n'a pas été cliqué, ou le code a été collé à droite (dans la console) au lieu de la gauche. |
| `IndentationError` à la question 5 | 4 espaces devant le `print`, sous le `for`. |
| `KeyError` | Un prénom mal écrit (majuscule oubliée, accent ajouté : les prénoms s'écrivent sans accent), ou `suggestions("Sam")` appelé **avant** la ligne `amis["Sam"] = ...`. |
| `NameError` | Une faute dans `degre` ou `suggestions` (accent, majuscule). |

### Si la classe décroche

Écrans éteints. Au tableau, je dessine Sam relié à Hugo et Jade : « Qui le réseau va-t-il proposer à Sam ? » Trois élèves viennent entourer une réponse chacun. Puis : « Votre programme sait le faire en une ligne. Rallumez, on vérifie. »

### La solution complète (testée avec Python 3)

À ajouter à la fin de `reseau_amis_classe.py` :

```python
for nom in amis:
    print(nom, "a", degre(nom), "amis")

amis["Sam"] = ["Hugo", "Jade"]
amis["Hugo"].append("Sam")
amis["Jade"].append("Sam")
print("Suggestions pour Sam :", suggestions("Sam"))
```

Ce qu'elle affiche : `Lea a 2 amis : ['Tom', 'Ines']`, `Vous connaissez peut-etre : ['Noah']`, puis une ligne par personne (Lea 2, Tom 3, Ines 3, Noah 4, Jade 2, Adam 3, Lina 2, Hugo 1), et `Suggestions pour Sam : ['Lina', 'Noah', 'Adam']`.
