// Student strokes stay in this tab and never enter the question, link or worksheet.
// Use vector samples so resizing a view cannot change an angle or stretch a circle.
import { $, icon, esc } from './dom.js'
const control = (item, name, art, pressed = '') =>
  '<button type="button" data-pencil="' +
  item +
  '" title="' +
  esc(name) +
  '" aria-label="' +
  esc(name) +
  '" ' +
  pressed +
  '>' +
  icon(art, 16) +
  '</button>'
export function padTools(t) {
  return (
    '<div class="exSketchTools" role="group" aria-label="' +
    esc(t.sketch) +
    '">' +
    control('line', t.straight, 'Minus', 'aria-pressed="false"') +
    control('undo', t.undoInk, 'Undo2') +
    control('redo', t.redoInk, 'Redo2') +
    control('clear', t.clearInk, 'Eraser') +
    '</div>'
  )
}
export function sketchbook(root, pause) {
  const individual = new Map(),
    classroom = new Map()
  let local = individual,
    canvas,
    identity,
    note,
    draft,
    transform,
    line = false,
    size = '',
    strings
  const action = (key) => $('[data-pencil="' + key + '"]', root)
  const point = (e) => {
    const rect = canvas.getBoundingClientRect()
    return [
      (e.clientX - rect.left - rect.width / 2) / transform.k,
      (e.clientY - rect.top - rect.height / 2) / transform.k,
    ]
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight,
      ratio = Math.max(1, Math.min(3, devicePixelRatio || 1))
    if (!w || !h) return
    note.w ||= w
    note.h ||= h
    canvas.width = Math.round(w * ratio)
    canvas.height = Math.round(h * ratio)
    transform = { w, h, ratio, k: Math.min(w / note.w, h / note.h) }
  }
  function draw() {
    if (!note || !transform) return
    const ctx = canvas.getContext('2d')
    const { w, h, ratio, k } = transform
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.setTransform(ratio * k, 0, 0, ratio * k, (ratio * w) / 2, (ratio * h) / 2)
    ctx.strokeStyle = '#18529a'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = 2.25 / k
    const visible = note.strokes.slice(0, note.n)
    const start = visible.lastIndexOf(null) + 1
    if (draft) visible.push(draft.pts)
    for (let i = start; i < visible.length; i++) {
      const pts = visible[i]
      ctx.beginPath()
      ctx.moveTo(...pts[0])
      if (pts.length === 1) ctx.lineTo(pts[0][0] + 0.01, pts[0][1] + 0.01)
      else for (let j = 1; j < pts.length; j++) ctx.lineTo(...pts[j])
      ctx.stroke()
    }
    canvas.dataset.strokes = visible.length - start
    canvas.setAttribute('aria-label', strings.sketch + ' · ' + (line ? strings.straight : strings.freehand))
    action('undo').disabled = note.n === 0
    action('redo').disabled = note.n === note.strokes.length
    action('clear').disabled = visible.length === start
    action('line').setAttribute('aria-pressed', String(line))
  }
  function record(pts) {
    note.strokes.splice(note.n)
    note.strokes.push(pts)
    note.n++
    for (const [x, y] of pts || []) {
      note.w = Math.max(note.w, 2 * Math.abs(x))
      note.h = Math.max(note.h, 2 * Math.abs(y))
    }
    draw()
  }
  function tool(code) {
    if (!note) return
    pause()
    draft = null
    if (code === 'undo' && note.n) note.n--
    if (code === 'redo' && note.n < note.strokes.length) note.n++
    if (code === 'clear') return record(null)
    if (code === 'line') line = !line
    draw()
  }
  function disconnect() {
    draft = null
    note = null
    identity = size = ''
    transform = null
  }
  function bind(watch, t, project) {
    disconnect()
    local = project ? classroom : individual
    strings = t
    canvas = $('.exSketch', root)
    watch.observe(canvas)
    for (const name of ['line', 'undo', 'redo', 'clear']) action(name).onclick = () => tool(name)
    canvas.onpointerdown = (e) => {
      if (!note || !transform || !e.isPrimary || e.button !== 0) return
      e.preventDefault()
      pause()
      canvas.focus({ preventScroll: true })
      canvas.setPointerCapture(e.pointerId)
      draft = { id: e.pointerId, pts: [point(e)] }
      draw()
    }
    canvas.onpointermove = (e) => {
      if (!draft || draft.id !== e.pointerId) return
      if (line) draft.pts[1] = point(e)
      else {
        const coalesced = e.getCoalescedEvents?.()
        for (const sample of coalesced?.length ? coalesced : [e]) draft.pts.push(point(sample))
      }
      draw()
    }
    canvas.onpointerup = (e) => {
      if (!draft || draft.id !== e.pointerId) return
      const pts = draft.pts
      if (line) pts[1] = point(e)
      else pts.push(point(e))
      draft = null
      record(pts)
    }
    canvas.onlostpointercapture = canvas.onpointercancel = () => {
      if (draft) {
        draft = null
        draw()
      }
    }
    canvas.onkeydown = (e) => {
      if (e.key === 'Escape') {
        draft = null
        draw()
        return
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault()
        tool(e.shiftKey ? 'redo' : 'undo')
      }
    }
  }
  function show(q) {
    const key = q.id + '@' + q.start
    const view = canvas.clientWidth + 'x' + canvas.clientHeight + '@' + devicePixelRatio
    if (key === identity && view === size) return
    if (!local.has(key)) local.set(key, { n: 0, strokes: [] })
    note = local.get(key)
    identity = key
    size = view
    draft = null
    resize()
    draw()
  }
  return { bind, show, disconnect, resetClass: () => classroom.clear() }
}
