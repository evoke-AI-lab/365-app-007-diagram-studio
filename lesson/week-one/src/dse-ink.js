// Coordinates are in screen pixels at the current viewport. The same paths are
// reprojected on white paper, without the handles, shading effects or hit areas.
const clamp = (n, a, b) => Math.max(a, Math.min(b, n))
export const vec = (a, b) => [b[0] - a[0], b[1] - a[1]]
export const add = ([x, y], [u, v], k = 1) => [x + k * u, y + k * v]
export const mid = (a, b, k = 0.5) => add(a, vec(a, b), k)
export const dir = (a, b) => {
  const d = vec(a, b),
    l = Math.hypot(...d) || 1
  return d.map((x) => x / l)
}
export const len = (a, b) => Math.hypot(...vec(a, b))
export const polar = (o, r, a) => add(o, [Math.cos(a), -Math.sin(a)], r)
export const list = (pts) => pts.map((pt) => pt.map((v) => +v.toFixed(2)).join(',')).join(' ')
export const safe = (s) =>
  String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
export const screen = ['#6ce5ff', '#ffc36d', '#e0aeff', '#7bf1c3', '#f2fcff', '#8caec3', '#27485e']
export const ink = ['#005377', '#954300', '#633788', '#00634e', '#132e41', '#526d7c', '#d1dde4']
// Exam drawings use a uniform pen, unboxed serif type and no coloured fills.
// The independent working view uses the same geometry on a light background.
const black = ['#17191b', '#17191b', '#17191b', '#17191b', '#17191b', '#454647', '#e3e4e5']
// Test the visible part of a segment against a candidate label box.
function touches([x, y, x1, y1], a, b, c, d) {
  if (Math.max(x, x1) < a || Math.min(x, x1) > c || Math.max(y, y1) < b || Math.min(y, y1) > d) return false
  if (x === x1 || y === y1) return true
  const ax = (a - x) / (x1 - x),
    bx = (c - x) / (x1 - x),
    ay = (b - y) / (y1 - y),
    by = (d - y) / (y1 - y)
  return Math.max(0, Math.min(ax, bx), Math.min(ay, by)) <= Math.min(1, Math.max(ax, bx), Math.max(ay, by))
}
export function pen(w, h, focus = -1, print = false, read = -1, style = 'model', space = false) {
  const paper = style === 'paper',
    light = print || paper || style === 'flat'
  const palette = paper ? black : light ? ink : screen
  const [blue, gold, pink, green, white, soft, grid] = palette
  const fs = clamp(
      Math.min(w / (paper ? 25 : 32), h / (paper ? 15 : 19)),
      print ? 20 : paper || style === 'flat' ? 13 : 14,
      print ? 23 : 25,
    ),
    u = fs / 18,
    small = w < 500
  // The painter assigns each object to the sentence that introduces it. Future
  // objects are never inserted into the SVG, even as invisible hit targets.
  let layerIndex = 0
  const layer = (i) => {
    layerIndex = i
  }
  const visible = () => read < 0 || layerIndex <= read
  const stamp = (s, i) => (read < 0 ? s : s.replace(/^<(\w+)/, '<$1 data-line="' + i + '"'))
  const main = [],
    labels = [],
    reserved = [],
    strokes = []
  const avoid = paper || space || style === 'flat'
  const paint = (s) => {
    if (visible()) main.push(stamp(s, layerIndex))
  }
  const pass = (n) => (typeof n === 'number' && n >= 0 && n < 3 && !print ? ' data-hit="' + n + '"' : '')
  const color = (c) => (typeof c === 'number' ? palette[c] : c)
  const hot = (c) => c === focus && focus >= 0
  const pt = (p) => p.map((v) => +v.toFixed(2)).join(' ')
  const def = (bounds, marginX = 40, marginY = 37) => {
    const [x0, y0, x1, y1] = bounds
    const factor = Math.min((w - 2 * marginX) / (x1 - x0), (h - 2 * marginY) / (y1 - y0))
    const xy = (x, y) => [w / 2 + (x - (x1 + x0) / 2) * factor, h / 2 - (y - (y1 + y0) / 2) * factor]
    return { xy, factor }
  }
  function poly(points, c = 4, width = 2, dash = '', fill = 'none', alpha = 1) {
    const tint = color(c),
      selected = hot(c),
      weight = paper
        ? Math.max(0.85, Math.min(1.9, width * 0.77) * u)
        : Math.max(0.75, width * u) * (print ? 0.88 : 1)
    const base =
      '<polyline fill="none" stroke-linejoin="round" stroke-linecap="round" points="' + list(points) + '"'
    if (fill !== 'none')
      paint(
        '<polygon points="' + list(points) + '" fill="' + fill + '" opacity="' + alpha + '"' + pass(c) + '/>',
      )
    if (!width) return
    if (avoid && visible() && width >= 1.4 && (paper || typeof c === 'number')) {
      for (let i = 1; i < points.length; i++) strokes.push([...points[i - 1], ...points[i]])
    }
    if (selected)
      paint(
        base +
          ' stroke="' +
          (paper ? ink[c] : tint) +
          '" opacity=".22" stroke-width="' +
          (weight + 13 * u) +
          '"/>',
      )
    if (pass(c)) paint(base + ' stroke="transparent" stroke-width="19"' + pass(c) + '/>')
    paint(
      base +
        ' stroke="' +
        tint +
        '" stroke-width="' +
        (weight + (selected ? 1.55 * u : 0)) +
        '"' +
        (dash ? ' stroke-dasharray="' + dash + '"' : '') +
        pass(c) +
        '/>',
    )
  }
  const line = (a, b, c = 4, width = 2, dash = '') => poly([a, b], c, width, dash)
  function face(pts, c = 3, opacity = 0.13) {
    paint(
      '<polygon points="' +
        list(pts) +
        '" fill="' +
        color(c) +
        '" opacity="' +
        (paper
          ? opacity === 1
            ? 1
            : Math.min(0.085, opacity * 0.34)
          : print
            ? opacity * 0.45
            : hot(c)
              ? opacity + 0.14
              : opacity) +
        '"' +
        pass(c) +
        '/>',
    )
  }
  function dot(o, r, fill = 4, stroke = light ? 'white' : '#092034', wt = 1.3) {
    paint(
      '<circle cx="' +
        o[0] +
        '" cy="' +
        o[1] +
        '" r="' +
        r +
        '" fill="' +
        color(fill) +
        '" stroke="' +
        color(stroke) +
        '" stroke-width="' +
        wt +
        '"' +
        pass(fill) +
        '/>',
    )
  }
  function ring(o, r, c = 0, fill = 'none', dash = '') {
    if (avoid && visible()) {
      let previous = polar(o, r, 0)
      for (let i = 1; i <= 44; i++) {
        const next = polar(o, r, (i * Math.PI) / 22)
        strokes.push([...previous, ...next])
        previous = next
      }
    }
    if (hot(c))
      paint(
        '<circle cx="' +
          o[0] +
          '" cy="' +
          o[1] +
          '" r="' +
          r +
          '" stroke="' +
          color(c) +
          '" opacity=".19" fill="none" stroke-width="' +
          17 * u +
          '"/>',
      )
    paint(
      '<circle cx="' +
        o[0] +
        '" cy="' +
        o[1] +
        '" r="' +
        r +
        '" fill="' +
        fill +
        '" stroke="' +
        color(c) +
        '" stroke-width="' +
        u * (paper ? 1.7 : hot(c) ? 4 : 2.6) +
        '" stroke-dasharray="' +
        (dash || 'none') +
        '"' +
        pass(c) +
        '/>',
    )
  }
  function arc(o, r, a, b, c = 4, width = 2.3) {
    const pts = Array.from({ length: 37 }, (_, i) => polar(o, r, a + ((b - a) * i) / 36))
    face([o, ...pts], c, 0.11)
    poly(pts, c, width)
  }
  function arrow(a, b, c = 4, size = 11, where = 1) {
    if (len(a, b) < 4) return
    const d = dir(a, b),
      n = [-d[1], d[0]],
      p = mid(a, b, where),
      t = add(p, d, -size * u)
    face([p, add(t, n, size * u * 0.43), add(t, n, -size * u * 0.43)], c, 1)
  }
  function square(o, a, b, size = 14) {
    const n = Math.min(size * u, len(o, a) * 0.36, len(o, b) * 0.36)
    if (n < 3) return
    const A = add(o, dir(o, a), n),
      B = add(o, dir(o, b), n)
    poly([A, add(B, dir(o, a), n), B], 4, 1.9)
  }
  function tick(a, b, t = 0.5) {
    const d = dir(a, b),
      p = mid(a, b, t),
      n = [-d[1], d[0]]
    line(add(p, n, 7 * u), add(p, n, -7 * u), 4, 1.7)
  }
  function reserve(p, x, y = x) {
    if (!visible()) return
    reserved.push([p[0] - x, p[1] - y, p[0] + x, p[1] + y])
  }
  // Try nearby placements to keep dimension labels clear of all points and
  // previously placed type, including on a narrow phone in the second version.
  function label(p, str, dx = 0, dy = 0, c = 4, tag = false, mult = 1, math = false, fixed = false) {
    if (visible()) labels.push({ p, str: String(str), dx, dy, c, tag, mult, math, fixed, index: layerIndex })
  }
  function point(o, name, dx = 0, dy = 20, c = 4) {
    dot(o, (paper ? 2.7 : 4.8) * u, c, light ? 'white' : '#092034', paper ? 0 : 1.3)
    reserve(o, 5 * u)
    if (name) label(o, name, dx, dy, c, false, 1.12, true)
  }
  function dim(a, b, str, c = 4, side = 1, away = 22, t = 0.5) {
    if (len(a, b) < 2) return
    const d = dir(a, b),
      v = side * away
    label(mid(a, b, t), str, -d[1] * v, d[0] * v, c, true, 0.98)
  }
  function handle(p) {
    if (light) return
    reserve(p, 12)
    paint(
      '<g data-knob="true" transform="translate(' +
        pt(p) +
        ')"><circle r="23" fill="transparent"/><circle r="16" stroke="#ffbf66" stroke-opacity=".68" fill="#ffbd63" fill-opacity=".16"/><circle r="9" stroke="white" stroke-width="2" fill="#192d3d"/><circle r="5" fill="#ffbc55"/></g>',
    )
  }
  function trace(points, closed = false) {
    if (print) return
    const pts = closed ? [...points, points[0]] : points
    if (light) {
      paint(
        '<g data-trace="true" pointer-events="none"><polyline points="' +
          list(pts) +
          '" fill="' +
          (closed ? '#22ae84' : 'none') +
          '" fill-opacity=".16" stroke="#008462" stroke-width="' +
          (paper ? 3.6 : 4.8) * u +
          '" stroke-linecap="round" stroke-linejoin="round"/></g>',
      )
      return
    }
    const path = '<polyline points="' + list(pts) + '" stroke-linecap="round" stroke-linejoin="round"'
    paint(
      '<g data-trace="true" pointer-events="none">' +
        path +
        ' fill="none" stroke="#061f2e" stroke-width="' +
        11 * u +
        '" opacity=".55"/>' +
        path +
        ' fill="' +
        (closed ? green : 'none') +
        '" fill-opacity=".31" stroke="' +
        green +
        '" stroke-width="' +
        5 * u +
        '"/>' +
        (closed
          ? ''
          : [pts[0], pts.at(-1)]
              .map(
                (p) =>
                  '<circle cx="' +
                  p[0] +
                  '" cy="' +
                  p[1] +
                  '" r="' +
                  5 * u +
                  '" fill="' +
                  green +
                  '" stroke="#0c3742" stroke-width="1.5"/>',
              )
              .join('')) +
        '</g>',
    )
  }
  function lettering() {
    const out = []
    for (const { p, str, dx, dy, c, tag, mult, math, fixed, index } of labels) {
      const font = fs * mult,
        pX = font * (tag && !paper ? 0.53 : 0.09)
      let est = 0
      for (const t of str)
        est += /[\u3400-\u9fff]/.test(t)
          ? 1
          : /[.,: ()]/.test(t)
            ? 0.32
            : /[im]/.test(t)
              ? t === 'i'
                ? 0.28
                : 0.92
              : 0.644
      const tw = (est * font) / 2 + pX,
        th = font * (tag ? 0.8 : 0.55)
      const candidates = [
        [dx, dy],
        ...(avoid
          ? [
              [dx * 1.18, dy * 1.18],
              [dx * 0.78, dy * 0.78],
              [dx * 1.2, dy * 1.2 + 10],
              [dx * 1.2, dy * 1.2 - 10],
            ]
          : []),
        [dx * 1.55, dy * 1.55],
        [dx, -dy],
        [-dx, dy],
        [0, -26],
        [0, 26],
        [32, 0],
        [-32, 0],
        [0, -48],
        [0, 48],
      ]
      let best,
        score = Infinity
      for (const [i, [ox, oy]] of candidates.entries()) {
        const x = clamp(p[0] + ox * u, tw + 2, w - tw - 2),
          y = clamp(p[1] + oy * u, th + 2, h - th - 2)
        const box = [x - tw - 2, y - th - 2, x + tw + 2, y + th + 2]
        let cost = i * 4
        if (avoid && strokes.some((l) => touches(l, x - tw + 1, y - th + 1, x + tw - 1, y + th - 1)))
          cost += math ? 24 : 35
        for (const [left, top, right, bottom] of reserved) {
          const a = Math.min(right, box[2]) - Math.max(left, box[0]),
            b = Math.min(bottom, box[3]) - Math.max(top, box[1])
          if (a > 0 && b > 0) cost += 50 + a * b
        }
        if (cost < score) {
          best = [x, y, box]
          score = cost
        }
        if (fixed || cost === 0) break
      }
      const [x, y, box] = best
      reserved.push(box)
      const fg = color(c),
        base = light ? '#fff' : '#081f32'
      if (read >= 0) out.push('<g data-line="' + index + '">')
      if (tag && !paper)
        out.push(
          '<rect x="' +
            (x - tw) +
            '" y="' +
            (y - th) +
            '" width="' +
            2 * tw +
            '" height="' +
            2 * th +
            '" rx="' +
            font * 0.42 +
            '" fill="' +
            base +
            '" fill-opacity=".94" stroke="' +
            fg +
            '" stroke-opacity="' +
            (print ? '.16' : hot(c) ? '.95' : '.4') +
            '"' +
            pass(c) +
            '/>',
        )
      out.push(
        '<text x="' +
          x +
          '" y="' +
          (y + font * 0.34) +
          '" font-size="' +
          font +
          '" fill="' +
          fg +
          '" ' +
          (math ? 'font-family="Georgia, Times New Roman, serif" font-style="italic"' : '') +
          ' stroke="' +
          base +
          '" stroke-width="' +
          (tag && !paper ? 0 : 3.4) +
          '" paint-order="stroke"' +
          pass(c) +
          '>' +
          safe(str) +
          '</text>',
      )
      if (read >= 0) out.push('</g>')
    }
    return out.join('')
  }
  function svg() {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
      w +
      ' ' +
      h +
      '" text-anchor="middle" ' +
      (paper
        ? 'font-family="Times New Roman, Times, serif" font-weight="400"'
        : 'font-family="-apple-system, BlinkMacSystemFont, PingFang HK, Arial, sans-serif" font-weight="650"') +
      ' aria-hidden="true">' +
      main.join('') +
      lettering() +
      '</svg>'
    )
  }
  return {
    u,
    fs,
    paper,
    light,
    small,
    palette,
    blue,
    gold,
    pink,
    green,
    white,
    soft,
    grid,
    paint,
    layer,
    visible,
    def,
    poly,
    face,
    dot,
    ring,
    line,
    arc,
    arrow,
    square,
    tick,
    point,
    dim,
    label,
    handle,
    svg,
    hot,
    reserve,
    trace,
  }
}
