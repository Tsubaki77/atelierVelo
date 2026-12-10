# Plan du site (validé le 10/12/2026, inscription séparée le même jour)

## Arborescence

| Fichier                 | Page          | Contenu                                                                   |
| ----------------------- | ------------- | ------------------------------------------------------------------------- |
| `index.html`            | Accueil       | Présentation de l'atelier, chiffres clés, temps forts, appel « Inscrivez-vous » |
| `activites.html`        | Liste         | Carrousel incurvé des activités (inspiration : maquette BrandLyft)        |
| `activite-<slug>.html`  | Détail (×4)   | Une fiche par activité, même gabarit, bouton « S'inscrire »       |
| `inscription.html`      | Formulaire    | Formulaire d'inscription (page à part, validé en HTML)            |
| `mentions-legales.html` | Mentions légales | Éditeur, hébergeur, données personnelles, déclaration d'accessibilité  |

Le pied de page (toutes les pages) contient les liens vers les mentions légales et l'accessibilité.

## Inventaire des composants

| Composant               | Technique                         | Responsable |
| ----------------------- | --------------------------------- | ----------- |
| Tokens + thème sombre   | `@theme` + `[data-theme="dark"]`  | à répartir  |
| En-tête + menu mobile   | Tailwind + JS                     | à répartir  |
| Bascule de thème        | Tailwind + JS                     | à répartir  |
| Pied de page            | Tailwind                          | à répartir  |
| Hero accueil            | Tailwind                          | à répartir  |
| Cartes chiffres clés    | Tailwind Grid                     | à répartir  |
| Cartes temps forts      | Tailwind + **container query**    | à répartir  |
| Bandeau « Inscrivez-vous » | Tailwind                       | à répartir  |
| Carrousel incurvé       | **CSS natif** `@layer components` + JS | à répartir |
| Fiche activité + encart infos | Tailwind + container query  | à répartir  |
| Formulaire d'inscription| Tailwind + `.champ`, validation HTML | à répartir |
| Mentions légales / accessibilité | Tailwind                 | à répartir  |

## Reporté / à décider

- **Modale** au clic sur une activité : mise de côté (trop longue pour l'instant).
- Activités (fournies le 10/12) : location et achat de vélos, trails, réparation de vélo, ateliers personnalisation.
  Concept communautaire : une fois inscrit, tous les services sont gratuits, sauf l'achat d'un vélo.
- Restent provisoires (`[À COMPLÉTER]`) : dates des temps forts, horaires, coordonnées.
- L'énoncé demande une liste « présentée en grille » : le carrousel la remplace. À confirmer avec
  l'enseignant, ou ajouter une grille « toutes les activités » sous le carrousel.
- Les 4 fiches partagent le même gabarit : horaires et détails pratiques à confirmer (`[À COMPLÉTER]`).
- Déploiement (GitHub Pages) et composant imposé tiré au sort : à faire.
