// A single parameter feeds the question, diagram, solution and answer key.
// Rotation, reading progress and learner input never enter the calculation.
import { solve, rad, deg, trim, fmt } from '../../first-five/src/relations.js'
import { dseTexts } from './dse-words.js'
import { adapt } from './dse-live.js'
import { spaceBase, spaceMeasure, populateSpace, spaceCodes } from './dse-space.js'
import { spaceTexts } from './dse-space-words.js'

export const codes = Array.from({ length: 12 }, (_, i) => 'E' + String(i + 1).padStart(2, '0')).concat(
  spaceCodes,
)
export const codeOf = (code, version) => code.slice(0, 3) + (version ? 'B' : '')
export function readCode(raw) {
  const s = String(raw).replace(/^#/, '').toUpperCase()
  return codes.includes(s.slice(0, 3)) && (s.length === 3 || s.slice(3) === 'B') ? s : null
}
export const entryFor = { circle: 'E01', graph: 'E04', triangle: 'E06', ray: 'E08', force: 'E10' }
const circle = (r, d) => solve({ kind: 'circle', p: { r, d, angle: 0 } })
const lines = (m, b, k, c) => solve({ kind: 'graph', p: { m, b, k, c } })
const triangle = (x, b, h) => solve({ kind: 'triangle', p: { x, b, h } })
const diagonal = (a, b, θ) => solve({ kind: 'force', p: { a, b, θ } })
const axis = (kind, start, min, max, tick, symbol, unit = '') => ({
  kind,
  start,
  min,
  max,
  tick,
  symbol,
  unit,
})
const input = (labels, answers, units, marks) => ({ labels, answers, units, marks })
const choice = (choices, key) => ({ choices, key, marks: [1] })
const sq = (x) => x * x
const exact = (n) => fmt(n, 5)

// The index of the cue to illuminate on each solution frame is independent
// of the order in which the three givens appear in the sentence.
function build(code, v) {
  if (spaceCodes.includes(code)) return spaceBase(code, v)
  switch (code) {
    case 'E01': {
      const r = 10,
        d = v ? 8 : 6,
        a = circle(r, d).half,
        area = sq(a)
      return {
        ...axis('circle', d, 0, 10, 0.25, 'OH', 'cm'),
        r,
        d,
        a,
        area,
        ...input(['HB', 'S'], [a, area], ['cm', 'π cm²'], [2, 2]),
        work: ['OB² = OH² + HB²', `HB = √(${r}² − ${d}²) = ${a} cm`, `S = π × ${a}² = ${area}π cm²`],
        lights: [2, 0, 1],
      }
    }
    case 'E02': {
      const r = 5,
        chord = v ? 6 : 8,
        a = chord / 2,
        d = circle(r, a).half
      return {
        ...axis('circle', d, -6, 6, 0.25, 'k'),
        r,
        d,
        chord,
        a,
        unknown: true,
        ...choice(['k = 3', 'k = ±4', 'k = ±3', 'k = 4'], v ? 1 : 2),
        work: [`HB = ${chord} ÷ 2 = ${a}`, `OH = √(5² − ${a}²) = ${d}`, `|k| = ${d}  ⇒  k = ±${d}`],
        lights: [2, 0, 1],
      }
    }
    case 'E03': {
      const r = v ? 8 : 6,
        d = 10,
        a = Math.sqrt(sq(d) - sq(r)),
        area = a * r
      return {
        ...axis('circle', d, r + 0.5, 16, 0.25, 'OP', 'cm'),
        r,
        d,
        a,
        area,
        ...input(['PA', 'S'], [a, area], ['cm', 'cm²'], [2, 3]),
        work: [
          'OA ⟂ PA    OB ⟂ PB',
          `PA = √(10² − ${r}²) = ${a} cm`,
          `S = 2 × ½ × ${r} × ${a} = ${area} cm²`,
        ],
        lights: [2, 0, 1],
      }
    }
    case 'E04': {
      const m = v ? 2 : 1,
        b = -1,
        c = 5,
        k = -1,
        { x, y, line1, line2 } = lines(m, b, k, c),
        base = c - b,
        area = (base * x) / 2
      return {
        ...axis('graph', k, -3, 3, 0.25, 'k'),
        m,
        b,
        c,
        k,
        x,
        y,
        line1,
        line2,
        base,
        area,
        ...input(['x', 'y', 'S'], [x, y, area], ['', '', ''], [2, 2]),
        work: [
          `${m === 1 ? '' : '2'}x − 1 = −x + 5  ⇒  x = ${x}`,
          `P(${x}, ${y})    AB = 5 − (−1) = 6`,
          `S = ½ × 6 × ${x} = ${area}`,
        ],
        lights: [1, 2, 0],
      }
    }
    case 'E05': {
      const m = 1,
        b = 1,
        c = v ? -2 : 4,
        k = v ? -0.5 : 2.5,
        num = c - b
      return {
        ...axis('graph', k, -2, 3, 0.25, 'k'),
        m,
        b,
        k,
        c,
        num,
        unknown: true,
        second: 'y = kx ' + (v ? '− 2' : '+ 4'),
        ...choice(['k < 1', 'k = 1', 'k > 1', 'k ≠ 1'], v ? 0 : 2),
        work: [
          `(1 − k)x = ${fmt(num)}`,
          `x = ${fmt(num)} / (1 − k),  k ≠ 1`,
          v ? '1 − k > 0  ⇒  k < 1' : '1 − k < 0  ⇒  k > 1',
        ],
        lights: [0, 1, 2],
      }
    }
    case 'E06': {
      const b = 8,
        area = v ? 12 : 16,
        h = (2 * area) / b,
        a = 5,
        x = -Math.sqrt(a * a - h * h)
      return {
        ...axis('triangle', x, -5, 8, 0.25, 't'),
        b,
        h,
        a,
        x,
        area,
        unknown: true,
        ...choice(['−4', '−3', '3', '4'], v ? 0 : 1),
        work: [`AH = 2 × ${area} ÷ 8 = ${h}`, `BH = √(5² − ${h}²) = ${-x}`, `t = −BH = ${fmt(x)}`],
        lights: [2, 1, 0],
      }
    }
    case 'E07': {
      const b = v ? 12 : 8,
        h = v ? 8 : 3,
        x = b / 4,
        area = triangle(x, b, h).area,
        minPath = Math.hypot(b, h * 2)
      return {
        ...axis('triangle', x, 0, b, 0.25, 't'),
        x,
        h,
        b,
        area,
        minPath,
        mid: b / 2,
        ...input(['S', 't', 'AB + AC'], [area, b / 2, minPath], ['', '', ''], [2, 3]),
        work: [
          `S = ½ × ${b} × ${h} = ${area}`,
          `C′(${b}, ${2 * h})    AC = AC′`,
          `AB + AC ≥ √(${b}² + ${2 * h}²) = ${minPath}`,
        ],
        lights: [1, 2, 0],
      }
    }
    case 'E08': {
      const d = v ? 16 : 12,
        a = 2,
        h = 1.5,
        height = (d * h) / a,
        total = Math.hypot(d, height) + Math.hypot(a, h)
      return {
        ...axis('ray', d, 4, 18, 0.5, 'HO', 'm'),
        d,
        a,
        h,
        height,
        total,
        ...input(['AH', 'AO + OC'], [height, total], ['m', 'm'], [3, 2]),
        work: [
          '△AHO ∼ △CKO',
          `AH / ${d} = 1.5 / 2  ⇒  AH = ${height} m`,
          `AO + OC = ${total - 2.5} + 2.5 = ${total} m`,
        ],
        lights: [2, 0, 1],
      }
    }
    case 'E09': {
      const angle = v ? 60 : 30,
        h = 6,
        ans = v ? '12' : '4√3'
      return {
        ...axis('ray', angle, 10, 70, 1, 'θ', '°'),
        angle,
        h,
        ans,
        unknown: !!v,
        ...choice(['3 cm', '6√3 cm', '12 cm', '4√3 cm'], v ? 2 : 3),
        work: [
          v ? 'θ = 90° − 30° = 60°' : 'θ = 30°',
          `cos ${angle}° = 6 / OP`,
          `OP = 6 / cos ${angle}° = ${ans} cm`,
        ],
        lights: [2, 1, 2],
      }
    }
    case 'E10': {
      const a = 5,
        b = 8,
        angle = v ? 120 : 60,
        ab2 = Math.round(sq(diagonal(a, b, 180 - angle).mag))
      return {
        ...axis('force', angle, 20, 160, 1, '∠AOB', '°'),
        a,
        b,
        angle,
        ab2,
        ...choice(['7 km', '√89 km', '√129 km', '13 km'], v ? 2 : 0),
        work: [
          `OA = 5,  OB = 8,  ∠AOB = ${angle}°`,
          `AB² = 5² + 8² − 80 cos ${angle}°`,
          `AB² = ${ab2}  ⇒  AB = ${v ? '√129' : '7'} km`,
        ],
        lights: [0, 1, 2],
      }
    }
    case 'E11': {
      const a = 4,
        b = 6,
        ab2 = v ? 76 : 28,
        angle = Math.round(deg(Math.acos((sq(a) + sq(b) - ab2) / (2 * a * b))))
      const op2 = Math.round(sq(diagonal(a, b, angle).mag))
      return {
        ...axis('force', angle, 20, 160, 1, '∠AOB', '°'),
        a,
        b,
        ab2,
        angle,
        op2,
        unknown: true,
        ab: v ? '2√19' : '2√7',
        ...input(['∠AOB', 'OP²'], [angle, op2], ['°', 'cm²'], [2, 3]),
        work: [
          `cos ∠AOB = (4² + 6² − ${ab2}) / 48`,
          `∠AOB = ${angle}°    ∠OAP = ${180 - angle}°`,
          `OP² = 4² + 6² − 48 cos ${180 - angle}° = ${op2}`,
        ],
        lights: [2, 0, 1],
      }
    }
    case 'E12': {
      const r = v ? 8 : 4,
        n = (r * 5) / 4,
        k = n - 2,
        count = 2 * n - 1
      return {
        ...axis('circle', k, -n - 2, n + 2, 1, 'k'),
        r,
        r2: r * r,
        k,
        n,
        count,
        unknown: true,
        ...choice(v ? ['20', '19', '21', '18'] : ['10', '11', '8', '9'], v ? 1 : 3),
        work: [
          '25x² + 24kx + 16(k² − ' + sq(r) + ') = 0',
          `Δ = 1024(${n * n} − k²) > 0`,
          `−${n} < k < ${n}  ⇒  2 × ${n} − 1 = ${count}`,
        ],
        lights: [1, 2, 0],
      }
    }
  }
}

export const words = (lang) => {
  const i = lang === 'en' ? 1 : 0
  return Object.fromEntries(Object.entries(dseTexts.ui).map(([k, pair]) => [k, pair[i]]))
}
export function question(raw, lang = 'zh-HK', value) {
  const id = readCode(raw)
  if (!id) return null
  const code = id.slice(0, 3),
    version = Number(id.endsWith('B')),
    q = build(code, version)
  const pick = (p) => p[lang === 'en' ? 1 : 0]
  q.origin = q.start
  q.code = code
  q.version = version
  q.lang = lang
  const z = Number.isFinite(value) ? parameter(q, value) : q.origin
  q.live = !sameValue(z, q.origin)
  q.start = z
  const actual = explore(q, z)
  q.given = code === 'E09' && version ? 90 - z : z
  const space = q.kind === 'space'
  if (space) populateSpace(q, actual)
  const variation = q.live && !space ? adapt(q, actual, pick, dseTexts.live) : null
  const fixed = space ? spaceTexts[code] : dseTexts[code]
  const item = { ...fixed, ...(q.live ? fixed.adjusted : null), ...fixed[variation] }
  const expand = (s) => s.replace(/\{(\w+)\}/g, (_, key) => String(q[key]))
  const local = (p) => expand(pick(Array.isArray(p) ? p : p[variation]))
  // Each pair of brackets denotes a selectable fragment in the sentence.
  const lines = (version && item.alternate ? item.alternate : item.lines).map(local)
  const sentence = lines.join(lang === 'en' ? ' ' : '')
  const tasks = item.tasks.map(local)
  const split = (s) => s.split(/\[([^\]]+)\]/)
  const parts = split(sentence)
  const cues = [parts, ...tasks.map(split)]
    .flatMap((row) => row.filter((_, i) => i % 2))
    .map((text, i) => ({ text, note: local(item.notes[i]) }))
  const steps = item.steps.map((why, i) => ({ why: local(why), math: q.work[i], light: q.lights[i] }))
  const targets = (item.targets || dseTexts.targets[code]).map(local)
  return {
    ...q,
    lang,
    id,
    code,
    version,
    title: local(item.title),
    link: item.link ?? q.link,
    lines,
    parts,
    cues,
    steps,
    tasks,
    targets,
    hint: local(item.hint),
    change: local(item.change),
    trap: local(item.trap),
    compare: local(q.live && !space ? dseTexts.connections[code] : item.compare),
    keyText: q.choices ? 'ABCD'[q.key] + '   ' + q.choices[q.key] : null,
  }
}

export function parameter(q, value) {
  const tick = Math.round((value - q.min) / q.tick)
  return trim(Math.max(q.min, Math.min(q.max, q.min + q.tick * tick)), 5)
}

export function explore(q, value) {
  const z = trim(Math.max(q.min, Math.min(q.max, value)), 5)
  if (q.kind === 'space') return spaceMeasure(q, z)
  switch (q.code) {
    case 'E01':
    case 'E02':
    case 'E12': {
      const d = q.code === 'E12' ? (z * 4) / 5 : z
      const { half, count } = circle(q.r, d)
      return { z, d, half, count, area: sq(half) }
    }
    case 'E03': {
      const tangent = Math.sqrt(sq(z) - sq(q.r))
      return { z, tangent, x: sq(q.r) / z, y: (tangent * q.r) / z, area: tangent * q.r }
    }
    case 'E04':
    case 'E05': {
      const { x, y, dm, line1, line2 } = lines(q.m, q.b, z, q.c)
      return { z, x, y, parallel: !dm, line1, line2, area: dm ? Math.abs(((q.c - q.b) * x) / 2) : null }
    }
    case 'E06':
    case 'E07': {
      const { area } = triangle(z, q.b, q.h)
      return { z, area, ab: Math.hypot(z, q.h), ac: Math.hypot(q.b - z, q.h) }
    }
    case 'E08': {
      const height = (q.h * z) / q.a
      return { z, height, total: Math.hypot(z, height) + Math.hypot(q.a, q.h) }
    }
    case 'E09':
      return { z, length: q.h / Math.cos(rad(z)), run: q.h * Math.tan(rad(z)) }
    case 'E10':
    case 'E11': {
      const { dx, dy, x, y, mag } = diagonal(q.a, q.b, z)
      return { z, dx, dy, x, y, op: mag, ab: Math.hypot(q.a - dx, dy) }
    }
  }
}

export function assess(q, answer) {
  if (q.choices) {
    const missing = !Number.isInteger(answer) || answer < 0 || answer > 3
    return { missing, ok: !missing && answer === q.key }
  }
  const fields = q.answers.map((a, i) => {
    const v = String(answer?.[i] ?? '')
      .normalize('NFKC')
      .trim()
      .replace('−', '-')
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(v) || !Number.isFinite(Number(v))) return null
    return Number(v) === a
  })
  const missing = fields.includes(null)
  const firstError = fields.indexOf(false)
  const secondPart = q.code === 'E04' ? 2 : 1
  const retryPart =
    !missing && firstError >= 0 && fields.some(Boolean) ? Number(firstError >= secondPart) : -1
  return { fields, missing, ok: fields.every(Boolean), retryPart }
}
export function sameValue(a, b) {
  return Math.abs(a - b) < 1e-7
}
export function measured(n) {
  return Math.abs(trim(n, 2) - n) < 1e-7 ? '= ' + exact(n) : '≈ ' + fmt(n, 2)
}
