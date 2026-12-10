# atelierVelo

Site vitrine d'un **atelier vélo associatif et participatif**, projet de fin de session « CSS & IA ».
Construit sur ses propres design tokens (Tailwind CSS v4), avec un thème clair et un thème sombre.

## Les cinq règles du dépôt

- Je ne commite jamais un code que je ne sais pas expliquer.
- Je donne du contexte avant de donner des ordres.
- Je vérifie à l'écran, pas seulement dans le code.
- Quand l'IA se trompe deux fois, je change d'approche ou je code moi-même.
- Je note ce qui a échoué autant que ce qui a marché.

## Installation

```bash
npm install
npm run dev      # recompile dist/styles.css à chaque modification
npm run build    # build de production minifié
npm run format   # Prettier + tri automatique des classes Tailwind
```

Ouvrir ensuite les pages avec un petit serveur local (extension **Live Server** de VS Code) :
les polices ne se chargent pas en ouvrant le fichier directement (`file://`).

`dist/` n'est pas versionné : lancer `npm run build` avant de déployer.

## Arborescence

```
index.html              Accueil
activites.html          Liste des activités (carrousel)
activite-*.html         Une fiche par activité (location, trails, reparation, personnalisation)
inscription.html        Formulaire d'inscription
mentions-legales.html   Mentions légales + déclaration d'accessibilité
src/styles.css          Tokens (@theme), thème sombre, composants (@layer components)
js/theme.js             Bascule de thème (chargé dans <head>)
js/main.js              Menu mobile + carrousel
assets/fonts/           Bebas Neue, Roboto (woff2 auto-hébergés)
docs/plan.md            Plan validé du site
CLAUDE.md               Contexte et règles données à l'IA
journal-ia.md           Journal IA
```

## Client et parcours

- Client : atelier vélo associatif (fictif).
- Parcours : Tailwind CSS v4 (CLI), HTML, JavaScript natif.

## Charte

| Rôle        | Valeur    | Usage                                         |
| ----------- | --------- | --------------------------------------------- |
| Vert        | `#00FF00` | Accent du thème sombre (fond des boutons)     |
| Lime        | `#CCFF00` | Accent du thème clair (fond des boutons)      |
| Lilas       | `#B691D2` | Fond des bandeaux, toujours avec texte noir   |
| Blanc       | `#FFFFFF` | Fond du thème clair                           |
| Noir (logo) | `#0A0A0A` | Texte, fond du thème sombre                   |

Titres : Bebas Neue. Texte : Roboto.

## Répartition du binôme

| Personne    | Composants |
| ----------- | ---------- |
| _À remplir_ |            |
| _À remplir_ |            |

## Outils IA utilisés

- Claude (projet claude.ai) et Claude Code : cadrage, génération, audit. Détail dans `journal-ia.md`.

## Exceptions assumées

- Barre de défilement de la page masquée (choix du client) : le défilement reste possible
  (molette, clavier, tactile), mais on perd un repère visuel de longueur de page.

- Thème clair par défaut, à la demande du client : `prefers-color-scheme` n'est plus suivi au premier
  chargement (écart avec l'énoncé, à justifier à l'oral).
- Vidéo de fond (accueil) : muette, en boucle, voile noir à 60 % pour le contraste, bouton pause
  (WCAG 2.2.2), pas de lecture automatique si `prefers-reduced-motion`.

- `!important` dans le bloc `prefers-reduced-motion` : doit primer sur toutes les transitions.
- Le carrousel est en CSS natif (`@layer components`) : `calc()` sur les tokens, pas de valeur codée en dur.
- Aucune valeur arbitraire Tailwind (`[...]`) n'est utilisée à ce jour, sauf le variant
  `aria-[current=page]:` (sélecteur d'attribut, pas une valeur de style).
