// A question pair varies a single given. The model, print drawing and flat
// construction all receive these same unrounded measurements.
import { deg, rad, fmt } from '../../first-five/src/relations.js'
import { options, result, value, written } from './dse-live.js'

const settings = {
  //                 A     B     min  max  step   given  line    flat construction
  E13: [7.5, 10, 4, 14, 0.5, 'CG', 1, 'sectionView'],
  E14: [8, 4.5, 3, 12, 0.5, 'VO', 1, 'sectionView'],
  E15: [8, 4.5, 4, 15, 0.5, 'VO', 1, 'netView'],
  E16: [3, 4, 1, 4.75, 0.25, 'OM', 2, 'planView'],
  E17: [9, 12, 4, 16, 0.5, 'AD', 2, 'netView'],
  E18: [60, 120, 35, 145, 1, '∠AOB', 2, 'planView'],
  E19: [6, 9, 3, 10, 0.5, 'VP', 1, 'sectionView'],
  E20: [10.5, 7.5, 4, 14, 0.5, 'CG', 1, 'netView'],
}
export const spaceCodes = Object.keys(settings)
export const spatial = (code) => code === 'E01' || spaceCodes.includes(code)
export function spaceBase(code, v) {
  const spec = settings[code]
  const [, , min, max, tick, symbol, link, flat] = spec
  return {
    kind: 'space',
    start: spec[v],
    min,
    max,
    tick,
    symbol,
    unit: code === 'E18' ? '°' : 'cm',
    link,
    flat,
  }
}
export function spaceMeasure(q, z) {
  switch (q.code) {
    case 'E13':
    case 'E20': {
      const w = 8,
        d = 6,
        floor = Math.hypot(w, d)
      return {
        z,
        w,
        d,
        floor,
        diagonal: Math.hypot(floor, z),
        tilt: deg(Math.atan2(z, floor)),
        path: Math.hypot(w + d, z),
        cross: (z * w) / (w + d),
      }
    }
    case 'E14':
      return { z, half: 6, tilt: deg(Math.atan2(z, 6)), slant: Math.hypot(z, 6) }
    case 'E15': {
      const r = 6,
        slant = Math.hypot(z, r)
      return { z, r, slant, sector: (360 * r) / slant }
    }
    case 'E16': {
      const r = 5,
        h = 9,
        half = Math.sqrt(r * r - z * z)
      return { z, r, h, half, area: 2 * half * h }
    }
    case 'E17':
      return { z, a: 6, b: 8, hyp: Math.hypot(6, 8), area: 48 + 24 * z }
    case 'E18': {
      const h = 30,
        a = 30,
        b = 30 * Math.sqrt(3)
      return { z, h, a, b, ab: Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(rad(z))) }
    }
    case 'E19':
      return { z, r: 6, h: 12, top: z / 2, volume: 144 - ((z / 2) ** 2 * z) / 3 }
  }
}

// Distractors are outcomes of alternative constructions. Complementary or
// symmetric angles may coincide, so remove duplicate labels after rounding.
export function populateSpace(q, m) {
  const { z } = m
  q.z = z
  const pair = (labels, nums, units, marks = [2, 3]) => {
    Object.assign(q, { labels, units, marks })
    written(q, nums)
  }
  const mc = (x, suffix, wrong) => {
    const show = (n) => value(n) + suffix
    q.marks = [1]
    q.round = Math.abs(x - Number(value(x))) > 1e-9
    options(q, show(x), wrong.map(show))
  }
  switch (q.code) {
    case 'E13':
      pair(['AG', 'θ'], [m.diagonal, m.tilt], ['cm', '°'], [3, 2])
      q.work = [
        'AC = √(8² + 6²) = 10 cm',
        'AG = √(10² + ' + z + '²) ' + result(m.diagonal) + ' cm',
        'θ = tan⁻¹(' + z + ' / 10) ' + result(m.tilt) + '°',
      ]
      q.lights = [0, 1, 2]
      break
    case 'E14':
      mc(m.tilt, '°', [deg(Math.atan2(z, 12)), deg(Math.atan2(z, 6 * Math.SQRT2)), 90 - m.tilt, 45, 90])
      q.work = [
        'OM = 12 ÷ 2 = 6 cm',
        'OM ⟂ AB,   VM ⟂ AB',
        '∠VMO = tan⁻¹(' + z + ' / 6) ' + result(m.tilt) + '°',
      ]
      q.lights = [0, 2, 1]
      break
    case 'E15':
      pair(['VB', 'α'], [m.slant, m.sector], ['cm', '°'])
      q.work = [
        'VB = √(6² + ' + z + '²) ' + result(m.slant) + ' cm',
        '(α / 360°) × 2π × VB = 12π',
        'α = 360° × 6 / VB ' + result(m.sector) + '°',
      ]
      q.lights = [1, 0, 2]
      break
    case 'E16':
      mc(m.area, ' cm²', [m.area / 2, z * 18, 90, 45, 25 * Math.PI, 18])
      q.work = [
        'OM ⟂ AB,   AM = MB',
        'MB = √(5² − ' + z + '²) ' + result(m.half) + ' cm',
        'S = 9 × 2 × MB ' + result(m.area) + ' cm²',
      ]
      q.lights = [2, 0, 1]
      break
    case 'E17':
      pair(['AC', 'S'], [m.hyp, m.area], ['cm', 'cm²'], [2, 3])
      q.work = [
        'AC = √(6² + 8²) = 10 cm',
        '2 × ½ × 6 × 8 = 48 cm²',
        'S = 48 + (6 + 8 + 10) × ' + z + ' = ' + m.area + ' cm²',
      ]
      q.lights = [1, 0, 2]
      break
    case 'E18':
      mc(m.ab, ' m', [
        Math.sqrt(3600 + 1800 * Math.sqrt(3) * Math.cos(rad(z))),
        Math.hypot(30, m.b),
        m.a + m.b,
        m.b - m.a,
        30,
        60,
      ])
      q.work = [
        'OA = 30 / tan 45° = 30 m',
        'OB = 30 / tan 30° = 30√3 m',
        'AB = √(3600 − 1800√3 cos ' + z + '°) ' + result(m.ab) + ' m',
      ]
      q.lights = [0, 1, 2]
      break
    case 'E19':
      pair(['PQ', 'W'], [m.top, m.volume], ['cm', 'π cm³'], [2, 3])
      q.work = [
        'PQ / 6 = ' + z + ' / 12   ⇒   PQ = ' + fmt(m.top) + ' cm',
        '⅓ × π × 6² × 12 = 144π cm³',
        'W = (144 − ' + fmt(m.top) + '² × ' + z + ' / 3)π ' + result(m.volume) + 'π cm³',
      ]
      q.lights = [1, 0, 2]
      break
    case 'E20':
      mc(m.path, ' cm', [m.diagonal, 14 + z, 14, Math.hypot(8, z) + 6, Math.hypot(6, z) + 8])
      q.work = [
        '8 + 6 = 14 cm',
        'L² = 14² + ' + z + '²',
        'L = √(' + fmt(196 + z * z) + ') ' + result(m.path) + ' cm',
      ]
      q.lights = [0, 1, 2]
      break
  }
}
