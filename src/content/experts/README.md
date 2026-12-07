# Fiches DiastasisClub Experts

Ce dossier ne contient aucune fiche tant qu’une personne n’a pas rejoint le comité. On n’ajoute un fichier qu’avec son accord. Pas de fiche d’exemple, même pour tester : un essai local se retire avant le commit.

Tant que le dossier n’a pas de `.json`, le build affiche un avertissement sur la collection vide. La page reste correcte : elle montre l’état vide.

Un fichier `.json` par personne, à la racine de ce dossier. Le nom du fichier sert d’identifiant, par exemple `prenom-nom.json`.

Champs :

- `name` : prénom et nom publiés
- `profession` : profession, en toutes lettres
- `specialty` : spécialité ou formation
- `location` : ville ou région d’exercice
- `photo` : optionnel. Chemin d’une image dans `public/`, comme `/experts/prenom-nom.jpg`, ou une URL `https://`. Sans photo, la fiche affiche les initiales.
- `bio` : quelques phrases. Une ligne vide sépare deux paragraphes.
- `url` : optionnel. Lien professionnel en `https://`.
- `joined` : date d’arrivée au comité, au format `AAAA-MM-JJ`

Les fiches s’affichent de la plus récente à la plus ancienne, sur la page Experts et sur l’accueil.
