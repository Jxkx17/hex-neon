import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

// Nuit polaire : vert d'aurore, reflets violets, grisés teintés de bleu glacier.
const { theme, problems } = makeColors({
  label: 'Aurore',
  only: 'dark',
  roles: {
    accent: '#3cf2b0',
    danger: '#ff5c7c',
    success: '#a8d94a',
    warning: '#f5b950',
    pro: '#b384ff',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#050b12',
        'surface-1': '#08121b',
        'surface-2': '#0b1823',
        'surface-3': '#0e1d2a',
        'text-primary': '#e8f6f2',
        'text-secondary': '#bad6d0',
        'text-muted': '#93b4ae',
      },
    },
  },
})

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'aurore', glass: { blur: 16, tint: '#050b12', opacity: 0.7 } },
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
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== 'aurore') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return (
      <Svg
        source={SCENE}
        // Sans ce drapeau, l'app de bureau dessine le SVG comme une image fixe.
        isInteractive
        alt="Une aurore boréale verte et violette ondule au-dessus d'un lac gelé, sous un ciel où passent des étoiles filantes"
      />
    )
  })
}
