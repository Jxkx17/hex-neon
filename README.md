# Thèmes animés pour Claude Code

Ce dépôt contient deux thèmes sombres pour Claude Code (applications de bureau et mobile), un par branche :

| Branche | Thème | Description |
| --- | --- | --- |
| `main` | **Hex Neon** | Fonds bleu nuit, accent cyan néon, sol d'hexagones en relief dont les arêtes s'allument au hasard. |
| `aurore` (cette branche) | **Aurore** | Nuit polaire : aurore boréale animée au-dessus d'un lac gelé, reflets, étoiles scintillantes et étoiles filantes. |

Un seul thème s'applique à la fois : activez celui que vous voulez et désactivez l'autre.

Le terminal et les éditeurs n'affichent pas les thèmes : le mod s'y installe mais ne change rien à leur apparence.

## Installer Hex Neon (branche `main`)

À l'invite d'une session Claude Code en terminal :

```
/plugin install hex-neon --marketplace Jxkx17/hex-neon
```

## Installer Aurore (branche `aurore`)

Depuis un shell, ajoutez la marketplace de la branche `aurore`, puis installez le thème :

```
claude plugin marketplace add Jxkx17/hex-neon#aurore
claude plugin install aurore@aurore
```

Ou directement dans `~/.claude/settings.json` :

```json
{
  "extraKnownMarketplaces": {
    "aurore": {
      "source": { "source": "git", "url": "https://github.com/Jxkx17/hex-neon.git", "ref": "aurore" }
    }
  },
  "enabledPlugins": { "aurore@aurore": true }
}
```

Répondez `y` si Claude Code demande d'ajouter la marketplace, puis choisissez une portée (la portée utilisateur l'active dans toutes vos sessions).

## Passer d'un thème à l'autre

Dans `~/.claude/settings.json`, mettez à `true` le thème voulu et à `false` l'autre :

```json
"enabledPlugins": { "aurore@aurore": true, "hex-neon@hex-neon": false }
```

Les nouvelles sessions prennent le thème activé.

## Contenu de cette branche

- `hooks/register.tsx` : applique la palette et dessine le fond.
- `hooks/scene.ts` : le dessin SVG animé de l'aurore.
- `hooks/make-colors.js` : l'outil de Claude Code qui construit la palette complète à partir de quelques couleurs.
