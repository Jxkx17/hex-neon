# Hex Neon

Un thème sombre pour Claude Code (applications de bureau et mobile) : fonds bleu nuit, accent cyan néon, et un fond animé représentant un sol d'hexagones en relief dont les arêtes s'allument au hasard.

Le terminal et les éditeurs n'affichent pas les thèmes : le mod s'y installe mais ne change rien à leur apparence.

## Installation

À l'invite d'une session Claude Code en terminal :

```
/plugin install hex-neon --marketplace Jxkx17/hex-neon
```

Répondez `y` pour ajouter la marketplace, puis choisissez une portée (la portée utilisateur l'active dans toutes vos sessions).

Depuis un shell :

```
claude plugin install hex-neon --marketplace Jxkx17/hex-neon
```

Dans l'application de bureau, où `/plugin` ne fonctionne pas : cliquez sur + à côté de la zone de saisie, puis Plugins, « Add marketplace » avec `Jxkx17/hex-neon`, puis « Add plugin ».

## Contenu

- `hooks/register.tsx` : applique la palette et dessine le fond.
- `hooks/scene.ts` : le dessin SVG animé du fond.
- `hooks/make-colors.js` : l'outil de Claude Code qui construit la palette complète à partir de quelques couleurs.

## Vérifier

Les types sont écrits par Claude Code dans `.claude-plugin/types/` au chargement du mod : ouvrez une session Claude Code dans ce dossier au moins une fois avant.

```
npm install
npm run typecheck
npm test
```
