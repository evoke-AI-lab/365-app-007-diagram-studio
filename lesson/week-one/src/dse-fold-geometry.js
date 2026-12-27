// A fold position is measured in teaching steps. Coordinates are in cm.
// The final plane is z = 0, with x to the right and y upwards. Copying
// a vertex at a cut retains its name, so a seam can be traced both ways.
import { spaceMeasure } from './dse-space.js'

const { PI, sin, cos, atan2, hypot } = Math
const turn = PI / 2
export const supportedFolds = ['E13', 'E14', 'E15', 'E16', 'E17', 'E19', 'E20']
export const canFold = (code) => supportedFolds.includes(code)
export const foldCount = (code) => (code === 'E20' ? 3 : canFold(code) ? 4 : 0)
export const within = (n, lo = 0, hi = 1) => Math.max(lo, Math.min(n, hi))
export const plus = (p, v, k = 1) => [p[0] + v[0] * k, p[1] + v[1] * k, p[2] + v[2] * k]
export const between = (a, b, f = 0.5) => a.map((x, i) => x + (b[i] - x) * f)
export const centre = (points) => points.reduce((c, v) => plus(c, v, 1 / points.length), [0, 0, 0])
const samples = (f, n = 72) => Array.from({ length: n + 1 }, (_, i) => f(i / n))
const endpointNames = new Set([
  'AB',
  'BC',
  'CD',
  'AD',
  'AE',
  'BF',
  'CG',
  'DH',
  'EF',
  'FG',
  'GH',
  'EH',
  'AC',
  'DE',
  'DF',
  'BE',
  'CF',
  'VA',
  'VB',
  'VC',
  'VD',
])
const edgeName = (x, y) => (endpointNames.has(x + y) ? x + y : y + x)

// Faces carry permanent IDs, independent of camera depth. There is one
// edge record for each copy on the paper, but just one for an intact hinge.
function collection(q, position, options) {
  const count = foldCount(q.code)
  const s = {
    q,
    count,
    at: within(position, 0, count),
    m: spaceMeasure(q, q.start),
    options,
    faces: [],
    edges: [],
    labels: [],
    guides: [],
    info: {},
    k: (i) => within(position - i + 1),
  }
  const same = (a, b) => Math.hypot(...a.map((x, i) => x - b[i])) < 1e-6
  s.face = (id, points, extra = {}) => {
    const face = { id, points, number: s.faces.length + 1, anchor: centre(points), ...extra }
    s.faces.push(face)
    return face
  }
  s.label = (id, p, rank = 1) => {
    if (!s.labels.some((l) => l.id === id && same(p, l.p))) s.labels.push({ id, p, rank })
  }
  s.edge = (id, points, extra = {}) => {
    const existing =
      points.length === 2 &&
      s.edges.find(
        (e) =>
          e.id === id &&
          e.points.length === 2 &&
          ((same(e.points[0], points[0]) && same(e.points[1], points[1])) ||
            (same(e.points[1], points[0]) && same(e.points[0], points[1]))),
      )
    if (existing) return Object.assign(existing, extra)
    const edge = { id, points, ...extra }
    s.edges.push(edge)
    return edge
  }
  s.panel = (id, v, extra = {}) => {
    const names = [...id]
    const pts = names.map((n) => v[n])
    const face = s.face(id, pts, extra)
    const hinges = s.info.hinges || []
    for (let i = 0; i < pts.length; i++) {
      const j = (i + 1) % pts.length
      const key = edgeName(names[i], names[j])
      s.edge(key, [pts[i], pts[j]], { hinge: hinges.includes(key) })
      s.label(names[i], pts[i], s.info.main?.includes(names[i]) ? 3 : 1)
    }
    return face
  }
  s.guide = (points, alpha = 1, extra = {}) => {
    if (alpha > 0.002) s.guides.push({ points, alpha, ...extra })
  }
  return s
}

// E20: the chosen point P lives on BF. Swinging the right wall can never
// change AP or PG. Moving P is an independent operation, even on the net.
function walls(s) {
  const { w, d, z, cross } = s.m
  const angle = (turn * s.at) / 3
  const C = [w + d * sin(angle), 0, d * cos(angle)]
  const A = [0, 0, 0],
    B = [w, 0, 0],
    E = [0, z, 0],
    F = [w, z, 0],
    G = plus(C, [0, z, 0])
  const ratio = s.options.route === 'shortest' ? cross / z : within(s.options.route ?? 0.34)
  const P = between(B, F, ratio)
  s.info = {
    hinges: ['BF'],
    main: 'ABCGF',
    route: { B, F, P, A, G, ratio, ideal: cross / z },
    dims: { AB: w, BC: d, CG: z },
  }
  s.panel('ABFE', { A, B, F, E })
  s.panel('BCGF', { B, C, G, F })
  s.edge('APG', [A, P, G], { thread: true })
  s.label('P', P, 5)
  const D = [0, 0, d],
    H = [0, z, d],
    K = [w, 0, d],
    L = [w, z, d]
  s.info.bounds = [D, H, K, L]
  const alpha = 1 - s.k(1)
  for (const path of [
    [A, D, K, B],
    [E, H, L, F],
    [D, H],
    [K, L],
  ])
    s.guide(path, alpha)
}

function box(s) {
  const { w, d, z } = s.m
  const A = [0, 0, 0],
    B = [w, 0, 0],
    E = [0, z, 0],
    F = [w, z, 0]
  const cap = turn * s.k(1),
    left = turn * s.k(2),
    right = turn * s.k(3),
    back = right + turn * s.k(4)
  const D = plus(A, [-d * sin(left), 0, d * cos(left)])
  const C = plus(B, [d * sin(right), 0, d * cos(right)])
  const H = plus(D, [0, z, 0]),
    G = plus(C, [0, z, 0])
  const rear = [-w * cos(back), 0, w * sin(back)]
  const low = [0, -d * sin(cap), d * cos(cap)],
    high = [0, d * sin(cap), d * cos(cap)]
  s.info = { hinges: ['AB', 'AE', 'EF', 'BF', 'CG'], main: 'ABCG', dims: { AB: w, BC: d, CG: z } }
  s.panel('ABFE', { A, B, F, E })
  s.panel('BCGF', { B, C, G, F })
  s.panel('CDHG', { C, D: plus(C, rear), H: plus(G, rear), G })
  s.panel('ADHE', { A, D, H, E })
  s.panel('ABCD', { A, B, C: plus(B, low), D: plus(A, low) })
  s.panel('EFGH', { E, F, G: plus(F, high), H: plus(E, high) })
  s.guide([A, G], 1 - s.k(1), { inner: true })
}

// Each triangle swings around one side of the square. Its perpendicular
// from V to the base edge stays equal to the slant height, even mid-turn.
function pyramid(s) {
  const { half: a, z, slant } = s.m
  const v = { A: [-a, -a, 0], B: [a, -a, 0], C: [a, a, 0], D: [-a, a, 0] }
  const hinges = ['AB', 'BC', 'CD', 'AD']
  s.info = { hinges, main: 'VMAB', dims: { AB: 2 * a } }
  s.panel('ABCD', v)
  const O = [0, 0, 0],
    M = [0, -a, 0]
  s.label('O', O, 2)
  s.label('M', M, 3)
  s.edge('OM', [O, M], { guide: true })
  s.guide([O, [0, 0, -z]], 1 - s.k(1), { inner: true })
  for (const [i, edge] of hinges.entries()) {
    const [a1, a2] = [...edge].map((x) => v[x])
    const mid = between(a1, a2)
    const angle = atan2(z, -a) * (1 - s.k(i + 1))
    const V = plus(mid, [(mid[0] / a) * cos(angle), (mid[1] / a) * cos(angle), -sin(angle)], slant)
    const name = 'V' + edge
    s.panel(name, { ...v, V })
    if (!i) s.edge('VM', [V, M], { guide: true })
  }
}

// BCFE stays fixed. Rectangle ACFD needs the exterior turn of the
// sloping edge, which is different from the other three right angles.
function prism(s) {
  const { z: d, a, b, hyp } = s.m
  const B = [0, 0, 0],
    C = [b, 0, 0],
    E = [0, d, 0],
    F = [b, d, 0]
  const lo = turn * s.k(1),
    hi = turn * s.k(2),
    left = turn * s.k(3)
  const right = atan2(a, -b) * (1 - s.k(4))
  const A = [0, -a * sin(lo), -a * cos(lo)],
    D = plus(E, [0, a * sin(hi), -a * cos(hi)])
  const u = [-a * sin(left), 0, -a * cos(left)],
    v = [hyp * cos(right), 0, -hyp * sin(right)]
  s.info = { hinges: ['BC', 'EF', 'BE', 'CF'], main: 'ABCDEF', dims: { AB: a, BC: b, CF: d } }
  s.panel('BCFE', { B, C, F, E })
  s.panel('ABC', { A, B, C })
  s.panel('DEF', { D, E, F })
  s.panel('ABED', { A: plus(B, u), B, E, D: plus(E, u) })
  s.panel('ACFD', { A: plus(C, v), C, F, D: plus(F, v) })
}

// A conical sheet is parameterised by slant distance rho and the actual
// angle theta of the final sector. For any opening, ds² = dρ² + ρ² dθ².
// k grows from the original radius / slant height to one. The sector is
// never approximated by a stretched ellipse or an interpolated outline.
export function conePoint(rho, theta, beta) {
  const k = sin(beta)
  return [rho * k * sin(theta / k), -rho * k * cos(theta / k), rho * cos(beta)]
}
function disc(s, id, origin, radius, xaxis, yaxis, edgeId, alpha = 1) {
  const at = (x, y) => plus(plus(origin, xaxis, x), yaxis, y)
  const points = samples((t) => at(radius * cos(t * 2 * PI), radius * sin(t * 2 * PI)))
  s.face(id, points, { anchor: origin, alpha })
  s.edge(edgeId, points, { rim: true, alpha })
  return at
}
function mantle(s, id, low, high, anchor, across) {
  // The analytical surface is drawn as strips for depth ordering.
  const strips = low.slice(1).map((_, i) => [low[i], low[i + 1], high[i + 1], high[i]])
  s.face(id, [...low, ...high.slice().reverse()], { strips, anchor, across })
}
function conical(s) {
  const frustum = s.q.code === 'E19'
  const { r, z } = s.m
  const L = frustum ? hypot(r, s.m.h) : s.m.slant
  const l = frustum ? (L * z) / s.m.h : 0
  const arc = (PI * r) / L,
    beta0 = Math.asin(r / L)
  // Start parting the seam during the cut step, so the first action
  // shows the two copies even when the base is set aside.
  const phase = within((s.at - 0.7) / 3.3)
  const beta = beta0 + (turn - beta0) * phase
  const at = (rho, t) => conePoint(rho, (2 * t - 1) * arc, beta)
  const inner = samples((t) => at(l, t)),
    outer = samples((t) => at(L, t))
  const seam = frustum ? 'BQ' : 'VB',
    wall = frustum ? 'band' : 'sector'
  const cap = s.options.caps ?? frustum
  s.info = { main: frustum ? 'QB' : 'VB', dims: {}, arc, beta, L, l, seam }
  mantle(s, wall, inner, outer, at(l + (L - l) * (frustum ? 0.53 : 0.65), 0.5), (t) => [at(l, t), at(L, t)])
  for (const i of [0, 1]) {
    const top = at(l, i),
      base = at(L, i)
    s.edge(seam, [top, base], { cut: true })
    s.label(frustum ? 'Q' : 'V', top, 3)
    s.label('B', base, 3)
  }
  s.edge('rim', outer, { rim: true })
  if (!frustum && s.at > 3.25) {
    s.info.sector = {
      angle: samples((t) => at(0.195 * L, t), 54),
      centre: at(0.32 * L, 0.5),
      mid: at(L, 0.5),
      alpha: within((s.at - 3.25) / 0.6),
      base: cap,
    }
  }
  if (frustum) s.edge('lip', inner, { rim: true })
  // Set the base down by rotating a rigid disc about the tangent at the
  // uncut midpoint. Its centre stays exactly one radius from this point.
  const tip = cap ? PI * s.k(1) : 0
  const fade = cap ? 1 : 1 - s.k(1)
  const yaxis = [0, cos(tip), sin(tip)]
  const O = plus(at(L, 0.5), yaxis, r)
  if (fade > 0.001) {
    const base = disc(s, 'base', O, r, [1, 0, 0], yaxis, 'rim', fade)
    const b = base(0, r)
    if (cap && s.at > 0.02) s.label('B', b, 2)
    if (cap || s.at < 0.3) {
      s.label('O', O, 1)
      s.edge('OB', [O, b], { guide: true, alpha: fade })
      s.info.dims.OB = r
    }
  }
  if (frustum && fade > 0.001) {
    const P = plus(at(l, 0.5), [0, s.m.top, 0])
    const base = disc(s, 'lid', P, s.m.top, [1, 0, 0], [0, 1, 0], 'lip', fade)
    if (fade > 0.55) {
      const point = base(0, s.m.top)
      s.label('P', P, 1)
      s.label('Q', point, 1)
      s.edge('PQ', [P, point], { guide: true, alpha: fade })
    }
  }
  if (!frustum) s.guide([at(0, 0), [0, 0, L * cos(beta0)]], 1 - s.k(1))
}

// A cylinder is a sheet with constant curvature in the horizontal
// direction. Its arc-length coordinate u becomes x when curvature is zero.
export function cylinderPoint(u, y, curvature) {
  if (!curvature) return [u, y, 0]
  const a = curvature * u
  return [sin(a) / curvature, y, (2 * sin(a / 2) ** 2) / curvature]
}
function cylinder(s) {
  const { r, h, z, half } = s.m
  const curvature = (1 - within((s.at - 1) / 3)) / r
  const lid = turn * s.k(1)
  const at = (t, y) => cylinderPoint((2 * t - 1) * PI * r, y, curvature)
  const low = samples((t) => at(t, 0)),
    high = samples((t) => at(t, h))
  s.info = { main: 'ABST', curvature, dims: { ST: h }, seam: 'ST' }
  mantle(s, 'wrap', low, high, at(0.5, h * 0.55), (t) => [at(t, 0), at(t, h)])
  for (const i of [0, 1]) {
    s.edge('ST', [at(i, 0), at(i, h)], { cut: true })
    s.label('S', at(i, 0), 2)
    s.label('T', at(i, h), 2)
  }
  s.edge('rim', low, { rim: true })
  s.edge('lip', high, { rim: true })
  const axis = (sign) => [0, sign * sin(lid), cos(lid)]
  const O = plus(at(0.5, 0), axis(-1), r)
  const base = disc(s, 'base', O, r, [1, 0, 0], axis(-1), 'rim')
  disc(s, 'lid', plus(at(0.5, h), axis(1), r), r, [1, 0, 0], axis(1), 'lip')
  const A = base(-half, -z),
    B = base(half, -z)
  s.edge('AB', [A, B], { guide: true })
  s.label('A', A, 3)
  s.label('B', B, 3)
  s.label('O', O, 2)
  const M = base(0, -z)
  s.label('M', M, 4)
  s.edge('OM', [O, M], { guide: true })
  const u = r * Math.acos(z / r)
  const side = (sign, name) => {
    const a = cylinderPoint(sign * u, 0, curvature),
      b = plus(a, [0, h, 0])
    s.edge(name + '↑', [a, b], { guide: true })
    s.label(name, a, 3)
    return [a, b]
  }
  const [a, e] = side(-1, 'A'),
    [b, f] = side(1, 'B')
  s.guide([a, e, f, b, a], 1 - s.k(1), { inner: true })
}

const build = { E13: box, E14: pyramid, E15: conical, E16: cylinder, E17: prism, E19: conical, E20: walls }
export function foldGeometry(q, position, options = {}) {
  if (!canFold(q.code)) return null
  const s = collection(q, position, options)
  build[q.code](s)
  return s
}

// Match the camera and handedness of the normal question model at zero.
// Progressively turn the hinge plane towards the viewer. A user orbit
// changes only the camera, never any of the hinge angles or dimensions.
const rx = (p, a) => [p[0], cos(a) * p[1] - sin(a) * p[2], sin(a) * p[1] + cos(a) * p[2]]
const ry = (p, a) => [cos(a) * p[0] + sin(a) * p[2], p[1], -sin(a) * p[0] + cos(a) * p[2]]
const cycle = (p, a) => {
  const c = cos(a),
    v = sin(a) / Math.sqrt(3),
    u = ((1 - c) * (p[0] + p[1] + p[2])) / 3
  return p.map((x, i) => x * c + u + (p[(i + 2) % 3] - p[(i + 1) % 3]) * v)
}
// The net uses a local hinge plane. Put a point of the closed shell
// back in the original solid's coordinate system before using the
// fixed exam camera. Translation does not affect the fitted live view.
function orientation(code, p, weight) {
  if (code === 'E17') return cycle(p, (2 * PI * weight) / 3)
  if (code === 'E14') return rx(p, turn * weight)
  if (code === 'E15' || code === 'E19') return ry(rx(p, turn * weight), (turn + 0.24) * weight)
  return p
}
export function questionPoint(s, p) {
  const code = s.q.code
  const v = orientation(code, p, 1)
  switch (code) {
    case 'E15':
    case 'E19':
      return plus(v, [0, code === 'E19' ? s.m.h : s.m.z, 0])
    case 'E16':
      return plus(v, [0, 0, -s.m.r])
    case 'E17':
      return plus(v, [s.m.a, 0, 0])
    default:
      return v
  }
}
const biases = {
  E13: [-10, 8],
  E14: [-8, 3],
  E15: [-3, -3],
  E16: [-6, 5],
  E17: [26, -7],
  E19: [-3, -3],
  E20: [7, -1],
}
export function foldCamera(s, view = {}, orbit = {}) {
  const { code } = s.q
  const [x, y] = biases[code]
  const deg = PI / 180
  const weight = 1 - s.at / s.count
  const yaw = deg * (x - (view.yaw ?? -25))
  const pitch = deg * within((view.pitch ?? 27) + y, 6, 76)
  return (p) => {
    let v = orientation(code, p, weight)
    v = rx(ry(v, yaw * weight), -pitch * weight)
    if (orbit.yaw) v = ry(v, orbit.yaw * deg)
    if (orbit.pitch) v = rx(v, -orbit.pitch * deg)
    return v
  }
}
