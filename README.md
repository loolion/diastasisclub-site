# DiastasisClub

Site du média [diastasisclub.com](https://diastasisclub.com).

## Ajouter un article

Déposer un fichier `.md` dans `src/content/articles/`, le pousser sur `main`, et il est en ligne. Rien d’autre à modifier.

Le début du fichier, entre les `---`, contient cinq champs :

```yaml
---
title: "Titre de l’article"
description: "Une ou deux phrases, reprises dans la liste et le référencement."
date: 2026-12-07
author: "L’équipe DiastasisClub"
sources:
  - title: "Nom lisible de la source"
    url: "https://exemple.org/la-source"
---
```

Le texte vient ensuite, en Markdown. La mention « contenu informatif », la ligne « Relecture par un professionnel de santé : bientôt » et la section Sources sont ajoutées toutes seules à partir de ces champs.
