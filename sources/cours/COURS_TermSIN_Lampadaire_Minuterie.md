---
titre: "Le piéton dans le noir : 15 minutes de cours, 30 minutes pour programmer la minuterie"
niveau: Term STI2D SIN
sequence: T2
court: Lampadaire minuterie
pronote:
  - pour: "TSTI2D1 (vendredi 4 décembre, 12 h)"
    titre: "T2 Traiter l'information par programme — Séance : la minuterie du lampadaire (temporisation non bloquante, Wokwi)"
    description: "T2, fin de séquence : 15 min de cours au tableau (compter le temps avec time.time(), pourquoi sleep bloque la carte), puis 30 min : exécuter la minuterie à la main, tournoi des bugs, programmer et tester la minuterie sur Wokwi. Fiche notée /20, avec visas du professeur."
type: cours
duree: 55 min
bareme: 20
illustration: img/lampadaire/minuterie.svg
accroche: "Le piéton passe, la lampe s'allume à fond… et retombe une seconde plus tard. Il finit l'allée dans le noir. Il manque au programme une chose : compter le temps."
competences: [CO5.8-SIN2, 2.4.3b, 4.3.5a, 4.3.5c]
objectifs:
  - Mesurer une durée dans un programme avec l'heure de la carte (`time.time()`)
  - Expliquer pourquoi `time.sleep()` bloque la carte, et le chronomètre non
  - Exécuter à la main une minuterie et prévoir l'état de la lampe
  - Programmer, tester et mettre au point la minuterie sur Wokwi
prerequis:
  - "T2 : variable, if / elif / else, grand N = nuit (séances « lampadaire » précédentes)"
fichiers: [fichiers/lampadaire_minuterie/lampadaire_minuterie.py]
preparation:
  - "Imprimer la fiche d'activités (1 par élève) et **écrire le nom de chaque élève en haut de sa fiche** : en entrant, chacun cherche sa fiche, et sa place (plan de classe) ; déposer le PDF sur l'ENT pour les absents"
  - "Imprimer la grille des visas (bloc prof ci-dessous) ou l'écrire sur la liste d'appel"
  - "Mettre à disposition `lampadaire_minuterie.py` (nouveau, dans le dossier de cette séance) et le circuit **déjà connu** `circuit_lampadaire_jour_nuitv2.json` (dossier `output/Term_STI2D_SIN/T2_Programmer_un_uC/eleve/T2_Distanciel_Lampadaire-programme-jour-nuit/` ; dans Pronote, rattacher le fichier déjà déposé)"
  - "Ouvrir Wokwi à l'avance sur le poste du professeur, circuit et programme chargés ; postes élèves allumés, écrans éteints pendant le cours"
  - "Lire la fiche « contexte » (`CONTEXTE_TermSIN_Lampadaire_Minuterie`) : présentation au tableau et plan de bataille"
---

::: prof
**Pourquoi cette séance.** Elle ferme T2 (fin le 4 décembre) avec ce qui manquait : la **temporisation non bloquante**. Même format que « Panne dans l'allée », qui a bien marché avec les D1 : **15 minutes de cours** au tableau, puis **30 minutes d'activité** en trois étapes, chacune validée par un **visa**. Séance des D1 (vendredi 4 décembre). Les D3, qui avaient peu avancé le 24 novembre, reprennent « le lampadaire pas à pas » le 1er décembre : ils ne font pas la minuterie.

**Contre les fiches qui « disparaissent »** (comme la semaine dernière) : fiche au nom de l'élève posée sur sa table ; visa paraphé sur la fiche **et** coché sur votre grille ; sortie à la porte, fiche dans votre main. Une fiche non rendue garde la moitié des points des étapes visées, rien d'autre.

**Pour les rapides** : la question 6 (afficher le temps qui reste, la vraie « mise au point » par le moniteur série) est faite pour eux. Ceux qui n'y arrivent pas peuvent quand même avoir 17 sur 20. **Ajouté le 2 décembre pour l'élève très rapide des D1** : trois défis ★ bonus, sur la fiche seulement (jamais projetés), +0,5 chacun, note plafonnée à 20 : le fondu, un premier **objet** en Python (une classe `Minuterie`, dans le même outil que la classe) et la même décision écrite en **C++** sur papier. Corrigé dans le bloc prof qui les suit.

**Programme de la solution testé dans Wokwi** : voir la fin de la fiche contexte (cliquer sur le détecteur de présence pendant la simulation, puis « Simulate motion »).
:::

::: prof Grille des visas (à recopier sur la liste d'appel)
| Élève | Visa 1 : à la main (5 pt) | Visa 2 : les bugs (4 pt) | Visa 3 : Wokwi (6 pt) | Fiche rendue |
| :--- | :---: | :---: | :---: | :---: |
| … | ☐ | ☐ | ☐ | ☐ |

Le visa se donne quand l'étape est **faite** (même avec des erreurs) : il note l'effort. Les points se calculent à la correction de la fiche ; pour une fiche perdue, on compte la moitié des points des étapes visées.
:::

::: prof Barème
| Étape | Questions | Ce qui est évalué | Points |
| :--- | :--- | :--- | :---: |
| Cours | Q1, Q2 | Calcul d'une durée ; sleep bloquant (questions éclair) | 2 |
| 1. La minuterie à la main | Q3 | Tableau de 5 tours de boucle | 5 |
| 2. Le tournoi des bugs | Q4 | Quatre erreurs corrigées | 4 |
| 3. Programmer sur Wokwi | Q5 | Deux lignes écrites, testées, validées à l'écran | 6 |
| 3 bis. Le compte à rebours | Q6 | Temps restant affiché dans le moniteur série | 3 |
| **Total** | | | **20** |
:::

## Présentation

::: slide 5 min | Le piéton dans le noir
![](img/lampadaire/couverture.svg){width=60%}

« La lampe passe bien à 100 % quand quelqu'un arrive… et **retombe aussitôt** à 30 %. Les gens finissent l'allée dans le noir. »
:::

::: dire
**Présentation au tableau (3 min, voir la fiche contexte)** : « Dans les cages d'escalier, la lumière reste allumée quelques minutes après qu'on a appuyé : c'est une **minuterie**. Notre lampadaire n'en a pas : il voit le piéton, puis il l'oublie dès qu'il ne le voit plus. Aujourd'hui, on lui apprend à **compter le temps**. C'est la dernière pièce du lampadaire : après, il est complet. »

**Les règles, en 1 minute** (les écrire dans un coin du tableau) : « 15 minutes de cours, écrans éteints. Puis trois étapes, un visa à chaque étape. On sort en me donnant sa fiche à la porte. »
:::

## 15 minutes de cours

::: slide 5 min | Compter le temps : le ticket de parking | fiche
| Au parking | Dans le programme |
| :--- | :--- |
| L'horloge de l'entrée | `maintenant = time.time()` : l'heure de la carte, en secondes |
| On **note** l'heure d'entrée sur le ticket | `t_passage = maintenant` (seulement quand quelqu'un passe) |
| Temps passé = heure de sortie − heure d'entrée | `maintenant - t_passage` |
| Moins de 10 min ? Gratuit | `if maintenant - t_passage < DUREE:` |

On ne compte pas les secondes une par une : on **note une heure**, puis on **fait une soustraction**.
:::

::: dire
**Au tableau** : dessiner un ticket de parking : « Entrée : 14 h 05 ». « À la sortie, la machine ne vous a pas surveillé pendant tout ce temps. Elle fait juste : heure de sortie moins heure d'entrée. » Écrire en dessous : `t_passage = 205`, `maintenant = 212`, et faire dire à la classe : 212 − 205 = 7 secondes. « 7 est plus petit que 10 ? Oui : la lampe reste à 100 %. »
:::

::: activite 2 min | Question éclair : le chronomètre | individuel | projeter
Répondez sur la fiche, sans parler. Main levée au signal.
:::

::: question 1 [1 pt]
`DUREE = 10`, `t_passage = 205` et `maintenant = 212`. Le test `maintenant - t_passage < DUREE` est-il vrai ? Que fait la lampe (la nuit) ?

- [x] Vrai : 7 < 10, la lampe reste à 100 %
- [ ] Faux : la lampe repasse à 30 %
- [ ] On ne peut pas savoir sans attendre 10 secondes
:::

::: reponse 0
212 − 205 = **7 s**, et 7 < 10 : le test est **vrai**, la lampe reste à 100 %.
:::

::: slide 6 min | Pourquoi pas time.sleep(10) ? | fiche
![](img/lampadaire/minuterie.svg){width=88%}

- `time.sleep(10)` : la carte **s'endort** 10 s. Elle ne lit plus le capteur, ne voit plus personne. Si le jour se lève, elle ne le voit pas. On dit que `sleep` est **bloquant**.
- Le **chronomètre** : la boucle continue de tourner 5 fois par seconde ; à chaque tour, la carte regarde l'heure et **décide**. Elle reste **réveillée** : c'est une temporisation **non bloquante**.
:::

::: dire
**À dire** : « Imaginez un vigile qui, dès qu'il voit quelqu'un, ferme les yeux 10 secondes. Pendant ce temps, il peut entrer n'importe qui. C'est `sleep`. Le bon vigile garde les yeux ouverts et regarde sa montre. »

**Sur le schéma** : suivre la courbe du doigt : le piéton passe de 205 à 207 s, la lampe monte à 100 % ; **10 s après le dernier passage vu**, à 217 s, elle redescend à 30 %.
:::

::: tableau Mémo Python | papier
| Idée | Comment on l'écrit | Ce que ça veut dire |
| :--- | :--- | :--- |
| L'heure de la carte | `maintenant = time.time()` | Range l'heure actuelle (en secondes) dans la boîte. |
| Noter un instant | `t_passage = maintenant` | Le « ticket d'entrée ». |
| Une durée | `maintenant - t_passage` | Le temps passé depuis cet instant. |
| Décider | `if …:` `elif …:` `else:` | si · sinon, si · sinon (avec les deux-points) |
| Répéter | `while True:` | Recommence les lignes décalées (4 espaces). |
:::

::: activite 2 min | Question éclair : le vigile qui dort | individuel | projeter
Répondez sur la fiche, sans parler. Main levée au signal.
:::

::: question 2 [1 pt]
Un programme allume la lampe à 100 %, puis fait `time.sleep(10)`. Un deuxième piéton arrive 5 s plus tard. Que se passe-t-il ?

- [ ] La carte le voit et relance les 10 secondes
- [x] La carte dort : elle ne le voit pas
- [ ] La lampe s'éteint
:::

::: reponse 0
Pendant `sleep`, la carte ne lit plus rien : elle **ne voit pas** le deuxième piéton. C'est pour cela qu'on utilise un chronomètre.
:::

## 30 minutes pour programmer

::: activite 8 min | Étape 1 : la minuterie à la main | individuel
Voici le programme complet. Il fait nuit tout le temps ($N$ = 3 900). Remplissez le tableau tour par tour, puis levez la main : visa 1.
:::

::: tableau La minuterie (DUREE = 10, N_SEUIL = 3413, t_passage = -100 au départ) | fiche
```python
while True:
    n = capteur.read()
    presence = pir.value()
    maintenant = time.time()
    if presence == 1:
        t_passage = maintenant
    if n < N_SEUIL:
        regler_lampe(0)
    elif maintenant - t_passage < DUREE:
        regler_lampe(100)
    else:
        regler_lampe(30)
```
:::

::: question 3 [5 pt]
Complétez une ligne par tour de boucle, **de haut en bas** (`t_passage` garde sa valeur d'un tour à l'autre).

| `maintenant` | `presence` | `t_passage` | `maintenant - t_passage` | Lampe (%) |
| :---: | :---: | :---: | :---: | :---: |
| 200 | 0 | | | |
| 205 | 1 | | | |
| 207 | 1 | | | |
| 212 | 0 | | | |
| 218 | 0 | | | |

☐ Visa 1 du professeur
:::

::: reponse 0
| `maintenant` | `t_passage` | écart | Lampe |
| :---: | :---: | :---: | :---: |
| 200 | −100 | 300 | 30 % |
| 205 | 205 | 0 | 100 % |
| 207 | 207 | 0 | 100 % |
| 212 | 207 | 5 | 100 % |
| 218 | 207 | 11 | 30 % |

1 pt par ligne juste. Le piège : à 212 et 218 s, `t_passage` **garde** 207 (personne n'est passé).
:::

::: dire
Passer **d'abord** aux élèves qui n'ont rien écrit après 2 minutes : « Ligne 1 : `presence` vaut 0, donc on ne touche pas au ticket : `t_passage` vaut toujours −100. 200 moins −100 ? » Visa dès que le tableau est rempli. Correction express au tableau (1 min), surtout la ligne 212 : « Personne n'est passé : le ticket ne change pas. »
:::

::: activite 5 min | Étape 2 : le tournoi des bugs | individuel
Quatre manches, une erreur par manche. Écrivez la ligne corrigée. Au signal, toute la classe lève sa fiche : un point au tableau par bonne réponse. Puis visa 2.
:::

::: tableau Manches 1 et 2 | fiche
```python
t_passage = time.time                  # manche 1 : TypeError au passage

elif maintenant - t_passage > DUREE:   # manche 2 : 100 % quand il n'y a personne
    regler_lampe(100)
```
:::

::: tableau Manches 3 et 4 | fiche
```python
if presence == 1:                      # manche 3 : la lampe reste
    print("passage")                   # toujours a 100 %
t_passage = maintenant

DUREE = 10                             # manche 4 : le gardien veut 2 minutes
```
:::

::: question 4 [4 pt]
Pour chaque manche, réécrivez la ligne corrigée.

☐ Visa 2 du professeur
:::

::: reponse 4
1 : `t_passage = time.time()` (sans parenthèses, on range la fonction au lieu de l'heure, et la soustraction plante) · 2 : `elif maintenant - t_passage < DUREE:` · 3 : `    t_passage = maintenant`, décalée de 4 espaces sous le `if` (sinon le ticket est refait à chaque tour, même sans personne) · 4 : `DUREE = 120`. (1 pt par manche)
:::

::: activite 17 min | Étape 3 : programmer sur Wokwi | binome
Allumez l'écran. Chargez le circuit de la semaine dernière et `lampadaire_minuterie.py`. Remplacez les deux lignes marquées TODO, testez la nuit avec un piéton, puis appelez le professeur : visa 3. Les plus rapides : le compte à rebours (question 6).
:::

::: tableau Wokwi en quatre gestes | fiche
1. **Barre d'adresse** : `wokwi.com/projects/new/micropython-esp32`. Pas de compte.
2. `circuit_lampadaire_jour_nuitv2.json` (Bloc-notes, **Ctrl + A**, **Ctrl + C**) dans l'onglet `diagram.json` (**Ctrl + A**, **Ctrl + V**).
3. Même chose : `lampadaire_minuterie.py` dans l'onglet `main.py`.
4. **▶** lance, **■** arrête. On modifie **à l'arrêt**. Capteur de lumière réglé sur **nuit** (5 lux) ; pour faire passer un piéton, cliquez sur le détecteur de présence, puis **Simulate motion**.
:::

::: tableau Si ça ne marche pas | fiche
| Ce que je vois | Ce que je fais |
| :--- | :--- |
| `SyntaxError` et un numéro de ligne | Deux-points oubliés, ou parenthèses de `time.time()`. |
| `IndentationError` | `t_passage = maintenant` doit être décalé de 4 espaces sous le `if`. |
| La lampe reste toujours à 100 % | Le ticket est refait à chaque tour : la ligne est-elle bien **sous** le `if presence == 1:` ? |
| La lampe ne passe jamais à 100 % | Le signe : `<` et pas `>`. Le capteur est-il réglé sur nuit ? |
:::

::: question 5 [6 pt]
**a)** Recopiez les deux lignes que vous avez écrites à la place des TODO.

**b)** Faites passer un piéton. Combien de temps, environ, la lampe reste-t-elle à 100 % après la fin du passage ? Que se passe-t-il si un deuxième piéton arrive pendant ce temps ?

☐ Visa 3 du professeur, sur l'écran : 100 % pendant environ 10 s après le passage, puis 30 %.
:::

::: reponse 4
```python
    if presence == 1:
        t_passage = maintenant
    ...
    elif maintenant - t_passage < DUREE:
```
Le ticket sous le `if` (1 pt) ; le test du chronomètre (2 pt) ; b) environ 10 s, et un nouveau passage **relance** les 10 secondes (1 pt) ; validé à l'écran (2 pt).
:::

::: question 6 [3 pt]
**Mise au point.** Le technicien veut voir, dans le moniteur série, le temps qui reste avant que la lampe redescende. **a)** Écrivez une ligne `print` qui affiche `reste` puis ce temps, en secondes. **b)** Où la placez-vous pour qu'elle ne s'affiche que pendant les 10 secondes ?
:::

::: reponse 3
a) `print("reste", DUREE - (maintenant - t_passage), "s")` (2 pt). b) Dans le bloc du `elif` du chronomètre, sous `regler_lampe(100)`, avec le même décalage (1 pt).
:::

::: dire
Geste par geste au début, **mains levées** quand le circuit est chargé. Montrer une fois, au vidéoprojecteur, comment faire passer un piéton (clic sur le détecteur, **Simulate motion**). Au bout de 3 minutes, aller d'abord aux postes sans carte à l'écran. Le visa 3 se donne **devant l'écran**, en faisant passer le piéton vous-même.
:::

## Bilan

::: retenir 4 min
- Pour mesurer une durée, on [[note une heure]] (`t_passage = time.time()`), puis on fait une [[soustraction]] : `maintenant - t_passage`.
- `time.sleep()` est [[bloquant]] : la carte dort et ne voit plus rien.
- Le chronomètre est [[non bloquant]] : la boucle continue de lire les capteurs et de décider.
- Un `print` dans le [[moniteur série]] permet de voir ce que fait le programme : c'est la mise au point.
:::

::: dire
Lire et commenter la trace écrite avec eux (3 min ; elle est déjà complète sur leur fiche) : « Votre lampadaire est complet : il lit la lumière, il voit les piétons, il compte le temps. C'est la fin de T2. » Puis **se placer à la porte** : chacun sort en donnant sa fiche (2 min). Cocher « Fiche rendue » sur la grille au fur et à mesure.
:::

::: slide 1 min | ★ Fini en avance ? Les bonus
- **A.** Le fondu : la lampe descend par paliers.
- **B.** Votre premier **objet** : une classe `Minuterie`.
- **C.** Le même programme en **C++**, sur papier.

À la fin de votre fiche. +0,5 point chacun, la note ne dépasse pas 20.
:::

::: dire
Cette diapo ne sert qu'aux élèves qui ont fini la question 6 : la laisser affichée pendant que les autres terminent, ou la passer. Le bonus est sur leur fiche, après la trace écrite.
:::

::: tableau ★ Bonus : seulement si la question 6 est finie | papier
Trois défis au choix, dans l'ordre que vous voulez, à écrire **au dos de la fiche**. Chacun rapporte **+0,5 point** s'il est juste ; la fiche est sur 20 sans eux, et la note ne dépasse pas 20.

**★ A. Le fondu.** Au lieu de tomber d'un coup de 100 % à 30 %, la lampe descend par paliers pendant 3 secondes : 100, 77, 54, puis 30 %. Modifiez la décision (indice : un `elif` de plus, avec `DUREE + 3`).

**★ B. Votre premier objet.** Un vrai programme a souvent plusieurs minuteries (lampe, porte, alarme). Plutôt que de recopier `t_passage` et le test à chaque fois, on fabrique un **objet** : une boîte qui range ses données **et** ce qu'elle sait faire. Recopiez cette classe au-dessus du `while True:`, puis utilisez-la à la place de `t_passage`. Enfin, ajoutez une méthode `reste(self, maintenant)` qui renvoie le temps restant, et servez-vous-en pour la question 6.

```python
class Minuterie:
    def __init__(self, duree):          # fabrique une minuterie
        self.duree = duree              # chaque objet a SA duree
        self.t_depart = -1000           # et SON heure de depart

    def declencher(self, maintenant):   # quelqu'un passe
        self.t_depart = maintenant

    def active(self, maintenant):       # True pendant duree secondes
        return maintenant - self.t_depart < self.duree


minuterie = Minuterie(DUREE)            # on fabrique UN objet
```

**★ C. Le même programme en C++.** Les cartes Arduino se programment souvent en C++. Les idées sont les mêmes ; l'écriture change : `;` à la fin de chaque ligne, `{ }` au lieu des deux-points et du décalage, `else if` au lieu de `elif`, et l'heure de la carte en **millisecondes** avec `millis()`. Sur papier, écrivez les lignes qui manquent :

```cpp
const int N_SEUIL = 3413;
const unsigned long DUREE = 10000;      // 10 s, en millisecondes
unsigned long t_passage = 0;

void loop() {
  int n = analogRead(34);
  int presence = digitalRead(27);
  unsigned long maintenant = millis();
  // a completer : le ticket, puis la decision (reglerLampe(0), 100 ou 30)

  delay(200);
}
```
:::

::: prof Corrigé des bonus (+0,5 chacun, note plafonnée à 20)
**A. Le fondu** (MicroPython sur ESP32 : `time.time()` donne des secondes entières, d'où les paliers) :

```python
    elif maintenant - t_passage < DUREE:
        regler_lampe(100)
    elif maintenant - t_passage < DUREE + 3:
        regler_lampe(100 - (maintenant - t_passage - DUREE + 1) * 70 // 3)
    else:
        regler_lampe(30)
```
Écart 10 → 77 %, 11 → 54 %, 12 → 30 %, puis le `else`. Accepter trois `elif` écrits à la main (`== DUREE`, `== DUREE + 1`…) s'ils donnent les bons paliers.

**B. L'objet** : `if presence == 1: minuterie.declencher(maintenant)` et `elif minuterie.active(maintenant):`. La méthode :

```python
    def reste(self, maintenant):
        return self.duree - (maintenant - self.t_depart)
```
puis `print("reste", minuterie.reste(maintenant), "s")`. À lui demander à l'oral : « Comment feriez-vous une deuxième minuterie de 60 s pour la porte ? » Réponse : `minuterie_porte = Minuterie(60)` ; le code de la classe n'est pas recopié. C'est l'idée de l'objet. (Code relu, **pas lancé dans Wokwi**.)

**C. Le C++** :

```cpp
  if (presence == 1) {
    t_passage = maintenant;
  }
  if (n < N_SEUIL) {
    reglerLampe(0);
  } else if (maintenant - t_passage < DUREE) {
    reglerLampe(100);
  } else {
    reglerLampe(30);
  }
```
Accolades et points-virgules justes, `else if`. Écrit sur papier, **pas compilé** : le programme complet demanderait aussi `setup()` et la fonction `reglerLampe`. S'il en veut encore, il peut le finir et le tester sur Wokwi en Arduino (`wokwi.com/projects/new/esp32`).

**Pour aller plus loin, à la maison** (à lui proposer à l'oral) : les énigmes de l'Advent of Code (une par jour en décembre, adventofcode.com) ; les exercices de France-IOI, en Python puis en C++.
:::
