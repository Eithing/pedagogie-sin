---
titre: "Dossier ressources : écrire une page web"
niveau: Term STI2D SIN
sequence: TW
court: Dossier ressources
pronote:
  titre: "TW Créer un site web — Dossier ressources : HTML, CSS, JavaScript, client / serveur"
  description: "TW / CW : dossier de rappels et d'aide pour toute la séquence web (notions de 2nde, mémo HTML et CSS, méthode pour corriger une page, vidéos et liens), avec une page d'exemple commentée. Non noté."
type: revision
competences: [2.4.4c, 4.3.5b, 4.3.5c]
fichiers: [fichiers/web_ressources/exemple_club_echecs.html, fichiers/web_ressources/style_club_echecs.css]
---

::: info À quoi sert ce dossier ?
Tu as oublié une notion, ou ta page ne marche pas ? Cherche ici d'abord. Tu peux garder ce dossier ouvert pendant tous les TP web.

| Mon problème | Où regarder |
| :--- | :--- |
| Je ne sais plus comment marche le Web | Partie 1 |
| Je ne sais plus quelle balise utiliser | Partie 2 |
| Je veux changer une couleur, une taille | Partie 3 |
| Ma page s'affiche mal, une image manque | Partie 4 |
| Je programme un bouton | Partie 5 |
| Je préfère regarder une vidéo | Partie 6 |
:::

## 1. Comment une page arrive sur ton écran

![](../cours/img/web-jpo/dialogue.svg){width=74%}

- Le **client** est le navigateur (Chrome, Firefox, Safari…) : il **demande** la page, puis il l'**affiche**.
- Le **serveur** est la machine qui garde les fichiers du site : il les **envoie**.
- Le client envoie une **requête** HTTP ; le serveur répond par un **code** : **200**, le fichier est trouvé ; **404**, il est introuvable.
- Une page demande souvent plusieurs fichiers : le HTML, puis le CSS et les images.

## 2. HTML : le contenu de la page

Une **balise** s'ouvre et se ferme : `<p>` puis `</p>`. Certaines ont un **attribut**, une information en plus : `href="…"`, `src="…"`.

| Je veux… | J'écris |
| :--- | :--- |
| un grand titre, un sous-titre | `<h1>Club d'échecs</h1>`, `<h2>Au programme</h2>` |
| un paragraphe | `<p>On joue chaque jeudi.</p>` |
| un mot important | `<strong>débutants</strong>` |
| une liste à puces | `<ul>` `<li>Parties rapides</li>` `<li>Tournoi</li>` `</ul>` |
| un lien vers une autre page | `<a href="tournoi.html">Le tournoi</a>` |
| une image | `<img src="plateau.jpg" alt="Un plateau d'échecs">` |
| un commentaire (non affiché) | `<!-- la liste des activités -->` |

**Les quatre zones de la page** : `<header>` le nom du site, `<nav>` le menu, `<main>` le contenu propre à la page, `<footer>` les auteurs. Tout ce qui s'affiche va dans l'une des quatre.

**Plusieurs pages** : l'accueil s'appelle `index.html`. Noms de fichiers en minuscules, sans accent ni espace. Le même menu dans toutes les pages. Vers un autre site : l'adresse complète, `href="https://…"`.

<div class="saut-page"></div>

**Le squelette d'une page**, à recopier pour commencer :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Titre de l'onglet</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Titre de la page</h1>
  <p>Mon premier paragraphe.</p>
</body>
</html>
```

::: info Un exemple complet à ouvrir
Télécharge `exemple_club_echecs.html` et `style_club_echecs.css` **dans le même dossier**. Double-clique sur le premier : la page s'ouvre dans le navigateur. Ouvre ensuite les deux fichiers avec un éditeur de texte (Bloc-notes, Notepad++, VS Code) : chaque partie est commentée. Change un mot ou une couleur, enregistre, puis recharge la page avec **F5**.
:::

## 3. CSS : l'apparence de la page

Une règle dit **à quoi** elle s'applique, puis **ce qu'elle change** :

```css
h1 {
  color: darkgreen;
  font-size: 42px;
}
```

`h1` est le **sélecteur**, `color` la **propriété**, `darkgreen` la **valeur**. Chaque ligne finit par un **point-virgule**.

| Je veux changer… | Propriété | Exemple |
| :--- | :--- | :--- |
| la couleur du texte | `color` | `color: purple;` |
| la couleur du fond | `background-color` | `background-color: whitesmoke;` |
| la taille du texte | `font-size` | `font-size: 20px;` |
| l'alignement | `text-align` | `text-align: center;` |
| la police | `font-family` | `font-family: Arial, sans-serif;` |
| l'espace autour, l'espace à l'intérieur | `margin`, `padding` | `margin: 40px;` |
| la bordure | `border` | `border: 2px solid black;` |

| Sélecteur | S'applique à |
| :--- | :--- |
| `p` | tous les paragraphes |
| `body` | toute la page |
| `#menu` | l'élément qui a `id="menu"` (un seul par page) |
| `.important` | tous les éléments qui ont `class="important"` |

**Une boîte** : `padding` est l'espace **dedans**, `border` le trait, `margin` l'espace **autour**. **Côte à côte** : `display: flex; gap: 20px;` sur la boîte qui contient les éléments. **Lisible** : texte foncé sur fond clair, ou l'inverse.

## 4. Ma page ne marche pas : la méthode

En HTML et en CSS, une erreur n'affiche **aucun message** : il faut relire. Dans l'ordre :

1. **As-tu enregistré**, puis rechargé la page (F5) ?
2. **Relis les balises** : la dernière ouverte est la première fermée. Cherche une barre `/` oubliée.
3. **Relis les guillemets** et les points-virgules.
4. **Vérifie les noms de fichiers** : même orthographe, mêmes majuscules, bonne extension, bon dossier.
5. **Ouvre les outils du navigateur** (touche F12), onglet **Console** : un fichier introuvable ou une erreur JavaScript s'y affiche en rouge.

| Ce que je vois | Cause probable |
| :--- | :--- |
| Toute la suite du texte est énorme, ou en gras | une balise `h1` ou `strong` n'est pas fermée |
| Les couleurs ne changent pas | ligne `<link …>` oubliée, mauvais nom de fichier CSS, accolade ou point-virgule manquant |
| Une petite icône à la place de l'image | mauvais nom dans `src`, ou image dans un autre dossier |
| Le lien ne fait rien | `href` oublié |
| Des caractères bizarres à la place des accents | ligne `<meta charset="utf-8">` oubliée |

## 5. JavaScript : faire réagir la page

| Mot | Ce que ça fait |
| :--- | :--- |
| `let score = 0;` | crée une variable |
| `score = score + 1;` | change sa valeur |
| `function jouer() { … }` | crée une fonction |
| `if (score >= 10) { … } else { … }` | choisit selon une condition |
| `const titre = document.getElementById("titre");` | récupère l'élément de la page qui a `id="titre"` |
| `titre.textContent = "Gagné !";` | remplace son texte |
| `bouton.addEventListener("click", jouer);` | lance `jouer` à chaque clic sur `bouton` |

Le bouton ne fait rien ? Vérifie que l'`id` est écrit **exactement pareil** dans le HTML et dans le JavaScript.

## 6. Pour aller plus loin

- **Vidéo, 5 min** : [« Le web, site internet ou site web ? »](https://www.youtube.com/watch?v=GqD6AiaRo3U) (Inria, MOOC SNT) : le client, le serveur, le HTML et le CSS, les moteurs de recherche.
- **Toutes les balises** : [developer.mozilla.org/fr/docs/Web/HTML](https://developer.mozilla.org/fr/docs/Web/HTML)
- **Toutes les propriétés CSS** : [developer.mozilla.org/fr/docs/Web/CSS](https://developer.mozilla.org/fr/docs/Web/CSS)
- **Vérifier sa page** : [validator.w3.org/nu](https://validator.w3.org/nu/) signale les balises mal fermées (en anglais ; choisis « text input » et colle ton code).
