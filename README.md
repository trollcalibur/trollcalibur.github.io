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

## Médiathèque

Les livres et DVD utiles à l'activité, dans `src/content/mediatheque/` (publiés sous `/mediatheque/`). Chaque fiche contient la notice dans un bloc `book:` du frontmatter (couverture `cover.jpg`, auteurs, éditeur, année, pages, langue, ISBN, et source de la notice), puis l'avis d'époque. Pas de lien marchand.

Le flux RSS (`/rss.xml`) réunit articles, fils du forum et fiches de la médiathèque.

## Accueil

Le texte de la page d'accueil se trouve dans `src/content/pages/accueil.md`.

## Commandes

| Commande | Action |
|---|---|
| `npm install` | Installe les dépendances |
| `npm run dev` | Aperçu local sur http://localhost:4321 |
| `npm run build` | Construit le site dans `dist/` |

## Publication

Chaque push sur `main` construit et publie le site sur GitHub Pages (`.github/workflows/deploy.yml`).

Site réalisé avec [Astro](https://astro.build).
