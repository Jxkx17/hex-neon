import { describe, expect, test } from 'claude-code/testing'

import { problems } from '../hooks/register'
import { SCENE } from '../hooks/scene'

// Pas de DOM ici : le SVG est vérifié par sa structure.
function svgErrors(svg: string): string[] {
  const errors: string[] = []
  if (!svg.startsWith('<svg ') || !svg.endsWith('</svg>')) errors.push('pas encadré par <svg> ... </svg>')
  if (svg.length > 131072) errors.push(`${svg.length} caractères, plus que 131072`)
  if (/<script|<foreignObject|javascript:|\son\w+\s*=/i.test(svg)) errors.push('script, foreignObject, javascript: ou on*=')
  const open: string[] = []
  for (const [, close, name, selfClosing] of svg.matchAll(/<(\/?)([\w:-]+)[^>]*?(\/?)>/g)) {
    if (selfClosing) continue
    if (!close) open.push(name!)
    else if (open.pop() !== name) errors.push(`</${name}> inattendu`)
  }
  if (open.length > 0) errors.push(`non fermés : ${open.join(', ')}`)
  return errors
}

describe('thème Hex Neon', () => {
  test('makeColors ne signale aucun problème', () => {
    expect(problems).toEqual([])
  })

  test('la scène est un SVG valide', () => {
    expect(svgErrors(SCENE)).toEqual([])
  })
})
