# CLAUDE.md — contexte donné à l'IA

> Fichier de contexte versionné : chaque modification est commitée (exigence de l'énoncé).

## Projet

Site vitrine d'un **atelier vélo associatif** (client fictif), projet de fin de session « CSS & IA ».
Binôme. Pages HTML statiques : `index.html` (accueil), `activites.html` (liste en carrousel),
4 fiches `activite-<slug>.html` (location, trails, reparation, personnalisation : même gabarit,
bouton vers l'inscription), `inscription.html` (formulaire),
`mentions-legales.html` (+ déclaration d'accessibilité).

## Technologies autorisées

- HTML5 sémantique, **Tailwind CSS v4** via le CLI (`@tailwindcss/cli`), JavaScript natif.
- Pas de Vite, pas de bundler, pas de framework JS, pas de bibliothèque de composants.
- **Syntaxe v4 uniquement** : `@import "tailwindcss"`, `@theme`, `@layer`, `@container`.
  Interdit : `tailwind.config.js`, directives `@tailwind base/components/utilities`, syntaxe v3.

## Règles CSS / Tailwind

1. Les **tokens** de `src/styles.css` (`@theme`) sont la seule source des couleurs, polices, tailles,
   rayons, ombres et durées. Aucune valeur codée en dur ailleurs.
2. Palette par défaut neutralisée (`--color-*: initial`) : **jamais** `blue-500`, `gray-700`, etc.
3. Dans le HTML, utiliser les **couleurs sémantiques** : `bg-fond`, `bg-surface`, `text-encre`,
   `text-encre-douce`, `border-contour`, `bg-accent` + `text-sur-accent`, `bg-accent-2`, `border-erreur`.
   Les couleurs brutes (`lime`, `vert`, `lilas`, `noir`, `blanc`) seulement quand la couleur ne doit
   PAS changer avec le thème (pied de page noir, bandeau lilas).
4. **Valeurs arbitraires interdites** (`p-[13px]`, `bg-[#3a7bd5]`…) sauf exception justifiée dans le README.
5. Thème sombre : on redéfinit les variables sous `[data-theme="dark"]`. **Jamais de `dark:`** dans le HTML.
6. Mobile-first : classes de base = mobile, puis `md:` (768 px) et `xl:` (1280 px). Tester à 360/768/1280.
7. Composants répétés : `@apply` dans `@layer components` en dernier recours (`.btn`, `.champ`).
8. Le **carrousel** est écrit en **CSS natif** dans `@layer components` (`.carrousel__*`, BEM),
   en lisant les variables du thème. C'est le composant « sans framework ».
9. Pas de `!important` (seule exception : le reset `prefers-reduced-motion`), pas de style inline.

## Couleurs et contrastes (vérifiés)

- `#00FF00` et `#CCFF00` sont **illisibles en texte sur blanc** (≈1.3:1) : uniquement en fond
  (avec texte noir) ou en texte sur fond noir.
- `#B691D2` (lilas) sur blanc ≈ 2.4:1 : uniquement en fond, avec texte noir.
- Tout nouveau couple texte/fond doit être vérifié (4.5:1 texte, 3:1 grand texte et composants).

## Accessibilité (WCAG 2.2 AA)

- Pas de `div` cliquable : `<a>` pour naviguer, `<button>` pour agir.
- Focus visible (`:focus-visible` global, couleur `--color-focus`).
- Formulaires : chaque champ a un `<label for>`, aides reliées par `aria-describedby`,
  validation **HTML** (`required`, `type`, `pattern`).
- Respecter `prefers-reduced-motion` (la vidéo d'accueil ne démarre pas, bouton pause toujours présent).
- Thème **clair par défaut** (choix du client), le choix de l'utilisateur est mémorisé.

## JavaScript

- **60 lignes maximum au total** (`js/theme.js` + `js/main.js`). Uniquement : thème, menu mobile, vidéo d'accueil, carrousel.
- La modale de détail est **mise de côté** pour l'instant.

## Méthode de travail attendue de l'IA

- Analyser avant de modifier, expliquer les changements importants.
- Une demande = un composant. Vérifier à l'écran aux trois largeurs avant de valider.
- Lancer `npm run format` puis `npm run build` avant chaque commit.
- Signaler ce qui reste à faire ou les doutes au lieu d'inventer (contenus marqués `[À COMPLÉTER]`).
