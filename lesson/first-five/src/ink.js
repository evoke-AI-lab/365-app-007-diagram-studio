// A small mechanical drawing pen. It only accepts geometry and fixed labels.
// Labels are positioned after all visible strokes have been described. Hidden
// answers therefore cannot change the labels or paths of the question export.
export const W = 640,
  H = 440
export const sum = (a, b, t = 1) => [a[0] + b[0] * t, a[1] + b[1] * t]
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1]]
export const len = (a) => Math.hypot(...a)
export const unit = (a) => (len(a) ? [a[0] / len(a), a[1] / len(a)] : [0, 0])
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1]
export const mid = (a, b) => sum(a, sub(b, a), 0.5)
export const pt = (a) => a.map((n) => +n.toFixed(3)).join(' ')
export const seg = (a, b) => 'M' + pt(a) + ' L' + pt(b)
export const clamp = (n, min, max) => Math.max(min, Math.min(max, n))
export const X = [1, 0],
  Y = [0, 1],
  O = [W / 2, H / 2]
const rectOverlap = (a, b, pad = 0) =>
  a[0] < b[2] + pad && b[0] < a[2] + pad && a[1] < b[3] + pad && b[1] < a[3] + pad
export function ends(center, axis, box = [54, 44, 586, 396]) {
  let lo = -Infinity,
    hi = Infinity
  for (let i = 0; i < 2; i++) {
    if (Math.abs(axis[i]) < 1e-10) continue
    const a = (box[i] - center[i]) / axis[i],
      b = (box[i + 2] - center[i]) / axis[i]
    lo = Math.max(lo, Math.min(a, b))
    hi = Math.min(hi, Math.max(a, b))
  }
  return [sum(center, axis, lo), sum(center, axis, hi)]
}
export function ink({ mono = true, labels = true, grid = true, width = 110, stroke = 1 } = {}) {
  const black = '#172633',
    main = mono ? '#121212' : black,
    proof = mono ? '#141414' : '#b6481b',
    pale = mono ? '#585858' : '#326294'
  const items = [],
    marks = [],
    dots = [],
    letters = [],
    fixed = [],
    handles = []
  const styles = {
    main: [main, 3.4],
    edge: [main, 2.7],
    second: [main, 3.2, '11 7'],
    axis: [main, 2.4],
    thin: [main, 1.7],
    grid: [mono ? '#bdbdbd' : '#cdd9de', 1.05],
    aux: [pale, 2.4, '9 6'],
    help: [pale, 2.3, '3 6'],
    answer: [proof, 4.6],
    arc: [proof, 2.4],
    short: [proof, 2.2, '7 5'],
  }
  const color = (name) => styles[name]?.[0] || main
  const dotEvery = (a, b) => {
    const steps = Math.max(1, Math.ceil(len(sub(a, b)) / 6))
    for (let j = 0; j <= steps; j++) marks.push(sum(a, sub(b, a), j / steps))
  }
  function path(d, name = 'main', fill = 'none') {
    const [color, size, dash] = styles[name]
    items.push(
      `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${+(size * stroke).toFixed(2)}"${dash ? ' stroke-dasharray="' + dash + '"' : ''}/>`,
    )
  }
  function line(a, b, name = 'main') {
    if (len(sub(a, b)) < 0.01) return
    path(seg(a, b), name)
    if (name !== 'grid') dotEvery(a, b)
  }
  function circle(c, r, name = 'main') {
    const [col, s] = styles[name]
    items.push(
      `<circle cx="${c[0]}" cy="${c[1]}" r="${+r.toFixed(3)}" stroke="${col}" fill="none" stroke-width="${s * stroke}"/>`,
    )
    for (let a = 0; a < 6.29; a += Math.min(0.2, 6 / r)) marks.push(sum(c, [Math.cos(a), Math.sin(a)], r))
  }
  function dotAt(p, name = 'main', r = 5) {
    items.push(`<circle cx="${+p[0].toFixed(3)}" cy="${+p[1].toFixed(3)}" fill="${color(name)}" r="${r}"/>`)
    dots.push(p)
  }
  function arrow(a, b, name = 'main', at = 1, s = 15) {
    const length = len(sub(a, b))
    if (length < 0.001) return
    line(a, b, name)
    const dir = unit(sub(b, a)),
      lat = [dir[1], -dir[0]],
      end = sum(a, dir, length * at)
    const size = Math.min(s, length * 0.62),
      base = sum(end, dir, -size)
    const one = sum(base, lat, size * 0.36),
      two = sum(base, lat, -size * 0.36)
    items.push(
      `<path d="M${pt(end)} L${pt(one)} L${pt(two)} Z" fill="${color(name)}" stroke="${color(name)}" stroke-width="1.8"/>`,
    )
    if (name !== 'axis') dots.push(base)
  }
  function right(c, t, u, s = 15) {
    if (s < 3) return
    const a = sum(c, t, s),
      b = sum(a, u, s),
      d = sum(c, u, s)
    path(seg(a, b) + ' L' + pt(d), 'arc')
    dotEvery(a, b)
    dotEvery(b, d)
  }
  function arc(c, r, start, angle, name = 'arc') {
    if (Math.abs(angle) < 0.014) return
    const pointAt = (a) => sum(c, [Math.cos(a), Math.sin(a)], r)
    path(
      'M' +
        pt(pointAt(start)) +
        ' A' +
        r +
        ' ' +
        r +
        ' 0 ' +
        (Math.abs(angle) > Math.PI ? 1 : 0) +
        ' ' +
        (angle > 0 ? 1 : 0) +
        ' ' +
        pt(pointAt(start + angle)),
      name,
    )
    const n = Math.ceil((r * Math.abs(angle)) / 6)
    for (let i = 0; i <= n; i++) marks.push(pointAt(start + (i * angle) / n))
  }
  function text(value, p, size = 24, name = 'main', ital = true) {
    const label = `<text x="${+p[0].toFixed(2)}" y="${+(p[1] + size * 0.33).toFixed(2)}" text-anchor="middle" font-size="${size}" fill="${color(name)}" font-family="Times New Roman, STIX Two Text, serif"${ital ? ' font-style="italic"' : ''}>${value}</text>`
    items.push(label)
  }
  const extent = (s, size) => Math.max(size * 0.5, String(s).length * size * 0.292) + 3
  function stamp(s, p, size = 21, name = 'main', italic = false) {
    const x = extent(s, size),
      y = size * 0.54
    fixed.push([p[0] - x, p[1] - y, p[0] + x, p[1] + y])
    text(s, p, size, name, italic)
  }
  function label(s, p, preferred = [1, -1], name = 'main', size = 27, gap = 10, italic = true) {
    if (labels) letters.push({ s, p, preferred, name, size, gap, italic })
  }
  function layout() {
    const boxes = [...fixed]
    for (const { s, p, preferred, name, size, gap, italic } of letters) {
      const a0 = Math.atan2(preferred[1], preferred[0])
      const hx = extent(s, size),
        hy = size * 0.53
      let best = Infinity,
        pos,
        rect
      for (const r of [0, 10, 22, 39, 56, 80, 106]) {
        for (let k = 0; k < 20; k++) {
          const j = Math.ceil(k / 2) * (k % 2 ? -1 : 1),
            a = a0 + (j * Math.PI) / 10
          const u = Math.cos(a),
            v = Math.sin(a)
          const dist = gap + r + Math.abs(u) * hx + Math.abs(v) * hy
          const x = p[0] + u * dist,
            y = p[1] + v * dist,
            b = [x - hx, y - hy, x + hx, y + hy]
          if (b[0] < 6 || b[1] < 6 || b[2] > W - 6 || b[3] > H - 6) continue
          let cost = r * 0.6 + Math.abs(j) * 3.5
          if (cost >= best) continue
          if (boxes.some((t) => rectOverlap(t, b, 4))) cost += 10000
          if (cost >= best) continue
          if (dots.some((t) => Math.abs(t[0] - x) < hx + 6 && Math.abs(t[1] - y) < hy + 6)) cost += 450
          if (cost >= best) continue
          for (const t of marks) {
            if (Math.abs(t[0] - x) < hx + 1 && Math.abs(t[1] - y) < hy + 1) cost += 35
            if (cost >= best) break
          }
          if (cost < best) {
            best = cost
            pos = [x, y]
            rect = b
          }
        }
        if (best < r * 0.6 + 6) break
      }
      if (!pos) throw Error('Unplaceable diagram label')
      boxes.push(rect)
      text(s, pos, size, name, italic)
    }
    return boxes
  }
  function handle(p, title, update, area = '', color = 'teal') {
    handles.push({ p, title, update, area, color })
  }
  function finish() {
    const boxes = layout()
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}mm" height="${+((width * H) / W).toFixed(4)}mm" viewBox="0 0 ${W} ${H}" stroke-linecap="round" stroke-linejoin="round">${items.join('')}</svg>`
    return { svg, handles, boxes, fixed: fixed.length }
  }
  return { path, line, circle, dot: dotAt, arrow, right, arc, label, stamp, handle, finish, grid, labels }
}
