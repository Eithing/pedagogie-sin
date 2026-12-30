---
type: progression
titre: Enseignement spécifique SIN
classe: TSTI2D3
niveau: Term STI2D — 2I2D, enseignement spécifique SIN
annee: 2026-2027
calendrier: referentiels/calendrier_2026-2027.yaml
programme: referentiels/bo/2i2d_sin_terminale.yaml
catalogue: sources/progression/_catalogue_TermSIN.yaml
fin_cours: 2027-06-11
horaire: "2 h / semaine avec moi : mardi matin 1 h + vendredi midi 1 h (heure commune avec TSTI2D2)"
profondeur: socle
pistes:
  - id: classe
    nom: Cours SIN — D3
    resume: mardi matin, 1 h
    creneaux:
      - { jour: mardi, heures: 1, libelle: "Mardi matin, 1 h" }
  - id: commun
    partagee: true
sequences:
  - { ref: T0, semaines: 4, etat: fait }
  - ref: T1
    semaines: 7
    etat: fait
    fin: 2026-10-16
    evaluation: "Interrogation sur le CAN et le CNA (sujet B, 40 min, heure commune du vendredi 13 novembre, reportée à cause du blocus). Le TD « CO₂ d'une salle de classe » n'est plus noté : il reste un exercice d'entraînement."
    ressources: [TD_TermSIN_CAN_QualiteAir, EVAL_TermSIN_CAN, AUTO_TermSIN_CAN_CNA_Guide]
  - ref: T2
    semaines: 7
    etat: fait
    debut: 2026-11-03
    fin: 2026-12-15
    ressources: [COURS_TermSIN_Lampadaire_Etats, AUTO_TermSIN_Lampadaire_Programme, COURS_TermSIN_Lampadaire_PasAPas, COURS_TermSIN_Conditions_Parking, COURS_TermSIN_Neons_Tuning, AUTO_TermSIN_POO_NanosWorld]
  - { ref: TW, semaines: 3, note: "D3 : le mardi en TP / TD allégé sur 1 h (une page plutôt qu'un site), **à partir de janvier**, un petit site personnel en trois mardis. Chaque mardi met en pratique le cours du vendredi précédent. **À définir** : les pages des D3 vont-elles aussi à la journée portes ouvertes ?", ressources: [TP_TermSIN_Web_D3_Contenu, TP_TermSIN_Web_D3_Pages, TP_TermSIN_Web_D3_Style, SEQUENCE_TermSIN_Web] }
  - { ref: TR, semaines: 2 }
  - { ref: TB, semaines: 2, note: "**À définir** : les D3 n'ont pas de TP de bac ; que faire le mardi pendant ces deux semaines (proposition : étude d'un sujet de bac sur table) ?" }
  - { ref: T4, semaines: 5 }
  - { ref: T5, semaines: fin }
hors_perimetre:
  - items: [3.4.3b, 5.3.4b]
    raison: "Liaisons série et bus : la séquence T3 est abandonnée le 14 décembre (la tutrice la traite avec D1 seulement). **À définir** : faut-il les voir quand même ?"
  - items: [6.1a, 6.2a, 6.2b, 6.3a, 6.3b]
    raison: "Mis en œuvre dans le projet de 72 h, encadré par l'équipe (organisation à confirmer)."
  - items: [5.3.2a]
    raison: "Constituants sonores, visuels, tactiles : manipulés en T2 (LED, buzzer, boutons, lampe du lampadaire), sans cours dédié depuis l'abandon de T3. **À définir** : suffisant ?"
  - items: [6.1b]
    raison: "Virtualisation : prévue en C2 (serveur dans une machine virtuelle), remplacée le 14 décembre par le web en classe commune. **À définir** : la placer dans le web ou le réseau ?"
annulations:
  - { date: 2026-12-11, piste: commun, raison: "professeur malade" }
journal:
  - date: 2026-10-07
    texte: "Blocus du lycée : plusieurs séances perdues début octobre dans toutes les classes (dates exactes à préciser), aucune note posée. Évaluations programmées avant les vacances de la Toussaint."
  - date: 2026-10-07
    texte: "Mise en forme de la progression. Mini-séquence SysML (T0) faite, non notée. CAN (T1) : cours complet fait. Heure commune avec D2 : révisions et CAN jusqu'à la Toussaint, puis séquence réseaux (C1)."
  - date: 2026-10-09
    texte: "Blocus : cours en distanciel. Heure commune avec D2 : remédiation CAN en autonomie (« Le CAN pas à pas »), non notée. L'interrogation CAN (sujet B) est reportée au retour en présentiel ; le TD noté sur le CO₂ reste prévu le mardi."
  - date: 2026-10-13
    texte: "Blocus, distanciel : TP « Voyant Aérez ! » sur Wokwi (ESP32 en MicroPython, sans compte), application guidée de la remédiation CAN ; non noté, rendu obligatoire. Le TD noté sur le CO₂ est reporté au retour en présentiel."
  - date: 2026-10-16
    texte: "Blocus, distanciel. Heure commune avec D2 : entraînement autocorrigé sur le CAN (valeurs propres à chaque élève). Non noté, rendu obligatoire."
  - date: 2026-11-02
    texte: "Retour en présentiel après la Toussaint. Environ trois élèves sur quatre n'ont rien rendu à distance. T1 est close ; le TD noté sur le CO₂ est abandonné comme note (une seule note de connaissances : l'interrogation CAN, sujet B, à l'heure commune du vendredi 13 novembre). T2 démarre le mardi 3 novembre par la séance « lampadaire autonome », qui commence par une reprise du CAN. Heure commune : C0 terminée, C1 (réseau local) démarre le 6 novembre."
  - date: 2026-11-06
    texte: "Blocus, distanciel. Heure commune avec D2 : fiche « Le parking connecté » avec un simulateur sans installation à la place de Filius. Non notée, rendu obligatoire. Fiche de révision déposée pour l'évaluation du vendredi 13 novembre."
  - date: 2026-11-09
    texte: "Blocus : distanciel jusqu'à nouvel ordre, et peu de travail rendu les 3 et 6 novembre. Mardi 10 novembre : suite de T2, « Du diagramme d'états au programme : le jour et la nuit » sur Wokwi. On ne reprend plus de temps sur le CAN et le CNA : une révision guidée facultative reste sur l'ENT. Vendredi 13 novembre, heure commune : interrogation CAN et CNA (sujet B) en présentiel, sinon « Relier deux réseaux, routeur et passerelle » à distance."
  - date: 2026-11-13
    texte: "Toujours en distanciel, et besoin de notes. Vendredi 13 novembre, heure commune : interrogation CAN et CNA à distance, notée (`AUTO_TermSIN_CAN_CNA_Distance`), à la place du sujet B. La fiche « routeur et passerelle » est reportée."
  - date: 2026-11-18
    texte: "Plan de rattrapage : T2 resserrée, fin le 4 décembre, puis T3 dès le 8 décembre. Heure commune : C1 se termine le 4 décembre (séance notée « routeur et passerelle » le 20 novembre, TP noté de configuration le 4 décembre), C2 commence le 11 décembre. Tous les TP et toutes les activités sont désormais notés."
  - date: 2026-11-23
    texte: "Le 20 novembre, l'heure commune « routeur et passerelle » est restée abstraite pour les élèves. Mardi 24 novembre : « le lampadaire pas à pas » (première séance en présentiel sur le programme : exécuter le programme à la main, chasse aux erreurs, Wokwi geste par geste avec le professeur), fiche notée /20. Vendredi 27 novembre, heure commune : reprise sur papier « la passerelle pas à pas » (la box de la maison, jeu des enveloppes), notée /20, qui peut remplacer la note du 20 novembre."
  - date: 2026-11-25
    texte: "L'heure commune du 27 novembre devient une enquête par équipes, « panne au parking » (jeu des enveloppes, puis cinq indices pour trouver deux erreurs de passerelle), sur papier, fiche notée /20."
  - date: 2026-11-26
    texte: "Bilan du 20 novembre : heure commune très difficile (bavardages, chamailleries ; 14 copies nominatives et 5 sans nom sur 23 présents pour D2 + D3). Vendredi 27 novembre : heure commune sur table, « le réseau du parking en quatre règles » (une règle montrée, un exercice individuel en silence, quatre fois), notée /20, la meilleure des deux notes compte."
  - date: 2026-11-29
    texte: "Mardi 1er décembre : « le piéton dans le noir », la minuterie du lampadaire, au format qui a marché avec les D1 le 27 (15 min de cours, 30 min d'activité, visas), fiche notée /20 ; les D1 font la même séance le vendredi. Elle clôt T2 ; T3 commence le 8 décembre. Heure commune du 4 décembre : « le parking s'agrandit », note de fin de C1, sur table, avec des défis bonus pour ceux qui finissent vite (certains avaient fini très tôt le 27)."
  - date: 2026-11-30
    texte: "Le 24 novembre, les élèves ont peu avancé sur « le lampadaire pas à pas ». Mardi 1er décembre : ils reprennent la même fiche pour la finir, à la place de la minuterie, qui n'est pas faite. Cette séance clôt T2 ; T3 commence le 8 décembre."
  - date: 2026-12-02
    texte: "Mardi 1er décembre : les D3 ont repris « le lampadaire pas à pas » (lire, décider, agir) ; presque tous sont arrivés à la dernière étape (le crépuscule), sans la finir. Mardi 8 décembre : repartir de là (séance à préparer) ; T2 se prolonge donc d'une semaine pour les D3. Heure commune du 4 décembre inchangée."
  - date: 2026-12-03
    texte: "Plus de réseau à l'heure commune pour l'instant : C1 s'arrête sur la séance notée du 27 novembre, sans la note de configuration prévue. Vendredi 4 décembre, heure commune : reprise des conditions if / elif / else (« le panneau du parking »), sur table, notée /20 par compétences, car le elif pose problème. La suite de l'heure commune (client / serveur ou suite de la programmation) reste à décider."
  - date: 2026-12-07
    texte: "Le bac blanc de janvier porte sur la logique combinatoire (information d’un collègue, qui a fourni ses documents). Mardi 8 décembre : dernière heure pour finir « le lampadaire pas à pas » (la plupart ne l’avaient pas fini le 1er décembre), fiche notée /20 ; ceux qui ont fini commencent la logique en autonomie avec un simulateur de portes (non noté). T2 se termine le 8. Heure commune : séquence CL, vrai cours de logique combinatoire le vendredi 11 avec les D2 (« le château d’eau qui décide seul », noté /20), entraînement noté au format du bac blanc le 18 ; C1 close le 4 décembre, C2 décalée à janvier. Mardi 15 : Karnaugh (séquence TL)."
  - date: 2026-12-14
    texte: "Mardi 8 décembre : dernière heure du « lampadaire pas à pas » (fiche notée), T2 est close. Vendredi 11 décembre : professeur malade, heure commune non assurée. Finalement, la logique combinatoire du bac blanc est traitée par un collègue avec les trois Terminales : elle sort de mes créneaux (séquences TL et CL retirées). Mardi : T3 commence le 15 décembre. Heure commune : C2 commence le vendredi 18 décembre."
  - date: 2026-12-14
    texte: "Rendez-vous avec la tutrice : T3 (liaisons série, bus) est abandonnée, la tutrice la fait avec les D1. Le mardi suit maintenant le calendrier des D2 en TP / TD allégé : web (4 semaines, dès le 15 décembre), réseau (2 semaines), puis 2 semaines à définir pendant les TP de bac des D2. L'heure commune passe au web (cours sur table) dès le 18 décembre, puis au réseau."
  - date: 2026-12-14
    texte: "Précision : le web ne commence qu'en janvier le mardi. Le mardi 15 décembre : séance à définir (autre sujet, avant les vacances). À l'heure commune du vendredi 18, premier cours web, le même que pour les D1, pour ne pas créer de décalage."
  - date: 2026-12-14
    texte: "Mardi 15 décembre : T2 se prolonge d'une séance avant les vacances, avec « les néons de la voiture » (Wokwi : quatre effets avec elif, un bouton, une sirène), simple et ludique, non notée, qui reprend le elif du crépuscule. Initiation facultative à la programmation objet (Python puis Lua) pour les deux ou trois élèves qui codent déjà en Lua (Garry's Mod, nanos world)."
  - date: 2026-12-15
    texte: "Heure commune du vendredi 18 décembre : premier cours web préparé (HTML, CSS, client / serveur, 55 min, fiche notée /20 par compétences), le même que pour les D1. Fiche de séquence rédigée : 4 cours, et 3 TP allégés les 5, 12 et 19 janvier."
  - date: 2026-12-30
    texte: "Séquence web préparée pour la rentrée. Mardi : un site personnel en trois TP d'une heure, écrire une page (5 janvier), relier deux pages (12), mettre en forme et présenter (19) ; chaque mardi réinvestit le cours du vendredi précédent, sans notion nouvelle. Heure commune : cours 2, 3 et 4 les 8, 15 et 22 janvier. Tout est évaluable par compétences, sans note annoncée. T2 est close."
---

## Organisation

- **Depuis le 14 décembre** : le mardi suit le même calendrier que D1 et D2 (web, réseau, TP de bac), en version TP / TD allégée sur 1 h.
- **Deux pistes indépendantes.**
  - Le **mardi** suit les séquences T, communes aux trois Terminales et sur les mêmes semaines.
  - L'**heure commune du vendredi** (avec D2, 26 élèves en labo, 1 poste pour 2) suit un fil propre : réseaux, client/serveur, objets connectés. Ce fil ne dépend pas de l'avancement de chaque classe, donc le décalage entre D2 et D3 ne gêne plus.
- **Profondeur** : l'essentiel (cours, TD, simulations courtes) ; D2 approfondit les mêmes séquences en TP longs.
- **Partage du programme SIN avec l'équipe : proposition à confirmer.**
- **Démarche** : séquences problématisées sur les thèmes de la ressource Éduscol, progression spiralaire, simulation systématique (Wokwi, Filius, Packet Tracer).
