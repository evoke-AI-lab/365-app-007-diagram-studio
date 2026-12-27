// Each diagram shares its mathematical state with the question and solution.
// s.layer(i) introduces an object with the i-th sentence (zero based).
import { rad, deg, fmt } from '../../first-five/src/relations.js'
import { cutLens } from './projection.js'
import { flatFigure } from './dse-flat.js'
import { drawSolid } from './dse-solids.js'
import { pen, add, mid, len, polar } from './dse-ink.js'
import { explore, measured, sameValue, words } from './dse-maths.js'

const π = Math.PI,
  dash = '7 6',
  fine = '4 5',
  ghost = '6 7'
const wave = (fn, n = 120) => Array.from({ length: n + 1 }, (_, i) => fn((i * 2 * π) / n))
const show = (x) => fmt(x, 2)
function axes(s, xy, ux, vx, uy, vy, grid = 0) {
  const { line, arrow, label, soft } = s
  const left = xy(ux, 0),
    right = xy(vx, 0),
    top = xy(0, vy),
    bottom = xy(0, uy)
  if (grid) {
    for (let x = Math.ceil(ux / grid) * grid; x <= vx; x += grid)
      if (x) line(xy(x, uy), xy(x, vy), s.grid, 0.8)
    for (let y = Math.ceil(uy / grid) * grid; y <= vy; y += grid)
      if (y) line(xy(ux, y), xy(vx, y), s.grid, 0.8)
  }
  line(left, right, soft, 1.4)
  line(bottom, top, soft, 1.4)
  arrow(left, right, soft)
  arrow(bottom, top, soft)
  label(right, 'x', -6, 16, 4, false, 1, true)
  label(top, 'y', -15, 2, 4, false, 1, true)
}
function knob(s, p, drag, info, gl = false, from = 1) {
  s.layer(from)
  if (s.interactive && s.visible()) s.handle(p)
  else return { info, gl }
  return { handle: p, drag, info, gl }
}

// A short construction on the active line shows how the coefficient becomes
// a horizontal step and a vertical step. Both are measured in graph units.
function riseRun(s, start, run, rise, unit) {
  if (!rise || !run || Math.abs(run * unit) < 16 || Math.abs(rise * unit) < 11) return
  const bend = add(start, [run * unit, 0])
  const end = add(bend, [0, -rise * unit])
  const signed = (n) => (n > 0 ? '+' : '') + show(n)
  s.line(start, bend, 3, 2.2)
  s.arrow(start, bend, 3, 8)
  s.line(bend, end, 3, 2.2)
  s.arrow(bend, end, 3, 8)
  s.dot(end, 3 * s.u, 3)
  s.label(mid(start, bend), signed(run), 0, Math.sign(rise) * 15, 3, false, 0.86)
  s.label(mid(bend, end), signed(rise), Math.sign(run) * 18, 0, 3, false, 0.86)
}

function sphere(s) {
  const { q, m, t, w, h, line, face, poly, ring, point, dim, square, step, aux, view, glass, print } = s
  const { r } = q,
    k = m.d / r,
    a = m.half / r
  const disk = view.mode === 'disk' && s.read !== 0,
    front = view.mode === 'front'
  const centre = [w / 2, h / 2],
    scale = Math.min(w, h) * 0.42
  const result =
    m.count === 1 ? t.singlePoint : 'HB ' + measured(m.half) + ' cm    ·    S ' + measured(m.area) + 'π cm²'
  if (disk) {
    s.layer(1)
    const radius = scale * a,
      B = add(centre, [radius, 0]),
      A = add(centre, [-radius, 0])
    ring(centre, scale, 5, 'none', fine)
    if (m.count === 2) {
      const rim = wave((b) => polar(centre, radius, b))
      face(rim, 1, 0.19)
      ring(centre, radius, 1)
      for (let j = 0; j < 36; j++) {
        const angle = (j * π) / 18
        line(polar(centre, radius, angle), polar(centre, radius * (j % 3 === 0 ? 0.93 : 0.97), angle), 1, 1.4)
      }
      line(centre, B, 1, 4)
      if (aux) line(A, centre, 1, 1.7, dash)
      point(centre, 'H', -12, 21)
      point(B, 'B', 15, -15, 1)
      s.layer(3)
      dim(centre, B, step === 3 ? 'HB ' + measured(m.half) + ' cm' : 'HB = ?', 1, -1, 25)
      if (s.target === 0) s.trace([centre, B])
      if (s.target === 1) s.trace(rim, true)
    } else {
      point(centre, 'H = B', 0, 22)
      if (s.target >= 0) s.trace([centre, centre])
    }
    return { info: result }
  }
  const lens = cutLens({ angle: 0 }, front ? 0 : view.yaw, front ? 0 : view.pitch)
  const project = (x, y, z = 0) => lens.project(lens.point(x, y, z))
  const hull = [
    [-1.3, k, -1.12],
    [1.3, k, -1.12],
    [1.3, k, 1.12],
    [-1.3, k, 1.12],
  ]
  // Fit the entire travel of the plane once. Moving OH must never make the
  // fixed radius OB look shorter as a side effect of camera auto-framing.
  const limits = [...hull.flatMap(([x, , z]) => [project(x, 0, z), project(x, 1, z)]), [1, 1], [-1, -1]]
  const bounds = [0, 1].map((i) => [
    Math.min(...limits.map((p) => p[i])),
    Math.max(...limits.map((p) => p[i])),
  ])
  const [[l, b], [top, low]] = bounds
  const size = Math.min((w - (s.small ? 32 : 75)) / (b - l), (h - 46) / (low - top))
  const O = [w / 2 - (size * (l + b)) / 2, h / 2 - (size * (low + top)) / 2]
  const at = (x, y, z = 0) => add(O, project(x, y, z), size)
  const H = at(0, k),
    A = at(-a, k),
    B = at(a, k)
  const gl = !front && !!glass?.(lens, ...O, size, k, w, h, s.read !== 0)
  const equator = wave((b) => at(Math.cos(b), Math.sin(b)))
  if (!gl) {
    if (!print)
      s.paint(
        '<defs><radialGradient id="sphereLight" cx=".34" cy=".23" r=".82"><stop offset="0" stop-color="#447b99"/><stop offset=".44" stop-color="#194761"/><stop offset=".87" stop-color="#0e314b"/><stop offset="1" stop-color="#227690"/></radialGradient></defs>',
      )
    ring(O, size, 0, print ? 'none' : 'url(#sphereLight)')
    if (!front) {
      for (let y = -0.8; y <= 0.85; y += 0.2) {
        const radius = Math.sqrt(1 - y * y)
        poly(
          wave((b) => at(radius * Math.cos(b), y, radius * Math.sin(b))),
          5,
          0.65,
          fine,
        )
      }
      s.layer(1)
      const sheet = hull.map((p) => at(...p))
      face(sheet, 1, 0.18)
      poly([...sheet, sheet[0]], 1, 1.5)
    }
  }
  if (!front) {
    s.layer(0)
    if (!s.building) poly(equator, 4, 1.4, dash)
    s.layer(1)
    if (m.count === 2) {
      const rim = wave((b) => at(a * Math.cos(b), k, a * Math.sin(b)))
      if (!gl || s.hot(1)) face(rim, 1, 0.31)
      poly(rim, 1, 2.5)
    }
  }
  s.layer(1)
  if (!s.building || front) line(at(-1.27, k), at(1.27, k), 1, 1.6)
  else line(B, at(1.2, k), 1, 1.7)
  if (m.count === 2) {
    s.layer(2)
    if (aux || s.hot(0) || s.hot(2)) face([O, H, B], 3, 0.22)
    s.layer(1)
    if (!s.building) line(A, B, 1, 3.6)
    s.layer(2)
    line(H, B, 1, 4.6)
    if (k > 0) line(O, H, 2, 3, aux ? '' : fine)
    if ((aux || s.building) && k > 0) square(H, O, B, 16)
    s.layer(0)
    line(O, B, 0, 3.3)
    point(B, 'B', 15, -18, s.read === 0 ? 0 : 1)
    point(O, k > 0 || s.read === 0 ? 'O' : 'O = H', -4, 23)
    dim(O, B, '10 cm', 0, 1, 43)
    s.layer(1)
    if (k > 0) point(H, 'H', -9, -22, 4)
    s.layer(2)
    if (len(H, O) > 32) dim(O, H, show(m.d) + ' cm', 2, -1, 38)
    else if (m.d > 0) s.label(mid(O, H), 'OH = ' + show(m.d) + ' cm', -75, 0, 2, true, 0.88)
    s.layer(3)
    if (len(H, B) > 50) dim(H, B, step >= 2 ? q.a + ' cm' : '?', 1, -1, 23, 0.57)
    if (s.target === 0) s.trace([H, B])
    if (s.target === 1)
      s.trace(
        wave((b) => at(a * Math.cos(b), k, a * Math.sin(b))),
        true,
      )
  } else {
    s.layer(0)
    line(O, B, 0, 3.3)
    point(O, 'O')
    point(B, s.read === 0 ? 'B' : 'H = B', 0, -20, s.read === 0 ? 0 : 1)
    dim(O, B, '10 cm', 0, 1, 38)
    s.layer(2)
    line(O, H, 2, 3, fine)
    if (s.target >= 0) s.trace([H, B])
  }
  if (s.moved) line(at(-1, q.d / r), at(1, q.d / r), 5, 1.8, ghost)
  const normal = project(0, 1),
    den = size * (normal[0] ** 2 + normal[1] ** 2)
  return knob(s, at(1.2, k), (dx, dy) => m.z + (r * (dx * normal[0] + dy * normal[1])) / den, result, gl)
}

function secants(s) {
  const { q, m, w, h, t, u, point, ring, line, dim, face, square, step, aux, label } = s
  const intercept = q.code === 'E12',
    countIntegers = intercept && step === 3,
    plotHeight = countIntegers ? h - 56 * u : h,
    r = q.r,
    size = Math.min(w / 3.22, plotHeight / 3.12, ((plotHeight / 2 - 23) * r) / q.max),
    unit = size / r
  const xy = (x, y) => [w / 2 + unit * x, plotHeight / 2 - unit * y]
  const O = xy(0, 0),
    dir = intercept ? [0.8, 0.6] : [1, 0],
    normal = [-dir[1], dir[0]]
  const at = (x, y) => xy(x * dir[0] + y * normal[0], x * dir[1] + y * normal[1])
  const extent = Math.min(w / 2 - 12, 1.94 * size) / unit,
    ymax = (plotHeight / 2 - 12) / unit
  axes(s, xy, -extent, extent, -ymax, ymax)
  face(
    wave((a) => polar(O, size, a)),
    0,
    0.065,
  )
  ring(O, size, 0)
  const H = at(0, m.d),
    A = at(-m.half, m.d),
    B = at(m.half, m.d)
  point(O, !intercept && aux && m.d === 0 ? 'O = H' : 'O', -15, 18)
  if (s.read === 0) {
    const end = polar(O, size, Math.PI * 0.76)
    line(O, end, 0, 2.3)
    dim(O, end, 'r = ' + r, 0, 1, 22)
  }
  s.layer(1)
  const chord = (d, c, wt = 2, ds = '') => {
    let left = -extent,
      right = extent
    if (intercept) {
      left = Math.max(left, (-ymax - d / 0.8) / 0.75)
      right = Math.min(right, (ymax - d / 0.8) / 0.75)
    }
    const xAt = (x) => xy(x, intercept ? 0.75 * x + d / 0.8 : d)
    if (left < right) line(xAt(left), xAt(right), c, wt, ds)
    return [xAt(left), xAt(right)]
  }
  if (s.moved) chord(q.code === 'E12' ? q.k * 0.8 : q.d, 5, 1.5, ghost)
  if (intercept && (s.hint || step >= 2))
    for (const sign of [-1, 1]) {
      chord(r * sign, 3, 1.9, dash)
      point(at(0, r * sign), '', 0, 0, 3)
      if (step === 3) label(at(0, r * sign), 'k = ' + show(q.n * sign), sign * -33, -22 * sign, 3, true, 0.88)
    }
  const ends = chord(m.d, 1, 2.6)
  if (intercept && s.read === 1) {
    const interceptPoint = xy(0, m.z)
    point(interceptPoint, 'k', -18, -13, 1)
    const start = m.z + 3 < ymax - 0.6 ? interceptPoint : xy(-4, m.z - 3)
    if (extent > 4.5 && m.z - 3 > -ymax + 0.6) riseRun(s, start, 4, 3, unit)
  }
  if (!intercept && !q.live && (step === 3 || s.hint) && m.count === 2 && Math.abs(m.d) > 0.1) {
    chord(-m.d, 3, 2.5, dash)
    line(at(-m.half, -m.d), at(m.half, -m.d), 3, 3.5)
    if (step === 3) label(at(0, -m.d), 'k = −' + q.d, 0, 22, 3, true)
  }
  if (!intercept && (aux || (!s.building && s.hot(0))) && m.count === 2) {
    face([O, H, B], 3, 0.14)
    line(O, B, 0, 3)
    line(O, H, 3, 2.6, dash)
    square(H, O, B)
    if (len(O, H) > 17) point(H, 'H', -13, -20)
    if (len(A, H) > 26) {
      s.tick(A, H)
      s.tick(H, B)
    }
    if (step >= 2) dim(O, H, q.d + '', 3, -1, 24)
    if (step === 1 && !q.live) dim(H, B, q.a + '', 2, -1, 25)
  } else if (!intercept && aux && m.count !== 2) {
    line(O, H, 3, 2.7, dash)
    square(H, O, ends[1])
    if (m.count === 0) point(H, 'H', 16, -17, 3)
    if (step) dim(O, H, show(Math.abs(m.d)), 3, -1, 24)
  }
  const Y = xy(0, m.z)
  if (intercept || q.live) s.layer(2)
  if (!intercept && q.live && !m.count && s.building) {
    const edge = at(0, Math.sign(m.d) * r)
    line(edge, H, 2, 2.6, dash)
    point(H, 'H', -16, 14, 2)
  }
  if (m.count === 2) {
    point(A, 'A', -15, -17, 2)
    point(B, 'B', 16, -16, 2)
    s.layer(2)
    line(A, B, 2, 3.75)
    if (!intercept && !q.live && !s.moved && step === 0) dim(A, B, 'AB = ' + q.chord, 2, -1, 28)
  } else if (m.count === 1) point(H, 'T', 10, -21, 2)
  if (intercept && q.live) {
    s.dot(Y, 4.4 * u, 2)
    label(Y, 'k = ' + show(m.z), -34, 19, 2, true, 0.88)
  }
  s.layer(1)
  if (!intercept) label(ends[0], step === 3 || q.live ? 'y = ' + show(m.z) : 'y = k', 30, 21, 1, true, 0.87)
  if (s.target === 0) {
    if (!intercept) s.trace([O, Y])
    else {
      s.trace([Y, Y])
      ring(Y, 11 * u, 3)
    }
    if (!q.live) label(Y, 'k', -18, -20, 3, true, 0.98, true)
  }
  if (countIntegers) {
    // The number line is in intercept units, independent of the x-axis above.
    const y = plotHeight + 19 * u
    const spacing = Math.min((w - 74 * u) / (2 * q.n), 43 * u)
    const atK = (k) => [w / 2 + k * spacing, y]
    const left = add(atK(-q.n), [-18 * u, 0]),
      right = add(atK(q.n), [18 * u, 0])
    s.paint('<g data-integers="' + q.count + '">')
    line(left, right, 5, 1.8)
    s.arrow(left, right, 5, 8)
    label(right, 'k', 10, 0, 4, false, 1, true)
    const dotSize = Math.min(spacing * 0.29, 5 * u)
    for (let i = -q.n; i <= q.n; i++) {
      const p = atK(i),
        boundary = Math.abs(i) === q.n
      if (boundary) ring(p, dotSize * 1.16, 1, s.print ? '#fff' : '#0d273c')
      else if (q.live && i < q.first) line(add(p, [0, -3 * u]), add(p, [0, 3 * u]), 5, 1.5)
      else s.dot(p, dotSize, 3, 3, 0)
      if (boundary || i === 0 || (q.live && i === q.first && i + 1 < q.n && i - 1 > -q.n))
        label(p, show(i), 0, 21, boundary ? 1 : 3, false, 0.96)
    }
    s.paint('</g>')
  }
  // Keep both intersections visible even when the secant is near a tangent.
  const candidates = (intercept ? [0.16, 0.84, 0.5, 0.33, 0.67] : [0.92, 0.08, 0.76, 0.24]).map((k) =>
    mid(...ends, k),
  )
  const clear = (p) => Math.min(...[A, B, H, O].map((v) => len(v, p)))
  const grip = candidates.find((p) => clear(p) >= 37) || candidates.sort((a, b) => clear(b) - clear(a))[0]
  const info = intercept
    ? [t.vanish, t.touch, t.two][m.count]
    : m.count === 2
      ? 'AB ' + measured(m.half * 2)
      : [t.vanish, t.touch][m.count]
  return knob(s, grip, (dx, dy) => m.z - (dy + (intercept ? 0.75 * dx : 0)) / unit, info)
}

function tangents(s) {
  const { q, m, point, line, ring, dim, square, label, face } = s
  const { xy, factor } = s.def([-q.r, -q.r, q.max + 0.5, q.r], 38, 26)
  const O = xy(0, 0),
    P = xy(m.z, 0),
    A = xy(m.x, m.y),
    B = xy(m.x, -m.y)
  ring(O, q.r * factor, 0)
  if (s.moved) {
    const old = explore(q, q.start)
    s.poly([xy(old.x, old.y), xy(q.d, 0), xy(old.x, -old.y)], 5, 1.8, ghost)
  }
  const both = s.step === 3 || s.hot(1)
  s.layer(2)
  face([O, A, P], 1, 0.15)
  face([O, B, P], both ? 3 : 1, 0.13)
  for (const Q of [A, B]) {
    s.layer(Q === A ? 0 : 2)
    line(O, Q, 0, 3.2)
    s.layer(2)
    line(P, Q, 2, 3.2)
    if (s.aux || s.hot(2) || s.building) square(Q, O, P, 16)
    if (s.step === 3) s.tick(P, Q)
  }
  s.layer(1)
  line(O, P, 1, 2.4, dash)
  label(P, 'P', 22, 0, 4, false, 1.14, true)
  if (!s.interactive) point(P, '')
  dim(O, P, show(m.z) + ' cm', 1, 1, 20, 0.45)
  s.layer(0)
  point(O, 'O', -19, 11)
  point(A, 'A', 7, -20, s.read < 2 && s.building ? 0 : 2)
  dim(O, A, q.r + ' cm', 0, -1, 36)
  s.layer(2)
  point(B, 'B', 7, 21, 2)
  if (both) dim(O, B, q.r + ' cm', 0, 1, 36)
  s.layer(3)
  dim(A, P, s.step >= 2 ? q.a + ' cm' : '?', 2, -1, 24)
  if (s.target === 0) s.trace([P, A])
  if (s.target === 1) s.trace([O, A, P, B], true)
  return knob(
    s,
    P,
    (dx) => m.z + dx / factor,
    'PA ' + measured(m.tangent) + ' cm    ·    S ' + measured(m.area) + ' cm²',
  )
}

function graph(s) {
  const { q, m, w, h, t, u, label, line, face, point, square, dim, step } = s,
    area = q.code === 'E04'
  const data = !area && !q.live && step === 2 ? explore(q, 1) : m
  const { x, y, z, parallel } = data
  const span = Math.max(1, Math.ceil(Math.max(Math.abs(x || 0) / 5, Math.abs(y || 0) / 6)))
  const maxX = Math.max(Math.abs(x || 0), 3.2) + span * 1.7
  const low = Math.min(-1, q.b, q.c, y ?? 0) - 1.2 * span,
    high = Math.max(2, q.b, q.c, y ?? 0) + 1.2 * span
  const factor = Math.min((w - 36) / (2 * maxX), (h - 20) / (high - low))
  const midY = h / 2 + ((high + low) * factor) / 2
  const xy = (a, b) => [w / 2 + a * factor, midY - b * factor]
  const xmax = (w / 2 - 15) / factor,
    ymin = (midY - h + 12) / factor,
    ymax = (midY - 13) / factor
  const A = xy(0, q.b),
    B = xy(0, q.c),
    P = xy(x, y),
    H = xy(0, y)
  const shade = !area && (!q.live || !parallel) && (s.aux || s.hot(2) || s.building)
  const edge = q.live && x > 0 ? xmax : -xmax
  const region = [xy(edge, ymin), xy(edge, ymax), xy(0, ymax), xy(0, ymin)]
  s.layer(2)
  if (shade) face(region, 2, 0.12)
  s.layer(0)
  axes(s, xy, -xmax, xmax, ymin, ymax, span)
  if (span === 1) {
    for (let n = 2; n <= xmax - 1; n += 2)
      for (const side of [-1, 1]) {
        const a = n * side
        if (x === null || Math.abs(a - x) > 0.8) label(xy(a, 0), show(a), 0, 15, 5, false, 0.72)
      }
  }
  s.layer(2)
  if (area && !parallel) face([A, B, P], 2, s.aux ? 0.21 : 0.1)
  function plot(k, b, c, style = '') {
    const edge = (side) => {
      const x = side * xmax,
        val = k * x + b
      return val < ymin ? xy((ymin - b) / k, ymin) : val > ymax ? xy((ymax - b) / k, ymax) : xy(x, val)
    }
    const a = edge(-1),
      d = edge(1)
    line(a, d, c, c === 5 ? 1.6 : 3.15, style)
    return [a, d]
  }
  if (s.moved) plot(q.k, q.c, 5, ghost)
  s.layer(0)
  plot(q.m, q.b, 0)
  const intercept = (pointName, value) => (area ? pointName : '') + '(0, ' + show(value) + ')'
  if (s.read === 0) riseRun(s, A, 1, q.m, factor)
  point(A, s.read === 0 ? intercept('A', q.b) : area ? 'A' : '', s.read === 0 ? -53 : -17, 13, 0)
  s.layer(1)
  const [from, to] = plot(z, q.c, 1, '11 7')
  let direction = 1
  if (q.c + z > ymax - 0.25 || q.c + z < ymin + 0.25) direction = -1
  if (s.read === 1 && !q.unknown) riseRun(s, B, direction, direction * z, factor)
  point(B, s.read === 1 ? intercept('B', q.c) : area ? 'B' : '', s.read === 1 ? -direction * 50 : -17, -13, 1)
  s.layer(2)
  if (!area && step === 2 && !q.live) label(xy(xmax * 0.52, ymin * 0.6), 'k = 1', 0, 0, 1, true)
  if (area && q.parallel) {
    const Q = xy(q.x, q.y)
    line(B, Q, 2, 3.3)
    point(Q, 'Q', 18, -16, 2)
    square(Q, A, B)
    if (s.aux || s.target === 0) {
      line(Q, xy(q.x, 0), 3, 2.3, dash)
      line(Q, xy(0, q.y), 3, 2.3, dash)
    }
    if (s.target === 0) s.trace([Q, Q])
    if (s.target === 1) s.trace([B, Q])
    if (step === 3) dim(B, Q, show(q.answers[2]), 2, 1, 22)
  } else if (area) {
    line(A, B, 2, 3.4)
    if (!parallel && (s.aux || (!s.building && s.hot(2)))) {
      if (y < q.b || y > q.c) line(H, y < q.b ? A : B, 5, 1.5, fine)
      line(H, P, 3, 2.5, dash)
      square(H, P, len(A, H) > len(B, H) ? A : B)
      if (len(A, H) > 24 && len(B, H) > 24) point(H, 'H', x > 0 ? -16 : 16, 0, 3)
      if (step === 3) dim(H, P, show(Math.abs(x)), 3, -1, 20)
    }
  }
  if (!parallel) point(P, 'P', x >= 0 ? 19 : -19, y > 0 ? -12 : 15, 4)
  if (area && !parallel && step >= 2) dim(A, B, '6', 2, -1, 39)
  if (shade && (!q.live || step === 3))
    label(xy(edge * 0.53, ymax * 0.76), x > 0 ? 'x > 0' : 'x < 0', 0, 0, 2, true)
  if (!area && q.live && parallel) line(xy(0, ymin), xy(0, ymax), 2, 2.4, dash)
  if (area && !parallel && s.target === 0) {
    line(P, xy(x, 0), 3, 2.4, dash)
    line(P, H, 3, 2.4, dash)
    s.trace([P, P])
    s.ring(P, 11 * u, 3)
  }
  if (area && !parallel && s.target === 1) s.trace([A, B, P], true)
  if (!area && s.target === 0) {
    if (!parallel) face(region, 3, 0.21)
    line(xy(0, ymin), xy(0, ymax), 3, 2.5, dash)
    if (!parallel) {
      s.trace([P, P])
      s.ring(P, 11 * u, 3)
    } else s.trace([A, B])
  }
  const side = len(from, B) > len(to, B) ? from : to
  let grip = mid(B, side, 0.79)
  if (!parallel && len(grip, P) < 39) grip = mid(B, side, 0.44)
  const arm = (grip[0] - B[0]) / factor
  return knob(
    s,
    grip,
    (dx, dy, start) => {
      const from = start && Math.abs(start[0] - B[0]) > 24 ? start[0] - B[0] : factor * arm
      const to = Math.sign(from) * Math.max(12, (from + dx) * Math.sign(from))
      return (z * from - dy) / to
    },
    parallel
      ? t.parallel
      : 'P(' + show(x) + ', ' + show(y) + ')' + (area ? '    ·    S ' + measured(data.area) : ''),
  )
}

function triangles(s) {
  const { q, m, w, line, face, label, dim, point, square, step, aux } = s
  const reflect = q.code === 'E07',
    fold = reflect && (s.hint || (q.live ? step === 3 : step > 1))
  const { b, h: height } = q,
    x = reflect && step === 3 && !q.live ? b / 2 : m.z
  const { xy, factor } = s.def([reflect ? 0 : q.min, 0, b, height * (fold ? 2 : 1)], s.small ? 31 : 56, 52)
  const A = xy(x, height),
    B = xy(0, 0),
    C = xy(b, 0),
    H = xy(x, 0),
    D = xy(b, height * 2)
  const l = reflect ? 0 : q.min
  line(xy(l, 0), [w - 12, B[1]], 5, 1.6, fine)
  if (!reflect) {
    line(B, add(xy(0, height), [0, -30]), 5, 1.4, fine)
    if (s.building) label(add(xy(0, height), [0, -30]), 'y', -13, 2, 5, false, 0.93, true)
  }
  s.layer(1)
  line([12, A[1]], [w - 12, A[1]], reflect ? 1 : 5, 1.85, dash)
  if (s.moved) {
    s.poly([B, xy(q.x, height), C], 5, 1.9, ghost)
    s.dot(xy(q.x, height), 4, 5)
  }
  if (!reflect && s.hot(1) && x !== 0) {
    const side = x < 0 ? q.min : b
    face([xy(side, 0), B, xy(0, height), xy(side, height)], 1, 0.11)
  }
  s.layer(2)
  face([A, B, C], reflect ? 0 : 2, 0.16)
  if (!reflect && s.building) label(xy((x + b) / 3, height / 3), 'S = ' + q.area, 0, 0, 2, true, 0.88)
  if (fold) {
    face([A, C, D], 3, 0.1)
    line(C, D, 5, 2, dash)
    line(A, D, 3, 3)
    line(B, D, 3, step === 3 ? 4 : 2, step === 3 ? '' : dash)
    if (x !== b) {
      s.tick(A, D)
      s.tick(A, C)
    }
    point(D, 'C′', 14, -18, 3)
    square(xy(b, height), D, xy(0, height))
    if (q.live && step === 3) {
      const middle = xy(q.mid, height)
      s.dot(middle, 5.5 * s.u, 3)
      label(middle, 't = ' + q.mid, 0, 25, 3, true, 0.9)
    }
  }
  if (aux || (!reflect && s.hot(2) && !s.building)) {
    if (!reflect && x < 0) {
      face([B, H, A], 3, 0.14)
      line(B, H, 3, 2.3, dash)
    }
    line(A, H, 3, 2.6, dash)
    square(H, A, x <= b / 2 ? C : B)
    if (Math.min(len(H, B), len(H, C)) > 22) point(H, 'H', 0, 17, 3)
    if (reflect || step) dim(A, H, height + '', 3, x > b / 2 ? -1 : 1, 23)
    if (step > 1 && !reflect) dim(H, B, Math.abs(x) + '', 3, 1, 21)
  }
  s.layer(0)
  line(B, C, 0, 3.6)
  point(B, x === 0 && (aux || (!reflect && s.target === 0)) ? 'B = H' : 'B', -15, 17)
  point(C, x === b && (aux || (!reflect && s.target === 0)) ? 'C = H' : 'C', 15, 17)
  if (reflect && step === 3 && !q.live) dim(B, H, 't = ' + q.mid, 3, 1, 23)
  else dim(B, C, reflect && aux ? 'BC = ' + b : String(b), 0, 1, reflect && aux ? 36 : 20)
  s.layer(reflect ? 2 : 1)
  line(A, B, reflect ? 2 : 1, 3.2)
  s.layer(2)
  line(A, C, 2, 3.2)
  if (reflect && q.live && step < 3) label(A, 't = ' + show(x), 34, 17, 2, true, 0.88)
  if (reflect && s.building) {
    line(xy(0, height), xy(b, height), 2, 2.1)
    for (const end of [xy(0, height), xy(b, height)])
      line(add(end, [0, -6 * s.u]), add(end, [0, 6 * s.u]), 2, 2.5)
  }
  s.layer(1)
  label(A, 'A', 0, -29, 4, false, 1.16, true)
  if (!s.interactive) point(A, '')
  if (!reflect && len(A, B) > 30)
    dim(A, B, q.live ? 'AB² = ' + q.ab2 : !s.moved ? '5' : show(m.ab), 1, -1, 23)
  if (reflect) label([w * 0.12, A[1]], 'y = ' + height, 0, -20, 1, true, 0.9)
  if (!reflect && s.target === 0) {
    line(A, H, 3, 2.3, dash)
    s.trace([B, H])
    if (x !== 0 && x !== b) point(H, 'H', 0, 20, 3)
  }
  if (reflect && s.target === 0) s.trace([A, B, C], true)
  if (reflect && s.target === 1) s.trace([B, A, C])
  const info = reflect
    ? 'AB + AC ' + measured(m.ab + m.ac) + '    ·    S = ' + q.area
    : 'AB ' + measured(m.ab) + '    ·    S = ' + q.area
  return knob(s, A, (dx) => m.z + dx / factor, info)
}

function mirror(s) {
  const { q, m, w, h, u, paint, line, face, point, arc, arrow, dim, label, square, step, aux } = s
  const large = s.small ? 1.2 : 2.4
  // A constant metre scale makes the change in wall height visible and keeps
  // OK and CK the same size while the mirror is dragged.
  const fall = (q.max * q.h) / q.a
  const { xy, factor } = s.def([0, 0, q.max + q.a + large, fall], s.small ? 36 : 58, s.small ? 41 : 52)
  const H = xy(0, 0),
    A = xy(0, m.height),
    O = xy(m.z, 0),
    K = xy(m.z + q.a, 0),
    C = xy(m.z + q.a, q.h)
  const size = Math.min(42 * u, Math.max(18, 0.85 * factor))
  const edge = add(A, [-size, 0]),
    bottom = add(H, [-size, 0])
  face([edge, A, H, bottom], 0, 0.17)
  s.poly([bottom, edge, A], 0, 1.6)
  const n = Math.max(2, Math.floor(len(A, H) / (27 * u)))
  for (let i = 0; i < n; i++) {
    const a = add(mid(edge, bottom, (i + 0.18) / n), [4, 0]),
      b = add(mid(A, H, (i + 0.18) / n), [-4, 0])
    line(a, b, 5, 2.7)
  }
  s.layer(2)
  face([H, A, O], 0, s.hot(0) || aux ? 0.14 : 0.05)
  face([O, K, C], 1, aux ? 0.29 : 0.16)
  s.layer(0)
  line([10, H[1]], [w - 10, H[1]], 5, 2.2)
  line(H, A, 0, 3.4)
  line(H, O, 0, 3.2)
  s.layer(1)
  line(C, K, 1, 3.4)
  line(O, K, 1, 3.2)
  const a = Math.atan2(q.h, q.a)
  const rad = Math.min(len(O, K) * 0.48, 41 * u)
  const inset = len(O, K) < 84 * u
  const grip = inset ? add(O, [0, 31 * u]) : O
  s.layer(0)
  s.dot(O, inset ? 4 * u : 8 * u, 4)
  line(add(O, [-22 * u, 6 * u]), add(O, [22 * u, 6 * u]), 4, 3.5)
  if (inset && s.interactive) line(O, grip, 5, 1.2)
  s.layer(2)
  line(A, O, 2, 3.4)
  line(O, C, 2, 3.4)
  arrow(A, O, 2, 14, 0.49)
  arrow(O, C, 2, 12, 0.74)
  arc(O, rad, π - a, π, 2)
  arc(O, rad, 0, a, 2)
  if (aux || (!s.building && s.hot(2))) {
    square(H, A, O)
    square(K, C, O)
    line(O, [O[0], A[1]], 5, 1.6, dash)
    for (const angle of inset ? [π - a / 2] : [π - a / 2, a / 2])
      label(polar(O, rad + 12 * u, angle), 'α', 0, -6, 2, false, 1, true)
  }
  s.layer(1)
  const eye = add(C, [16 * u, 0])
  paint(
    '<path d="M ' +
      (eye[0] - 12 * u) +
      ' ' +
      eye[1] +
      ' q ' +
      12 * u +
      ' ' +
      -14 * u +
      ' ' +
      24 * u +
      ' 0 q ' +
      -12 * u +
      ' ' +
      14 * u +
      ' ' +
      -24 * u +
      ' 0Z" fill="none" stroke="' +
      s.white +
      '" stroke-width="' +
      1.5 * u +
      '"/>',
  )
  s.dot(eye, 4 * u, 1)
  point(K, 'K', 12, 20, 1)
  point(C, 'C', -3, -18, 1)
  s.layer(0)
  point(H, 'H', -4, 22, 0)
  point(A, 'A', 0, -20, 0)
  label(O, 'O', inset ? -19 : 0, inset ? 18 : 27, 4, false, 1.08, true)
  if (!s.interactive) point(O, '')
  dim(H, O, show(m.z) + ' m', 0, 1, 26)
  s.layer(1)
  if (inset) {
    // Enlarged copy, with the same 3:4 proportions and angle at O. The
    // dimensions belong to the inset so the handle never covers the eye.
    const length = Math.min(w * 0.21, h * 0.275)
    const pad = 25 * u,
      x = w - length - pad - 78 * u,
      y = 5 * u
    const l = [x + pad, y + pad + length * 0.75],
      k = add(l, [length, 0]),
      c = add(k, [0, -length * 0.75])
    const rect = [x, y, length + pad + 71 * u, pad + length * 0.75 + 32 * u]
    paint(
      '<rect x="' +
        x +
        '" y="' +
        y +
        '" width="' +
        rect[2] +
        '" height="' +
        rect[3] +
        '" fill="' +
        (s.print ? 'white' : '#0b2236') +
        '" stroke="' +
        s.soft +
        '" stroke-opacity=".65" rx="' +
        10 * u +
        '"/>',
    )
    line([c[0], y + rect[3]], add(C, [10 * u, -20 * u]), 5, 1.2, fine)
    s.layer(2)
    face([l, k, c], 1, 0.14)
    s.layer(1)
    line(l, k, 1, 2.3)
    line(k, c, 1, 2.3)
    s.layer(2)
    line(l, c, 2, 2.3)
    if (aux) square(k, c, l, 10)
    arc(l, length * 0.33, 0, a, 2)
    s.layer(1)
    point(l, 'O', -12, 15)
    point(k, 'K', 12, 15, 1)
    point(c, 'C', -14, -12, 1)
    label(mid(l, k), '2 m', 0, 16, 1, false, 0.87)
    label(mid(k, c), '1.5 m', 34, 0, 1, false, 0.86)
    if (aux) label(polar(l, length * 0.48, a / 2), 'α', 0, 0, 2, false, 0.84, true)
  } else {
    dim(O, K, '2 m', 1, 1, 38)
    label(mid(C, K), '1.5 m', 43, 0, 1, true, 0.92)
  }
  s.layer(3)
  label(mid(A, H), step >= 2 ? q.answers[0] + ' m' : '?', len(A, H) < 53 ? 35 : 0, 0, 0, true)
  if (step === 3) dim(A, O, fmt(Math.hypot(q.d, q.height), 4) + ' m', 2, -1, 24)
  if (s.target === 0) s.trace([H, A])
  if (s.target === 1) s.trace([A, O, C])
  return knob(
    s,
    grip,
    (dx) => m.z + dx / factor,
    'AH ' + measured(m.height) + ' m    ·    AO + OC ' + measured(m.total) + ' m',
    false,
    0,
  )
}

function refract(s) {
  const { q, m, w, h, u, t, point, label, line, face, dim, arc, arrow, square, step } = s
  const { xy, factor } = s.def([0, 0, Math.max(q.h * 0.7, m.run), q.h], s.small ? 61 : 85, 49)
  const O = xy(0, q.h),
    H = xy(0, 0),
    P = xy(m.run, 0)
  const ang = rad(m.z)
  if (!s.print) {
    s.paint(
      '<defs><linearGradient id="rayPool" x1="0" y1="0" x2=".2" y2="1"><stop stop-color="#288fba" stop-opacity=".27"/><stop offset="1" stop-color="#124b75" stop-opacity=".04"/></linearGradient></defs>',
    )
    s.paint(
      '<rect x="0" y="' + O[1] + '" width="' + w + '" height="' + (h - O[1]) + '" fill="url(#rayPool)"/>',
    )
  }
  line([0, O[1]], [w, O[1]], 0, 2.8)
  line([O[0], 8], [O[0], h - 10], 0, 2.2, dash)
  label(O, t.normal, -44, -24, 4, false, 0.91)
  label(O, 'O', 12, -18, 4, false, 1.15, true)
  point(O, '')
  s.layer(1)
  if (s.building) line([0, H[1]], [w, H[1]], 1, 1.5, fine)
  if (s.aux || (!s.building && s.hot(1))) {
    face([O, H, P], 1, 0.1)
    line(O, H, 1, 3)
    line(H, P, 3, 2, dash)
    square(H, O, P)
    point(H, 'H', -12, 19, 3)
  } else if (!s.building) {
    line(P, add(H, [-13, 0]), 5, 1.4, fine)
  }
  const side = add(O, [-34 * u, 0]),
    foot = add(H, [-34 * u, 0])
  line(side, foot, 1, 1.8)
  arrow(side, foot, 1, 10)
  arrow(foot, side, 1, 10)
  dim(side, foot, '6 cm', 1, 1, 0)
  s.layer(2)
  const alpha = q.version ? ang - π / 2 : -π / 2,
    beta = q.version ? 0 : ang - π / 2
  const rr = Math.min(len(H, O) * 0.38, 64 * u)
  arc(O, rr, alpha, beta, 2)
  label(
    polar(O, rr + 24 * u, (alpha + beta) / 2),
    show(q.version ? 90 - m.z : m.z) + '°',
    0,
    0,
    2,
    true,
    0.94,
  )
  if (q.version && (s.aux || (!s.building && s.hot(2)))) {
    arc(O, rr * 0.69, -π / 2, ang - π / 2, 3)
    label(polar(O, rr + 12 * u, ang * 0.5 - π / 2), step ? m.z + '°' : 'θ', 0, 0, 3)
  }
  line(O, P, 2, 4.2)
  arrow(O, P, 2, 15, 0.65)
  label(P, 'P', 18, 18, 4, false, 1.14, true)
  if (!s.interactive) point(P, '')
  s.layer(3)
  dim(O, P, step === 3 ? q.ans + ' cm' : '?', 2, -1, 26, 0.71)
  if (s.target === 0) s.trace([O, P])
  return knob(
    s,
    P,
    (dx, dy, start) =>
      start
        ? deg(Math.atan2(start[0] + dx - O[0], Math.max(1, start[1] + dy - O[1])))
        : deg(Math.atan2(m.run + dx / factor, q.h)),
    'OP ' + measured(m.length) + ' cm',
    false,
    2,
  )
}

function arrows(s) {
  const { q, m, u, line, arc, point, label, dim, face, step, aux, arrow } = s
  const boats = q.code === 'E10',
    angle = rad(m.z)
  const minX = Math.min(0, m.dx),
    maxX = Math.max(q.a, boats ? m.dx : m.x)
  const midX = (minX + maxX) / 2,
    halfSpan = (q.a + q.b) / 2
  const { xy } = s.def([midX - halfSpan, 0, midX + halfSpan, q.b], s.small ? 38 : 72, s.small ? 40 : 53)
  const O = xy(0, 0),
    A = xy(q.a, 0),
    B = xy(m.dx, m.dy),
    P = xy(m.x, m.y)
  if (s.moved) {
    const prev = explore(q, q.start)
    line(O, xy(prev.dx, prev.dy), 5, 1.6, ghost)
  }
  const unit = boats ? ' km' : ' cm'
  const rr = Math.min(50 * u, len(O, A) * 0.32)
  if (!boats) {
    face([O, A, P, B], 0, 0.085)
    line(B, P, 0, 2.3, dash)
    line(A, P, 0, 2.3, dash)
    line(O, A, 0, 2.3)
    line(O, B, 0, 2.3)
    point(P, 'P', 13, -17, 0)
    s.layer(4)
    if (step >= 2 || s.hint || (!s.building && s.hot(0))) {
      face([O, A, P], 3, 0.19)
      line(O, P, 3, 3.7)
      const arcRadius = Math.min(35 * u, len(A, O) * 0.31)
      arc(A, arcRadius, angle, π, 3)
      if (step >= 2)
        label(polar(A, arcRadius + 20 * u, (angle + π) / 2), 180 - q.angle + '°', 0, 0, 3, true, 0.88)
    } else line(O, P, 5, 1.5, fine)
    if (step === 3) dim(O, P, 'OP² ' + measured(m.op * m.op), 3, 1, 22, 0.67)
  }
  const left = boats ? 0 : 1
  s.layer(boats ? 3 : q.live ? 3 : 2)
  if (boats || step < 2) face([O, A, B], 2, 0.11)
  if (!boats || aux || s.hot(2)) line(A, B, 2, 3.3)
  else line(A, B, 2, 2.4, dash)
  if (boats || step < 2) {
    const display = boats
      ? step === 3
        ? (q.live ? q.ans : q.version ? '√129' : '7') + unit
        : '?'
      : q.live && !step
        ? '?'
        : q.ab + unit
    dim(A, B, display, 2, 1, boats ? 26 : 39)
  }
  s.layer(boats || q.live ? 2 : 3)
  arc(O, rr, 0, angle, 2)
  label(
    polar(O, rr + 25 * u, angle / 2),
    boats || q.live || step >= 2 || s.moved ? show(m.z) + '°' : '?',
    0,
    0,
    2,
    true,
    0.95,
  )
  s.layer(0)
  point(O, 'O', -15, 18)
  point(A, 'A', 19, 14, s.read === 0 ? 0 : left)
  s.layer(boats ? 1 : 0)
  label(B, 'B', 8, -27, !boats && s.read === 0 ? 0 : 1, false, 1.14, true)
  if (!s.interactive || (!boats && s.read === 0)) point(B, '')
  s.layer(boats ? 0 : 1)
  line(O, A, left, 3.6)
  arrow(O, A, left, 14, 0.83)
  dim(O, A, q.a + unit, left, 1, 22)
  s.layer(1)
  line(O, B, 1, 3.6)
  arrow(O, B, 1, 14, 0.78)
  dim(O, B, q.b + unit, 1, -1, 37)
  if ((boats || q.live) && s.target === 0) s.trace([A, B])
  if (!boats && !q.live && s.target === 0)
    s.trace(Array.from({ length: 31 }, (_, i) => polar(O, rr, (i * angle) / 30)))
  if (!boats && s.target === 1) s.trace([O, P])

  return knob(
    s,
    B,
    (dx, dy, start = B) => deg(Math.atan2(Math.max(0.01, O[1] - start[1] - dy), start[0] + dx - O[0])),
    'AB ' + measured(m.ab) + unit + (boats ? '' : '    ·    OP² ' + measured(m.op * m.op) + ' cm²'),
  )
}

const painters = {
  E01: sphere,
  E02: secants,
  E03: tangents,
  E04: graph,
  E05: graph,
  E06: triangles,
  E07: triangles,
  E08: mirror,
  E09: refract,
  E10: arrows,
  E11: arrows,
  E12: secants,
}
export function illustrate(q, options = {}) {
  const { print = false, w = 720, h = 414, step = 0, hint = false, focus = -1, glass = null } = options
  const view = {
    mode: step === 3 ? 'disk' : step || print ? 'front' : 'solid',
    yaw: -25,
    pitch: 27,
    ...options.view,
  }
  const m = explore(q, step ? q.start : (options.z ?? q.start))
  const t = words(q.lang)
  const read = options.read ?? -1
  const style = options.style || (print && !step ? 'paper' : 'model')
  const board = pen(w, h, focus, print, read, style, q.kind === 'space')
  const s = {
    ...board,
    read,
    building: read >= 0,
    trace: (points, closed) => {
      board.layer(3 + (options.target ?? 0))
      board.trace(points, closed)
    },
    w,
    h,
    q,
    step,
    aux: hint || step > 0,
    hint,
    m,
    view,
    glass,
    t,
    print: print || style === 'paper',
    target: options.target ?? -1,
    interactive: !step && !print && !options.static && style === 'model',
    moved: !sameValue(m.z, q.start),
  }
  const status =
    style === 'flat' || (q.code === 'E01' && style === 'paper')
      ? flatFigure(s)
      : q.kind === 'space'
        ? drawSolid(s)
        : painters[q.code](s)
  const result = { ...status, svg: board.svg(), moved: s.moved || !!q.live }
  if (options.project && s.projectPoint) result.projectPoint = s.projectPoint
  return result
}
