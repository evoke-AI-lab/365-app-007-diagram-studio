import { tr } from '../../../lib/diagram-i18n.ts'
import { solve, rad, deg, fmt } from '../../first-five/src/relations.js'
import { clamp } from './dom.js'
import { ice, orange, sky, mint, paper, mid, plus, pi, length } from './geo-ink.js'
const shade = '#d9fbff75'
export function graph(ctx, { p }, state) {
  const { w, h, fs, small, line, arrow, text, spot, dot, scale: s } = ctx
  const r = solve({ kind: 'graph', p })
  const aspect = w / h
  let scale = Math.max(
    Math.abs(r.x || 0) / (4 * aspect),
    Math.abs(r.y || 0) / 4,
    Math.abs(p.b) / 4,
    Math.abs(p.c) / 4,
    1,
  )
  const pow = 10 ** Math.floor(Math.log10(scale))
  scale = ([1, 1.5, 2, 2.5, 4, 5, 8, 10].find((v) => v * pow >= scale) || 10) * pow
  const unit = (h - (small ? 96 : 122)) / 10 / scale
  const point = (u, v) => [w / 2 + unit * u, h / 2 - unit * v]
  const rx = (w * 0.5 - 12) / unit,
    ry = (h * 0.5 - (small ? 38 : 47)) / unit
  for (let i = 0; i <= rx / scale; i++)
    for (const sign of i ? [-1, 1] : [1]) {
      const x = i * sign * scale
      line(point(x, -ry), point(x, ry), '#cdeaff23', 1)
      if (i && i % 2 === 0 && Math.abs(x) < rx - scale * 0.3)
        text(plus(point(x, 0), [0, 13 * s]), fmt(x), '#b9ced8', fs * 0.76, 'thin')
    }
  for (let j = -5; j <= 5; j++) {
    const y = j * scale
    line(point(-rx, y), point(rx, y), '#cdeaff23', 1)
    if (y && j % 2 === 0) text(plus(point(0, y), [-17 * s, 1]), fmt(y), '#b9ced8', fs * 0.76, 'thin')
  }
  arrow(point(-rx, 0), point(rx, 0), shade, 1.4, 10)
  arrow(point(0, -ry), point(0, ry), shade, 1.4, 10)
  text(plus(point(rx, 0), [-8, 13]), 'x', paper, fs, 'math')
  text(plus(point(0, ry), [-16, 6]), 'y', paper, fs, 'math')
  function extent(m, c, side) {
    const out = m * rx * side + c
    if (Math.abs(out) <= ry) return rx * side
    return (Math.sign(out) * ry - c) / m
  }
  for (const [m, c, col, ds] of [
    [p.m, p.b, ice, []],
    [p.k, p.c, orange, [12 * s, 8 * s]],
  ]) {
    const a = extent(m, c, -1),
      b = extent(m, c, 1)
    line(point(a, m * a + c), point(b, m * b + c), col, 4 * s, ds, 9)
    dot(point(0, c), col, 4 * s)
  }
  const x1 = extent(p.k, p.c, 1),
    x2 = extent(p.k, p.c, -1)
  const gripX = (Math.abs(x1) > Math.abs(x2) * 0.79 ? x1 : x2) * 0.78
  const handle = point(gripX, gripX * p.k + p.c)
  spot(handle)
  if (r.dm) {
    const at = point(r.x, r.y)
    if (state.seen) {
      line(point(r.x, 0), at, paper, 1.4, [4, 4])
      line(point(0, r.y), at, paper, 1.4, [4, 4])
      text(
        plus(at, [r.x > 0 ? -31 : 31, r.y > 0 ? -23 : 23]),
        '(' + fmt(r.x, 3) + ', ' + fmt(r.y, 3) + ')',
        paper,
        fs,
        'tag',
      )
    }
    dot(at, paper, 5 * s)
  }
  text([small ? 85 : 122, h - 22], tr('虛線　{0}', r.line2), orange, fs * 0.96, 'tag')
  return { handle, drag: (_, dy) => p.k - dy / (unit * gripX) }
}
export function triangle(ctx, { p }, state) {
  const { w, h, g, fs, small, line, path, dot, spot, text, scale: s } = ctx
  const l = Math.min(0, p.x),
    b = Math.max(p.b, p.x + (state.twice ? p.b : 0))
  const m = small ? 43 : 76
  const unit = Math.min((h - (small ? 156 : 225)) / p.h, (w - 2 * m) / (b - l))
  const y = h * 0.49 + unit * p.h * 0.5,
    x = w * 0.5 - (b + l) * 0.5 * unit
  const point = (u, v) => [x + unit * u, y - unit * v]
  const A = point(p.x, p.h),
    B = point(0, 0),
    C = point(p.b, 0),
    H = point(p.x, 0),
    D = point(p.x + p.b, p.h)
  const gradient = (x, y, a, b) => {
    const k = g.createLinearGradient(...x, ...y)
    k.addColorStop(0, a)
    k.addColorStop(1, b)
    return k
  }
  const lane = point(0, p.h)
  line([18, y], [w - 18, y], shade, 1.55, [6, 5])
  line([18, lane[1]], [w - 18, lane[1]], '#c0e8ef5e', 1.55, [6, 5])
  const paint = gradient(A, B, '#ffb64d94', '#845d230e')
  path([B, C, A, B], orange, 3.2 * s, [], 6, paint)
  if (state.twice) {
    path([A, D, C, A], ice, 2.4 * s, [], 5, gradient(C, A, '#4deeed90', '#2279bf12'))
    text(plus(D, [9, -16]), 'D', ice, fs * 1.13, 'math')
  }
  if (state.seen || state.twice) {
    line(A, H, paper, 2.2 * s, [5, 4])
    const sz = Math.min(14 * s, unit * p.h * 0.38),
      dir = p.x <= p.b / 2 ? 1 : -1
    path([plus(H, [0, -sz]), plus(H, [sz * dir, -sz]), plus(H, [sz * dir, 0])], paper, 1.7)
    dot(H, paper, 4 * s)
    if (Math.min(length(B, H), length(C, H)) > fs * 1.65)
      text(plus(H, [0, fs * 1.05]), 'H', paper, fs * 1.14, 'math')
    if (length(A, H) > fs * 2.6) text(plus(mid(A, H), [-dir * 30 * s, 0]), 'h = ' + fmt(p.h), paper, fs, 'tag')
  }
  spot(A)
  text(plus(A, [0, -25 * s]), 'A', orange, fs * 1.19, 'math')
  for (const [point, letter, side] of [
    [B, 'B', -1],
    [C, 'C', 1],
  ]) {
    dot(point, orange, 5 * s)
    text(plus(point, [side * fs * 0.66, fs * 0.89]), letter, orange, fs * 1.12, 'math')
  }
  const y1 = y + fs * 2.27
  line([B[0], y1], [C[0], y1], paper, 1.3)
  for (const [xx] of [B, C]) line([xx, y1 - 6], [xx, y1 + 6], paper, 1.3)
  text([mid(B, C)[0], y1], fmt(p.b), paper, fs, 'tag')
  return { handle: A, drag: (dx) => p.x + dx / unit }
}
export function ray(ctx, { p }, state) {
  const { w, h, g, fs, small, line, arrow, path, text, spot, wash, polar, arc, scale: s } = ctx
  const sol = solve({ kind: 'ray', p })
  const center = [w / 2, h * 0.505],
    [x, y] = center
  const radius = Math.min(x - (small ? 33 : 58), y - (small ? 64 : 83))
  const col = '#ffe58a',
    n = p.i,
    theta = pi / 2 + rad(n),
    handle = polar(center, theta, radius)
  const setMedium = (ref, top) => {
    const k = g.createLinearGradient(0, y, 0, top ? 0 : h)
    const blue = ref >= (top ? p.n2 : p.n1)
    k.addColorStop(0, blue ? '#13678aaf' : '#3096a12c')
    k.addColorStop(1, blue ? '#073f6759' : '#20718520')
    g.fillStyle = k
    g.fillRect(0, top ? 0 : y, w, top ? y : h - y)
    text([small ? 45 : 68, y + (top ? -1 : 1) * 47 * s], (top ? 'n₁  ' : 'n₂  ') + fmt(ref), '#d3f7ff', fs, 'tag')
  }
  setMedium(p.n1, true)
  setMedium(p.n2, false)
  line([0, y], [w, y], ice, 2 * s, [], 9)
  line([x, 39], [x, h - 37], '#eef9ffac', 1.55, [7, 5])
  const shoot = (a, b, c) => {
    const a1 = mid(a, b),
      a2 = mid(a1, b)
    for (const [sz, t] of [
      [24, '0d'],
      [11, '35'],
      [5, 'b0'],
    ])
      line(a, b, c + t, sz * s, [], sz)
    line(a, b, '#fffce8', 2.1 * s)
    arrow(a1, a2, c, 1.8, 16 * s)
  }
  shoot(handle, center, col)
  spot(handle)
  const unit = radius * 0.39
  if (p.i > 6) {
    arc(center, unit, pi / 2, theta, orange, 2 * s)
    text(polar(center, pi / 2 + rad(n * 0.5), unit * 0.65), 'i', orange, fs * 1.18, 'math')
  }
  if (state.seen) {
    const a = sol.tir ? pi / 2 - rad(p.i) : rad(sol.t) - pi / 2
    const b = polar(center, a, sol.edge ? x * 0.82 : radius)
    shoot(center, b, col)
    const base = sol.tir ? pi / 2 : -pi / 2
    arc(center, unit, Math.min(a, base), Math.max(a, base), mint, 2 * s)
    const label = sol.tir ? tr('反射角 {0}°', fmt(p.i)) : 'r ' + fmt(sol.t, 3) + '°'
    text([Math.min(w - 56, x + radius * 0.72), y + (sol.tir ? -1 : 1) * radius * 0.71], label, mint, fs, 'tag')
  }
  wash(center, 63 * s, col, 0.39)
  ctx.dot(center, paper, 4 * s)
  text(plus(center, [-13, 17]), 'O', paper, fs, 'math')
  return {
    handle,
    drag: (dx, dy) => deg(Math.atan2(Math.max(0, x - handle[0] - dx), Math.max(0.01, y - handle[1] - dy))),
  }
}
export function force(ctx, { p }, state) {
  const { w, h, small, fs, scale: s, arrow, line, arc, spot, dot, path, text, polar } = ctx
  const { dx, dy, mag, x, y, direction } = solve({ kind: 'force', p })
  const left = Math.min(0, dx),
    right = Math.max(p.a, x),
    theta = rad(p.θ)
  const unit = Math.min((w - (small ? 94 : 166)) / (right - left), (h - (small ? 145 : 196)) / Math.max(p.b, dy))
  const O = [w * 0.5 - ((left + right) / 2) * unit, h * 0.5 + dy * 0.5 * unit]
  const A = plus(O, [p.a * unit, 0]),
    B = plus(O, [dx, -dy], unit),
    R = plus(O, [x, -y], unit)
  const q = Math.min(53 * s, unit * Math.min(p.a, p.b) * 0.48)
  line([20, O[1]], [w - 20, O[1]], shade, 1.3, [7, 6])
  if (state.seen) {
    path([O, A, R, B, O], shade, 2 * s, [8, 6], 0, '#68c7bd14')
    if (direction !== null) {
      arrow(O, R, mint, 5.2 * s, 20 * s)
      const m = mid(O, R)
      text([m[0], m[1] + (theta > 0 && theta < pi ? -19 : 33) * s], 'R　' + fmt(mag, 3) + ' N', mint, fs, 'tag')
    } else text(plus(O, [0, 41 * s]), 'R = 0 N', mint, fs, 'tag')
  }
  if (q > 8 && theta > 0) arc(O, q, 0, theta, paper, 1.55 * s)
  arrow(O, A, ice, 3.6 * s, 18 * s)
  arrow(O, B, orange, 3.6 * s, 18 * s)
  text(plus(A, [3, 23 * s]), 'F₁', ice, fs * 1.17, 'math')
  text(plus(B, [0, -27 * s]), 'F₂', orange, fs * 1.17, 'math')
  dot(O, paper, 4.5 * s)
  text(plus(O, [-10, 18]), 'O', paper, fs, 'math')
  spot(B)
  return { handle: B, drag: (dx, dy) => deg(Math.atan2(Math.max(0, O[1] - B[1] - dy), B[0] + dx - O[0])) }
}
