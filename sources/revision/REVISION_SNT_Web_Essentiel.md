---
titre: "Le Web : les 7 choses à savoir pour l'interrogation"
niveau: SNT (2nde)
sequence: S2
court: Revision Web essentiel
rangement: Eval/2nde
pronote:
  titre: "S2 Le Web — Fiche de révision : l'essentiel pour l'interrogation du 11 décembre"
  description: "S2 Le Web : fiche de révision recto-verso (7 encadrés avec méthode et exemples de réponses rédigées) pour l'interrogation du vendredi 11 décembre, distribuée sur papier le 4 décembre. Non noté."
type: revision
competences: [WEB.2, WEB.3, WEB.4, WEB.5, WEB.6, WEB.7, WEB.8, WEB.9]
---

::: info Comment répondre aux questions où il faut écrire
Une ou deux phrases suffisent. Dis **qui** fait **quoi**, et **pourquoi** ; utilise les **mots du cours** (en gras sur cette fiche). Quand on demande « en deux étapes », écris « 1. … 2. … ».
:::

## 1. Internet ou le Web ?

- **Internet** = le **réseau** mondial (câbles, box, routeurs) qui transporte les données.
- Le **Web** = **un service** qui utilise Internet : des **pages** reliées par des **liens**, que l'on regarde avec un **navigateur**.
- Le courriel, les jeux en ligne, la visio utilisent Internet, mais **ne sont pas le Web**.

## 2. HTML et CSS

- **HTML** = le **contenu** de la page (titres, textes, liens, images) ; **CSS** = le **style** (couleurs, polices, tailles). Une page sans son CSS s'affiche quand même, mais **sans mise en forme**.

| Code | Ce qu'on voit |
| :--- | :--- |
| `<h1>Le CDI</h1>` | un **titre** : « Le CDI » |
| `<p>Ouvert à 8 h.</p>` | un **paragraphe** |
| `<a href="https://www.cdi-exemple.fr">Catalogue</a>` | un **lien** : on voit et on clique sur « Catalogue » ; il mène à l'adresse écrite après `href=`, `https://www.cdi-exemple.fr` |
| `<img src="logo.png">` | une **image** (le fichier `logo.png`) |
| `h1 { color: blue; }` (CSS) | tous les titres en bleu |

## 3. L'adresse d'une page (URL)

![](../autonomie/img/web/url.svg){width=60%}

- Le **nom de domaine** (le nom du serveur) se trouve **entre `://` et le premier `/`** : dans `https://www.cinema-exemple.fr/films`, c'est `www.cinema-exemple.fr`.
- **`https`** (avec un **s**) : page **sécurisée**, les échanges sont **chiffrés** (cadenas) ; un mot de passe intercepté est illisible. **`http`** sans s : rien n'est chiffré ; sur le Wi-Fi d'un café, une autre personne peut lire ce que tu envoies.
- *Exemple de réponse* : « Non, la page n'est pas sécurisée, car l'adresse commence par http sans s : les échanges ne sont pas chiffrés. »

## 4. Le client et le serveur

| Le client (navigateur) | Le serveur |
| :--- | :--- |
| **demande** la page (clic, adresse tapée) | **garde** ou **fabrique** la page |
| **affiche** la page, ses couleurs, ses images | **envoie** la page, ou répond « 404 » |

Quand tu cliques sur un lien :

1. le navigateur envoie une **requête** au **serveur** : « donne-moi cette page » ;
2. le serveur **répond** par un code (**200** = tout va bien ; **404** = page introuvable) et **envoie la page** ;
3. le navigateur **affiche** la page (il demande aussi les images et le CSS).

- Une page personnelle (« Mes notes » sur l'ENT, « Mes réservations ») est **fabriquée par le serveur** au moment de la demande, avec les informations de la **personne connectée** : elle n'est pas la même pour tout le monde.

## 5. Le droit d'auteur

- Une photo, un texte, une musique trouvés sur Internet sont **protégés** : on n'en fait pas ce qu'on veut. Une **licence Creative Commons** dit ce qui est permis. Ce tableau sera **donné** à l'interrogation : il faut savoir le **lire**, pas l'apprendre.

| Licence | Citer l'auteur | Usage commercial (pub, vente) | Modifier (recadrer, recolorier) |
| :---: | :---: | :---: | :---: |
| **CC BY** | obligatoire | ✔ permis | ✔ permis |
| **CC BY-NC** | obligatoire | ✘ interdit | ✔ permis |
| **CC BY-ND** | obligatoire | ✔ permis | ✘ interdit |
| **CC BY-NC-ND** | obligatoire | ✘ interdit | ✘ interdit |

- **Méthode** : 1. trouve la **ligne** de la licence ; 2. trouve la **colonne** de ce qu'on veut faire (une pub = commercial ; recolorier = modifier) ; 3. ✔ = oui, ✘ = non.
- *Exemple* : une image **CC BY-NC** sur l'affiche d'une boutique ? « **Non**, car **NC** interdit l'usage commercial. » Dans un exposé, en citant l'auteur ? « **Oui**. »

## 6. Les moteurs de recherche

1. **À l'avance**, des **robots** parcourent le Web de lien en lien ;
2. ils rangent les mots de chaque page dans un **index** (comme l'index à la fin d'un livre) ;
3. quand tu cherches, le moteur regarde **seulement dans l'index** (c'est pour ça qu'il répond si vite) et **classe** les pages.

- Une page toute neuve n'apparaît pas tout de suite : les robots ne sont pas encore passés, elle n'est **pas encore dans l'index**.
- « **Sponsorisé** » = une **publicité** payée, pas forcément le meilleur site. Deux moteurs n'ont pas le même index ni le même classement : leurs résultats sont **différents**.

## 7. Les cookies

- Un **cookie** = un petit fichier déposé par un site dans ton navigateur pour te **reconnaître** (panier, connexion).
- Les **cookies publicitaires** (cookies tiers) **suivent** ta navigation, en deux étapes : 1. sur le site A, une régie publicitaire **dépose** un cookie ; 2. sur le site B, qui affiche les pubs de la même régie, ce cookie est **relu** : la régie te reconnaît et montre une **pub ciblée**. Pour les éviter : **refuser** dans la bannière, bloquer les cookies tiers.
- **Navigation privée** : l'historique et les cookies ne sont pas gardés **sur ton appareil**, mais tu n'es **pas invisible** (le lycée, la box, les sites voient toujours ce que tu visites).
