# Trollcalibur — L'Atelier des Jeux de Rôles Grandeur Nature

Blog de Trollcalibur, la base de connaissances consacrée à la fabrication du matériel et des décors pour le jeu de rôle grandeur nature (GN) : cuir, métal, latex, mousse… pour réaliser armes, armures, costumes, accessoires et décors.

Né en 2003, le site communautaire s'est éteint peu à peu. Cette version, statique et non communautaire, rassemble le meilleur de ses tutoriels, avec leurs commentaires d'époque.

👉 **https://trollcalibur.github.io**

## Écrire un article

Chaque article a son propre dossier dans `src/content/blog/` :

```
src/content/blog/mon-article/
├── index.md          l'article
├── images/           ses images, appelées en ./images/nom.jpg
└── comments.json     ses commentaires (facultatif)
```

En-tête de `index.md` :

```markdown
---
title: "Titre de l'article"
description: "Résumé court (liste des articles, flux RSS)."
author: "Golum"
pubDate: 2026-12-05
---
```

Les articles sont listés du plus récent au plus ancien, selon `pubDate`. Ceux repris de l'ancien site gardent leur date d'origine et un champ `legacy` (numéro du contenu sur l'ancien site).

## Archives du forum

Une sélection des meilleurs fils de l'ancien forum, séparée des articles, se trouve dans `src/content/forum/` (publiée sous `/forum/`). Même structure qu'un article : le premier message dans `index.md`, les réponses dans `comments.json`, et la rubrique d'origine dans le champ `category`.

Les fils avec `featured: true` sont des résumés : des sujets où la communauté avait fait un gros travail de synthèse (pas de signe visible pour l'instant).

## Bibliothèque

Les livres utiles à l'activité, dans `src/content/mediatheque/` (publiés sous `/bibliotheque/`). Chaque fiche contient la notice dans un bloc `book:` du frontmatter (couverture `cover.jpg` en local, auteurs, éditeur, année, pages, langue, ISBN, et source de la notice), puis la présentation de l'éditeur. Les avis des membres, y compris celui de l'auteur de la fiche, sont dans `comments.json` (« Avis de la communauté »). Pas de lien marchand.

Le flux RSS (`/rss.xml`) réunit articles, fils du forum et fiches de la bibliothèque.

## Licence et auteurs

Un article publié sous licence porte `license: "CC BY-NC-SA 4.0"` dans son en-tête : l'encart de licence s'affiche alors automatiquement. Aucune mention de licence n'est écrite dans le texte.

Les pages auteurs (`/auteurs/`) sont générées à partir du champ `author` des articles (pas du forum ni de la bibliothèque).

## Accueil

Le texte « Si vous avez manqué le début » se trouve dans `src/content/pages/accueil.md` ; il a sa propre page (`/si-vous-avez-manque-le-debut/`), annoncée par un bouton de l'accueil.

## Commandes

| Commande | Action |
|---|---|
| `npm install` | Installe les dépendances |
| `npm run dev` | Aperçu local sur http://localhost:4321 |
| `npm run build` | Construit le site dans `dist/` |

## Publication

Chaque push sur `main` construit et publie le site sur GitHub Pages (`.github/workflows/deploy.yml`).

Site réalisé avec [Astro](https://astro.build).
