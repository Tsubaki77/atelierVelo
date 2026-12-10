# Journal IA

> Format imposé par l'énoncé. 20 entrées minimum **par personne**. Les colonnes Verdict et
> Justification sont à remplir par l'apprenti après relecture : c'est lui qui décide.

## 1. Tableau des interactions

| Date  | Objectif | Outil et mode | Contexte fourni | Résultat | Verdict | Justification | Commit |
| ----- | -------- | ------------- | --------------- | -------- | ------- | ------------- | ------ |
| 10/12 | Vectoriser le logo « vélo » en SVG | Claude (projet) | Image PNG du logo | SVG en `stroke="currentColor"`, inséré inline | à remplir | | 2939d0b |
| 10/12 | Outillage Tailwind v4 CLI + Prettier | Claude Code | Énoncé PDF, consigne « pas de Vite » | `package.json`, `.prettierrc.json`, polices auto-hébergées | à remplir | | 3d89c06 |
| 10/12 | Tokens et thème sombre | Claude Code | Palette, polices, énoncé | `@theme static`, palette neutralisée, `[data-theme="dark"]` | à remplir | | 83c6c73 |
| 10/12 | En-tête, menu, thème, accueil | Claude Code | CLAUDE.md + structure voulue | Pages vérifiées à 360/768/1280, axe : 0 erreur | à remplir | | 2939d0b |
| 10/12 | Carrousel incurvé | Claude Code | Capture BrandLyft | CSS natif + 25 lignes de JS ; contraste des numéros corrigé après audit axe | à remplir | | b5bbea5 |
| 10/12 | Fiche détail + formulaire | Claude Code | Structure voulue | Validation HTML, labels, aides `aria-describedby` | à remplir | | 4d51966 |
| 10/12 | Contenu réel des 4 activités et du concept | Claude Code | Message du client (activités + gratuité) | Carrousel, accueil et fiche mis à jour ; débordement à 360 px corrigé | à remplir | | (ce commit) |
| 10/12 | Vidéo en fond de l'accueil + thème clair par défaut | Claude Code | Vidéo fournie (compressée 4,9 → 1,9 Mo, sans son) | Voile pour le contraste, bouton pause, respect de reduced-motion | à remplir | | (ce commit) |
| 10/12 | Barre de nav transparente sur la vidéo, opaque au scroll | Claude Code | Demande client | CSS natif `animation-timeline: scroll()`, 0 ligne de JS ; repli opaque sans support (Firefox) | à remplir | | (ce commit) |
| 10/12 | Séparer l'inscription du détail | Claude Code | Demande client | Nouvelle page inscription.html, bouton depuis le détail, liens mis à jour | à remplir | | (ce commit) |
| 10/12 | Une fiche par activité | Claude Code | Demande client + liste des 4 activités | 4 pages au même gabarit, liens depuis le carrousel et l'accueil ; titre trop large à 360 px corrigé | à remplir | | (ce commit) |
| 10/12 | Photos des 4 activités | Claude Code | 4 photos fournies | Converties en WebP (≤ 96 Ko), cartes du carrousel en photo + voile dégradé, photo sur chaque fiche avec texte alternatif | à remplir | | (ce commit) |
| 10/12 | Fiche : photo en fond + fondu flou à gauche | Claude Code | Demande client | CSS natif (position fixed, backdrop-filter, mask-image) ; bug : la photo masquait l'en-tête, corrigé (en-tête en z-index) | à remplir | | (ce commit) |
| 10/12 | Barre de nav transparente sur toutes les pages | Claude Code | Demande client | Classe générique .entete-transparente + modificateur --video (texte blanc) ; boutons avec fond sur les fiches pour rester visibles sur la photo | à remplir | | (ce commit) |
| 10/12 | Corrections après l'audit CSS (13 critères) | Claude Code | Audit | Focus redéfini par surface (.zone-sombre/.zone-claire), menu mobile sans JS, palette sans classes + tokens de rôle (.activite-*), points de rupture md/xl seuls, en-tête sticky, logo en symbole, titre fluide | à remplir | | (ce commit) |
| 10/12 | Mentions légales + accessibilité | Claude Code | Énoncé | Contenus à compléter (`[À COMPLÉTER]`) | à remplir | | ad93d4d |

## 2. Trois moments clés

### Une réussite nette

_À rédiger._

### Une erreur de l'IA

_Piste : lors du premier jet, les grands numéros décoratifs du carrousel étaient en opacité 25 % ;
l'audit axe les a signalés en contraste insuffisant. Corrigé en les passant à pleine opacité._

### Une décision prise contre l'avis de l'IA

_À rédiger._

## 3. Bilan chiffré

_À rédiger en fin de projet._
