import { tr } from '../../../lib/diagram-i18n.ts'
import { rad, deg, solve, fmt, trim, slopeStep } from './relations.js'
import { ink, seg, sum, sub, unit, len, dot, mid, ends, O, X, Y } from './ink.js'
const norm = (a) => [Math.cos(a), -Math.sin(a)]
const towards = (p, c) => unit(sub(p, c))
const along = (p, t, k) => sum(p, t, k)
function circle(g, p, q, step) {
  const angle = rad(p.angle),
    u = norm(angle),
    n = norm(angle + Math.PI / 2)
  const k = 154 / Math.max(6, p.r, Math.abs(p.d))
  const f = along(O, n, k * p.d),
    r = p.r * k
  const [a, b] = ends(f, u)
  const pa = along(f, u, -q.half * k),
    pb = along(f, u, q.half * k)
  const m = along(O, n, (p.d < 0 ? 1 : -1) * r)
  g.circle(O, r)
  g.line(a, b, 'main')
  g.label('ℓ', a, [-1, 0])
  g.dot(O)
  g.label('O', O, sub(m, O))
  if (step >= 1 && q.d > 0) {
    g.line(O, f, 'aux')
    if (q.count !== 2 || step > 1)
      g.right(
        f,
        [-u[0], -u[1]],
        towards(O, f),
        Math.min(16, k * q.d * 0.44, q.count === 2 ? q.half * k * 0.56 : 99),
      )
  }
  if (step >= 2 && q.count === 2) {
    if (q.d > 0) {
      g.line(O, pb, 'edge')
      if (q.half * k > 22) {
        g.dot(f, 'aux', 3.7)
        g.label('H', f, sub(f, O), 'aux', 23)
      }
    }
    if (step === 3) {
      g.line(pa, pb, 'answer')
      if (q.d > 0 && q.half * k > 40) {
        for (const x of [pa, pb]) {
          const midPt = mid(x, f)
          g.line(along(midPt, n, -9), along(midPt, n, 9), 'arc')
        }
      }
    }
    for (const [x, tag] of [
      [pa, 'A'],
      [pb, 'B'],
    ]) {
      g.dot(x, 'answer', 5.7)
      g.label(tag, x, sub(x, O), 'answer')
    }
  }
  if (q.count === 1 && step >= 2) {
    g.dot(f, 'answer', 6.5)
    g.label('T', f, sub(f, O), 'answer')
    if (step === 3) g.line(O, f, 'short')
  }
  if (q.count === 0 && step >= 2) {
    const qpt = along(O, towards(f, O), r)
    g.line(O, qpt, 'edge')
    if (step === 3) {
      g.line(qpt, f, 'answer')
      g.dot(f, 'aux', 4)
      g.label('H', f, sub(f, O), 'aux', 23)
    }
  }
  const updateD = (_, delta) => {
    const z = p.d + dot(delta, n) / k
    const snap = [p.r, -p.r, 0].find((x) => Math.abs(x - z) * k <= 5)
    return { d: snap ?? trim(Math.round(z * 10) / 10) }
  }
  g.handle(a, tr('垂距'), updateD, seg(a, b))
  g.handle(b, tr('垂距'), updateD)
  g.handle(
    m,
    tr('半徑'),
    (_, delta) => ({ r: Math.round((p.r + dot(delta, towards(m, O)) / k) * 10) / 10 }),
    '',
    'gold',
  )
}
function graph(g, p, q, step) {
  const scale = Math.max(
    1,
    Math.abs(q.x || 0) / 6,
    Math.max(Math.abs(q.y || 0), Math.abs(p.b), Math.abs(p.c)) / 4.5,
  )
  const pow = 10 ** Math.floor(Math.log10(scale)),
    space = [1, 2, 5, 10].map((i) => i * pow).find((v) => v >= scale) || 10 * pow
  const k = 36 / space,
    at = (x, y) => [O[0] + x * k, O[1] - y * k]
  const box = [O[0] - 7.3 * 36, O[1] - 5 * 36, O[0] + 7.3 * 36, O[1] + 5 * 36]
  if (g.grid) {
    for (let x = -7; x <= 7; x++) if (x) g.line(at(x * space, -5 * space), at(x * space, 5 * space), 'grid')
    for (let y = -5; y <= 5; y++) if (y) g.line(at(-7 * space, y * space), at(7 * space, y * space), 'grid')
  }
  g.arrow([39, 220], [602, 220], 'axis', 1, 14)
  g.arrow([320, 412], [320, 21], 'axis', 1, 14)
  if (g.labels) {
    g.stamp('x', [618, 234], 24, 'main', true)
    g.stamp('y', [339, 20], 24, 'main', true)
    g.label('O', O, [-1, 1], 'main', 19, 4)
  }
  for (let t = -7; t <= 7; t++)
    if (t) {
      const [x] = at(t * space, 0),
        yy = at(0, t * space)[1]
      g.line([x, 216], [x, 224], 'thin')
      if (Math.abs(t) <= 5) g.line([316, yy], [324, yy], 'thin')
      if (g.labels && [2, 4, 6].includes(Math.abs(t)) && (space < 100 || Math.abs(t) === 4)) {
        g.stamp(fmt(t * space), [x, 237], 18)
        if (Math.abs(t) <= 4)
          g.stamp(fmt(t * space), [302 - 4 * Math.max(0, String(t * space).length - 2), yy], 18)
      }
    }
  const data = [
    ['m', 'b', 'main', 1, 'teal'],
    ['k', 'c', 'second', -1, 'gold'],
  ]
  for (const [m, c, style, side, color] of data) {
    const a = at(0, p[c]),
      v = [1, -p[m]],
      [l, r] = ends(a, v, box)
    if (!q.same || m === 'm') g.line(l, r, style)
    const handle = side > 0 ? r : l
    const near = sum(a, unit(v), -side * Math.min(55, len(sub(side > 0 ? l : r, a)) * 0.35))
    g.handle(
      near,
      tr('{0}線截距', (side > 0 ? tr('實') : tr('虛'))),
      (_, delta) => ({ [c]: Math.round((p[c] - (delta[1] + delta[0] * p[m]) / k) * 2) / 2 }),
      seg(l, r),
      color,
    )
    g.handle(
      handle,
      tr('{0}線斜率', (side > 0 ? tr('實') : tr('虛'))),
      (_, delta) => {
        const a1 = sum(handle, delta),
          x = a1[0] - a[0],
          y = a[1] - a1[1]
        const slope = y / (side * Math.max(side * x, 6))
        return { [m]: trim(Math.round(slope / slopeStep) * slopeStep, 2) }
      },
      '',
      color,
    )
  }
  if (q.dm !== 0 && step > 0) {
    const p = at(q.x, q.y)
    if (step >= 2) g.line(p, at(q.x, 0), 'aux')
    if (step >= 3) g.line(p, at(0, q.y), 'help')
    g.dot(p, 'answer', 6.8)
    g.label('P', p, [q.x >= 0 ? 1 : -1, -1], 'answer')
  } else if (step >= 2) {
    for (const c of [p.b, p.c]) g.dot(at(0, c), 'answer', 5.3)
  }
}
function triangle(g, p, q, step) {
  const left = Math.min(0, p.x),
    right = Math.max(p.b, p.x)
  const k = Math.min(460 / (right - left), 280 / p.h, 64)
  const B = [320 - ((left + right) * k) / 2, 220 + (p.h * k) / 2],
    C = sum(B, X, p.b * k),
    F = sum(B, X, p.x * k),
    A = sum(F, Y, -p.h * k)
  if (step > 0 && q.out) g.line(p.x < 0 ? B : C, F, 'help')
  g.line(A, B)
  g.line(B, C)
  g.line(C, A)
  for (const [v, s, dir] of [
    [A, 'A', [0, -1]],
    [B, 'B', [-1, 1]],
    [C, 'C', [1, 1]],
  ]) {
    g.dot(v)
    g.label(s, v, dir)
  }
  if (step > 0) {
    if (q.foot === 'H') g.line(A, F, 'aux')
    g.right(F, p.x > p.b / 2 ? [-1, 0] : X, [0, -1], Math.min(16, p.b * k * 0.3, p.h * k * 0.35))
    if (q.foot === 'H') {
      g.dot(F, 'answer', 4)
      g.label('H', F, Y, 'answer', 24)
    }
    if (step >= 2) g.label(fmt(p.h), mid(A, F), p.x > p.b / 2 ? X : [-1, 0], 'aux', 22, 8, false)
    if (step >= 3) {
      g.line(B, C, 'answer')
      g.label(fmt(p.b), mid(B, C), Y, 'answer', 23, 10, false)
    }
  }
  g.handle(A, tr('頂點 A'), (_, d) => ({
    x: Math.round((p.x + d[0] / k) * 10) / 10,
    h: Math.round((p.h - d[1] / k) * 10) / 10,
  }))
  g.handle(C, tr('底邊 BC'), (_, d) => ({ b: Math.round((p.b + d[0] / k) * 10) / 10 }), '', 'gold')
}
function ray(g, p, q, step) {
  const angle = rad(p.i),
    s = sum(O, [-Math.sin(angle), -Math.cos(angle)], 174)
  g.line([45, 220], [595, 220])
  g.arrow(s, O, 'main', 0.55, 17)
  if (g.labels) {
    g.stamp('n₁ = ' + fmt(p.n1), [526, 66], 25)
    g.stamp('n₂ = ' + fmt(p.n2), [526, 374], 25)
  }
  g.label('S', s, [-1, -1])
  g.dot(O)
  g.label('O', O, [-1, 1])
  if (step >= 1) {
    if (p.i > 1) {
      g.line([320, 28], O, 'aux')
      g.arc(O, 62, -Math.PI / 2, -angle, 'edge')
    }
    g.line(O, [320, 412], 'aux')
    if (p.i > 14) g.label('i', sum(O, norm(Math.PI / 2 + angle / 2), 70), [-1, -1], 'main', 24, 4)
  }
  if (step >= 2) {
    const t = rad(q.tir ? p.i : q.t),
      ang = q.tir ? Math.PI / 2 - t : -Math.PI / 2 + t
    const target = sum(O, norm(ang), q.edge ? 244 : 174)
    if (step >= 3) {
      g.arrow(O, target, 'answer', 0.74, 17)
      g.label(q.tir ? 'R' : 'T', target, [1, q.tir ? -1 : 1], 'answer')
      g.arc(O, 53, q.tir ? -Math.PI / 2 : Math.PI / 2, q.tir ? t : -t)
      if (t > rad(15))
        g.label(
          q.tir ? 'i' : 'r',
          sum(O, norm(q.tir ? Math.PI / 2 - t / 2 : -Math.PI / 2 + t / 2), 65),
          [1, q.tir ? -1 : 1],
          'answer',
          24,
          3,
        )
    }
  }
  g.handle(
    s,
    tr('入射角'),
    (pos) => ({ i: Math.round(deg(Math.atan2(O[0] - pos[0], Math.max(0.01, O[1] - pos[1]))) * 10) / 10 }),
    seg(s, O),
  )
}
function force(g, p, q, step) {
  const xx = [0, p.a, q.dx, q.x],
    yy = [0, q.dy]
  const k = Math.min(460 / (Math.max(...xx) - Math.min(...xx)), 283 / Math.max(...yy), 84)
  const origin = [320 - ((Math.min(...xx) + Math.max(...xx)) * k) / 2, 220 + (Math.max(...yy) * k) / 2]
  const a = sum(origin, X, p.a * k),
    b = sum(origin, [q.dx, -q.dy], k),
    c = sum(origin, [q.x, -q.y], k)
  const same = p.θ === 0 && p.a === p.b
  if (step > 0 && p.θ > 0 && p.θ < 180) {
    g.line(a, c, 'aux')
    g.line(b, c, 'aux')
  }
  const showR = step >= 3 && q.direction !== null
  if (showR) g.arrow(origin, c, 'answer', 1, 21)
  const arrows = [
    [a, 'main'],
    [b, 'second'],
  ]
  if (p.b > p.a) arrows.reverse()
  for (const [v, style] of arrows) g.arrow(origin, v, style, 1, 19)
  g.label('F₁', a, [0, 1])
  g.label('F₂', b, [0, -1])
  g.dot(origin)
  g.label('O', origin, [-1, 1])
  if (p.θ > 14) {
    const radius = Math.round(Math.min(p.a * k * 0.38, p.b * k * 0.38, 52))
    g.arc(origin, radius, 0, -rad(p.θ), 'thin')
    if (radius > 18) g.label('θ', sum(origin, norm(rad(p.θ / 2)), radius), norm(rad(p.θ / 2)), 'main', 22, 4)
  }
  if (showR) {
    g.label('R', c, towards(c, origin), 'answer')
    if (p.θ === 0 || p.θ === 180) g.dot(c, 'answer', 5)
  } else if (step >= 3) {
    // A zero resultant has no direction. Label it without inventing an arrow.
    g.label('R = 0 N', sum(origin, Y, 46), Y, 'answer', 27, 4, false)
  }
  const aUpdate = (_, d) => ({ a: Math.round((p.a + d[0] / k) * 10) / 10 })
  const bUpdate = (_, d) => {
    const [x, y] = sub(sum(b, d), origin)
    return {
      b: Math.round((Math.hypot(x, Math.min(0, y)) / k) * 10) / 10,
      θ: Math.round(deg(Math.atan2(Math.max(0, -y), x))),
    }
  }
  const crowded = same || len(sub(a, b)) < 55
  g.handle(crowded ? sum(a, Y, 24) : a, tr('水平力'), aUpdate, seg(origin, a))
  g.handle(crowded ? sum(b, Y, -24) : b, tr('第二道力'), bUpdate, seg(origin, b), 'gold')
}
export function diagram(fig, step = 0, options = {}) {
  const g = ink(options)
  const solved = solve(fig)
  ;({ circle, graph, triangle, ray, force })[fig.kind](g, fig.p, solved, step)
  return { ...g.finish(), solved }
}
