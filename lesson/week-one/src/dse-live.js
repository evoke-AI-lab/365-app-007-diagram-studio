import { fmt } from '../../first-five/src/relations.js'

// Values are rounded only at the end. All products, distances, area coefficients
// and subsequent steps use the unrounded geometry, including the half-cent cases.
const show = (x) => fmt(x, 6)
const rounded = (x) => (Math.sign(x) * Math.floor(Math.abs(x) * 100 + 0.5 + 1e-10)) / 100 || 0
const close = (x) => Math.abs(x - rounded(x)) < 1e-9
export const result = (x) => (close(x) ? '= ' : '≈ ') + show(rounded(x))
export const value = (x) => show(rounded(x))
const sq = (x) => x * x
export const written = (q, numbers) => {
  q.answers = numbers.map(rounded)
  q.round = numbers.some((n) => !close(n))
}
export function options(q, key, distractors) {
  // Choices must remain distinct at symmetric and limiting positions too.
  const wrong = [...new Set(distractors)].filter((x) => x !== key).slice(0, 3)
  if (wrong.length !== 3) throw new Error('Incomplete choices for ' + q.code)
  q.key = (Math.round((q.start - q.min) / q.tick) + Number(q.code.slice(1)) + q.version) % 4
  q.choices = [...wrong]
  q.choices.splice(q.key, 0, key)
}
function lengths(q, answer, alternatives, unit) {
  const text = (x) => value(x) + ' ' + unit
  q.round = true
  options(q, text(answer), alternatives.map(text))
}

// Return a localised wording group only when a change in the geometry also
// changes what is asked. The original two exam versions remain reproducible.
export function adapt(q, scene, pick, terms) {
  const { z } = scene
  const word = (key) => pick(terms[key])
  q.unknown = false
  switch (q.code) {
    case 'E01': {
      const area = sq(q.r) - sq(z)
      Object.assign(q, { d: z, a: rounded(scene.half), area })
      written(q, [scene.half, area])
      q.work = [
        'OB² = OH² + HB²',
        'HB = √(100 − ' + z + '²) ' + result(scene.half) + ' cm',
        'S = (100 − ' + z + '²)π ' + result(area) + 'π cm²',
      ]
      if (z === 0) {
        q.work = ['OH = 0   ⇒   H = O', 'HB = OB = 10 cm', 'S = π × 10² = 100π cm²']
        return 'central'
      }
      if (z === q.r) {
        q.units = ['cm', 'cm²']
        q.work = ['OH = OB = 10 cm', 'H = B   ⇒   HB = 0 cm', 'S = 0 cm²']
        return 'touching'
      }
      break
    }
    case 'E02': {
      const d = Math.abs(z),
        n = 25 - sq(d)
      Object.assign(q, {
        d,
        k: show(z),
        a: value(scene.half),
        chord: value(2 * scene.half),
        intersections: scene.count,
      })
      const chord = (v) => 'AB = ' + value(v)
      const answer = scene.count === 2 ? chord(2 * scene.half) : word(scene.count ? 'one' : 'none')
      options(q, answer, [
        word('none'),
        word('one'),
        chord(scene.half || 5),
        chord(2 * d || 8),
        chord(10),
        chord(6),
      ])
      q.round = scene.count === 2 && !close(scene.half * 2)
      q.work = [
        'OH = |' + show(z) + '| = ' + d,
        'x² = 25 − ' + d + '² = ' + show(n),
        n > 0
          ? 'AB = 2√' + show(n) + ' ' + result(2 * scene.half)
          : n === 0
            ? 'x = 0,   T(0, ' + show(z) + ')'
            : 'x² < 0   ⇒   ' + word('none'),
      ]
      q.lights = [1, 0, 2]
      return n < 0 ? 'outside' : n === 0 ? 'touching' : 'secant'
    }
    case 'E03': {
      Object.assign(q, { d: z, a: rounded(scene.tangent), area: scene.area })
      written(q, [scene.tangent, scene.area])
      q.work = [
        'OA ⟂ PA    OB ⟂ PB',
        'PA = √(' + z + '² − ' + q.r + '²) ' + result(scene.tangent) + ' cm',
        'S = ' + q.r + '√' + show(sq(z) - sq(q.r)) + ' ' + result(scene.area) + ' cm²',
      ]
      break
    }
    case 'E04': {
      const { m } = q
      q.k = z
      q.line2 = scene.line2
      q.parallel = scene.parallel
      const x = scene.parallel ? (6 * m) / (1 + sq(m)) : scene.x
      const y = m * x - 1
      const size = scene.parallel ? 6 / Math.hypot(1, m) : scene.area
      Object.assign(q, { x, y, area: scene.area })
      written(q, [x, y, size])
      if (scene.parallel) {
        q.labels = ['x', 'y', 'BQ']
        q.work = [
          'm = ' + m + '    m′ = ' + show(-1 / m),
          '(' + m + ' + ' + show(1 / m) + ')x = 6   ⇒   Q(' + show(x) + ', ' + show(y) + ')',
          'BQ = √(' + show(x) + '² + ' + show(5 - y) + '²) ' + result(size),
        ]
        return 'parallel'
      }
      q.work = [
        show(m - z) + 'x = 6   ⇒   x ' + result(x),
        'y = ' + (m === 1 ? '' : '2') + 'x − 1 ' + result(y) + '    AB = 6',
        'S = ½ × 6 × |x| ' + result(size),
      ]
      break
    }
    case 'E05': {
      q.second = scene.line2
      q.k = z
      q.parallel = scene.parallel
      const answers = ['left', 'right', 'parallel', 'same'].map(word)
      const answer = scene.parallel ? 2 : scene.x < 0 ? 0 : 1
      options(q, answers[answer], answers)
      q.work = [
        'y = x + 1    ' + q.second,
        show(1 - z) + 'x = ' + show(q.num),
        scene.parallel
          ? word('parallel')
          : 'x = ' + show(q.num) + ' / (' + show(1 - z) + ') ' + (scene.x < 0 ? '<' : '>') + ' 0',
      ]
      q.lights = [0, 1, 2]
      return scene.parallel ? 'parallel' : 'position'
    }
    case 'E06': {
      q.x = z
      q.unknown = true
      q.a = scene.ab
      q.ab2 = sq(z) + sq(q.h)
      const d = Math.abs(z)
      options(q, show(z), [-z, q.h, -q.h, d + 1, -d - 1, 0, 3, -3].map(show))
      q.work = [
        'AH = 2 × ' + q.area + ' ÷ 8 = ' + q.h,
        'BH² = ' + q.ab2 + ' − ' + q.h + '² = ' + sq(d),
        't = ' + (z < 0 ? '−' : '') + 'BH = ' + show(z),
      ]
      return z === 0 ? 'axis' : z < 0 ? 'negative' : 'positive'
    }
    case 'E07': {
      const length = scene.ab + scene.ac
      q.x = z
      q.labels = ['S', 'AB + AC', word('minimum')]
      written(q, [q.area, length, q.minPath])
      q.work = [
        q.work[0],
        'AB + AC = √' + show(sq(z) + sq(q.h)) + ' + √' + show(sq(q.b - z) + sq(q.h)) + ' ' + result(length),
        'BC′ = √(' + q.b + '² + ' + q.h * 2 + '²) = ' + q.minPath + '    (t = ' + q.mid + ')',
      ]
      q.lights = [1, 2, 0]
      return 'path'
    }
    case 'E08': {
      Object.assign(q, { d: z, height: scene.height, total: scene.total })
      written(q, [q.height, q.total])
      q.work = [
        q.work[0],
        'AH / ' + z + ' = 1.5 / 2   ⇒   AH ' + result(q.height) + ' m',
        'AO + OC = ' + show(q.total - 2.5) + ' + 2.5 ' + result(q.total) + ' m',
      ]
      break
    }
    case 'E09': {
      const l = scene.length
      q.angle = z
      q.ans = value(l)
      q.unknown = !!q.version
      lengths(q, l, [scene.run, (6 * l) / scene.run, 36 / l, 6, 3, 12], 'cm')
      q.work = [
        q.version ? 'θ = 90° − ' + (90 - z) + '° = ' + z + '°' : 'θ = ' + z + '°',
        'cos ' + z + '° = 6 / OP',
        'OP = 6 / cos ' + z + '° ' + result(l) + ' cm',
      ]
      q.lights = [2, 1, 2]
      break
    }
    case 'E10': {
      q.angle = z
      q.ab2 = sq(scene.ab)
      q.ans = value(scene.ab)
      lengths(q, scene.ab, [scene.op, Math.sqrt(89), 13, 3, 8, 5], 'km')
      q.work = [
        'OA = 5,   OB = 8,   ∠AOB = ' + z + '°',
        'AB² = 89 − 80 cos ' + z + '°',
        'AB = √(89 − 80 cos ' + z + '°) ' + result(scene.ab) + ' km',
      ]
      break
    }
    case 'E11': {
      Object.assign(q, { angle: z, ab2: sq(scene.ab), op2: rounded(sq(scene.op)), ab: value(scene.ab) })
      q.labels = ['AB', 'OP²']
      q.units = ['cm', 'cm²']
      written(q, [scene.ab, sq(scene.op)])
      q.work = [
        'AB = √(52 − 48 cos ' + z + '°) ' + result(scene.ab) + ' cm',
        '∠OAP = 180° − ' + z + '° = ' + (180 - z) + '°',
        'OP² = 52 − 48 cos ' + (180 - z) + '° ' + result(sq(scene.op)) + ' cm²',
      ]
      return 'angle'
    }
    case 'E12': {
      q.k = z
      q.bottom = show(z)
      q.first = Math.max(-q.n + 1, z)
      q.count = Math.max(0, q.n - q.first)
      options(
        q,
        String(q.count),
        [q.count + 1, q.count - 1, 2 * q.n - 1, 2 * q.n, q.count + 2, q.count + 3]
          .filter((n) => n >= 0)
          .map(String),
      )
      q.work[2] =
        q.count > 0
          ? show(q.first) + ' ≤ k ≤ ' + (q.n - 1) + '   ⇒   ' + q.count
          : 'k ≥ ' + show(z) + ',   k < ' + q.n + '   ⇒   0'
      return 'range'
    }
  }
  return null
}
