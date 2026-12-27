// Three views of the same question and one student sketchpad.
// Only the model has a movable camera.
import { $, $$, icon, esc, btn } from './dom.js'
import { spatial } from './dse-space.js'
import { flatTitle } from './dse-flat.js'
import { padTools, sketchbook } from './dse-sketch.js'
import { illustrate } from './dse-scenes.js'
import { animateDrawing } from './dse-read.js'
import { unfoldButton } from './dse-fold.js'

const names = (q, t) => ({
  model: spatial(q.code) ? '3D' : t.model,
  paper: t.paperView,
  ...(spatial(q.code) ? { flat: t[q.flat] || t.sectionView } : {}),
  sketch: t.sketch,
})
const action = (what, key, glyph, label) =>
  '<button type="button" data-w="' +
  what +
  '" data-v="' +
  key +
  '" aria-label="' +
  esc(label) +
  '" title="' +
  esc(label) +
  '">' +
  icon(glyph, 16) +
  '</button>'
const exclusive = (name, t) => action('exSolo', name, 'Maximize2', t.onlyView)
function bar(name, t, caption, actions = '') {
  return (
    '<div class="exPaneHead"><span class="exPaneName">' +
    caption +
    '</span>' +
    actions +
    exclusive(name, t) +
    action('exHide', name, 'X', t.hideView) +
    '</div>'
  )
}
function modelTop(q, t) {
  if (q.code === 'E01') {
    const set = [
      ['solid', t.solid],
      ['front', t.cut],
      ['disk', t.topCircle],
    ]
    const actions =
      '<div class="exViews">' +
      set.map(([mode, label]) => btn('exView', label, '', 'ghost', mode)).join('') +
      '</div>'
    return bar('model', t, '', actions)
  }
  if (q.kind === 'space')
    return bar(
      'model',
      t,
      icon('Move3D', 17) + esc(t.rot),
      unfoldButton(q) + action('exHome', 'model', 'RotateCcw', t.resetView),
    )
  return bar('model', t, icon('Move', 16) + esc(t[q.kind]))
}
function pane(q, t, key) {
  if (key === 'model')
    return (
      '<div class="exPane" data-pane="model" id="exView-model">' +
      modelTop(q, t) +
      '<div class="exPicture" role="img" tabindex="0"><div class="exSvg"></div></div></div>'
    )
  if (key === 'sketch')
    return (
      '<div class="exPane" id="exView-sketch" data-pane="sketch">' +
      bar(key, t, '<span>' + esc(t.sketch) + '</span>', padTools(t)) +
      '<canvas class="exSketch" tabindex="0" aria-label="' +
      esc(t.sketch) +
      '"></canvas></div>'
    )
  const title = key === 'paper' ? t.paperView : t.sectionView
  return (
    '<div class="exPane" id="exView-' +
    key +
    '" data-pane="' +
    key +
    '">' +
    bar(
      key,
      t,
      icon(key === 'paper' ? 'FileText' : 'TriangleRight', 16) + '<span>' + esc(title) + '</span>',
      key === 'flat' ? unfoldButton(q, 'fxAlt') : '',
    ) +
    '<div class="exAuxSvg" role="img"></div></div>'
  )
}

export function panes(root, schedule, pause) {
  const pad = sketchbook(root, pause)
  let q,
    t,
    group,
    available,
    keep = null
  // Remember each choice for this tab only. Small screens begin with a
  // full-size model but can use exactly the same combinations.
  let settings = {}
  const get = () => settings[group]
  function markup(item, text) {
    if (q?.id !== item.id) keep = null
    q = item
    t = text
    group = spatial(q.code) ? 'space' : 'plane'
    available = Object.keys(names(q, t))
    if (!get())
      settings[group] =
        group === 'space' && (innerWidth >= 1040 || (innerWidth >= 620 && innerWidth <= 834))
          ? ['model', 'paper']
          : ['model']
    const choices = names(q, t)
    const tabs = available
      .map(
        (key) =>
          '<button type="button" data-w="exPane" data-v="' +
          key +
          '" aria-controls="exView-' +
          key +
          '" aria-label="' +
          esc(choices[key]) +
          '">' +
          (key === 'sketch'
            ? icon('Pencil', 16)
            : '<span class="exCheckIcon">' + icon('Check', 14) + icon('Plus', 14) + '</span>') +
          '<span>' +
          esc(choices[key]) +
          '</span></button>',
      )
      .join('')
    return {
      tabs: '<div class="exPaneTabs" role="group" aria-label="' + esc(t.views) + '">' + tabs + '</div>',
      deck:
        '<div class="exDeck">' +
        available.map((k) => pane(q, t, k)).join('') +
        '<div class="exBlank" hidden><p>' +
        esc(t.hiddenDrawings) +
        '</p>' +
        btn('exStartSketch', t.sketch, 'Pencil', 'pale') +
        '</div></div>',
    }
  }
  function apply() {
    const active = get()
    root.dataset.panes = active.length
    const deck = $('.exDeck', root)
    deck.dataset.panes = active.length
    root.dataset.model = String(active.includes('model'))
    $('.exBlank', deck).hidden = active.length !== 0
    if (!active.includes('sketch')) pad.disconnect()
    for (const el of $$('[data-w=exPane]', root)) {
      const key = el.dataset.v
      el.setAttribute('aria-pressed', String(active.includes(key)))
      el.disabled = false
      el.title = (active.includes(key) ? t.hideView : t.addView) + ' · ' + names(q, t)[key]
    }
    for (const el of $$('.exPane', root)) {
      const key = el.dataset.pane
      el.hidden = !active.includes(key)
      const hide = $('[data-w=exHide]', el)
      const solo = $('[data-w=exSolo]', el)
      const back = !!keep && active.length === 1
      hide.hidden = active.length === 1 && !['sketch'].includes(key)
      solo.hidden = active.length === 1 && !back
      solo.title = back ? t.allViews : t.onlyView
      solo.setAttribute('aria-label', solo.title + ' · ' + names(q, t)[key])
      solo.innerHTML = icon(back ? 'Minimize2' : 'Maximize2', 16)
      hide.setAttribute('aria-label', t.hideView + ' · ' + names(q, t)[key])
      if (el.hidden) $('.exAuxSvg', el)?.replaceChildren()
    }
    schedule()
  }
  function toggle(key) {
    if (!available.includes(key)) return
    const active = get()
    keep = null
    settings[group] = available.filter((k) => (k === key ? !active.includes(k) : active.includes(k)))
    apply()
    const choice = $('[data-w="exPane"][data-v="' + key + '"]', root)
    if (!choice.disabled) choice.focus({ preventScroll: true })
  }
  function solo(key) {
    if (keep) {
      settings[group] = keep
      keep = null
    } else if (get().length > 1) {
      keep = get()
      settings[group] = [key]
    }
    apply()
  }
  function observe(resize, follow, project) {
    pad.bind(resize, t, project)
    apply()
    for (const el of $$('.exAuxSvg', root)) {
      resize.observe(el)
      el.onclick = (e) => {
        const part = e.target.closest('[data-hit]')?.dataset.hit
        const line = e.target.closest('[data-line]')?.dataset.line
        follow(line, part)
      }
    }
  }
  function draw(item, state, reveal, label) {
    const { read, focus, target, step, hint } = state
    const model = get().includes('model')
    for (const key of get()) {
      if (key === 'model') continue
      if (key === 'sketch') {
        pad.show(item)
        continue
      }
      const el = $('[data-pane="' + key + '"]', root),
        box = $('.exAuxSvg', el)
      const width = box.clientWidth,
        height = box.clientHeight
      if (!width || !height) continue
      const paper = key === 'paper'
      // The question paper remains answer-free, even alongside a worked net.
      const title = paper ? t.paperView : flatTitle(item, read, step, target, t)
      const sideTitle = $('.exPaneName span', el)
      sideTitle.textContent = title
      sideTitle.dataset.brief = paper
        ? t.compactPaper
        : flatTitle(item, read, step, target, t) === t.frontSlice
          ? t.sectionView
          : title
      box.setAttribute('aria-label', title + ' · ' + label)
      const cache = [
        item.id,
        item.start,
        item.lang,
        read,
        focus,
        target,
        step,
        hint,
        model,
        width,
        height,
      ].join('|')
      if (box.firstChild && box.dataset.scene === cache && !reveal) continue
      box.dataset.scene = cache
      const scale = Math.max(1, Math.min(1.35, 200 / width))
      const fig = illustrate(item, {
        style: key,
        static: true,
        w: Math.round(width * scale),
        h: Math.round(height * scale),
        read,
        focus,
        target,
        step: paper ? 0 : step,
        hint: paper ? !model && hint : hint,
      })
      box.innerHTML = fig.svg
      if (reveal) animateDrawing(box, read)
    }
  }
  return {
    markup,
    toggle,
    solo,
    observe,
    draw,
    model: () => get().includes('model'),
    flat: () => get().includes('flat'),
    save: () => {
      pad.resetClass()
      return { settings: { ...settings }, keep }
    },
    restore: (values) => {
      settings = { ...values.settings }
      keep = values.keep
    },
  }
}
