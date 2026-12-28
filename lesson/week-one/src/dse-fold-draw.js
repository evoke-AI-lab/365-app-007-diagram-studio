// Orthographic views of the very same pieces. SVG hit paths on both
// drawings have the same identifiers, including separated copies of a cut.
import { foldCamera, within, between, questionPoint } from './dse-fold-geometry.js'
import { safe } from './dse-ink.js'

const colours = ['#419ed6', '#f4a452', '#34b5a1', '#9b89e3', '#df82a5', '#a4be55']
const compact = (n) => Math.round(n * 100) / 100
const xy = (p) => compact(p[0]) + ',' + compact(p[1])
const outline = (pts) => pts.map(xy).join(' ')
const seg = (pts, attr) => '<polyline points="' + outline(pts) + '" fill="none" ' + attr + '/>'
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
const drop = (o, dx, dy) => [o[0] + dx, o[1] + dy]
const dim = (c, m) =>
  '#' +
  [1, 3, 5]
    .map((at) =>
      Math.min(255, Math.round(parseInt(c.slice(at, at + 2), 16) * m))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')
const dot = (p, r, attr) =>
  '<circle cx="' + compact(p[0]) + '" cy="' + compact(p[1]) + '" r="' + r + '" ' + attr + '/>'
const text = (p, label, size, attr) =>
  '<text x="' +
  compact(p[0]) +
  '" y="' +
  compact(p[1] + size * 0.335) +
  '" font-size="' +
  size +
  '" ' +
  attr +
  '>' +
  safe(label) +
  '</text>'
const key = (id) => 'data-piece="' + safe(id) + '"'
const average = (pts) => pts.reduce((n, p) => n + p[2], 0) / pts.length

// Test depth in the actual projected triangle, rather than relying on a
// fixed list of hidden edges when a hinge or the camera is moving.
function triangles(tiles) {
  const out = []
  for (const tile of tiles) {
    if (tile.face.alpha < 0.5) continue
    const a = tile.poly[0]
    for (let i = 2; i < tile.poly.length; i++) {
      const b = tile.poly[i - 1],
        c = tile.poly[i]
      const bx = b[0] - a[0],
        by = b[1] - a[1],
        cx = c[0] - a[0],
        cy = c[1] - a[1]
      const det = bx * cy - by * cx
      if (Math.abs(det) < 0.01) continue
      out.push({
        a,
        bx: bx / det,
        by: by / det,
        cx: cx / det,
        cy: cy / det,
        bz: b[2] - a[2],
        cz: c[2] - a[2],
        left: Math.min(a[0], b[0], c[0]),
        right: Math.max(a[0], b[0], c[0]),
        top: Math.min(a[1], b[1], c[1]),
        bottom: Math.max(a[1], b[1], c[1]),
        id: tile.face.id,
      })
    }
  }
  return ([x, y, z], ignore) => {
    for (const t of out) {
      if (t.id === ignore || x < t.left || x > t.right || y < t.top || y > t.bottom) continue
      const dx = x - t.a[0],
        dy = y - t.a[1],
        u = dx * t.cy - dy * t.cx,
        v = dy * t.bx - dx * t.by
      if (u < -0.00001 || v < -0.00001 || u + v > 1.00001) continue
      if (t.a[2] + u * t.bz + v * t.cz < z - 0.35) return true
    }
    return false
  }
}

function projection(s, width, height, view, orbit, reference) {
  const map = reference ? (p) => p : foldCamera(s, view, orbit)
  const vertices = s.faces.flatMap((f) => f.points).map(map)
  for (const p of s.info.bounds || []) vertices.push(map(p))
  const xs = vertices.map((p) => p[0]),
    ys = vertices.map((p) => p[1])
  const x0 = Math.min(...xs),
    x1 = Math.max(...xs),
    y0 = Math.min(...ys),
    y1 = Math.max(...ys)
  const route = !!s.info.route
  const mx = route
      ? Math.min(width * (width < 240 ? 0.13 : 0.196), 74)
      : Math.min(width * 0.15, width < 285 ? 31 : 49),
    my = Math.min(height * 0.2, height < 220 ? 25 : 38)
  const k = Math.min((width - 2 * mx) / Math.max(1e-8, x1 - x0), (height - 2 * my) / Math.max(1e-8, y1 - y0))
  return (p) => {
    const [x, y, z] = map(p)
    return [width / 2 + (x - (x1 + x0) / 2) * k, height / 2 - (y - (y1 + y0) / 2) * k, z * k]
  }
}

const gradient = (id, c) =>
  '<linearGradient id="' +
  id +
  '" x1="0" y1="0" x2=".64" y2="1"><stop stop-color="' +
  dim(c, 1.17) +
  '"/><stop offset="1" stop-color="' +
  dim(c, 0.83) +
  '"/></linearGradient>'
const badge = (p, n, r, light, chosen) => {
  const rim = chosen ? '#ffda69' : light ? '#143a4a' : '#e1f6ff'
  return (
    dot(p, r, 'fill="#09263c" stroke="' + rim + '" stroke-width="' + (chosen ? 2.4 : 1.25) + '"') +
    text(p, n, Math.round(1.17 * r), 'font-weight="790" fill="' + (chosen ? '#ffe09e' : '#fff') + '"')
  )
}
function annotations(s, project, hidden, options, primary) {
  const { w, h, reference: light, selected } = options
  const narrow = w < 295 || h < 210
  const colour = light ? '#0c2c40' : '#f1faff',
    halo = light ? '#f2fbfc' : '#09233a'
  let badges = '',
    points = '',
    notes = '',
    leaders = ''
  const reserved = [],
    size = narrow ? 13 : Math.min(19, Math.max(15, Math.round(w / 28)))
  const free = (x, y, a, b) =>
    x - a >= 2 &&
    x + a <= w - 2 &&
    y - b >= 2 &&
    y + b <= h - 2 &&
    !reserved.some((r) => Math.abs(x - r[0]) < a + r[2] && Math.abs(y - r[1]) < b + r[3])
  const put = (p, a, b) => reserved.push([p[0], p[1], a, b])
  const labels = s.labels.map((l) => ({ ...l, point: project(l.p) })).sort((a, b) => b.rank - a.rank)
  for (const l of labels) {
    l.hot =
      !!selected &&
      s.edges.some((e) => e.id === selected && e.points.some((x) => distance(project(x), l.point) < 1))
    l.hide = !l.hot && hidden(l.point)
    if (!l.hide) put(l.point, 3, 3)
  }
  const place = (p, a, b, moves) => {
    for (const [dx, dy] of moves) {
      const q = drop(p, dx, dy)
      if (free(...q, a, b)) {
        put(q, a, b)
        return q
      }
    }
  }
  if (s.info.sector) {
    const sector = s.info.sector
    const centre = project(sector.centre)
    const arc = sector.angle.map(project)
    const ink = light ? '#133953' : '#fff1b2'
    const fs = narrow ? 13 : Math.min(size + 2, 20)
    const withinBox = (p, x, y) => p[0] - x > 0 && p[0] + x < w && p[1] - y > 0 && p[1] + y < h
    if (withinBox(centre, fs / 2, fs / 2) && !hidden(centre)) {
      put(centre, fs * 0.53, fs * 0.54)
      notes +=
        '<g pointer-events="none" opacity="' +
        compact(sector.alpha) +
        '">' +
        seg(arc, 'stroke="' + ink + '" stroke-width="1.8"') +
        text(
          centre,
          'α',
          fs,
          'fill="' +
            ink +
            '" font-family="Georgia,serif" font-style="italic" font-weight="bold" stroke="' +
            halo +
            '" stroke-width="2.2" paint-order="stroke"',
        ) +
        '</g>'
    }
    const midpoint = project(sector.mid)
    const loc = drop(midpoint, 0, narrow ? 13 : 18)
    if (!sector.base && free(...loc, 32, 8) && !hidden(midpoint)) {
      put(loc, 32, 8)
      notes +=
        '<g ' +
        key('rim') +
        ' opacity="' +
        compact(sector.alpha) +
        '">' +
        text(loc, '2π × OB', narrow ? 12 : 14, 'fill="' + colour + '" font-weight="700"') +
        '</g>'
    }
  }
  if (s.info.route) {
    const { A, P, G } = s.info.route
    for (const [a, b] of [
      [A, P],
      [P, G],
    ])
      for (let i = 1; i < 9; i++) put(project(between(a, b, i / 9)), 2.5, 2.5)
  }
  for (const f of s.faces) {
    const p = project(f.anchor),
      active = f.id === selected || (!selected && primary.includes(f.id))
    if ((f.alpha ?? 1) < 0.55 || (!active && hidden(p, f.id))) continue
    const face = f.points.map(project)
    const width = Math.max(...face.map((p) => p[0])) - Math.min(...face.map((p) => p[0]))
    const height = Math.max(...face.map((p) => p[1])) - Math.min(...face.map((p) => p[1]))
    if (Math.min(width, height) < (active ? 10 : 18)) continue
    const r = w < 200 ? 7 : narrow ? 8.5 : Math.min(14, Math.max(10, Math.round(w * 0.024)))
    const wanted = s.info.route ? [0, (f.number === 1 ? -1 : 1) * Math.min(height * 0.24, 52)] : [0, 0]
    const loc = place(p, r + 1, r + 1, [
      wanted,
      [0, 0],
      [0, -r * 1.5],
      [0, r * 1.5],
      [r * 1.5, 0],
      [-r * 1.5, 0],
      [0, -r * 2.5],
      [0, r * 2.5],
    ])
    if (loc) badges += '<g ' + key(f.id) + '>' + badge(loc, f.number, r, light, active) + '</g>'
  }
  const drawn = []
  for (const l of labels) {
    const { id, point: p } = l
    if (l.hide || drawn.some((a) => a.id === id && distance(a.point, p) < size * 1.5)) continue
    drawn.push(l)
    const moving = s.info.route && id === 'P'
    const faceLabel = !l.hot && l.rank < 2 && narrow
    const dx = p[0] - w / 2,
      dy = p[1] - h / 2
    const d = Math.hypot(dx, dy) || 1,
      r = size * 0.94
    const xpos = dx < 0 ? -r : r,
      ypos = dy < 0 ? -r : r
    const shifts = moving
      ? [
          [-1.3 * r, -0.9 * r],
          [r, -r],
          [-r, r],
          [r, r],
          [1.5 * r, 0],
          [-1.5 * r, 0],
        ]
      : [
          [(dx / d) * r, (dy / d) * r],
          [xpos * 0.88, ypos * 0.8],
          [xpos, 0],
          [0, ypos],
          [-xpos * 0.91, ypos],
          [xpos, -ypos],
          [0, -ypos],
          [-xpos, 0],
        ]
    let at = !faceLabel && place(p, size * 0.48, size * 0.56, shifts)
    if (!at && !faceLabel && (id === 'M' || id === 'O' || l.hot || moving || s.q.code === 'E16')) {
      const tryFurther = []
      for (const radius of [1.5, 2.1, 2.75, 3.3]) {
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI) / 6
          tryFurther.push([xpos * radius * Math.cos(a), ypos * radius * Math.sin(a)])
        }
      }
      at = place(p, size * 0.48, size * 0.56, tryFurther)
      if (at)
        leaders += seg(
          [p, between(p, at, 1 - (size * 0.47) / distance(p, at))],
          'stroke="' + colour + '" stroke-width="1.1" opacity=".88"',
        )
    }
    const name = at
      ? text(
          at,
          id,
          size,
          'font-family="Georgia,Times New Roman,serif" font-weight="700" font-style="italic" fill="' +
            colour +
            '" stroke="' +
            halo +
            '" stroke-width="3.4" paint-order="stroke"',
        )
      : ''
    const point = moving
      ? '<g data-point="P">' +
        dot(p, 15, 'fill="transparent"') +
        dot(p, 9, 'fill="#ffcf67" fill-opacity=".35" stroke="#ffbd33" stroke-width="1.6"') +
        dot(p, 5, 'fill="#ffbe3e" stroke="#082437" stroke-width="1.8"') +
        name +
        '</g>'
      : dot(p, narrow ? 2 : 2.9, 'fill="' + colour + '" stroke="' + halo + '" stroke-width="1"') + name
    points += point
  }
  for (const [id, len] of Object.entries(s.info.dims || {})) {
    const line = s.edges.find((e) => e.id === id)
    if (!line) continue
    const [a, b] = line.points.map(project),
      p = between(a, b)
    if (hidden(p) || distance(a, b) < (narrow ? 32 : 42)) continue
    const label = len + ' cm'
    const fs = narrow ? 11 : 13
    const bw = fs * (0.59 * label.length + 1),
      bh = fs + 7
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      d = Math.hypot(dx, dy)
    const offset = (Math.abs(dx) > Math.abs(dy) ? bh : bw) / 2 + 7
    const nx = (dy / d) * offset,
      ny = (-dx / d) * offset
    const sign = (p[0] - w / 2) * nx + (p[1] - h / 2) * ny > 0 ? 1 : -1
    const loc = place(p, bw / 2 + 1, bh / 2 + 1, [
      [sign * nx, sign * ny],
      [-sign * nx, -sign * ny],
    ])
    if (!loc) continue
    notes +=
      '<g ' +
      key(id) +
      '><rect x="' +
      compact(loc[0] - bw / 2) +
      '" y="' +
      compact(loc[1] - bh / 2) +
      '" width="' +
      bw +
      '" height="' +
      bh +
      '" rx="5" fill="' +
      halo +
      '" stroke="' +
      (light ? '#bed5df' : '#43667b') +
      '"/>' +
      text(loc, label, fs, 'font-weight="700" fill="' + colour + '"') +
      '</g>'
  }
  return badges + '<g class="fxLabels">' + leaders + points + '</g>' + notes
}

export function drawFold(s, options) {
  const { w, h, view, orbit, reference = false, selected = '', primary = [] } = options
  const project = projection(s, w, h, view, orbit, reference)
  const id = 'fx' + (reference ? 'Map' : 'Live')
  const bright = reference ? '#125866' : '#ffe38b'
  const ink = reference ? '#214559' : '#e1f5fd'
  const base = reference ? '#f5fcfd' : '#09253a'
  const active = (part) => (selected ? part === selected : primary.includes(part))
  const flat = reference || s.at === s.count
  const faces = s.faces
    .flatMap((face) =>
      ((!flat && face.strips) || [face.points]).map((corners, i) => {
        const poly = corners.map(project)
        return { face, poly, z: average(poly), i }
      }),
    )
    .sort((a, b) => b.z - a.z)
  const hidden = flat ? () => false : triangles(faces)
  const palette = colours.map((c, i) => gradient(id + i, c)).join('')
  let fills = '',
    edges = '',
    lit = '',
    hit = '',
    special = '',
    guide = ''
  for (const { face: f, poly, i } of faces) {
    const dimmed = selected && !active(f.id) && s.faces.some((t) => t.id === selected)
    const c = colours[f.number - 1]
    const faceFill =
      f.strips && !flat
        ? dim(c, 0.94 + 0.14 * Math.cos((i * 2 * Math.PI) / f.strips.length - 1.15))
        : 'url(#' + id + (f.number - 1) + ')'
    const alpha =
      (f.alpha ?? 1) * (dimmed ? 0.34 : active(f.id) ? 0.995 : reference ? 0.73 : f.strips ? 0.978 : 0.85)
    fills +=
      '<polygon ' +
      key(f.id) +
      ' points="' +
      outline(poly) +
      '" fill="' +
      faceFill +
      '" opacity="' +
      compact(alpha) +
      '" ' +
      (f.strips && !flat ? 'stroke="' + faceFill + '" stroke-width="1"' : '') +
      '/>'
  }
  for (const f of s.faces) {
    if (f.strips && !flat) {
      for (let i = 1; i < 12; i++)
        fills += seg(
          f.across(i / 12).map(project),
          'stroke="#e0f7ff" opacity="' +
            compact(0.23 * within(s.count - s.at)) +
            '" stroke-width="1" pointer-events="none"',
        )
    }
    if (active(f.id))
      lit += seg(
        [...f.points, f.points[0]].map(project),
        'stroke="' + bright + '" stroke-width="3.3" opacity=".94" pointer-events="none"',
      )
  }
  for (const g of s.guides)
    guide += seg(
      g.points.map(project),
      'stroke="' +
        (g.inner ? '#efb2ff' : '#acd6ed') +
        '" opacity="' +
        compact(g.alpha * (g.inner ? 0.92 : 0.55)) +
        '" stroke-width="' +
        (g.inner ? 2.6 : 1.6) +
        '" stroke-dasharray="5 5" pointer-events="none"',
    )
  for (const e of s.edges) {
    const pts = e.points.map(project)
    const hot = active(e.id)
    const alpha = e.alpha ?? 1
    const cut = e.cut
    const dashed = e.hinge || e.guide
    const edgeColor = cut
      ? reference
        ? '#ae3d25'
        : '#ffd07e'
      : dashed
        ? reference
          ? '#174659'
          : '#e9f5fa'
        : ink
    if (e.thread) {
      if (selected === e.id) special += seg(pts, 'stroke="' + bright + '" stroke-width="11"')
      special +=
        seg(pts, 'stroke="' + (reference ? '#fdfaff' : '#142743') + '" stroke-width="8"') +
        seg(pts, 'stroke="' + (reference ? '#722b96' : '#f4bbff') + '" stroke-width="4.4"')
    } else {
      let run = [],
        previous
      const finish = () => {
        if (run.length < 2) return
        const dash = previous ? '3 5' : dashed ? '6 4' : ''
        const a = alpha * (previous ? 0.38 : 1)
        edges += seg(
          run,
          'stroke="' +
            (previous ? ink : edgeColor) +
            '" stroke-width="' +
            (previous ? 1.35 : cut ? 3.3 : dashed ? 2.2 : 1.95) +
            '" opacity="' +
            compact(a) +
            '" stroke-dasharray="' +
            (dash || 'none') +
            '"',
        )
      }
      for (let j = 1; j < pts.length; j++) {
        const concealed = hidden(between(pts[j - 1], pts[j]))
        if (concealed !== previous) {
          finish()
          run = [pts[j - 1]]
          previous = concealed
        }
        run.push(pts[j])
      }
      finish()
    }
    if (hot) {
      lit +=
        seg(pts, 'stroke="' + base + '" stroke-width="8" opacity=".68"') +
        seg(pts, 'stroke="' + bright + '" stroke-width="4.6" ' + (e.hinge ? 'stroke-dasharray="8 4"' : ''))
    }
    if (alpha > 0.3)
      hit += seg(
        pts,
        key(e.id) +
          ' stroke="transparent" stroke-width="' +
          (w < 330 ? 10 : 14) +
          '" pointer-events="stroke"',
      )
  }
  const labels = annotations(s, project, hidden, options, primary)
  const body = fills + '<g pointer-events="none">' + guide + edges + lit + special + '</g>' + hit + labels
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 ' +
    w +
    ' ' +
    h +
    '" stroke-linejoin="round" stroke-linecap="round" text-anchor="middle"><defs>' +
    palette +
    '</defs>' +
    body +
    '</svg>'
  const route = s.info.route
  return { svg, bf: route ? [project(route.B), project(route.F)] : null, w, h }
}

// The printed question stays monochrome. Only this on-screen overlay
// responds to touches. Its projected points come from the closed pose,
// including the original copies of every cut edge.
export function paperMatch(s, flat, printed, w, h, selected) {
  const project = (p) => printed.projectPoint(questionPoint(s, p))
  const depth = foldCamera(s, { yaw: -27, pitch: 23 })
  const faces = new Set(flat.faces.map((f) => f.id))
  const lines = new Set(flat.edges.map((e) => e.id))
  const pieces = s.faces
    .filter((f) => faces.has(f.id))
    .flatMap((f) =>
      (f.strips || [f.points]).map((poly) => ({
        face: f,
        points: poly.map(project),
        z: average(poly.map(depth)),
      })),
    )
    .sort((a, b) => b.z - a.z)
  let targets = '',
    mark = '',
    point = ''
  for (const { face, points } of pieces) {
    const chosen = face.id === selected
    const colour = chosen ? colours[face.number - 1] : 'transparent'
    targets +=
      '<polygon ' +
      key(face.id) +
      ' points="' +
      outline(points) +
      '" fill="' +
      colour +
      '" fill-opacity=".32" pointer-events="fill"/>'
  }
  for (const f of s.faces) {
    if (f.id === selected && faces.has(f.id))
      mark += seg([...f.points, f.points[0]].map(project), 'stroke="#00665e" stroke-width="3.3" opacity=".9"')
  }
  for (const e of s.edges) {
    if (!lines.has(e.id)) continue
    const pts = e.points.map(project)
    if (e.id === selected)
      mark +=
        seg(pts, 'stroke="#fff" stroke-width="7" opacity=".78"') +
        seg(pts, 'stroke="#006d68" stroke-width="4.6"')
    targets += seg(pts, key(e.id) + ' stroke="transparent" stroke-width="12" pointer-events="stroke"')
  }
  const route = s.info.route
  if (route) {
    const p = project(route.P)
    point =
      '<g data-point="P">' +
      dot(p, 15, 'fill="transparent"') +
      dot(p, 3.6, 'fill="#222" stroke="white" stroke-width="1.2"') +
      '</g>'
  }
  const overlay =
    '<g class="fxOnPaper">' + targets + '<g pointer-events="none">' + mark + '</g>' + point + '</g>'
  return {
    svg: printed.svg.replace('</svg>', overlay + '</svg>'),
    w,
    h,
    bf: route ? [project(route.B), project(route.F)] : null,
    ideal: route?.ideal,
  }
}
