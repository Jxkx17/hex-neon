import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

// Bleu nuit et néon cyan, d'après le fond d'écran « hexagon grid blue ».
// Une scène sombre : le thème ne donne que le mode sombre.
const { theme, problems } = makeColors({
  label: 'Hex Neon',
  only: 'dark',
  roles: {
    accent: '#3fb4e8',
    danger: '#e5566a',
    success: '#3fcf9a',
    warning: '#e6b450',
    pro: '#8b8cf5',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#050a18',
        'surface-1': '#081329',
        'surface-2': '#0a1a33',
        'surface-3': '#0c203d',
        'text-primary': '#e6f6ff',
        'text-secondary': '#b4d3e8',
        'text-muted': '#8fb2cc',
      },
    },
  },
})

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'hex-neon', glass: { blur: 14, tint: '#050a18', opacity: 0.84 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    await $.theme.set(LOOK)

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Un sol d'hexagones en relief dont les arêtes néon bleues s'allument au hasard" />
  })
}
