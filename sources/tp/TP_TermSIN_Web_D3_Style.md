---
titre: "Mon site 3/3 : le mettre en forme et le présenter"
niveau: Term STI2D SIN
sequence: TW
court: D3 Page 3 Style
pronote:
  pour: "TSTI2D3 (mardi 19 janvier)"
  titre: "TW Créer un site web pour la journée portes ouvertes — TP 3 : feuille de style et présentation orale"
  description: "TW, TP sur poste : écrire la feuille de style commune à ses deux pages (couleurs, menu, classe, espaces), contrôler la lisibilité, présenter son site en une minute. Compétences observées."
  modalites: "TP individuel ou en binôme sur poste informatique, éditeur de site hors ligne. Mise en pratique du cours du 15 janvier, puis courte présentation orale."
type: tp
duree: 55 min
bareme: 20
note_masquee: true
illustration: img/web_site/etapes-page.svg
accroche: "Le contenu est là, les pages sont reliées. Il reste à donner envie de les lire, puis à les montrer."
competences: [CO4.3, 4.3.5b, 4.3.5c]
grille:
  - competence: "Écrire une feuille de style commune"
    bo: 4.3.5b
    questions: [1, 2]
    acquis: "fond, titres et menu réglés pour les deux pages, un bloc mis en valeur par une classe"
    maitrise: "espaces bien réglés, classe réutilisée, règles commentées"
  - competence: "Contrôler et améliorer la lisibilité"
    bo: 4.3.5c
    questions: [3]
    acquis: "fait lire sa page par un autre et corrige au moins un point"
    maitrise: "explique la correction par le contraste ou la taille"
  - competence: "Présenter son travail"
    bo: CO4.3
    questions: [4]
    acquis: "dit pour qui est le site, montre les deux pages et explique un choix"
    maitrise: "montre dans le code la règle qui produit un effet choisi par le public"
materiel: [Poste élève avec navigateur, Vidéoprojecteur, "Fichier fourni : atelier_ma_page.html (le même que les deux derniers mardis)", "Le site du 12 janvier (.zip)"]
---

::: prof
**Mise en œuvre (TSTI2D3, mardi 19 janvier).** Dernier mardi du site : mise en pratique du cours du 15 janvier (classes, boîtes, contraste), puis présentations. Garder du temps à la fin : une minute par élève, sans s'arrêter entre deux passages.

**L'atelier** `atelier_ma_page.html` est déjà sur Pronote : rattacher le document existant.

**Les présentations.** Si toute la classe ne peut pas passer, faire des groupes de quatre autour d'un poste : chacun présente aux trois autres, et le professeur circule. Un élève qui ne veut pas parler devant la classe présente au professeur, à son poste.

**Noter ou non.** Rien n'est annoncé ; cocher les niveaux en passant. Les questions non faites restent vides dans le tableur.

**Évaluer sur le poste** : « Change la couleur de tous tes titres » (une règle, deux pages), « Ajoute de l'espace dans ce bloc » (`padding`).

**Journée portes ouvertes** : reste à décider si les sites des D3 y sont montrés. Garder les `.zip` des plus aboutis, avec l'accord des élèves.
:::

## 1. Contextualisation & Système Étudié

::: contexte La dernière ligne droite
![](img/web_site/etapes-page.svg)

Un visiteur décide en quelques secondes s'il lit une page. Aujourd'hui, tu écris **un seul** fichier, `style.css`, qui met en forme tes deux pages. Puis tu présentes ton site.
:::

::: problematique
Comment donner envie de lire mon site, sans changer un mot de son contenu ?
:::

## 2. Activité / Travail Demandé

### Mission 1 — Le style des deux pages

::: objectif
**Je vais** mettre en forme mes deux pages avec un seul fichier.

**Je commence par** ouvrir `style.css` et ajouter une couleur de fond dans la règle `body`.

**C'est réussi quand** les deux pages ont changé, alors que je n'ai modifié qu'un fichier.
:::

| Je veux changer | J'écris |
| :--- | :--- |
| le fond et le texte | `body { background-color: whitesmoke; color: black; }` |
| les titres | `h1 { color: darkred; }` |
| le menu | `nav { background-color: black; padding: 12px; }` |
| les liens du menu | `nav a { color: white; margin: 0 10px; }` |
| la taille de l'image | `img { max-width: 300px; }` |

::: question 1 [6 pt]
Règle le **fond**, les **titres** et le **menu**. Choisis deux couleurs, trois au plus. Affiche après chaque règle.

**Montre au professeur** tes deux pages. Combien de fichiers as-tu modifiés ? Pourquoi est-ce pratique ?
:::

::: reponse 3
**Un seul**, `style.css`, car les deux pages ont la ligne `<link rel="stylesheet" href="style.css">`. Une modification suffit pour tout le site. Si une page ne change pas : la ligne `link` y manque. **En cours** : une règle marche. **Acquis** : fond, titres et menu.
:::

### Mission 2 — Un bloc qui se remarque

::: objectif
**Je vais** mettre en valeur l'information la plus importante.

**Je commence par** entourer cette information, dans le HTML, avec `<div class="important">` et `</div>`.

**C'est réussi quand** on la voit en premier en ouvrant la page.
:::

::: question 2 [5 pt]
Dans `style.css`, écris la règle `.important` : un fond, un cadre, de l'espace **à l'intérieur**, des coins arrondis. Recopie-la.
:::

::: reponse 6
```css
.important {
  background-color: lightyellow;
  border: 2px solid darkred;
  padding: 15px;
  border-radius: 10px;
}
```

Le **point** devant le nom ; `padding` pour l'intérieur. Avec Q1 : **acquis** si le bloc a un fond, un cadre et de l'espace ; **maîtrisé** si la classe sert aussi sur la deuxième page.
:::

### Mission 3 — Un autre regard

::: objectif
**Je vais** vérifier que ma page se lit bien.

**Je commence par** reculer de deux mètres et essayer de lire mon écran.

**C'est réussi quand** un camarade a trouvé l'information importante en moins de 10 secondes.
:::

::: question 3 [4 pt]
Échange ta place avec un camarade. Il te dit **a)** ce qu'il a compris du sujet, **b)** ce qu'il a eu du mal à lire. Écris sa remarque, puis ce que tu as changé dans `style.css`.
:::

::: reponse 4
Exemple : « le menu gris sur noir ne se lit pas ; j'ai mis les liens en blanc ». **En cours** : remarque notée, rien de changé. **Acquis** : une correction faite. **Maîtrisé** : expliquée par le contraste ou la taille du texte.
:::

### Mission 4 — Une minute pour montrer

::: objectif
**Je vais** présenter mon site en une minute.

**Je commence par** préparer trois phrases : pour qui, ce qu'on y trouve, un choix que j'ai fait.

**C'est réussi quand** les autres savent de quoi parle le site et comment j'ai fait **une** chose.
:::

::: question 4 [5 pt]
Prépare tes trois phrases, puis présente.

| Ma présentation | Quelques mots |
| :--- | :--- |
| Pour qui, et sur quoi ? | <span style="display:inline-block;width:10cm;height:0.8cm"></span> |
| Ce qu'on trouve sur chaque page | <span style="display:inline-block;width:10cm;height:0.8cm"></span> |
| Un choix, et la ligne de code qui le fait | <span style="display:inline-block;width:10cm;height:0.8cm"></span> |
:::

::: reponse 0
**En cours** : lit la page à voix haute. **Acquis** : les trois points, avec un choix expliqué. **Maîtrisé** : montre dans le code la règle demandée par le public. Ne pas évaluer l'aisance seule, mais la clarté de ce qui est dit.
:::

**★ Fini en avance ?** `.important:hover { … }` change le bloc au passage de la souris.

::: info Avant de partir
**Télécharger mon site (.zip)** : c'est la version finale. Chez toi, décompresse-le et ouvre `index.html` : ton site marche sans l'atelier.
:::

## 3. Bilan & Synthèse des Acquis

::: retenir
- [[Un seul]] fichier CSS met en forme toutes les pages.
- Une [[classe]] (`.important`) met en valeur ce qu'on choisit.
- Un bon [[contraste]] : clair sur foncé, ou foncé sur clair.
- Présenter un site, c'est dire [[pour qui]], ce qu'on y [[trouve]], et un [[choix]] qu'on a fait.
:::

## 4. Barème & Grille d'Évaluation

<!-- grille -->
