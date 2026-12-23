import { pngFile } from './dom.js'
export function prep(c, w, h) {
  const d = Math.min(2.4, Math.max(1.5, devicePixelRatio || 1), 3500 / w, 2300 / h)
  const x = Math.max(1, Math.round(w * d)),
    y = Math.max(1, Math.round(h * d))
  if (c.width !== x || c.height !== y) {
    c.width = x
    c.height = y
  }
  const g = c.getContext('2d')
  g.setTransform(x / w, 0, 0, y / h, 0, 0)
  g.clearRect(0, 0, w, h)
  return g
}
export function lines(g, pts, color, width = 2, outline = '') {
  g.save()
  g.beginPath()
  g.lineJoin = 'round'
  g.lineCap = 'round'
  g.moveTo(...pts[0].slice(0, 2))
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1])
  if (outline) {
    g.strokeStyle = outline
    g.lineWidth = width + 2.2
    g.stroke()
  }
  g.strokeStyle = color
  g.lineWidth = width
  g.stroke()
  g.restore()
}
export function pill(c, x, y, text, bg = '#113445df', size = 14, fg = 'white') {
  c.save()
  c.font = '650 ' + size + 'px -apple-system, "PingFang HK",sans-serif'
  const w = c.measureText(text).width + size * 1.6,
    h = size * 2
  c.fillStyle = bg
  c.beginPath()
  c.roundRect(x - w / 2, y - h / 2, w, h, Math.min(h / 2, 9))
  c.fill()
  c.fillStyle = fg
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillText(text, x, y + 0.5)
  c.restore()
}
export function drawPin(c, pos, w, h, label, color, little = false) {
  const [x, y] = pos,
    small = w < 510
  const circ = (x, y, r, c1, c2, line) => {
    c.beginPath()
    c.arc(x, y, r, 0, Math.PI * 2)
    c.fillStyle = c1
    c.fill()
    if (line) {
      c.strokeStyle = c2
      c.lineWidth = line
      c.stroke()
    }
  }
  c.save()
  const r = small ? 12.5 : 16.7
  if (little) {
    circ(x, y, 10, color + '60', 'white', 1)
    circ(x, y, 5, color, '#fff', 2)
    c.restore()
    return
  }
  const ly = y - (y < r * 3 ? -1 : 1) * (small ? 26 : 39)
  c.shadowColor = '#16262eb3'
  c.shadowBlur = 7
  c.shadowOffsetY = 2
  circ(x, y, small ? 4 : 6, color, 'white', 2)
  lines(
    c,
    [
      [x, y],
      [x, ly],
    ],
    'white',
    small ? 1.7 : 2.4,
    '#10273877',
  )
  circ(x, ly, r, color, '#fff', small ? 2 : 2.6)
  c.shadowColor = 'transparent'
  c.fillStyle = 'white'
  c.font = '740 ' + (small ? 14 : 18) + 'px -apple-system,sans-serif'
  c.textBaseline = 'middle'
  c.textAlign = 'center'
  c.fillText(label, x, ly + 0.5)
  c.restore()
}

// Render an actual lab view to an unbranded slide, keeping the attribution next to the result.
export function slide(canvases, { title, tag, caption, note = '', credit = '', background = '#123342' } = {}) {
  const source = canvases[0]
  const W = 1920,
    r = (source.clientHeight || source.height) / (source.clientWidth || source.width),
    H = Math.round(W * r)
  const c = document.createElement('canvas')
  c.width = W
  c.height = H + 286
  const g = c.getContext('2d')
  g.fillStyle = '#f5f7f6'
  g.fillRect(0, 0, W, c.height)
  g.fillStyle = background
  g.fillRect(0, 120, W, H)
  for (const o of canvases) g.drawImage(o, 0, 120, W, H)
  const t = (str, size, x, y, bold, color, width = 1780) => {
    g.font = (bold ? 720 : 520) + ' ' + size + 'px -apple-system, "PingFang HK", sans-serif'
    g.fillStyle = color
    g.fillText(str, x, y, width)
  }
  t(title, 49, 62, 78, true, '#0b2735', 1170)
  g.textAlign = 'right'
  t(tag, 32, W - 62, 75, true, '#096257', 600)
  g.textAlign = 'left'
  t(caption, 36, 62, H + 186, true, '#112c39')
  t([note, credit].filter(Boolean).join('　·　'), 26, 62, H + 239, false, '#46606d')
  return pngFile(c)
}
