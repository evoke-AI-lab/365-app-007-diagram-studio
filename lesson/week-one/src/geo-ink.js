import { clamp } from './dom.js'
import { prep } from './graphics.js'
export const ice = '#75e9ec',
  orange = '#ffc171',
  sky = '#99bbff',
  mint = '#83fcd0',
  paper = '#f3faff',
  pi = Math.PI
export const plus = ([x, y], [u, v], f = 1) => [x + u * f, y + v * f],
  mid = ([x, y], [x1, y1]) => [(x + x1) * 0.5, (y + y1) * 0.5]
export const length = ([x, y], [u, v]) => Math.hypot(x - u, y - v)
export function inkScene(el) {
  const w = el.clientWidth,
    h = el.clientHeight,
    small = w < 540,
    scale = clamp(Math.min(w / 760, h / 510), 0.75, 1.4)
  const g = prep(el, w, h),
    fs = small ? 13 : Math.round(17 * scale)
  const dot = (p, c = paper, r = 4, edge = '#142f46', wt = 1.7) => {
    g.save()
    g.beginPath()
    g.arc(...p, r, 0, Math.PI * 2)
    g.fillStyle = c
    g.fill()
    if (wt) {
      g.strokeStyle = edge
      g.lineWidth = wt
      g.stroke()
    }
    g.restore()
  }
  function path(list, c = ice, wt = 2, dash = [], glow = 0, fill = '') {
    g.save()
    g.beginPath()
    g.moveTo(...list[0])
    for (const p of list.slice(1)) g.lineTo(...p)
    g.strokeStyle = c
    g.lineWidth = wt
    g.setLineDash(dash)
    g.lineCap = 'round'
    g.lineJoin = 'round'
    if (fill) {
      g.fillStyle = fill
      g.fill()
    }
    if (glow) {
      g.shadowColor = c
      g.shadowBlur = glow
    }
    if (wt) g.stroke()
    g.restore()
  }
  const line = (a, b, ...attrs) => path([a, b], ...attrs)
  function arrow(a, b, c, wt = 4, s = 14) {
    const q = length(a, b)
    if (q < 0.01) return
    const d = [(b[0] - a[0]) / q, (b[1] - a[1]) / q],
      v = [-d[1], d[0]]
    s = Math.min(s, q * 0.48)
    const tail = plus(b, d, -s)
    line(a, plus(b, d, -s * 0.76), c, wt, [], 10)
    path([b, plus(tail, v, s * 0.43), plus(tail, d, s * 0.14), plus(tail, v, -s * 0.43), b], c, 1, [], 0, c)
  }
  function text(p, label, c = paper, sz = fs, cls = 'mark') {
    g.save()
    const lit = cls === 'math'
    g.font = lit
      ? 'italic 650 ' + sz + 'px Georgia,serif'
      : (cls === 'thin' ? 530 : 680) + ' ' + sz + 'px -apple-system,"PingFang HK",sans-serif'
    const pad = cls === 'tag' ? sz * 0.64 : 1,
      t = g.measureText(label).width + 2 * pad,
      thr = sz * 1.82
    const x = clamp(p[0], t / 2 + 3, w - t / 2 - 3),
      y = clamp(p[1], sz + 2, h - sz - 2)
    if (cls === 'tag') {
      g.beginPath()
      g.roundRect(x - t / 2, y - thr / 2, t, thr, sz * 0.55)
      g.fillStyle = '#021726d0'
      g.fill()
      g.strokeStyle = '#f1fcff35'
      g.lineWidth = 1
      g.stroke()
    }
    g.fillStyle = c
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    if (cls !== 'tag' && cls !== 'thin') {
      g.strokeStyle = '#081d2bce'
      g.lineWidth = 3.8
      g.lineJoin = 'round'
      g.strokeText(label, x, y)
    }
    g.fillText(label, x, y)
    g.restore()
  }
  function spot(a, c = orange) {
    dot(a, c + '40', small ? 14 : 16, c + 'bd', 1)
    dot(a, '#092237', small ? 8 : 9, '#feffff', 2.3)
    dot(a, c, 4, c, 0)
  }
  const polar = ([x, y], angle, r) => [x + r * Math.cos(angle), y - r * Math.sin(angle)]
  function arc(p, r, a, b, c, wt = 2) {
    path(
      Array.from({ length: 47 }, (_, i) => polar(p, a + ((b - a) * i) / 46, r)),
      c,
      wt,
    )
  }
  function wash(p, r, c, alpha = 0.26) {
    const z = g.createRadialGradient(...p, 1, ...p, Math.max(1, r))
    z.addColorStop(0, c)
    z.addColorStop(1, c + '00')
    g.save()
    g.globalAlpha = alpha
    g.fillStyle = z
    g.fillRect(0, 0, w, h)
    g.restore()
  }
  return { g, w, h, fs, small, scale, line, path, arrow, dot, spot, text, polar, arc, wash }
}
