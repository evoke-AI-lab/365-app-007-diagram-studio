import { $, $$, btn, icon, esc, reduced } from './dom.js'

export const sequence = (q) => [...q.lines, ...q.tasks]
const caption = (text) =>
  esc(text)
    .replace(/\[([^\]]+)\]/g, '<strong>$1</strong>')
    .replace(/(\d+(?:\.\d+)?) (cm|km|m)\b/g, '<span style="white-space:nowrap">$1 $2</span>')
const tint = (i) => (i < 3 ? i : 'goal')
const label = (t, i) => t.line.replace('{n}', i + 1)
const n = (i, q) => (i < 3 || q.choices ? i + 1 : '(' + 'ab'[i - 3] + ')')

// Each button is one complete sentence, including its clickable mathematical
// phrase. A compact navigator on phones keeps that sentence beside the model.
export function readingText(q, t) {
  const lines = sequence(q)
  const list = lines
    .map(
      (line, i) =>
        '<button class="exLine" type="button" data-w="exLine" data-v="' +
        i +
        '" data-cue="' +
        tint(i) +
        '">' +
        '<span class="exCount">' +
        n(i, q) +
        '</span><span>' +
        caption(line) +
        '</span>' +
        '</button>',
    )
    .join('')
  const jump = lines
    .map(
      (line, i) =>
        '<button type="button" data-w="exJump" data-cue="' +
        tint(i) +
        '" data-v="' +
        i +
        '" aria-label="' +
        esc(label(t, i) + ' · ' + line.replace(/[\[\]]/g, '')) +
        '">' +
        n(i, q) +
        '</button>',
    )
    .join('')
  return (
    '<div class="exReadHead"><b>' +
    icon('BookOpen', 18) +
    t.build +
    '</b>' +
    btn('exWhole', t.whole, 'ChevronRight', 'ghost') +
    '</div>' +
    '<div class="exJump">' +
    jump +
    '</div><div class="exLines">' +
    list +
    '</div>' +
    (q.round ? '<p class="exPrecision">' + t.precision + '</p>' : '')
  )
}
export function readingActions(t) {
  return (
    '<div class="exReadButtons">' +
    btn('exRewind', t.replay, 'Rewind', 'only ghost') +
    btn('exPlay', t.play, 'Play', 'only pale') +
    btn('exEarlier', t.prevLine, 'ChevronLeft', 'only ghost') +
    btn('exLater', t.nextLine, 'ArrowRight', 'fill') +
    '</div>'
  )
}
function update(btn, text, symbol) {
  if (btn.dataset.text === text) return
  btn.dataset.text = text
  btn.title = text
  btn.setAttribute('aria-label', text)
  btn.innerHTML = icon(symbol, 19) + '<span>' + esc(text) + '</span>'
}
export function readingState(root, q, t, read, playing) {
  const last = read === sequence(q).length - 1
  for (const line of $$('.exLine, .exJump button', root)) {
    const i = Number(line.dataset.v)
    line.setAttribute('aria-current', i === read ? 'step' : 'false')
    line.dataset.done = String(i < read)
    line.dataset.changed = String(q.live && q.link === i)
  }
  const control = (id) => $('[data-w="' + id + '"]', root)
  control('exEarlier').disabled = !read
  update(control('exLater'), last ? t.begin : t.nextLine, last ? 'Check' : 'ArrowRight')
  const play = control('exPlay')
  update(play, playing ? t.pause : t.play, playing ? 'Pause' : 'Play')
  play.setAttribute('aria-pressed', String(playing))
}
export function animateDrawing(host, read) {
  if (reduced() || read < 0) return
  // Animate only the newly added geometry, once. Never delay a drag, zoom,
  // language switch or resize, and leave authored dashed strokes intact.
  for (const node of $$('[data-line="' + read + '"]', host)) {
    if (!node.animate || node.getAttribute('stroke') === 'transparent' || node.matches('defs')) continue
    const trace = node.matches('g[data-trace]') ? node.querySelectorAll('polyline') : [node]
    for (const el of trace) {
      if (el.matches('polyline,circle[fill="none"]') && !el.hasAttribute('stroke-dasharray')) {
        const length = el.getTotalLength()
        if (length > 4) {
          el.animate(
            [
              { strokeDasharray: String(length + 2), strokeDashoffset: length + 2 },
              { strokeDasharray: String(length + 2), strokeDashoffset: 0 },
            ],
            { duration: 460, easing: 'ease-out' },
          )
          continue
        }
      }
      const label = el.matches('g:not([data-knob])')
      el.animate([{ opacity: 0 }, { opacity: Number(el.getAttribute('opacity') ?? 1) }], {
        duration: label ? 230 : 340,
        delay: label ? 160 : 0,
        fill: 'backwards',
        easing: 'ease-out',
      })
    }
  }
}
