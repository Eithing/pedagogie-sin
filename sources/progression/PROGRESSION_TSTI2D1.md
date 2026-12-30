---
type: progression
titre: Enseignement spécifique SIN
classe: TSTI2D1
niveau: Term STI2D — 2I2D, enseignement spécifique SIN
annee: 2026-2027
calendrier: referentiels/calendrier_2026-2027.yaml
programme: referentiels/bo/2i2d_sin_terminale.yaml
catalogue: sources/progression/_catalogue_TermSIN.yaml
fin_cours: 2027-06-11
horaire: "1 h / semaine avec moi (vendredi midi) — partie SIN de la spécialité 2I2D, en équipe"
profondeur: socle
pistes:
  - id: classe
    nom: Cours SIN — D1
    resume: vendredi midi, 1 h
    creneaux:
      - { jour: vendredi, heures: 1, libelle: "Vendredi midi, 1 h" }
sequences:
  - { ref: T0, semaines: 4, etat: fait }
  - ref: T1
    semaines: 7
    etat: fait
    fin: 2026-10-16
    ressources: [AUTO_TermSIN_CAN_CNA_Guide]
    evaluation: "Interrogation sur le CAN et le CNA (sujet A, 40 min), vendredi 13 novembre (reportée à cause du blocus)."
  - ref: T2
    semaines: 7
    etat: fait
    debut: 2026-11-06
    fin: 2026-12-04
    ressources: [COURS_TermSIN_Lampadaire_Etats, AUTO_TermSIN_Lampadaire_Etats, AUTO_TermSIN_Lampadaire_Programme, COURS_TermSIN_Lampadaire_Programme, COURS_TermSIN_Lampadaire_PasAPas, COURS_TermSIN_Lampadaire_Panne, COURS_TermSIN_Lampadaire_Minuterie]
  - { ref: TW, semaines: 4, etat: en-cours, debut: 2026-12-18, note: "D1 : le web commence **en avance, dès le vendredi 18 décembre** (premier cours), car le TP site web commence le jeudi de la rentrée, avec la tutrice. L'heure du vendredi : cours 2 et 3 sur poste en binôme (8 et 15 janvier), cours 4 et bilan écrit sur table (22 janvier).", ressources: [COURS_TermSIN_Web_PremierePage, COURS_TermSIN_Web_Structure, COURS_TermSIN_Web_Style, COURS_TermSIN_Web_Bilan, REVISION_TermSIN_Web_Ressources, SEQUENCE_TermSIN_Web] }
  - { ref: TR, semaines: 2 }
  - { ref: TB, semaines: 2, note: "**À définir** : contenu de l'heure des D1 (vendredi) pendant ces deux semaines (proposition : étude d'un sujet de bac sur table)." }
  - { ref: T4, semaines: 5 }
  - { ref: T5, semaines: fin }
hors_perimetre:
  - items: [3.4.3b, 5.3.4b, 5.3.2a]
    raison: "Liaisons série, bus de communication, afficheurs et constituants de dialogue : traités par la tutrice avec D1, en TP (décision du 14 décembre)."
  - items: [5.3.4c, 5.3.3b, 5.3.3c, 5.3.2b, 2.4.3d, 6.1b]
    raison: "Objets connectés, sans fil, compression, virtualisation : traités en heure commune pour D2 et D3 ; pour D1, à définir (avec la tutrice, ou une séquence au 2e semestre)."
  - items: [6.1a, 6.2a, 6.2b, 6.3a, 6.3b]
    raison: "Mis en œuvre dans le projet de 72 h, encadré par l'équipe (organisation à confirmer)."
annulations:
  - { date: 2026-12-11, raison: "professeur malade" }
journal:
  - date: 2026-10-07
    texte: "Blocus du lycée : plusieurs séances perdues début octobre dans toutes les classes (dates exactes à préciser), aucune note posée. Évaluations programmées avant les vacances de la Toussaint."
  - date: 2026-10-07
    texte: "Mise en forme de la progression. Mini-séquence SysML (T0) faite, non notée. CAN (T1) : cours complet fait."
  - date: 2026-10-09
    texte: "Blocus : cours en distanciel. Remédiation CAN en autonomie (« Le CAN pas à pas », simulateur de CAN sans compte), non notée. Le cours était allé trop vite pour la majorité. L'interrogation CAN (sujet A) est reportée au retour en présentiel."
  - date: 2026-10-16
    texte: "Blocus, distanciel : TP « Voyant Aérez ! » sur Wokwi (ESP32 en MicroPython), application de la remédiation CAN. Non noté, rendu obligatoire."
  - date: 2026-11-02
    texte: "Retour en présentiel après la Toussaint. Environ trois élèves sur quatre n'ont rien rendu à distance. T1 est close (cours fait avant le blocus, remédiation à distance) ; l'interrogation CAN (sujet A) est fixée au vendredi 13 novembre. T2 démarre le 6 novembre par la séance « lampadaire autonome », qui commence par une reprise du CAN."
  - date: 2026-11-06
    texte: "Blocus, distanciel : fiche « Le lampadaire autonome » en autonomie (reprise du CAN, diagramme d'états), non notée, rendu obligatoire. Fiche de révision déposée pour l'évaluation du vendredi 13 novembre."
  - date: 2026-11-09
    texte: "Blocus : distanciel jusqu'à nouvel ordre, et peu de travail rendu le 6 novembre. Vendredi 13 novembre : en présentiel, interrogation CAN et CNA (sujet A) ; à distance, suite de T2 avec « Du diagramme d'états au programme : le jour et la nuit » sur Wokwi, et l'interrogation est reportée au retour. On ne reprend plus de temps sur le CAN et le CNA : une révision guidée facultative reste sur l'ENT."
  - date: 2026-11-13
    texte: "Toujours en distanciel, et besoin de notes. Vendredi 13 novembre, 12 h : interrogation CAN et CNA à distance, notée (`AUTO_TermSIN_CAN_CNA_Distance`, valeurs propres à chaque élève tirées du jour de naissance), à la place du sujet A sur table. Le premier programme du lampadaire est reporté."
  - date: 2026-11-18
    texte: "Plan de rattrapage : T2 resserrée, fin le 4 décembre, puis T3 (liaisons série et bus) dès le 11 décembre. Vendredi 20 novembre, retour en présentiel : séance « du diagramme d'états au programme » (lampadaire jour / nuit sur Wokwi), fiche d'activités notée /20. Tous les TP et toutes les activités sont désormais notés."
  - date: 2026-11-23
    texte: "La séance du 20 novembre a peu produit : trop de consignes à la fois, le sens du programme échappait aux élèves. Vendredi 27 novembre : reprise lente des mêmes notions, « le lampadaire pas à pas » (exécuter le programme à la main, chasse aux erreurs, Wokwi geste par geste avec le professeur, le piéton écrit d'abord sur la fiche), fiche notée /20, qui peut remplacer la note du 20 novembre."
  - date: 2026-11-25
    texte: "La reprise du 27 novembre devient une enquête par équipes, « panne dans l'allée » (diagnostic à la main, tournoi des bugs, réparation sur Wokwi, défi du crépuscule), fiche notée /20, à la place du lampadaire pas à pas."
  - date: 2026-11-26
    texte: "Bilan du 20 novembre : la classe a un peu travaillé, mais seulement 9 fiches rendues sur 14 présents (1 absent). La séance du 27 novembre est réorganisée : présentation au tableau, 15 min de cours (variable, if / else), puis 30 min d'activité en trois étapes validées chacune par un visa du professeur ; fiches nominatives posées sur les tables, ramassage à la porte. Notée /20, la meilleure des deux notes compte."
  - date: 2026-11-29
    texte: "Bilan du 27 novembre : la séance « panne dans l'allée » (15 min de cours, 30 min d'activité, visas) s'est plutôt bien passée ; on garde ce format. Vendredi 4 décembre, 12 h : « le piéton dans le noir », la minuterie du lampadaire (temporisation non bloquante, mise au point par le moniteur série), fiche notée /20 avec visas. Elle clôt T2 ; T3 commence le 11 décembre."
  - date: 2026-12-02
    texte: "Vendredi 4 décembre, 12 h : la « panne dans l'allée » du 27 est corrigée ; la séance prévue, « le piéton dans le noir » (minuterie), est maintenue. Pour un élève beaucoup plus rapide que les autres : trois défis bonus en fin de fiche, non obligatoires (+0,5 chacun, note plafonnée à 20) : un fondu de la lampe, un premier objet en Python (classe Minuterie) et la même décision écrite en C++ sur papier."
  - date: 2026-12-07
    texte: "Le bac blanc de janvier porte sur la logique combinatoire (information d’un collègue). T2 se termine le 4 décembre avec la minuterie. Vendredis 11 et 18 décembre : séquence TL, logique combinatoire, comme les D2 et les D3 (séances à préparer ; la séance « le château d’eau qui décide seul » des D2 + D3 peut servir le 11). T3 est décalée à janvier."
  - date: 2026-12-14
    texte: "Vendredi 11 décembre : professeur malade, séance non assurée. Finalement, la logique combinatoire du bac blanc est traitée par un collègue avec les trois Terminales : elle sort de mes créneaux (séquences TL et CL retirées). T3 commence le vendredi 18 décembre."
  - date: 2026-12-14
    texte: "Rendez-vous avec la tutrice : elle traite les liaisons série et les bus avec les D1 en TP, donc T3 n'est pas faite dans mon heure. Nouveau plan, commun aux trois Terminales : le web (HTML, CSS, client / serveur) dès le vendredi 18 décembre, en cours sur table dans mon heure, pendant que la tutrice fait le TP site web à la rentrée, pour la journée portes ouvertes ; puis le réseau (OSI, IPv4, IPv6) sur 2 semaines ; puis 2 semaines pendant lesquelles les D2 font des TP de bac (contenu de mon heure à définir)."
  - date: 2026-12-14
    texte: "Précision : le premier cours web a lieu dès le vendredi 18 décembre (en avance sur D3 et le TP des D2), parce que la tutrice commence le TP site web des D1 le jeudi de la rentrée."
  - date: 2026-12-15
    texte: "Premier cours web du vendredi 18 décembre préparé (HTML, CSS, client / serveur, 55 min, fiche notée /20 par compétences), le même que pour l'heure commune D2 + D3. Fiche de séquence rédigée : 4 cours du vendredi, TP du jeudi avec la tutrice."
  - date: 2026-12-30
    texte: "Suite de la séquence web préparée pour la rentrée : cours 2, structurer et réparer un site (vendredi 8 janvier), cours 3, mettre en forme (15 janvier), cours 4, HTTP et bilan écrit individuel (22 janvier). Les cours 2 et 3 se font sur poste, en binôme, avec un éditeur de site hors ligne. Mêmes cours que l'heure commune D2 + D3. Tout est évaluable par compétences, sans note annoncée ; la décision de noter se prend après chaque séance."
---

## Organisation

- **Depuis le 14 décembre** : même calendrier que D2, D3 et l'heure commune (web, réseau, TP de bac), avec la tutrice qui fait les TP des D1 en parallèle (site web à la rentrée).
- **Mêmes séquences pour les trois Terminales**, dans le même ordre et sur les mêmes semaines. La profondeur varie avec le volume horaire : D1 et D3 suivent l'essentiel (cours, TD, simulations courtes), D2 ajoute des TP longs et des mini-projets.
- **D1 n'a qu'une heure par semaine avec moi** : chaque séance est un temps court et rythmé (rappel, activité, trace écrite). Les TP longs sont remplacés par des simulations guidées.
- **Partage du programme SIN avec l'équipe : proposition à confirmer.** Je prends la chaîne d'information (acquisition, traitement, communication, régulation) ; réseaux et objets connectés sont traités en heure commune D2 + D3.
- **Démarche** : séquences problématisées sur les thèmes de la ressource Éduscol, progression spiralaire, simulation systématique (Wokwi, Filius, Packet Tracer).
