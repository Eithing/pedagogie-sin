---
titre: "Le Web : retour sur le TP et situations à analyser"
niveau: 2nde SNT
sequence: S2
court: Revision Web
pronote:
  titre: "S2 Le Web — Séance : retour sur le TP « coulisses » et situations à analyser"
  description: "S2, classe entière, révision avant l'interrogation du 11 décembre : retour sur les erreurs du TP « coulisses d'une page », vrai / faux, puis quatre situations de la vie courante analysées en binôme et discutées en classe (lien piégé, licence d'une image, moteur de recherche, cookies et navigation privée). Fiche de révision distribuée. Non noté."
type: cours
duree: 55 min
illustration: img/web/dialogue-http.svg
accroche: "Vendredi prochain, c'est l'interrogation. Aujourd'hui, pas de questions en rafale : quatre histoires vraies du Web, et à vous de comprendre ce qui se passe."
competences: [WEB.2, WEB.4, WEB.5, WEB.7, WEB.8, WEB.9]
objectifs:
  - Corriger les erreurs fréquentes du TP « coulisses d'une page »
  - Analyser une situation de la vie courante avec les notions du thème (URL, https, licences, client / serveur, moteurs, cookies)
  - Justifier une réponse avec les mots du cours, à l'oral puis à l'écrit
prerequis:
  - "S2 : TP « coulisses d'une page » (20 et 27 novembre), séances du 20 et du 27 novembre"
preparation:
  - "Imprimer la fiche d'activités (1 par élève) **et** la fiche de révision `REVISION_SNT_Web_Essentiel` (dossier `output/Eval/2nde/`, 1 par élève), puisque Pronote ne permet pas de la déposer cette semaine"
  - "Avoir sous la main les TP « coulisses » corrigés, pour les rendre en début d'heure"
  - "Adapter la diapo « Retour sur le TP » aux erreurs vues en corrigeant (voir la note prof)"
  - "Ouvrir le HTML de projection des diapos (F : plein écran, T : minuteur)"
  - "Préparer le tableau : quatre colonnes, une par situation, pour y écrire les mots clés trouvés par la classe"
---

::: prof
**Pourquoi cette séance.** Le cours du 4 décembre apparaît annulé dans Pronote : la fiche de révision n'a pas pu y être déposée. L'interrogation passe donc au **vendredi 11 décembre**, et cette heure sert à réviser (décision de l'enseignant, 2 décembre). Le 3 décembre, l'enseignant a remplacé l'interrogation blanche par des **situations à analyser** : « les faire réfléchir sur des sujets, et pas juste des questions balancées ». Les élèves repartent avec la fiche de révision **sur papier**.

**Déroulé** : rendre les TP « coulisses » corrigés et revenir sur les erreurs fréquentes, puis un vrai / faux express (environ 14 minutes de révision). Ensuite, **quatre situations** de la vie courante. Chacune suit le même cycle :

1. **lecture** de la situation projetée (30 secondes, à voix haute par un élève) ;
2. **3 à 4 minutes en binôme** : ils répondent aux questions de la fiche en quelques mots ;
3. **4 minutes de discussion au tableau** : un binôme propose, les autres complètent ou contestent, le professeur écrit les **mots clés** dans la colonne de la situation, et chacun complète sa fiche.

**Rien n'est noté** : le dire dès le début. Chaque situation mélange plusieurs notions de l'interrogation ; la dernière question de chaque situation (« Et toi ? ») sert à lancer le débat, elle n'a pas de réponse unique.

**La diapo « Retour sur le TP »** : les élèves ne sont pas allés plus loin que la question 5 du TP (bilan du 30 novembre). Les trois premières lignes reprennent les questions 1 à 5 (code source, modification « chez soi », requêtes) ; les deux dernières, le cadenas et les cookies, n'ont **pas été pratiquées en TP** mais seront à l'interrogation et reviennent dans les situations 1 et 4. Si d'autres erreurs sont revenues souvent dans les copies, les dire en plus, à l'oral.
:::

## Le contrat

::: slide 3 min | L'interrogation passe au vendredi 11 décembre
- Aujourd'hui, **on révise** : rien n'est noté.
- Retour sur le TP, un vrai / faux express, puis **quatre situations** à analyser : vous réfléchissez à deux, puis on en discute ensemble.
- Ce qui compte : **expliquer avec les mots du cours** et dire **pourquoi**. C'est exactement ce que demandera l'interrogation.
- Vous repartez avec la **fiche de révision**.
:::

::: dire
**En distribuant les TP corrigés** : « L'interrogation est décalée d'une semaine, au 11. Aujourd'hui, pas de contrôle blanc : je vais vous raconter quatre histoires qui arrivent vraiment sur le Web, et c'est à vous de comprendre ce qui se passe. Rien n'est noté, donc vous avez le droit de vous tromper à voix haute. »
:::

## Retour sur le TP « coulisses »

::: slide 5 min | Retour sur le TP, et deux points qu'il n'a pas eu le temps de voir
| Ce qu'on croit souvent | Ce qui est juste |
| :--- | :--- |
| « Le code source, c'est le code du serveur. » | C'est ce que le serveur m'a **envoyé** (HTML). Le programme qui l'a **fabriqué** reste sur le serveur. |
| « J'ai modifié la page avec F12, tout le monde voit ma modification. » | C'est fait **seulement dans mon navigateur**. Le serveur n'a pas changé : à l'actualisation, tout revient. |
| « Pour une page, le navigateur fait une seule demande. » | Il envoie **une requête par fichier** : la page HTML, le CSS, chaque image. |
| *Pas vu en TP :* « Le cadenas veut dire que le site est fiable. » | Le cadenas (`https`) veut dire que les échanges sont **chiffrés**. Un site pirate peut avoir un cadenas. |
| *Pas vu en TP :* « Les cookies, ce sont des virus. » | Un cookie est un **petit fichier** déposé par un site pour **me reconnaître**. Le cookie **tiers** (publicité) me **suit** d'un site à l'autre. |
:::

::: dire
Pour les trois premières lignes, demander d'abord à la classe : « Qui avait écrit ça ? Mains levées, sans honte. » Pour les deux dernières : « Le TP s'est arrêté avant, mais ce sera à l'interrogation, et on va les retrouver tout à l'heure dans les histoires. » Puis : « Pourquoi c'est faux ? » avant de dévoiler la colonne de droite. Pour la ligne 1, faire le geste au vidéoprojecteur si un poste est disponible : F12, changer un titre, F5, le titre revient.
:::

::: activite 6 min | Vrai ou faux ? | individuel | projeter
Répondez sur la fiche, sans parler. Main levée au signal : « Vrai » d'un côté, « Faux » de l'autre.
:::

::: question 1
Si je modifie le texte d'une page avec les outils de développement (F12), tous les visiteurs du site voient ma modification.

- [ ] Vrai
- [x] Faux
{.ligne}
:::

::: reponse 0
**Faux** : la modification est faite seulement dans mon navigateur ; la page du serveur n'a pas changé.
:::

::: question 2
Pour afficher une seule page, le navigateur envoie **plusieurs** requêtes au serveur (la page HTML, le fichier CSS, les images…).

- [x] Vrai
- [ ] Faux
{.ligne}
:::

::: reponse 0
**Vrai** : c'est ce qu'on voyait dans l'onglet « Réseau » du TP, une ligne par fichier demandé.
:::

::: question 3
Un site dont l'adresse commence par `https` est forcément un site honnête.

- [ ] Vrai
- [x] Faux
{.ligne}
:::

::: reponse 0
**Faux** : `https` garantit seulement que les échanges sont chiffrés. Un faux site peut avoir un cadenas.
:::

::: question 4
Un cookie déposé par une régie publicitaire peut me reconnaître sur plusieurs sites différents.

- [x] Vrai
- [ ] Faux
{.ligne}
:::

::: reponse 0
**Vrai** : c'est un cookie **tiers**. La régie est présente sur de nombreux sites et relit son cookie sur chacun.
:::

## Quatre situations à analyser

::: slide 2 min | Comment analyser une situation | fiche
1. **Qui** fait quoi ? (le navigateur, le serveur, le site, la régie, le moteur…)
2. **Quel mot du cours** explique ce qui se passe ?
3. **Pourquoi** : une phrase avec « parce que… ».

Exemple : « Le site n'est pas forcément honnête, **parce que** le cadenas dit seulement que les échanges sont **chiffrés**. »
:::

::: dire
« Pour chaque histoire : 3 minutes à deux, vous notez des mots, pas des romans. Puis on en parle ensemble : un binôme propose, les autres disent s'ils sont d'accord. J'écris au tableau les mots qui expliquent tout. » Désigner les binômes (voisins de table).
:::

::: activite 9 min | Le concours trop beau | binome
Lisez la situation. À deux, répondez en quelques mots sur la fiche (3 min). Puis on en discute au tableau.
:::

::: tableau Situation 1 : le concours trop beau | fiche
Inès reçoit ce SMS : « Bravo, tu as gagné un téléphone ! Récupère-le ici avant ce soir : `https://instagram.com.cadeau-officiel.net/gagnant` ». La page affiche le logo d'Instagram, un **cadenas** dans la barre d'adresse, et demande son **identifiant** et son **mot de passe** Instagram.
:::

::: tableau Situation 1 : à vous
1. À qui appartient **vraiment** ce site ?
2. Le cadenas la protège-t-il ?
3. **Et toi ?** Quels indices te mettent la puce à l'oreille ? Que conseilles-tu à Inès ?
:::

::: question 5
**a)** À qui appartient **vraiment** ce site ? Comment le sait-on ?

**b)** Le cadenas protège-t-il Inès ? Explique.

**c)** Et toi ? Quels indices te mettent la puce à l'oreille ? Que conseilles-tu à Inès ?
:::

::: reponse 6
a) Le nom de domaine est entre `://` et le **premier** `/` : `instagram.com.cadeau-officiel.net`. On le lit **jusqu'au bout** : c'est la fin qui compte, le site appartient à `cadeau-officiel.net`, pas à Instagram. b) **Non** : le cadenas (`https`) veut seulement dire que les échanges sont **chiffrés**. Le mot de passe arrivera chiffré… chez le pirate. c) Indices : SMS d'un inconnu, cadeau, urgence (« avant ce soir »), demande de mot de passe, adresse bizarre. Conseil : ne rien taper, passer par l'application ou en tapant soi-même l'adresse officielle, signaler le SMS.
:::

::: dire
**Lecture** : faire lire le SMS par un élève. **Discussion** : demander d'abord « Qui aurait cliqué ? » (honnêtement, beaucoup). Faire venir un élève au tableau pour **souligner le nom de domaine** dans l'adresse, du `://` au premier `/`. Mots à écrire dans la colonne 1 : **nom de domaine**, **https = chiffré ≠ honnête**. Si la classe accroche : « Le cadenas, c'est une enveloppe fermée. Ça ne dit rien de la personne à qui vous écrivez. »
:::

::: activite 8 min | La photo de l'affiche | binome
Lisez la situation et le tableau des licences. À deux, répondez sur la fiche (3 min). Puis on en discute.
:::

::: tableau Situation 2 : la photo de l'affiche | fiche
La MDL organise une **soirée crêpes payante** (2 € l'entrée). Pour l'affiche, Nathan a trouvé sur Internet une très belle photo de crêpes, sous licence **CC BY-NC**. Il veut la **recadrer** et ne pas citer l'auteur (« ça prend de la place »). Sa phrase : « Elle est sur Internet, donc elle est libre. »

| Licence | Citer l'auteur | Usage commercial | Modifier |
| :---: | :---: | :---: | :---: |
| **CC BY** | obligatoire | ✔ | ✔ |
| **CC BY-NC** | obligatoire | ✘ | ✔ |
| **CC BY-ND** | obligatoire | ✔ | ✘ |
| **CC BY-NC-ND** | obligatoire | ✘ | ✘ |
:::

::: tableau Situation 2 : à vous
1. « Elle est sur Internet, donc elle est libre » : vrai ou faux ?
2. Qu'a-t-il le droit de faire avec cette licence ? Qu'est-ce qui pose problème ?
3. **Et toi ?** Que proposes-tu à la MDL ?
:::

::: question 6
**a)** « Elle est sur Internet, donc elle est libre » : vrai ou faux ? Pourquoi ?

**b)** Avec cette licence, qu'est-ce que Nathan a le droit de faire, et qu'est-ce qui pose problème ?

**c)** Et toi ? Que proposes-tu à la MDL pour avoir quand même une photo sur l'affiche ?
:::

::: reponse 6
a) **Faux** : une photo publiée sur Internet est protégée par le **droit d'auteur** ; c'est la **licence** qui dit ce qui est permis. b) Recadrer : **permis** (pas de ND). Ne pas citer l'auteur : **interdit** (BY : citer est toujours obligatoire). Soirée payante : c'est un usage **commercial**, **interdit** par NC (accepter la discussion : la MDL ne fait pas de bénéfice, mais l'entrée est payante ; dans le doute, on considère que c'est commercial). c) Chercher une photo **CC BY** (ou CC0, domaine public) en citant l'auteur, demander l'autorisation à l'auteur, ou prendre la photo soi-même.
:::

::: dire
**Discussion** : partir de la phrase de Nathan, faire voter la classe (vrai / faux) avant d'expliquer. Puis lire le tableau **ligne CC BY-NC**, colonne par colonne, avec la classe. Le point « soirée payante = commercial ? » fait souvent débat : le laisser vivre une minute, c'est exactement ce qu'on veut (lire la licence et argumenter). Mots à écrire dans la colonne 2 : **droit d'auteur**, **licence**, **BY = citer**, **NC = pas commercial**, **ND = pas de modification**. Rappeler : le tableau sera **donné** le 11, il faut savoir le lire.
:::

::: activite 9 min | Pas les mêmes résultats | binome
Lisez la situation. À deux, répondez sur la fiche (3 à 4 min). Puis on en discute.
:::

::: tableau Situation 3 : pas les mêmes résultats | fiche
Lina et Hugo cherchent tous les deux « **meilleur téléphone pas cher** ». Lina utilise un moteur, Hugo un autre. Ils n'ont **pas les mêmes résultats**. Chez Lina, le premier résultat porte la mention « **Sponsorisé** ». Hugo s'étonne aussi : le blog de son cousin, publié **hier**, n'apparaît nulle part.
:::

::: tableau Situation 3 : à vous
1. Pourquoi n'ont-ils pas les mêmes résultats ?
2. Le premier résultat de Lina est-il le meilleur ?
3. Pourquoi le blog d'hier n'apparaît-il pas ?
4. **Et toi ?** Comment choisis-tu le site sur lequel tu cliques ?
:::

::: question 7
**a)** Pourquoi Lina et Hugo n'ont-ils pas les mêmes résultats ?

**b)** Le premier résultat de Lina est-il forcément le meilleur ? Pourquoi ?

**c)** Pourquoi le blog publié hier n'apparaît-il pas ?

**d)** Et toi ? Comment choisis-tu le site sur lequel tu cliques ?
:::

::: reponse 6
a) Chaque moteur a ses **robots**, son **index** et sa façon de **classer** les pages : les résultats sont différents. b) **Non** : « Sponsorisé » veut dire **publicité payée**. Le vendeur a payé pour être en haut, ce n'est pas un classement de qualité. c) Les **robots** ne sont **pas encore passés** sur le blog (ils parcourent le Web de lien en lien) : il n'est pas encore dans l'**index**, où le moteur cherche. d) Débat : regarder qui publie (nom de domaine), sauter les résultats sponsorisés, comparer plusieurs sources, la date.
:::

::: dire
**Discussion** : faire expliquer l'**index** avec une image qu'ils connaissent : « l'index à la fin d'un livre ; le moteur ne lit pas tout le Web quand vous tapez, il cherche dans son index, préparé à l'avance par les robots ». C'est la question c) qui le fait comprendre. Mots à écrire dans la colonne 3 : **robots**, **index**, **classement**, **sponsorisé = publicité**.
:::

::: activite 8 min | Les baskets qui me suivent | binome
Lisez la situation. À deux, répondez sur la fiche (3 min). Puis on en discute.
:::

::: tableau Situation 4 : les baskets qui me suivent | fiche
Le soir, sur l'ordinateur familial, Tom regarde des baskets sur un site de sport. Il a **accepté tous les cookies** sans lire. Le lendemain, sur un site d'actualités, il voit **une publicité pour ces baskets**. Pour son prochain achat, Tom décide : « J'utiliserai la **navigation privée** : comme ça, plus personne ne saura ce que je regarde, même pas le lycée quand je suis sur le Wi-Fi. »
:::

::: tableau Situation 4 : à vous
1. Comment la publicité a-t-elle « suivi » Tom ?
2. Qu'aurait-il pu faire dans la bannière de cookies ?
3. A-t-il raison sur la navigation privée ?
4. **Et toi ?** Que fais-tu, toi, face à une bannière de cookies ?
:::

::: question 8
**a)** Comment la publicité a-t-elle « suivi » Tom d'un site à l'autre ?

**b)** Qu'aurait-il pu faire dans la bannière de cookies ?

**c)** A-t-il raison sur la navigation privée ? Explique.

**d)** Et toi ? Que fais-tu face à une bannière de cookies ?
:::

::: reponse 6
a) Sur le site de sport, une **régie publicitaire** a déposé un **cookie tiers** dans le navigateur. Le site d'actualités affiche les publicités de la même régie : elle **relit son cookie**, reconnaît le navigateur de Tom et montre une **publicité ciblée**. b) **Refuser** les cookies (ou « Continuer sans accepter », ou personnaliser et refuser la publicité) ; on peut aussi bloquer les cookies tiers dans les paramètres du navigateur. c) **Non** : la navigation privée n'efface que ce qui est **sur son appareil** (historique, cookies à la fermeture). Le **lycée**, la **box** et les **sites** voient toujours ce qu'il visite. d) Débat.
:::

::: dire
**Discussion** : la plupart des élèves acceptent tout. Ne pas faire la morale : demander « Qu'est-ce que vous échangez contre ce clic ? ». Pour a), faire le schéma au tableau : site de sport → régie → cookie dans le navigateur → site d'actualités → la régie relit. Pour c), insister : la navigation privée protège **des autres utilisateurs de l'ordinateur**, pas du réseau. Mots à écrire dans la colonne 4 : **cookie tiers**, **régie**, **refuser**, **navigation privée = sur mon appareil seulement**.
:::

## Bilan

::: retenir 5 min
- Le **nom de domaine** se lit entre `://` et le premier `/`, **jusqu'au bout**. `https` : les échanges sont [[chiffrés]], ce qui ne veut pas dire que le site est honnête.
- Une image trouvée sur Internet est protégée par le [[droit d'auteur]] : la **licence** dit ce qui est permis (BY : citer, NC : pas commercial, ND : pas de modification).
- Le **navigateur** envoie une [[requête]] ; le **serveur** envoie la page. Modifier une page avec F12, c'est seulement chez soi.
- Un moteur cherche dans son [[index]], préparé à l'avance par des robots qui vont de lien en lien. « Sponsorisé » = **publicité**.
- Un cookie **tiers** permet à une régie de me [[suivre]] d'un site à l'autre. La navigation privée n'efface que ce qui est **sur mon appareil**.
:::

::: dire
Faire relire le tableau aux quatre colonnes : « Tous ces mots, ce sont les mots de l'interrogation. » Puis **distribuer la fiche de révision** : « Tout ce qui sera demandé le 11 est sur cette fiche. Relisez-la deux fois d'ici là : une fois ce week-end, une fois la veille. » Les élèves gardent leur fiche d'activités pour réviser.
:::
