// True-shape constructions, drawn independently of the camera. A plan, net
// or vertical section shares its scale in x and y. No solution is inserted
// before its step. The sphere also has a dedicated exam-paper projection.
import { rad, fmt } from '../../first-five/src/relations.js'
import { add, mid, len, polar } from './dse-ink.js'

const pi = Math.PI,
  fine = '5 5'
const span = (a, b, fn, n = 72) => Array.from({ length: n + 1 }, (_, i) => fn(a + ((b - a) * i) / n))
const arc = (o, r, a = 0, b = 2 * pi) => span(a, b, (t) => polar(o, r, t))
const units = (n) => fmt(n) + ' cm'
const fit = (s, bounds) => s.def(bounds, Math.min(s.w * 0.21, 66 * s.u), Math.min(s.h * 0.18, 39 * s.u))
const now = (s, i) => s.read < 0 || s.read >= i
function wedge(s, o, r, start, end, text, c = 2) {
  const pts = arc(o, r, start, end)
  s.face([o, ...pts], c, 0.09)
  s.poly(pts, c, 2)
  if (text) s.label(polar(o, r + 16 * s.u, (start + end) / 2), text, 0, 0, c, false, 1, true)
  return pts
}
function disk(s, c, r) {
  const circle = arc(c, r)
  s.face(circle, 0, 0.05)
  s.ring(c, r, 0)
  return circle
}

// A plane drawn on a sphere cuts its silhouette at the two tangencies.
// For a high cut, the whole rim is visible and no back arc is hidden.
function sphere(s) {
  const { w, h, m, step, paper, line, point, dim, layer, target, u } = s
  const O = [w / 2, h / 2],
    R = Math.min(w, h) * 0.395,
    k = m.z / 10,
    a = m.half / 10
  if (!paper && (target === 1 || step === 3)) {
    const B = add(O, [a * R, 0])
    s.ring(O, R, 5, 'none', fine)
    layer(1)
    if (!a) {
      point(O, 'H = B', 0, 22)
      if (target >= 0) s.trace([O, O])
      return
    }
    const rim = disk(s, O, R * a)
    point(O, 'H', 0, 20)
    point(B, 'B', 15, -14)
    line(O, B, 1, 3)
    layer(3)
    dim(O, B, step === 3 ? units(m.half) : '?', 1, -1, 21)
    if (target === 1) s.trace(rim, true)
    return
  }
  const p = paper ? rad(18) : 0
  const H = add(O, [0, -R * k * Math.cos(p)]),
    B = add(H, [R * a, 0])
  s.ring(O, R, 4)
  layer(1)
  let rim = []
  if (a) {
    if (paper) {
      const t = (k * Math.tan(p)) / a
      const pt = (b) => add(H, [R * a * Math.cos(b), -R * a * Math.sin(p) * Math.sin(b)])
      const x = Math.asin(Math.min(1, t))
      if (t < 1) s.poly(span(x, pi - x, pt), 1, 2, fine)
      s.poly(span(pi - x, 2 * pi + x, pt), 1, 2)
      rim = span(0, 2 * pi, pt)
    } else {
      rim = [add(H, [-R * a, 0]), B]
      line(...rim, 1, 2)
    }
    line(H, B, 1, 2.5)
    if (k) point(H, 'H', -15, paper ? -7 : -14)
  }
  layer(2)
  if (k && a) {
    if (!paper) s.face([O, H, B], 3, 0.09)
    line(O, H, 2, 2, paper ? fine : '')
    s.square(H, O, B, 13)
    if (len(H, O) > u * 33) dim(O, H, units(m.z), 2, -1, 34)
    else s.label(H, 'OH = ' + units(m.z), -54, 18, 2)
  }
  layer(0)
  line(O, B, 0, 2.6)
  point(O, !k && now(s, 1) ? 'O = H' : 'O', -10, 20)
  point(B, !a && now(s, 1) ? 'H = B' : 'B', 15, -14)
  dim(O, B, '10 cm', 0, 1, 33)
  layer(3)
  if (!paper && a && len(H, B) > 35) dim(H, B, step >= 2 ? units(m.half) : '?', 1, -1, 21)
  if (target === 0) s.trace([H, B])
  if (target === 1) s.trace(a ? rim : [B, B], !!a)
}

function base(s) {
  const pyramid = s.q.code === 'E14'
  const w = pyramid ? 12 : 8,
    h = pyramid ? 12 : 6
  const { xy } = fit(s, [0, 0, w, h])
  const A = xy(0, 0),
    B = xy(w, 0),
    C = xy(w, h),
    D = xy(0, h),
    O = xy(w / 2, h / 2)
  s.face([A, B, C, D], 0, 0.08)
  s.poly([A, B, C, D, A], 0, 2.3)
  ;[A, B, C, D].forEach((p, i) => s.point(p, 'ABCD'[i], [-14, 14, 14, -14][i], i < 2 ? 13 : -13))
  s.dim(A, B, units(w), 0, 1)
  if (pyramid) {
    s.line(A, C, 5, 1.2, fine)
    s.line(B, D, 5, 1.2, fine)
    s.point(O, 'O', -16, -10)
    s.layer(1)
    if (s.read === 1) s.ring(O, 8 * s.u, 1)
  } else {
    s.dim(B, C, units(h), 0, 1, 26)
    if (s.step > 0) {
      s.line(A, C, 3, 3)
      s.square(B, A, C)
    }
  }
}

function elevation(s) {
  const pyr = s.q.code === 'E14',
    cone = s.q.code === 'E15'
  if ((pyr && (s.read === 0 || s.read === 1)) || (!pyr && !cone && (s.read === 0 || s.step === 1)))
    return base(s)
  const { z, tilt, diagonal, slant } = s.m
  const w = pyr || cone ? 6 : 10
  const { xy } = fit(s, [0, 0, w, z])
  const A = xy(0, 0),
    B = xy(w, 0),
    C = xy(w, z)
  const [a, b, c] = pyr ? 'MOV' : cone ? 'BOV' : 'ACG'
  const stage = pyr ? 2 : 0
  s.layer(stage)
  s.line(A, B, 0, 2.8)
  s.point(A, a, -13, 16)
  s.point(B, b, 13, 16)
  s.dim(A, B, s.step || cone ? units(w) : a + b, 0, 1, 21)
  s.layer(1)
  s.line(B, C, 1, 3)
  s.point(C, c, 10, -17)
  s.dim(B, C, units(z), 1, 1, 34)
  s.square(B, A, C)
  s.layer(cone ? 1 : 2)
  s.face([A, B, C], 2, 0.07)
  s.line(A, C, 2, 3)
  if (s.step >= 2 && !pyr) s.dim(A, C, units(cone ? slant : diagonal), 2, -1, 28)
  if (cone) return
  const arcPts = wedge(
    s,
    A,
    Math.min(31 * s.u, len(A, B) * 0.32),
    0,
    rad(tilt),
    s.step === 3 ? fmt(tilt) + '°' : pyr ? '?' : 'θ',
  )
  if ((pyr && s.target === 0) || (!pyr && s.target === 1)) s.trace(arcPts)
  else if (s.target === 0) s.trace([A, C])
}
function coneNet(s) {
  const { m, step, w, h } = s
  if (s.read === 0) {
    const O = [w / 2, h / 2],
      r = Math.min(w, h) * 0.36,
      B = add(O, [r, 0])
    disk(s, O, r)
    s.line(O, B, 0)
    s.dim(O, B, '6 cm', 0, -1)
    s.point(O, 'O', -12, 17)
    s.point(B, 'B', 12, 17)
    return
  }
  if (s.read === 1 || step === 1) return elevation(s)
  const half = rad(m.sector / 2)
  const a = -pi / 2 - half,
    b = -pi / 2 + half
  const x = m.slant * Math.sin(Math.min(half, pi / 2))
  const { xy, factor } = fit(s, [-x, -m.slant, x, Math.max(0, -m.slant * Math.cos(half))])
  const V = xy(0, 0),
    R = factor * m.slant
  const rim = arc(V, R, a, b),
    B = rim[0],
    B2 = rim.at(-1)
  s.face([V, ...rim], 0, 0.085)
  s.poly(rim, 0, 3)
  s.label(polar(V, R, -pi / 2), step >= 2 ? '12π cm' : '2π × OB', 0, 20, 0)
  s.layer(1)
  s.point(V, 'V', 0, -20)
  s.line(V, B, 1, 2.8)
  s.line(V, B2, 1, 2.8)
  s.dim(V, B, step >= 1 ? units(m.slant) : 'VB', 1, 1, 20)
  s.point(B, 'B', -14, -13)
  s.point(B2, 'B', 14, -13)
  s.layer(2)
  const angle = wedge(s, V, Math.min(29 * s.u, R * 0.34), a, b, step === 3 ? fmt(m.sector) + '°' : 'α')
  if (s.target === 0) s.trace([B, V, B2])
  if (s.target === 1) s.trace(angle)
}
function cylinderPlan(s) {
  const { m, step, w, h } = s
  const O = [w / 2, h / 2],
    r = Math.min(w, h) * 0.38
  const M = add(O, [0, (r * m.z) / m.r]),
    B = add(M, [(m.half * r) / m.r, 0]),
    A = add(M, [(-m.half * r) / m.r, 0])
  disk(s, O, r)
  const J = now(s, 1) ? B : polar(O, r, pi / 4)
  s.line(O, J, 0, 2.5)
  s.dim(O, J, '5 cm', 0, -1, 25)
  s.point(O, 'O', -16, -14)
  s.layer(1)
  s.line(A, B, 1, 3)
  s.point(A, 'A', -15, 14)
  s.point(B, 'B', 15, 14)
  s.layer(2)
  s.line(O, M, 2, 2.4)
  s.square(M, O, B)
  const clearance = (r - len(O, M)) / s.u
  s.point(M, 'M', 0, clearance < 32 ? clearance + 15 : 19)
  s.dim(O, M, units(m.z), 2, 1, 34)
  if (step >= 2) s.dim(M, B, units(m.half), 1, -1, 23)
  if (s.target === 0) s.trace([A, B])
}

function prismNet(s) {
  const { m, step } = s,
    d = m.z
  const formed = now(s, 2)
  const { xy } = fit(s, formed ? [0, -6, 24, d + 6] : [6, -6, 14, 0])
  const A = xy(6, -6),
    B = xy(6, 0),
    C = xy(14, 0),
    D = xy(6, d + 6),
    E = xy(6, d),
    F = xy(14, d)
  const triangle = (a, b, c) => {
    s.face([a, b, c], 0, step === 2 ? 0.21 : 0.08)
    s.poly([b, a, c], 0, 2.5)
    s.line(b, c, 0, 1.8, formed ? fine : '')
    s.square(b, a, c)
  }
  triangle(A, B, C)
  s.point(A, 'A', -14, 10)
  s.point(B, 'B', -13, 15)
  s.point(C, 'C', 14, 13)
  s.layer(1)
  // Keep AB's label outside the triangular flap, clear of its hypotenuse.
  s.dim(A, B, '6 cm', 1, -1, formed ? 59 : 32, formed ? 0.39 : 0.5)
  s.dim(B, C, '8 cm', 1, -1, 18)
  if (step) s.dim(A, C, '10 cm', 3, 1, 24)
  s.layer(2)
  triangle(D, E, F)
  s.point(D, 'D', -13, -11)
  s.point(E, 'E', -14, -11)
  s.point(F, 'F', 15, -11)
  const L = xy(0, 0),
    H = xy(0, d),
    R = xy(24, 0),
    U = xy(24, d)
  s.face([L, R, U, H], 2, step === 3 ? 0.13 : 0.05)
  s.poly([B, L, H, E], 2, 2.4)
  s.poly([C, R, U, F], 2, 2.4)
  s.line(E, B, 2, 1.8, fine)
  s.line(F, C, 2, 1.8, fine)
  s.dim(R, U, units(d), 2, 1, 32)
  if (step >= 3) {
    s.dim(L, B, '6', 3, -1, 18)
    s.dim(C, R, '10', 3, -1, 18)
  }
  if (s.target === 0) s.trace([A, C])
  if (s.target === 1) s.trace([L, B, A, C, R, U, F, D, E, H], true)
}
function towerPlan(s) {
  const { m, step, w, h } = s
  if (s.read === 0 || step === 1 || step === 2) {
    const run = step === 2 ? m.b : m.a
    const { xy } = fit(s, [0, 0, step ? run : 0, 30])
    const O = xy(0, 0),
      T = xy(0, 30),
      X = xy(run, 0)
    s.line(O, T, 0, 3.5)
    s.dim(O, T, '30 m', 0, -1, 33)
    s.point(O, 'O', -13, 16)
    s.point(T, 'T', 0, -18)
    s.layer(1)
    s.poly([O, X, T], 1, 2.6)
    s.point(X, step === 2 ? 'B' : 'A', 10, 17)
    s.square(O, T, X)
    wedge(
      s,
      X,
      Math.min(28 * s.u, len(X, O) * 0.28),
      pi - rad(step === 2 ? 30 : 45),
      pi,
      step === 2 ? '30°' : '45°',
      1,
    )
    return
  }
  const a = rad(m.z) / 2
  const X = m.a * Math.sin(a),
    Y = m.a * Math.cos(a),
    U = m.b * Math.sin(a),
    V = m.b * Math.cos(a)
  const { xy } = fit(s, [-X, 0, U, V])
  const O = xy(0, 0),
    A = xy(-X, Y),
    B = xy(U, V)
  s.point(O, 'O', 0, 19)
  s.layer(1)
  s.line(O, A, 1, 2.6)
  s.line(O, B, 1, 2.6)
  s.point(A, 'A', -14, -13)
  s.point(B, 'B', 14, -13)
  if (step === 3) {
    s.dim(O, A, '30 m', 1, -1, 24)
    s.dim(O, B, '30√3 m', 1, 1, 26)
  }
  s.layer(2)
  s.face([A, O, B], 2, 0.08)
  wedge(s, O, Math.min(31 * s.u, len(O, A) * 0.3), pi / 2 - a, pi / 2 + a, m.z + '°')
  s.layer(3)
  s.line(A, B, 3, 2.4, fine)
  s.dim(A, B, step === 3 ? fmt(m.ab) + ' m' : '?', 3, -1, 18)
  if (s.target === 0) s.trace([A, B])
}
function frustum(s) {
  const { m, step } = s
  const { xy } = fit(s, [-6, 0, 6, 12])
  const V = xy(0, 12),
    O = xy(0, 0),
    B = xy(6, 0),
    A = xy(-6, 0)
  const P = xy(0, 12 - m.z),
    Q = xy(m.top, 12 - m.z),
    R = xy(-m.top, 12 - m.z)
  const cut = now(s, 2) && step !== 2
  s.poly([A, B], 0, 2.5)
  s.line(O, V, 0, 1.7, fine)
  s.line(V, A, cut ? 5 : 0, 2, cut ? fine : '')
  s.line(V, B, cut ? 5 : 0, 2, cut ? fine : '')
  s.point(O, 'O', 0, 18)
  s.point(B, 'B', 16, 12)
  s.point(V, 'V', 0, -17)
  s.dim(O, B, '6 cm', 0, 1, 20)
  s.label(mid(O, V, 0.61), 'VO = 12 cm', -59 - (0.52 * len(O, B)) / s.u, 0, 0, true, 0.91)
  s.square(O, V, B)
  s.layer(1)
  s.line(R, Q, 1, 2.6)
  s.line(V, P, 1, 2, fine)
  s.point(P, 'P', -12, 14)
  s.point(Q, 'Q', 15, -10)
  s.label(mid(P, V), 'VP = ' + units(m.z), 57 + (0.62 * len(P, Q)) / s.u, 0, 1, true, 0.91)
  s.square(P, V, Q)
  if (step === 1) s.face([V, P, Q], 1, 0.14)
  if (step) s.dim(P, Q, units(m.top), 1, 1, 20)
  s.layer(2)
  if (step === 2) s.face([A, B, V], 0, 0.12)
  else {
    s.face([A, B, Q, R], 2, 0.1)
    s.line(A, R, 2, 2.8)
    s.line(Q, B, 2, 2.8)
  }
  if (s.target === 0) s.trace([P, Q])
  if (s.target === 1) s.trace([A, B, Q, R], true)
}
function walls(s) {
  if (s.read === 0) return base(s)
  const { m, step } = s
  const { xy } = fit(s, [0, 0, 14, m.z])
  const A = xy(0, 0),
    B = xy(8, 0),
    C = xy(14, 0),
    G = xy(14, m.z),
    E = xy(0, m.z),
    F = xy(8, m.z)
  const P = xy(8, step >= 2 ? m.cross : 0.34 * m.z)
  s.poly([A, B, C], 0, 2.6)
  s.point(A, 'A', -12, 14)
  s.point(B, 'B', 0, 18)
  s.point(C, 'C', 13, 13)
  s.dim(A, B, '8 cm', 0, 1)
  s.dim(B, C, '6 cm', 0, 1)
  s.layer(1)
  s.face([A, B, F, E], 0, 0.08)
  s.face([B, C, G, F], 1, 0.1)
  s.poly([A, E, G, C], 1, 2.5)
  s.line(B, F, 5, 2, fine)
  s.point(G, 'G', 12, -15)
  s.dim(C, G, units(m.z), 1, 1, 29)
  s.layer(2)
  s.poly([A, P, G], 2, 3.1)
  s.point(P, 'P', -13, -17, 2)
  if (step >= 2) s.square(C, A, G)
  if (step === 3) s.dim(A, G, units(m.path), 3, -1, 25, 0.35)
  if (s.target === 0) s.trace([A, P, G])
}
const views = {
  E01: sphere,
  E13: elevation,
  E14: elevation,
  E15: coneNet,
  E16: cylinderPlan,
  E17: prismNet,
  E18: towerPlan,
  E19: frustum,
  E20: walls,
}
export function flatFigure(s) {
  views[s.q.code](s)
  return {}
}
export function flatTitle(q, read, step, target, t) {
  if (q.code === 'E01') return target === 1 || step === 3 ? t.disk : t.frontSlice
  if (
    (q.code === 'E13' && (read === 0 || step === 1)) ||
    (q.code === 'E14' && (read === 0 || read === 1)) ||
    (q.code === 'E15' && read === 0) ||
    (q.code === 'E20' && read === 0)
  )
    return t.planView
  if (q.code === 'E15' && (read === 1 || step === 1)) return t.sectionView
  if (q.code === 'E17' && (read === 0 || read === 1)) return t.endView
  if (q.code === 'E18' && (read === 0 || step === 1 || step === 2)) return t.verticalView
  return t[q.flat]
}
