---
type: progression
titre: Enseignement spécifique SIN
classe: TSTI2D2
niveau: Term STI2D — 2I2D, enseignement spécifique SIN
annee: 2026-2027
calendrier: referentiels/calendrier_2026-2027.yaml
programme: referentiels/bo/2i2d_sin_terminale.yaml
catalogue: sources/progression/_catalogue_TermSIN.yaml
fin_cours: 2027-06-11
horaire: "4 h / semaine avec moi : vendredi midi 1 h (heure commune avec TSTI2D3) + vendredi après-midi 3 h"
profondeur: approfondi
pistes:
  - id: classe
    nom: Cours SIN — D2
    resume: vendredi après-midi, 3 h
    creneaux:
      - { jour: vendredi, heures: 3, libelle: "Vendredi après-midi, 3 h" }
  # Projet de 72 h retire le 30 decembre 2026, en attendant l'avis de la tutrice. Pour le remettre :
  # couper le creneau ci-dessus en deux (3 h, puis 1 h), retablir cette piste et la sequence P plus bas.
  # - id: projet
  #   nom: Projet 72 h — D2
  #   resume: vendredi après-midi, 2 h
  #   creneaux:
  #     - { jour: vendredi, heures: 2, du: AAAA-MM-JJ, au: 2027-05-28, libelle: "Vendredi après-midi, 2 h" }
  - id: commun
    partagee: true
sequences:
  - { ref: T0, semaines: 4, etat: fait }
  - ref: T1
    semaines: 7
    etat: fait
    fin: 2026-10-16
    evaluation: "Interrogation sur le CAN et le CNA (sujet B, 40 min, heure commune du vendredi 13 novembre, reportée à cause du blocus) + TP noté Tinkercad « salle serveur, TMP36 » (à distance, le 9 octobre)."
    ressources: [EVAL_TermSIN_CAN, AUTO_TermSIN_TMP36_Tinkercad, AUTO_TermSIN_Cuve_Lissage, AUTO_TermSIN_CAN_CNA_Guide]
  - ref: T2
    semaines: 7
    etat: fait
    debut: 2026-11-06
    fin: 2026-12-18
    ressources: [TP_TermSIN_Lampadaire_Wokwi, AUTO_TermSIN_Lampadaire_Wokwi, AUTO_TermSIN_Lampadaire_Pieton, COURS_TermSIN_Python_Jeu, COURS_TermSIN_Conditions_Parking, TP_TermSIN_Python_Reflexes, TP_TermSIN_Python_Memoire]
  - { ref: TW, semaines: 3, note: "D2 : TP site web en groupes le vendredi après-midi, **à partir de janvier** (3 séances), à présenter à la journée portes ouvertes. Trois séances de 3 h : 1 h en petite salle (un poste pour deux), 2 h au labo (un poste par élève).", ressources: [TP_TermSIN_Web_JeuClics, TP_TermSIN_Web_D2_Concevoir, TP_TermSIN_Web_D2_Construire, TP_TermSIN_Web_D2_Verifier, SEQUENCE_TermSIN_Web] }
  - { ref: TR, semaines: 2, note: "D2 : TP réseau sur simulateur (Filius, Cisco Packet Tracer), avec rappels de cours (modèle OSI, IPv4, IPv6)." }
  - { ref: TB, semaines: 2, note: "D2 : deux TP de la banque des épreuves (ecebac.fr), juste avant les vacances d'hiver. **À choisir** : quels sujets." }
  - { ref: GO, semaines: 1 }
  - { ref: T4, semaines: 5 }
  - { ref: T5, semaines: fin }
  # - { ref: P, piste: projet, semaines: fin }
hors_perimetre:
  - items: [3.4.3b, 5.3.4b]
    raison: "Liaisons série et bus : vus en partie en novembre (TP « chambre froide », I2C pas à pas) ; la séquence T3 est abandonnée le 14 décembre (la tutrice les traite avec D1). **À définir** : faut-il les compléter ?"
  - items: [5.3.2a]
    raison: "Constituants sonores, visuels, tactiles : manipulés en T2 (LED, buzzer, boutons, lampe du lampadaire), sans cours dédié depuis l'abandon de T3. **À définir** : suffisant ?"
  - items: [6.1b]
    raison: "Virtualisation : prévue en C2 (serveur dans une machine virtuelle), remplacée le 14 décembre par le web en classe commune. **À définir** : la placer dans le web ou le réseau ?"
  - items: [6.1a, 6.2a, 6.2b, 6.3a]
    raison: "Se travaillent dans le projet de 72 h, non prévu dans mes créneaux pour l'instant (organisation à voir avec l'équipe)."
annulations:
  - { date: 2026-12-11, raison: "professeur malade" }
journal:
  - date: 2026-10-07
    texte: "Blocus du lycée : plusieurs séances perdues début octobre dans toutes les classes (dates exactes à préciser), aucune note posée. Évaluations programmées avant les vacances de la Toussaint."
  - date: 2026-10-07
    texte: "Mise en forme de la progression. Mini-séquence SysML (T0) faite, non notée. CAN (T1) : cours complet fait, puis exercices Tinkercad en TP (relevés de mesure, quantum). Heure commune avec D3 : révisions et CAN jusqu'à la Toussaint."
  - date: 2026-10-09
    texte: "Blocus : cours en distanciel. Heure commune avec D3 : remédiation CAN en autonomie (« Le CAN pas à pas »). Bloc de 3 h : TP TMP36 sur Tinkercad, noté, en version individuelle à distance (captures d'écran à la place des validations). L'interrogation CAN (sujet B) est reportée au retour en présentiel."
  - date: 2026-10-16
    texte: "Blocus, distanciel. Heure commune avec D3 : entraînement autocorrigé sur le CAN (valeurs propres à chaque élève). Bloc de 3 h : TP « lisser une mesure bruitée » (cuve d'eau de pluie, moyenne glissante, hystérésis) sur Wokwi. Non notés, rendu obligatoire."
  - date: 2026-11-02
    texte: "Retour en présentiel après la Toussaint. Environ trois élèves sur quatre n'ont rien rendu à distance. T1 est close ; l'interrogation CAN (sujet B) est fixée à l'heure commune du vendredi 13 novembre. Heure commune : C0 terminée, C1 (réseau local) démarre le 6 novembre. Bloc de 3 h du 6 novembre : TP « lampadaire autonome » sur Wokwi (T2), dont la partie A reprend le CAN ; non noté."
  - date: 2026-11-06
    texte: "Blocus, distanciel. Heure commune avec D3 : fiche « Le parking connecté » avec un simulateur sans installation à la place de Filius. Bloc de 3 h : TP lampadaire sur Wokwi, individuel, testé le 5 novembre. Non notés, rendu obligatoire. Fiche de révision déposée pour l'évaluation du vendredi 13 novembre."
  - date: 2026-11-09
    texte: "Blocus : distanciel jusqu'à nouvel ordre, et peu de travail rendu le 6 novembre. Vendredi 13 novembre à distance : heure commune « Relier deux réseaux, routeur et passerelle » (nouveau simulateur), puis bloc de 3 h : suite du TP lampadaire sur Wokwi. Révision guidée CAN et CNA laissée en facultatif sur l'ENT. En présentiel : interrogation CAN et CNA (sujet B) à l'heure commune."
  - date: 2026-11-13
    texte: "Toujours en distanciel, et besoin de notes. Vendredi 13 novembre : heure commune, interrogation CAN et CNA à distance, notée (`AUTO_TermSIN_CAN_CNA_Distance`), à la place du sujet B ; bloc de 3 h : TP noté « le lampadaire qui voit les piétons » (`AUTO_TermSIN_Lampadaire_Pieton`, temporisation non bloquante, machine à états, amélioration personnelle). La fiche « routeur et passerelle » est reportée."
  - date: 2026-11-18
    texte: "Plan de rattrapage : T2 close le 13 novembre (lampadaire complet, TP « piéton »). T3 commence le 20 novembre avec le TP noté « chambre froide surveillée » (liaison série, bus I2C, alarme à hystérésis, Wokwi), avant D1 et D3. Heure commune : C1 se termine le 4 décembre (séance notée « routeur et passerelle » le 20 novembre), C2 commence le 11 décembre. Tous les TP et toutes les activités sont désormais notés."
  - date: 2026-11-23
    texte: "Le 20 novembre, peu de travail : le TP « chambre froide » apportait trop de notions d'un coup ; l'heure commune « routeur et passerelle » est restée abstraite. Vendredi 27 novembre : heure commune, reprise sur papier « la passerelle pas à pas » (la box de la maison, jeu des enveloppes), notée /20 et pouvant remplacer la note du 20 ; bloc de 3 h, une heure de reprise « comment deux puces se parlent » (trame série, appel en classe pour l'I2C, complément à 2), notée /20, puis deux heures pour finir le TP du 20 novembre."
  - date: 2026-11-25
    texte: "L'heure commune du 27 novembre devient une enquête par équipes, « panne au parking » (jeu des enveloppes, puis cinq indices pour trouver deux erreurs de passerelle), sur papier, fiche notée /20. Bloc de 3 h : 20 min de rappel de code, bus I2C joué et nombres négatifs (55 min en tout), puis TP noté de 2 h « sauver la chambre froide » en quatre missions sur Wokwi, qui reprend en plus guidé les étapes 4 à 6 du TP du 20 novembre."
  - date: 2026-11-26
    texte: "Bilan du 20 novembre : heure commune très difficile (bavardages, chamailleries ; 14 copies nominatives et 5 sans nom sur 23 présents) ; bloc de 3 h correct mais à relancer souvent (10 rendus sur 12 présents). Vendredi 27 novembre : heure commune sur table, « le réseau du parking en quatre règles » (une règle montrée, un exercice individuel en silence, quatre fois), notée /20, meilleure des deux notes ; bloc de 3 h : retour sur la programmation, que les élèves maîtrisent mal, avec une heure au tableau « Python, le moteur des jeux vidéo » puis le TP noté « le jeu des réflexes » sur Wokwi. Le TP « chambre froide » et la reprise I2C sont reportés."
  - date: 2026-11-29
    texte: "Bilan du 27 novembre : le TP « jeu des réflexes » était correct ; on continue dans ce genre, sans heure de cours avant. Bloc de 3 h du 4 décembre : 15 min au tableau sur les listes (l'« Écho humain »), puis TP noté « Écho, un jeu de mémoire » sur Wokwi (listes, append, boucle for, break). Heure commune : « le parking s'agrandit », note de fin de C1, sur table, avec des défis bonus pour ceux qui finissent vite."
  - date: 2026-12-02
    texte: "Le 27 novembre, les élèves se sont arrêtés vers les missions 4 et 5 du jeu des réflexes. Bloc du 4 décembre : 1re heure pour finir les réflexes (missions 5 et 6), avec un programme de reprise à la mission 5 pour ceux qui ont perdu le leur ; puis « Écho » ramené à 2 h : 5 missions notées /20, score et amélioration en bonus (+1 chacun, note plafonnée à 20), défis non notés pour les plus rapides."
  - date: 2026-12-03
    texte: "Plus de réseau à l'heure commune pour l'instant : C1 s'arrête sur la séance notée du 27 novembre, sans la note de configuration prévue. Vendredi 4 décembre, heure commune : reprise des conditions if / elif / else (« le panneau du parking »), sur table, notée /20 par compétences, car le elif pose problème. La suite de l'heure commune (client / serveur ou suite de la programmation) reste à décider."
  - date: 2026-12-07
    texte: "Le bac blanc de janvier porte sur la logique combinatoire (information d’un collègue). Heure commune des 11 et 18 décembre : séquence CL, logique combinatoire, avec les D3 (3 entrées et plusieurs sorties, NON-ET / NON-OU le 11 ; entraînement noté au format du bac blanc le 18). C1 est close le 4 décembre, C2 décalée à janvier. Bloc de 3 h des 11 et 18 décembre : à décider."
  - date: 2026-12-14
    texte: "Vendredi 11 décembre : professeur malade, ni heure commune ni bloc de 3 h. Finalement, la logique combinatoire du bac blanc est traitée par un collègue avec les trois Terminales : elle sort de mes créneaux (séquences TL et CL retirées). Heure commune : C2 commence le vendredi 18 décembre. Bloc de 3 h : en réalité, la classe est restée sur T2 (programmer un microcontrôleur) jusqu'au 4 décembre (jeu des réflexes et Écho en Python) ; T2 est donc close le 4 décembre et T3 commence vraiment la semaine du 14 décembre (vendredi 18)."
  - date: 2026-12-14
    texte: "Rendez-vous avec la tutrice : la séquence T3 (liaisons série, bus) est abandonnée, la tutrice la fait avec les D1. Nouveau plan, commun aux trois Terminales : TP site web en groupes (4 semaines, lancement le 18 décembre puis 3 séances à la rentrée), pages présentées à la journée portes ouvertes ; TP réseau sur simulateur (2 séances) ; deux TP de bac (banque ecebac) avant les vacances d'hiver ; une séance de préparation au grand oral (date à fixer). L'heure commune suit le même fil en cours sur table."
  - date: 2026-12-14
    texte: "Précision : le web ne commence qu'en janvier pour le TP du vendredi après-midi. Le vendredi 18 décembre, les D2 finissent ce qu'ils ont commencé le 4 décembre (jeu des réflexes, Écho) : T2 se prolonge jusqu'au 18. À l'heure commune du 18, en revanche, premier cours web, le même que pour les D1, pour ne pas créer de décalage."
  - date: 2026-12-15
    texte: "Heure commune du vendredi 18 décembre : premier cours web préparé (HTML, CSS, client / serveur, 55 min, fiche notée /20 par compétences), le même que pour les D1. Fiche de séquence rédigée : 4 cours, et 3 TP en groupes les 8, 15 et 22 janvier."
  - date: 2026-12-17
    texte: "Bloc de 3 h du vendredi 18 décembre : fin d'Écho (45 min), puis TP noté « le jeu de clics » (2 h, HTML, CSS et premiers pas en JavaScript : événements, variables, conditions), dans la suite du premier cours web de l'heure commune. Le TP site web en groupes commence comme prévu en janvier."
  - date: 2026-12-30
    texte: "Séquence web préparée pour la rentrée. Vendredi après-midi, un site par groupe de trois en trois TP : concevoir (8 janvier), assembler et mettre en forme (15), tester et présenter (22). Heure commune : cours 2, 3 et 4 les mêmes jours, identiques à ceux des D1. Tout est évaluable par compétences, sans note annoncée. T2 est close."
  - date: 2026-12-30
    texte: "Les TP web des D2 passent à 3 h (8, 15 et 22 janvier) : première heure en petite salle, un poste pour deux (rappel court et préparation), puis deux heures au labo, un poste par élève. Le projet de 72 h est retiré de la progression pour l'instant, en attendant d'en parler avec la tutrice : le bloc de 3 h reste entièrement aux séquences jusqu'en juin."
---

## Organisation

- **Depuis le 14 décembre** : le vendredi après-midi suit le même calendrier que le cours des D1, des D3 et de l'heure commune (web, puis réseau, puis TP de bac) : les D2 en font la version TP.
- **Mêmes séquences T que D1 et D3, sur les mêmes semaines**, mais approfondies.
  - Le bloc de 3 h du vendredi après-midi permet des TP longs et des mini-projets sur chaque séquence.
- **L'heure commune du vendredi midi** (avec D3, 26 élèves en labo, 1 poste pour 2) suit un fil propre : réseaux, client/serveur, objets connectés. Ce fil ne dépend pas de l'avancement de chaque classe.
- **Partage du programme SIN avec l'équipe : proposition à confirmer.**
- **Démarche** : séquences problématisées sur les thèmes de la ressource Éduscol, progression spiralaire, simulation systématique (Wokwi, Filius, Packet Tracer).
