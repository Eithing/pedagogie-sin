---
titre: "Le parking s'agrandit : la fiche du technicien réseau"
niveau: Term STI2D SIN
sequence: C1
court: Configurer le parking
pronote:
  pour: "TSTI2D2 + TSTI2D3, heure commune (non faite : remplacée le 4 décembre par la reprise des conditions, à replacer si besoin)"
  titre: "C1 Mettre en réseau des objets — Séance notée : configurer le réseau du parking (adresses, masque, passerelle, dépannage)"
  description: "C1, fin de séquence, heure commune D2 + D3, sur table, sans PC : attribuer une adresse IP à de nouvelles machines, remplir leur fiche de configuration (masque, passerelle), dépanner trois pings. Défis bonus pour ceux qui finissent tôt. Fiche notée /20."
type: cours
duree: 55 min
bareme: 20
illustration: img/reseau/rues-parking.svg
accroche: "Trois nouvelles machines arrivent au parking. Le technicien est absent : c'est vous qui les branchez. Une adresse, un masque, une passerelle, et ça doit marcher du premier coup."
competences: [2.4.4b, 3.4.3c, 5.3.4a, CO3.2]
grille:
  - competence: "Choisir une adresse IP valide dans un réseau"
    bo: 3.4.3c
    questions: [1, 7]
    acquis: "donne une adresse libre dans la bonne rue aux trois machines et justifie les deux refus"
    maitrise: "tout juste, y compris le numéro 0 réservé (quiz) ; justifications précises (« déjà prise », « mauvaise rue »)"
  - competence: "Configurer le masque et la passerelle d'une machine"
    bo: 3.4.3c
    questions: [2, 4, 5]
    acquis: "masque juste et passerelle dans la rue de la machine pour au moins deux machines sur trois"
    maitrise: "les trois configurations complètes justes, et les deux questions du quiz"
  - competence: "Diagnostiquer une panne de configuration réseau"
    bo: 3.4.3c
    questions: [3, 6]
    acquis: "prévoit juste le résultat des trois pings et trouve au moins une des deux erreurs avec sa correction"
    maitrise: "les deux erreurs trouvées et corrigées, et le ticket C expliqué par la même rue"
objectifs:
  - Choisir une adresse IP libre dans le bon réseau
  - Remplir la configuration complète d'une machine (adresse, masque, passerelle)
  - Trouver et corriger l'erreur de configuration qui fait échouer un ping
prerequis:
  - "C1 : les quatre règles de la séance du 27 novembre (la rue et le numéro, direct ou routeur, la passerelle, l'aller et le retour)"
preparation:
  - "Imprimer la fiche d'activités (1 par élève) et **écrire le nom de chaque élève en haut de sa fiche**, puis poser les fiches sur les tables **avant** l'arrivée des élèves, en rangées face au tableau (plan de classe : séparer ceux qui se chamaillent, alterner D2 et D3) ; déposer le PDF sur l'ENT pour les absents"
  - "Prévoir des stylos verts pour la correction ; les réponses s'écrivent au bleu ou au noir"
  - "Écrire au tableau, avant l'entrée : « 3 missions + 1 quiz. Seul, en silence. Fini en avance ? Les défis ★ » et « Sacs par terre, téléphones dans le sac »"
  - "Lire la fiche « contexte » (`CONTEXTE_TermSIN_Reseau_Config`) : présentation, plan de bataille et gestion des rapides"
---

::: prof
**Pourquoi cette séance.** C'est la note qui ferme C1 (prévue comme « TP noté de configuration » le 4 décembre). Elle reste **sur table, sans PC**, avec le cadre qui a tenu le 27 : chacun seul, en silence, une mission à la fois, réponses au bleu, correction au vert (seul le bleu compte).

**La différenciation, sans décourager les autres.** Le 27, certains ont fini très vite et se sont mis à déranger. Cette fois, chaque mission se termine par un **défi ★**, et une **mission expert** suit la mission 3. Les règles, à annoncer telles quelles :

- la fiche est **sur 20 sans les défis** : on peut avoir 20 sans en faire un seul ;
- chaque défi réussi rapporte **+0,5 point**, jusqu'à **+2**, et la note ne dépasse pas 20 ;
- on ne commence un défi **qu'une fois la mission finie** ; pendant la correction au tableau, tout le monde pose le stylo bleu, défis compris.

Ceux qui peinent ne voient pas les autres « avancer » : tout le monde fait la même mission en même temps, seuls les rapides ont un travail en plus. Ce qui compte pour eux, c'est d'avoir **de quoi faire** jusqu'à la correction.

**Évaluation par compétences** : on note **un niveau par compétence** (0 non acquis, 1 en cours, 2 acquis, 3 maîtrisé), à partir de la mission et des questions du quiz qui s'y rattachent. Le tableur `GRILLE_COURS_TermSIN_Reseau_Config.xlsx` (dossier prof) calcule la note sur 20 et donne le tableau des compétences par élève, D2 et D3 mêlés. Les **défis ★** ne changent pas les niveaux : on ajoute le bonus à la main sur la note du tableur (+0,5 par défi réussi, +2 au plus, plafond 20).

**Note** : c'est une note de C1 à part entière (elle ne remplace pas celle du 27).
:::

::: prof Barème
<!-- grille -->

| Mission | Questions | Compétence |
| :--- | :--- | :--- |
| 1. Une adresse pour chaque machine | Q1, quiz Q7 | Choisir une adresse IP valide |
| 2. La fiche de configuration | Q2, quiz Q4 et Q5 | Configurer masque et passerelle |
| 3. Les tickets de panne | Q3, quiz Q6 | Diagnostiquer une panne |
| Défis ★ (bonus) | défis 1 à 3 et mission expert | +0,5 chacun, ajoutés à la note, plafond 20 |
:::

::: prof Corrigé des défis
- **Défi 1** : dans une rue /24, on a les numéros de 0 à 255. On n'utilise ni 0 (le nom de la rue) ni 255 (l'adresse « à tout le monde ») : il reste **254** adresses, dont une pour le routeur, donc **253** autres machines.
- **Défi 2** : avec le masque `255.255.0.0`, seuls les **deux** premiers nombres donnent la rue : `192.168.0.0`. La borne croirait que toutes les adresses `192.168.x.x` sont dans sa rue et leur parlerait directement, sans passer par le routeur.
- **Défi 3** : oui. La Supervision et la borne sont dans la **même rue** : le ping passe directement par le switch, sans passerelle. La passerelle manquante ne se voit que pour sortir de la rue (vers l'accueil, par exemple).
- **Mission expert** : a) `172.16.5.1` (une adresse de la nouvelle rue, souvent le numéro 1) ; b) adresse `172.16.5.x` (x de 2 à 254), masque `255.255.255.0`, passerelle `172.16.5.1` ; c) **un seul** routeur, qui a une porte dans chaque rue.
:::

## Présentation

::: slide 5 min | Le parking s'agrandit
![](img/reseau/rues-parking.svg){width=78%}

Arrivent cette semaine : une **borne de recharge** et une **deuxième caméra** côté parking, un **deuxième poste** à l'accueil. Le technicien est absent : vous les configurez.
:::

::: dire
**Présentation au tableau (3 min, voir la fiche contexte)** : « Quand une entreprise installe une caméra, une borne, un ordinateur, quelqu'un doit lui donner son adresse, son masque et sa passerelle. Si une seule des trois est fausse, l'appareil est branché, allumé… et ne parle à personne. C'est le premier travail d'un technicien réseau, et c'est votre note de fin de séquence. »

**Le contrat, en 1 minute** : « Trois missions et un quiz, seul, en silence. Réponses au bleu, correction au vert : seul le bleu compte. La fiche est sur 20. Ceux qui finissent une mission en avance font le défi ★ : un demi-point de bonus chacun. Pas de défi tant que la mission n'est pas finie. »
:::

::: slide 5 min | Les quatre règles du 27 novembre | fiche
| Règle | En une phrase |
| :--- | :--- |
| 1. La rue et le numéro | `192.168.20.11` (masque /24) : rue `192.168.20.0`, numéro 11. |
| 2. Direct ou routeur | Même rue : direct (switch). Autre rue : par le routeur. |
| 3. La passerelle | L'adresse du routeur **dans la rue de la machine**. |
| 4. L'aller et le retour | Un ping a besoin d'une passerelle des deux côtés (si les rues sont différentes). |

**Le masque /24** s'écrit aussi `255.255.255.0` : « les trois premiers nombres donnent la rue ».
:::

::: dire
Faire dire chaque règle par un élève différent, D2 puis D3, **sans regarder la fiche**, puis la montrer. Au tableau, écrire `/24 = 255.255.255.0` et le laisser toute l'heure.
:::

## Mission 1 : une adresse pour chaque machine

::: activite 10 min | Mission 1 : une adresse pour chaque machine | individuel
Seul, en silence, au stylo bleu. Lisez le plan d'adressage, puis donnez une adresse à chaque nouvelle machine. Fini ? Le défi ★ 1.
:::

::: tableau Le plan d'adressage actuel (masque /24) | fiche
| Rue du parking `192.168.20.0` | | Rue de l'accueil `10.0.0.0` | |
| :--- | :--- | :--- | :--- |
| Routeur (porte parking) | `192.168.20.1` | Routeur (porte accueil) | `10.0.0.1` |
| Supervision | `192.168.20.2` | Poste de l'accueil 1 | `10.0.0.25` |
| Capteur P01 | `192.168.20.11` | Caisse | `10.0.0.30` |
| Capteur P02 | `192.168.20.12` | Imprimante | `10.0.0.40` |
| Caméra 1 | `192.168.20.50` | | |

**Une bonne adresse** : la rue de la machine ; un numéro entre 2 et 254 ; un numéro **pas déjà pris**.
:::

:::: question 1 [5 pt]
**a)** Donnez une adresse à chaque nouvelle machine.

| Nouvelle machine | Où ? | Son adresse |
| :--- | :--- | :---: |
| Borne de recharge | parking | |
| Caméra 2 | parking | |
| Poste de l'accueil 2 | accueil | |

**b)** Un camarade propose ces adresses. Pour chacune : acceptée ou refusée, et pourquoi ?

| Proposition | Acceptée ou refusée ? Pourquoi ? |
| :--- | :--- |
| Caméra 2 : `192.168.20.50` | |
| Poste de l'accueil 2 : `192.168.20.60` | |

**★ Défi 1 (bonus) : seulement si la mission 1 est finie**

Combien de machines, routeur **non compris**, peut-on brancher au maximum dans la rue du parking ? Expliquez votre calcul.

::: zone 2
:::
::::

::: reponse 0
a) Toute adresse libre de la bonne rue : par exemple `192.168.20.60` (borne), `192.168.20.51` (caméra 2), `10.0.0.26` (poste 2). Une adresse est fausse si le numéro est déjà pris, vaut 0, 1 ou 255, ou si la rue est fausse. b) Refusée : `.50` est déjà la caméra 1. Refusée : le poste est à l'accueil, il lui faut une adresse `10.0.0.x`. **En cours** : une ou deux adresses justes, ou les refus sans justification. **Acquis** : les trois adresses justes et les deux refus justifiés. **Maîtrisé** : en plus, Q7 juste.
:::

::: dire
Correction au tableau à la fin des 10 minutes : « Stylos bleus posés. » Prendre **plusieurs** réponses pour la borne : « `.60` ? `.13` ? `.200` ? Toutes justes, du moment que la rue est bonne et le numéro libre. » C'est un bon moment pour ceux qui doutent : il n'y a pas une seule bonne réponse.
:::

## Mission 2 : la fiche de configuration

::: activite 9 min | Mission 2 : la fiche de configuration | individuel
Seul, en silence. Remplissez le masque et la passerelle de chaque nouvelle machine. Fini ? Le défi ★ 2.
:::

:::: question 2 [6 pt]
Reprenez vos adresses de la mission 1.

| Machine | Adresse (mission 1) | Masque | Passerelle |
| :--- | :---: | :---: | :---: |
| Borne de recharge | | | |
| Caméra 2 | | | |
| Poste de l'accueil 2 | | | |

**★ Défi 2 (bonus) : seulement si la mission 2 est finie**

Masque `255.255.0.0` pour la borne `192.168.20.60` : quelle serait sa « rue » ? Quel problème ?

::: zone 2
:::
::::

::: reponse 0
Masque `255.255.255.0` pour les trois . Passerelle `192.168.20.1` pour la borne et la caméra 2, `10.0.0.1` pour le poste de l'accueil 2. Accepter `/24` pour le masque. Erreur typique : la passerelle `10.0.0.1` pour la borne (« le routeur de là où je veux aller »). **En cours** : masques justes, passerelles fausses ou absentes. **Acquis** : deux configurations complètes justes sur trois. **Maîtrisé** : les trois, plus Q4 et Q5.
:::

## Mission 3 : les tickets de panne

::: slide 3 min | Dépanner en trois questions | fiche
1. Les deux machines sont-elles dans la **même rue** ? Si oui : direct, la passerelle ne sert pas.
2. Sinon, l'**expéditeur** a-t-il la bonne passerelle (aller) ?
3. Le **destinataire** a-t-il la bonne passerelle (retour) ?

Une adresse dans la **mauvaise rue** ou une passerelle d'une **autre rue** : la machine ne peut parler à personne hors de sa rue.
:::

::: dire
**Exemple au tableau (1 min)** : « La caisse `10.0.0.30` pingue la Supervision `192.168.20.2`. Même rue ? Non. La caisse a `10.0.0.1` : l'aller passe. La Supervision a `192.168.20.1` : le retour passe. Ping réussi. »
:::

::: activite 12 min | Mission 3 : les tickets de panne | individuel
Seul, en silence. Trois tickets de panne. Pour chacun : le ping réussit-il ? Si non, quelle erreur, et comment la corriger ? Fini ? Le défi ★ 3, puis la mission expert.
:::

::: tableau Les trois tickets | fiche
| Ticket | Le ping | Configuration relevée |
| :--- | :--- | :--- |
| **A** | Borne → Poste de l'accueil 1 | Borne : `192.168.20.60`, passerelle `10.0.0.1` · Accueil 1 : `10.0.0.25`, passerelle `10.0.0.1` |
| **B** | Supervision → Poste de l'accueil 2 | Supervision : `192.168.20.2`, passerelle `192.168.20.1` · Accueil 2 : `10.0.1.26`, passerelle `10.0.0.1` |
| **C** | Caméra 2 → Supervision | Caméra 2 : `192.168.20.51`, passerelle `192.168.20.1` · Supervision : `192.168.20.2`, passerelle `192.168.20.1` |
:::

:::: question 3 [5 pt]
| Ticket | Le ping réussit ? | L'erreur et sa correction (ou « aucune ») |
| :---: | :---: | :--- |
| A | | |
| B | | |
| C | | |

**★ Défi 3 (bonus) : seulement si la mission 3 est finie**

On efface la passerelle de la borne (`192.168.20.60`). Un ping de la borne vers la Supervision réussit-il encore ? Et vers le poste de l'accueil 1 ? Justifiez.

::: zone 2
:::

**★ Mission expert (bonus) : le parking ouvre une troisième rue**

Les bornes de recharge auront leur propre rue, `172.16.5.0` (masque /24), reliée au **même** routeur par une troisième porte.

**a)** Quelle adresse proposez-vous pour la nouvelle porte du routeur ? **b)** Écrivez la configuration complète d'une borne de cette rue (adresse, masque, passerelle). **c)** Un ping d'une borne vers l'accueil passe par combien de routeurs ?

::: zone 4
:::
::::

::: reponse 0
**A** : non ; la passerelle de la borne est dans la rue de l'accueil ; il faut `192.168.20.1`. **B** : non ; l'adresse du poste 2 n'est pas dans la rue de l'accueil (`10.0.1.x`) ; il faut `10.0.0.26` par exemple. **C** : oui, même rue, envoi direct ; aucune erreur. **En cours** : les pings prévus sans erreur trouvée. **Acquis** : les trois pings justes et une erreur trouvée et corrigée. **Maîtrisé** : les deux erreurs corrigées, C justifié par la même rue, et Q6 juste.
:::

## Bilan

::: retenir 5 min
- La configuration d'une machine, c'est trois choses : une [[adresse]] libre dans sa rue, le [[masque]] (`255.255.255.0` pour un /24) et la [[passerelle]].
- La passerelle est toujours l'adresse du routeur dans la [[même rue]] que la machine.
- Pour dépanner un ping : même rue ? sinon, la passerelle de l'[[aller]], puis celle du [[retour]].
:::

::: activite 6 min | Quiz de sortie | individuel | projeter
Seul, sur la fiche. Puis on sort en me donnant sa fiche à la porte.
:::

::: question 4 [1 pt]
Le masque `255.255.255.0` veut dire…

- [x] les trois premiers nombres donnent la rue
- [ ] la machine a le numéro 255
- [ ] la machine n'a pas de passerelle
{.ligne}
:::

::: reponse 0
`255.255.255.0` = /24 : les trois premiers nombres donnent le réseau (la rue).
:::

::: question 5 [1 pt]
Une imprimante `10.0.0.40` peut avoir pour passerelle…

- [ ] `192.168.20.1`
- [x] `10.0.0.1`
- [ ] `10.0.0.40`
{.ligne}
:::

::: reponse 0
`10.0.0.1` : la porte du routeur dans la rue de l'imprimante.
:::

::: question 6 [1 pt]
Deux machines de la même rue se parlent…

- [x] par le switch, directement
- [ ] par le routeur
- [ ] par Internet
{.ligne}
:::

::: reponse 0
Même rue : directement, par le switch.
:::

::: question 7 [1 pt]
Une caméra a l'adresse `192.168.20.0`. Est-ce une bonne adresse ?

- [ ] oui
- [x] non : le numéro 0 désigne la rue elle-même
- [ ] oui, si la passerelle est bonne
{.ligne}
:::

::: reponse 0
Non : le numéro 0 est réservé au nom du réseau (la rue).
:::

::: dire
Se placer à la porte : chacun sort en donnant sa fiche. « C1 est finie : vous savez configurer un réseau. La semaine prochaine, C2 : on fait parler les machines entre elles, le client et le serveur. »
:::
