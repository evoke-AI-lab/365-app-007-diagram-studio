// Orthographic projection in model units. The same 3D points produce the
// rotatable model and the fixed black-ink drawing. The camera never enters
// the calculations or the student's flat construction.
import { rad, fmt } from '../../first-five/src/relations.js'
import { add, dir, len, mid, list } from './dse-ink.js'

const pi = Math.PI,
  fine = '5 5',
  dash = '7 6'
const cm = (n) => fmt(n) + ' cm'
const V = (x, y, z) => [x, y, z]
const dot = (p, q) => p.reduce((v, x, i) => v + x * q[i], 0)
const plus = (p, q, k = 1) => p.map((x, i) => x + k * q[i])
const minus = (p, q) => plus(p, q, -1)
const unit = (p) => p.map((x) => x / (Math.hypot(...p) || 1))
const cross = ([a, b, c], [x, y, z]) => [b * z - c * y, c * x - a * z, a * y - b * x]
const mean = (pts) => pts.reduce((p, q) => plus(p, q, 1 / pts.length), V(0, 0, 0))
const seq = (a, b, n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(a + ((b - a) * i) / n))
const full = (s, i) => s.read < 0 || s.read >= i
const verts = (w, h, d) => ({
  A: [0, 0, 0],
  B: [w, 0, 0],
  C: [w, 0, d],
  D: [0, 0, d],
  E: [0, h, 0],
  F: [w, h, 0],
  G: [w, h, d],
  H: [0, h, d],
})
const diameter = (r, h, d = 0) => seq(0, 2 * pi, 80, (b) => [r * Math.cos(b), h, r * Math.sin(b) + d])
const ringBounds = (r, h) => [...diameter(r, 0), ...diameter(r, h)]
const clamp = (x, a, b) => Math.max(a, Math.min(b, x))

function camera(s, points, bias = 0, tilt = 0) {
  const yaw = rad((s.paper ? 27 : -s.view.yaw) + bias)
  const pitch = rad(clamp((s.paper ? 23 : s.view.pitch) + tilt, 6, 76))
  const x = [Math.cos(yaw), 0, Math.sin(yaw)]
  const y = [Math.sin(yaw) * Math.sin(pitch), -Math.cos(pitch), -Math.cos(yaw) * Math.sin(pitch)]
  const eye = cross(x, y)
  // y is screen-down. A positive depth goes away from the viewer.
  const axes = (p) => [dot(x, p), dot(y, p)]
  const extent = (axis) => [
    Math.min(...points.map((p) => dot(p, axis))),
    Math.max(...points.map((p) => dot(p, axis))),
  ]
  const [[a, b], [c, d]] = [extent(x), extent(y)]
  const mx = Math.min(s.w * 0.185, (s.paper ? 41 : 47) * s.u),
    my = Math.min(s.h * 0.185, (s.paper ? 38 : 40) * s.u)
  const scale = Math.min((s.w - 2 * mx) / (b - a || 1), (s.h - 2 * my) / (d - c || 1))
  const origin = [(s.w - scale * (a + b)) / 2, (s.h - scale * (c + d)) / 2]
  const at = (p) => add(origin, axes(p), scale)
  const maps = (dict) => Object.fromEntries(Object.entries(dict).map(([k, p]) => [k, at(p)]))
  const proj = (points) => points.map(at)
  // Reuse the exact fitted projection for optional matching marks on a paper pane.
  if (s.paper) s.projectPoint = at
  const camera = { at, proj, maps, eye, scale, yaw, pitch, axes }
  return camera
}
function appearance(s) {
  if (s.light) return
  const prefix = 'model-' + s.q.id + '-' + s.w + '-' + s.h + '-' + s.step + '-' + s.read
  const ramps = [
    ['#79eaff', '#268dcc', '#10446c'],
    ['#53bbda', '#17598d', '#112f50'],
    ['#b6f9ff', '#41c8e6', '#1d699d'],
    ['#fff1ad', '#ffac49', '#bb4621'],
    ['#eaacff', '#9871de', '#543e9b'],
  ]
  const stops = ramps
    .map(
      ([a, b, c], i) =>
        '<linearGradient id="' +
        prefix +
        '-' +
        i +
        '" x1="0%" x2="100%" y1="0%" y2="82%"><stop stop-color="' +
        a +
        '"/><stop offset=".5" stop-color="' +
        b +
        '"/><stop offset="1" stop-color="' +
        c +
        '"/></linearGradient>',
    )
    .join('')
  s.paint('<defs>' + stops + '</defs>')
  s.shade = (pts, index, opacity = 1) =>
    s.paint(
      '<polygon points="' +
        list(pts) +
        '" fill="url(#' +
        prefix +
        '-' +
        index +
        ')" opacity="' +
        opacity +
        '"/>',
    )
}
function panel(s, pts, id, alpha = 0.52) {
  if (s.light) {
    if (!s.paper) s.face(pts, id === 3 ? 1 : id === 4 ? 2 : 0, alpha * 0.18)
    return
  }
  s.shade(pts, id, alpha)
}
function segment(s, a, b, c = 4, width = 2, ds = '') {
  if (!s.light && !ds && width >= 2.5) s.line(a, b, '#03203e', width + 1.6)
  s.line(a, b, c, width, ds)
}
function mark(s, p, text, dx, dy, c = 4) {
  s.point(p, text, dx, dy, c)
}
function handle(s, c, p, vector, offset = [0, 0], custom) {
  s.layer(s.q.link)
  if (!s.visible() || !s.interactive) return {}
  const a = c.at(p),
    off = add(a, offset, s.u)
  const pos = [clamp(off[0], 18, s.w - 18), clamp(off[1], 18, s.h - 18)]
  if (len(a, pos) > 10) s.line(a, pos, 1, 1.3, fine)
  s.handle(pos)
  const v = c.axes(vector)
  const d = c.scale * Math.max(0.002, dot(v, v))
  return { handle: pos, drag: custom || ((dx, dy) => s.m.z + (dx * v[0] + dy * v[1]) / d) }
}
function angle(s, c, P, A, B, size, color, text) {
  const a = minus(A, P),
    b = minus(B, P)
  const r = Math.min((size * s.u) / c.scale, Math.hypot(...a) * 0.38, Math.hypot(...b) * 0.38)
  const da = unit(a),
    db = unit(b)
  const dots = seq(0, 1, 32, (k) => c.at(plus(P, unit(plus(da, minus(db, da), k)), r)))
  const o = c.at(P)
  s.face([o, ...dots], color, 0.15)
  s.poly(dots, color, 2.4)
  if (text) {
    const p = dots[16],
      d = dir(o, p)
    s.label(p, text, d[0] * 19, d[1] * 19, color, !s.paper, 0.96)
  }
  return dots
}

// Each convex edge belongs to two faces. It is hidden only when both face
// away from the viewer. Recompute after every turn, including under a roof.
function shell(s, c, shape, faces, starts, baseColor = 0) {
  const keys = Object.keys(shape),
    centre = mean(Object.values(shape)),
    edges = new Map()
  const start = (name) => starts[name] || 0
  const panels = faces.map((ids, i) => {
    const names = ids.split(''),
      points = names.map((k) => shape[k])
    let normal = unit(cross(minus(points[1], points[0]), minus(points[2], points[0])))
    if (dot(normal, minus(mean(points), centre)) < 0) normal = normal.map((v) => -v)
    const lit = dot(normal, c.eye) > 1e-5
    for (let j = 0; j < names.length; j++) {
      const a = names[j],
        b = names[(j + 1) % names.length],
        key = [a, b].sort().join('')
      edges.set(key, { a, b, lit: lit || edges.get(key)?.lit, stage: Math.max(start(a), start(b)) })
    }
    return { i, names, points, normal, lit, depth: dot(mean(points), c.eye) }
  })
  const rise = Math.max(...keys.map(start)),
    built = full(s, rise)
  for (const f of panels.sort((a, b) => a.depth - b.depth)) {
    const stage = Math.max(...f.names.map(start))
    s.layer(stage)
    if (!built && !stage) panel(s, c.proj(f.points), 2, 0.53)
    else if (built && f.lit) {
      const light = dot(f.normal, [-0.45, 0.77, -0.43])
      panel(s, c.proj(f.points), light > 0.64 ? 2 : light > 0.1 ? 0 : 1, 0.5 + light * 0.14)
    } else if (built && !s.light) panel(s, c.proj(f.points), 1, 0.18)
  }
  for (const { a, b, lit, stage } of [...edges.values()].sort((a, b) => Number(a.lit) - Number(b.lit))) {
    s.layer(stage)
    const back = built && !lit
    segment(
      s,
      c.at(shape[a]),
      c.at(shape[b]),
      back ? 5 : stage ? 4 : baseColor,
      back ? 1.55 : stage ? 1.95 : 2.45,
      back ? dash : '',
    )
  }
}
function baseMark(s, p, w) {
  mark(s, p.A, 'A', -15, 11)
  mark(s, p.B, 'B', 4, 19)
  mark(s, p.C, 'C', 16, 10)
  mark(s, p.D, 'D', -13, -13)
  s.dim(p.A, p.B, cm(w), 0, 1, 26)
}

function cuboid(s) {
  const { m, step, target } = s,
    { w, d, z } = m
  const net = s.q.code === 'E20'
  const box = verts(w, z, d)
  const frame = !full(s, 1)
    ? [box.A, box.B, box.C, box.D]
    : Object.values(verts(w, s.interactive ? Math.max(z, 10) : z, d))
  const c = camera(s, frame, net ? 7 : -10, net ? -1 : 8)
  const p = c.maps(box)
  shell(s, c, box, ['ABCD', 'ABFE', 'BCGF', 'CDHG', 'DAEH', 'EFGH'], { E: 1, F: 1, G: 1, H: 1 })
  s.layer(0)
  baseMark(s, p, w)
  s.label(mid(p.B, p.C), cm(d), 34, 17, 0, !s.paper, 0.97)
  s.layer(1)
  segment(s, p.C, p.G, 1, 3)
  s.dim(p.C, p.G, cm(z), 1, 1, 35)
  mark(s, p.G, 'G', 12, -16, 1)
  if (net) {
    s.layer(2)
    const P = c.at([w, step >= 2 ? m.cross : z * (s.view.routeRatio ?? 0.34), 0])
    if (!s.paper) {
      panel(s, [p.A, p.E, p.F, p.B], 4, 0.18)
      panel(s, [p.B, p.F, p.G, p.C], 3, 0.16)
    }
    segment(s, p.A, P, 2, 3.8)
    segment(s, P, p.G, 2, 3.8)
    mark(s, P, 'P', -17, -11, 2)
    if (target === 0) s.trace([p.A, P, p.G])
    if (step === 3) s.label(mid(p.A, P), 'L = ' + cm(m.path), 0, -28, 3, true)
  } else {
    s.layer(2)
    const guide = s.aux || target === 1
    if (guide) {
      s.face([p.A, p.B, p.C], 0, 0.17)
      segment(s, p.A, p.C, 3, 2.8, fine)
      if (step === 1) s.square(p.B, p.A, p.C, 18)
      else {
        s.face([p.A, p.C, p.G], 3, 0.15)
        s.square(p.C, p.A, p.G)
      }
      if (step) s.dim(p.A, p.C, '10 cm', 3, -1, 20, 0.63)
    }
    segment(s, p.A, p.G, 2, 3.3, s.paper ? fine : '')
    if (step >= 2) s.dim(p.A, p.G, cm(m.diagonal), 2, -1, 24)
    if (step >= 3 || target === 1 || s.hint) {
      const a = angle(s, c, box.A, box.C, box.G, 36, 3, step === 3 ? fmt(m.tilt) + '°' : 'θ')
      if (target === 1) s.trace(a)
    } else if (target === 0) s.trace([p.A, p.G])
  }
  return handle(s, c, box.G, [0, 1, 0], [29, 0])
}
function pyramid(s) {
  const { m, step, target } = s
  const shape = { A: [-6, 0, -6], B: [6, 0, -6], C: [6, 0, 6], D: [-6, 0, 6], V: [0, m.z, 0] }
  const O = [0, 0, 0],
    M = [0, 0, -6]
  const frame = !full(s, 1)
    ? Object.values(shape).slice(0, 4)
    : [...Object.values(shape), [0, s.interactive ? 10 : m.z, 0]]
  const c = camera(s, frame, -8, 3)
  const p = c.maps({ ...shape, O, M })
  shell(s, c, shape, ['ABCD', 'ABV', 'BCV', 'CDV', 'DAV'], { V: 1 })
  s.layer(0)
  baseMark(s, p, 12)
  s.line(p.A, p.C, 5, 1.4, fine)
  s.line(p.D, p.B, 5, 1.4, fine)
  mark(s, p.O, 'O', 12, 13)
  s.layer(1)
  segment(s, p.O, p.V, 1, 2.6, fine)
  mark(s, p.V, 'V', -11, -17, 1)
  if (s.paper) s.label([p.V[0], Math.min(p.D[1], p.V[1])], 'VO = ' + cm(m.z), -103, -9, 1, false, 0.96)
  else s.label(mid(p.O, p.V), cm(m.z), -36, 0, 1, true, 0.96)
  s.layer(2)
  mark(s, p.M, 'M', -7, 17, 2)
  s.tick(p.A, p.M)
  s.tick(p.M, p.B)
  if (s.aux || target === 0 || (s.hot(2) && !s.paper)) {
    s.face([p.M, p.O, p.V], 2, 0.17)
    segment(s, p.M, p.V, 2, 2.8)
    s.line(p.M, p.O, 2, 2.6, fine)
    if (step) s.dim(p.M, p.O, '6 cm', 2, 1, 23)
    if (step >= 2 || s.hint) {
      s.square(p.M, p.V, p.B, 13)
      s.square(p.M, p.O, p.A, 13)
    }
    if (step === 3 || target === 0 || s.hint) {
      const arc = angle(s, c, M, O, shape.V, 33, 3, step === 3 ? fmt(m.tilt) + '°' : '?')
      if (target === 0) s.trace(arc)
    }
  }
  return handle(s, c, shape.V, [0, 1, 0], [29, 0])
}

// Tangency to a cone is set by the surface normal dotted with the viewing
// direction. This keeps the silhouette attached to the rim during rotation.
function rim(c, r, h, ratio = 0) {
  const offset = Math.asin(clamp(ratio * Math.tan(c.pitch), -1, 1))
  const at = (t) => c.at([r * Math.cos(t), h, r * Math.sin(t)])
  const right = c.yaw + offset,
    left = c.yaw + pi - offset
  return {
    front: seq(left, 2 * pi + right, 64, at),
    back: seq(right, left, 48, at),
    all: seq(right, 2 * pi + right, 92, at),
    L: at(left),
    R: at(right),
    inside: offset >= pi / 2 - 0.001,
  }
}
function cone(s) {
  const { m, step, target } = s
  const cut = s.q.code === 'E19',
    h = cut ? m.h : m.z,
    r = m.r,
    top = cut ? m.top : 0
  const c = camera(
    s,
    [...diameter(r, 0), [0, !cut && !full(s, 1) ? 0 : s.interactive && !cut ? Math.max(h, 11) : h, 0]],
    -3,
    -3,
  )
  const V = [0, h, 0],
    B = [r * Math.cos(-0.24), 0, r * Math.sin(-0.24)]
  const p = c.maps({ O: [0, 0, 0], V, B, P: [0, h - m.z, 0], Q: plus(V, minus(B, V), m.z / h) })
  const base = rim(c, r, 0, r / h),
    cap = rim(c, top, h - m.z, r / h)
  const removed = cut && full(s, 2) && step !== 2
  const coneOn = full(s, cut ? 0 : 1)
  const silhouette = removed ? [...base.front, ...cap.front.slice().reverse()] : [p.V, ...base.front]
  if (!coneOn) {
    const foot = rim(c, r, 0)
    panel(s, foot.all, 2, 0.55)
    s.poly(foot.all, 0, 2.3)
  } else {
    s.layer(cut ? 0 : 1)
    panel(s, base.all, 0, 0.23)
    panel(s, silhouette, 0, 0.59)
    if (!s.light && !base.inside) {
      // Broad translucent facets locate the slant generators on a curved wall.
      for (let i = 0; i < 64; i += 4) {
        const l = base.front[i],
          right = base.front[i + 4]
        const upper = removed ? [cap.front[i + 4], cap.front[i]] : [p.V]
        panel(s, [l, right, ...upper], i < 30 ? 2 : 1, 0.04 + 0.14 * Math.sin((pi * i) / 40) ** 2)
      }
    }
    if (!base.inside) {
      segment(s, base.L, removed ? cap.L : p.V, 4, 2)
      segment(s, base.R, removed ? cap.R : p.V, 4, 2)
      if (removed) {
        s.line(cap.L, p.V, 5, 1.6, fine)
        s.line(cap.R, p.V, 5, 1.6, fine)
      }
      s.poly(base.back, 5, 1.5, fine)
    }
    s.poly(base.front, 0, 2.6)
  }
  s.layer(0)
  segment(s, p.O, p.B, 0, 2.7)
  mark(s, p.O, 'O', -11, 17)
  mark(s, p.B, 'B', 14, 13)
  if (cut && s.paper) s.label([mid(p.O, p.B)[0], Math.max(...base.front.map((v) => v[1]))], '6 cm', 0, 17, 0)
  else s.dim(p.O, p.B, '6 cm', 0, 1, 24)
  s.layer(cut ? 0 : 1)
  segment(s, p.O, p.V, cut ? 0 : 1, 2.1, dash)
  mark(s, p.V, 'V', 0, -19, cut ? 0 : 1)
  if (cut) {
    const left = s.paper ? -60 - (0.56 * r * c.scale) / s.u : -58
    s.label(mid(p.O, p.V, s.paper ? 0.52 : 0.34), 'VO = 12 cm', left, 0, 0, !s.paper, 0.93)
    s.line(p.V, p.B, 0, 1.7, removed ? fine : '')
  } else s.dim(p.O, p.V, cm(h), 1, -1, 34, s.paper && h < 6 ? 0.62 : 0.5)
  s.square(p.O, p.V, p.B, 14)
  if (cut) {
    s.layer(1)
    panel(s, cap.all, 3, 0.69)
    s.poly(cap.front, 1, 2.7)
    s.poly(cap.back, 1, 2, removed ? '' : fine)
    s.line(p.V, p.P, 1, 2.4, fine)
    s.line(p.P, p.Q, 1, 3)
    mark(s, p.P, 'P', -15, s.paper && top > 4 ? -10 : 16)
    mark(s, p.Q, 'Q', s.paper ? 30 : 14, -11)
    const right = s.paper ? 56 + (0.61 * top * c.scale) / s.u : 58
    s.label(mid(p.P, p.V), 'VP = ' + cm(m.z), right, 0, 1, !s.paper, 0.91)
    s.layer(2)
    if (removed) {
      s.poly(base.front, 2, 2.4)
      if (!base.inside) {
        s.line(base.R, cap.R, 2, 2.5)
        s.line(base.L, cap.L, 2, 2.5)
      }
      s.line(p.Q, p.B, 2, 2.4)
    }
    if (s.aux) {
      s.face([p.O, p.B, p.V], 0, 0.1)
      s.face([p.P, p.Q, p.V], 1, 0.23)
      if (step) s.dim(p.P, p.Q, cm(top), 1, -1, 23)
    }
    if (target === 0) s.trace([p.P, p.Q])
    if (target === 1) {
      s.trace(silhouette, true)
      s.trace(cap.all, true)
    }
    return handle(s, c, [0, h - m.z, 0], [0, -1, 0], [-Math.min(66, (top * c.scale) / s.u + 23), 0])
  }
  s.layer(2)
  segment(s, p.V, p.B, 2, 3.5)
  if (s.aux) {
    s.face([p.V, p.O, p.B], 2, 0.2)
    if (step) s.dim(p.V, p.B, cm(m.slant), 2, 1, 29)
  }
  if (target === 0) s.trace([p.V, p.B])
  if (target === 1) {
    s.trace(base.all)
    s.trace([p.V, p.B])
  }
  return handle(s, c, V, [0, 1, 0], [29, 0])
}

function cylinder(s) {
  const { m, step, target } = s,
    { h, r, z, half } = m
  const c = camera(s, ringBounds(r, h), -6, 5)
  const bot = rim(c, r, 0),
    cap = rim(c, r, h)
  const M = [0, 0, -z],
    K = [0, h, -z]
  const p = c.maps({
    O: [0, 0, 0],
    T: [0, h, 0],
    M,
    K,
    A: [-half, 0, -z],
    B: [half, 0, -z],
    U: [-half, h, -z],
    W: [half, h, -z],
  })
  const rect = [p.A, p.B, p.W, p.U]
  panel(s, bot.all, 1, 0.42)
  if (!s.light) {
    const id = 'wall-' + s.q.id + '-' + s.w + '-' + s.h
    s.paint(
      '<defs><linearGradient id="' +
        id +
        '"><stop stop-color="#1d9bce"/><stop offset=".19" stop-color="#a7f5ff"/><stop offset=".4" stop-color="#26b5ec"/><stop offset=".85" stop-color="#154473"/><stop offset="1" stop-color="#28b1db"/></linearGradient></defs>',
    )
    s.poly([...bot.front, ...cap.front.slice().reverse()], 0, 0, '', 'url(#' + id + ')', 0.47)
  }
  panel(s, cap.all, 2, 0.36)
  s.poly(bot.back, 5, 1.7, fine)
  s.poly(bot.front, 0, 2.3)
  s.poly(cap.all, 0, 2.3)
  s.line(bot.L, cap.L, 0, 2)
  s.line(bot.R, cap.R, 0, 2)
  s.line(p.O, p.T, 5, 1.4, fine)
  s.dim(bot.R, cap.R, '9 cm', 0, 1, 36)
  mark(s, p.O, 'O', -14, -10)
  const radius = full(s, 1) ? p.B : bot.R
  s.line(p.O, radius, 0, 2.4)
  // Align the two base lengths outside the section. The named quantities
  // remain legible even when the two vertical edges nearly coincide.
  const tight = bot.L[0] < 102 * s.u
  const length = (point, key, value, sign, colour) =>
    s.label(
      point,
      key + (tight ? '=' : ' = ') + cm(value),
      sign * (tight ? 43 : 56),
      -5,
      colour,
      false,
      tight ? 0.83 : 0.93,
    )
  if (s.paper && full(s, 1)) length(bot.R, 'OB', 5, 1, 0)
  else s.dim(p.O, radius, '5 cm', 0, -1, 26)
  s.layer(1)
  panel(s, rect, 3, 0.58)
  s.poly([...rect, p.A], 1, 2.8)
  mark(s, p.A, 'A', -12, 17, 1)
  mark(s, p.B, 'B', 12, 17, 1)
  s.layer(2)
  s.line(p.O, p.M, 2, 2.7)
  mark(s, p.M, 'M', -4, 19, 2)
  if (s.paper) length(bot.L, 'OM', z, -1, 2)
  else s.label(mid(p.O, p.M), 'OM = ' + cm(z), -55, -17, 2, !s.paper, 0.93)
  s.tick(p.A, p.M)
  s.tick(p.M, p.B)
  if (s.aux) {
    s.square(p.M, p.O, p.B)
    s.face([p.O, p.M, p.B], 2, 0.24)
    if (step >= 2) s.dim(p.M, p.B, cm(half), 3, 1, 20)
  }
  if (target === 0 || step === 3) s.trace(rect, true)
  return handle(s, c, K, [0, 0, -1], [0, -6])
}

function prism(s) {
  const { m, step, target } = s
  const shape = { A: [0, 0, 0], B: [6, 0, 0], C: [6, 8, 0], D: [0, 0, m.z], E: [6, 0, m.z], F: [6, 8, m.z] }
  const c = camera(
    s,
    full(s, 2) ? Object.values(shape) : Object.values(shape).slice(0, 3),
    full(s, 2) ? 26 : -12,
    -7,
  )
  const p = c.maps(shape)
  shell(s, c, shape, ['ABC', 'DEF', 'ABED', 'BCFE', 'ACFD'], { D: 2, E: 2, F: 2 })
  s.layer(0)
  mark(s, p.A, 'A', -15, 11)
  mark(s, p.B, 'B', 5, 20)
  mark(s, p.C, 'C', -8, -17)
  s.square(p.B, p.A, p.C)
  s.layer(1)
  segment(s, p.A, p.B, 1, 2.7)
  segment(s, p.B, p.C, 1, 2.7)
  s.dim(p.A, p.B, '6 cm', 1, 1, 25)
  s.dim(p.B, p.C, '8 cm', 1, 1, 32, 0.62)
  if (step) s.dim(p.A, p.C, '10 cm', 3, -1, 24)
  s.layer(2)
  mark(s, p.D, 'D', -15, -12)
  mark(s, p.E, 'E', 14, 12)
  mark(s, p.F, 'F', 11, -13)
  s.line(p.A, p.D, 2, 2.3, dash)
  s.line(p.C, p.F, 2, 2.5)
  s.dim(p.C, p.F, cm(m.z), 2, -1, 24, 0.55)
  if (step === 2 || s.hint) {
    s.face([p.A, p.B, p.C], 1, 0.23)
    s.face([p.D, p.E, p.F], 1, 0.2)
  }
  if (target === 0) s.trace([p.A, p.C])
  if (target === 1)
    for (const face of ['ABC', 'DEF', 'ACFD', 'BCFE', 'ABED'])
      s.trace(
        face.split('').map((k) => p[k]),
        true,
      )
  return handle(s, c, shape.F, [0, 0, 1], [22, 4])
}

function tower(s) {
  const { m, step, target } = s
  // The observers move symmetrically in plan about the initial view. Their
  // distances to the tower are constant, even when the camera turns.
  const h = 30,
    phi = rad(m.z) / 2
  const O = [0, 0, 0],
    T = [0, h, 0]
  const ground = (r, a) => [r * Math.sin(a), 0, -r * Math.cos(a)]
  const A = ground(m.a, -phi),
    B = ground(m.b, phi)
  const c = camera(
    s,
    [O, T, ...(full(s, 1) ? [A, B] : []), ...diameter(11, 0)],
    s.paper ? -27 : -25,
    s.paper ? 14 : 6,
  )
  const p = c.maps({ O, T, A, B })
  if (!s.light) {
    panel(s, c.proj(diameter(11, 0)), 1, 0.3)
    const stem = [
      add(p.O, [-4 * s.u, 0]),
      add(p.T, [-1.5 * s.u, 0]),
      add(p.T, [1.5 * s.u, 0]),
      add(p.O, [4 * s.u, 0]),
    ]
    panel(s, stem, 2, 0.85)
  }
  segment(s, p.O, p.T, 0, 3.5)
  mark(s, p.O, 'O', s.paper ? 14 : -14, s.paper ? -14 : 7)
  mark(s, p.T, 'T', 0, -17)
  if (s.paper) s.label(p.T, 'OT = 30 m', 87, 4, 0, false, 0.93)
  else s.label(mid(p.O, p.T, 0.42), '30 m', 37, -3, 0, true, 0.93)
  s.layer(1)
  if (!s.paper) {
    s.face([p.A, p.O, p.T], 0, step === 1 ? 0.31 : 0.09)
    s.face([p.B, p.O, p.T], 1, step === 2 ? 0.31 : 0.09)
  }
  // In the fixed projection, place each angle inside its own triangle.
  // Moving an elevation label across OA or OB would mark a ground angle.
  const inside = (where, value, colour) => s.label(where, value, 0, 0, colour, false, 0.92, false, true)
  for (const [i, k, X] of [
    [0, 'A', A],
    [1, 'B', B],
  ]) {
    s.line(p.O, p[k], 1, 2.3)
    s.line(p.T, p[k], 1, 2.5)
    mark(s, p[k], k, i ? 14 : -14, 16)
    const value = i ? '30°' : '45°'
    angle(s, c, X, O, T, s.paper ? 31 : 38, 1, s.paper ? '' : value)
    if (s.paper) {
      const aim = mid(p.O, p.T, 0.42)
      inside(mid(p[k], aim, clamp((64 * s.u) / len(p[k], aim), 0.38, 0.61)), value, 1)
    }
    if (step >= i + 1 || s.hint) {
      s.square(p.O, p.T, p[k], 14)
      if (step >= i + 1) s.dim(p.O, p[k], i ? '30√3 m' : '30 m', 3, i ? 1 : -1, 29)
    }
  }
  s.layer(2)
  s.face([p.A, p.O, p.B], 2, step === 3 ? 0.25 : 0.09)
  if (s.paper) {
    const opposite = mid(p.A, p.B, m.a / (m.a + m.b))
    const height = len(p.O, opposite) / s.u
    angle(s, c, O, A, B, Math.min(37, (0.31 * height) / Math.sin(c.pitch)), 2)
    inside(mid(p.O, opposite, Math.min(0.63, 41 / height)), m.z + '°', 2)
  } else angle(s, c, O, A, B, 37, 2, m.z + '°')
  s.layer(3)
  segment(s, p.A, p.B, 3, 2.5, dash)
  if (!s.paper) s.dim(p.A, p.B, step === 3 ? fmt(m.ab) + ' m' : '?', 3, 1, 28)
  if (target === 0) s.trace([p.A, p.B])
  const [dx, dy] = c.axes([Math.cos(phi), 0, Math.sin(phi)])
  const mag = Math.hypot(dx, dy)
  return handle(
    s,
    c,
    B,
    [1, 0, 0],
    [23, -10],
    (u, v) => m.z + (dx * u + dy * v) / (mag * Math.max(1, (c.scale * m.b * pi) / 360)),
  )
}
const painters = {
  E13: cuboid,
  E14: pyramid,
  E15: cone,
  E16: cylinder,
  E17: prism,
  E18: tower,
  E19: cone,
  E20: cuboid,
}
export function drawSolid(s) {
  appearance(s)
  return painters[s.q.code](s)
}
