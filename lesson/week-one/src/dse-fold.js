import { $, $$, esc, icon, reduced } from './dom.js'
import { canFold, foldCount, foldGeometry, within } from './dse-fold-geometry.js'
import { foldStep, foldWords } from './dse-fold-words.js'
import { illustrate } from './dse-scenes.js'
import { drawFold, paperMatch } from './dse-fold-draw.js'
import { compareString } from './dse-string.js'

const mark =
  '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M2 8h7V2h6v6h7v8h-7v6H9v-6H2z"/><path d="M9 8h6v8H9z" stroke-dasharray="2 1.6"/></svg>'
export function unfoldButton(q, extra = '') {
  if (!canFold(q.code)) return ''
  const t = foldWords(q.lang)
  return (
    '<button type="button" data-w="exUnfold" class="fxStart ' +
    extra +
    '" title="' +
    t.full +
    '" aria-label="' +
    t.start +
    '">' +
    mark +
    '<span>' +
    t.start +
    '</span></button>'
  )
}
const control = (action, label, symbol, attrs = '', show = true) =>
  '<button type="button" data-fx="' +
  action +
  '" aria-label="' +
  esc(label) +
  '" title="' +
  esc(label) +
  '" ' +
  attrs +
  '>' +
  icon(symbol, 17) +
  (show ? '<span>' + esc(label) + '</span>' : '') +
  '</button>'
const tool = (action, label, symbol, attrs = '') => control(action, label, symbol, attrs, false)
function markup(q, t) {
  const n = foldCount(q.code)
  const switching =
    q.code === 'E20'
      ? control('straight', t.snap, 'MoveRight')
      : ['E15', 'E19'].includes(q.code)
        ? control('caps', q.code === 'E19' ? t.twoCaps : t.caps, 'Circle')
        : ''
  return `<div class="fxTop">
    <b class="fxName">${mark}<span>${t.full}</span></b>
    <div class="fxPick">${icon('LocateFixed', 16)}<select aria-label="${t.parts}"></select>${icon('ChevronDown', 14)}</div>
    ${switching}
    ${control('map', t.net, 'Check', 'aria-pressed="true"')}
    <button type="button" data-fx="paper" aria-label="${t.paper}" title="${t.paper}" aria-pressed="false">${icon('FileText', 16)}<span>${t.compactPaper}</span></button>
    ${tool('expand', t.enlarge, 'Maximize2')}${tool('close', t.end, 'X')}
  </div>
  <div class="fxPair">
   <div class="fxLive">
    <div class="fxTopline"><span>${icon('Move3D', 17)}${t.rotate}</span>${tool('home', t.home, 'RotateCcw')}</div>
    <div class="fxVector" data-shape="live" tabindex="0" role="group"></div>
   </div>
   <div class="fxMap">
    <div class="fxTopline"><span>${icon('Layers3', 16)}${t.net}</span><b></b></div>
    <div class="fxVector" data-shape="map" role="img"></div>
   </div>
   <div class="fxPaper" hidden>
    <div class="fxTopline"><span>${icon('FileText', 16)}${t.paper}</span></div>
    <div class="fxVector" data-shape="paper" role="img"></div>
   </div>
  </div>
  <div class="fxNote" role="status" aria-live="polite" aria-atomic="true">
   <b></b><span></span>${q.code==='E20'?control('measure',q.lang==='en'?'Measure':'量繩','Ruler'):''}${tool('clear', t.clear, 'X')}
  </div>
  <div class="fxTransport" role="group" aria-label="${t.playback}">
    ${control('prev', t.back, 'ChevronLeft')}
    ${tool('run', t.run, 'Play')}
    <div class="fxTrack">
     <input type="range" min="0" max="${n}" step="0.001" value="0" aria-label="${t.position}">
     <div aria-hidden="true">${Array.from({ length: n + 1 }, (_, i) => '<i style="left:' + (i / n) * 100 + '%"></i>').join('')}</div>
    </div>
    ${control('next', t.next, 'ChevronRight')}
  </div>`
}

export function folding(root, schedule, onEnd) {
  let state = null,
    q,
    t,
    host,
    stage,
    owner,
    select,
    range,
    heading,
    live,
    map,
    paper,
    watcher
  let motion = null,
    drag = null,
    hovering = '',
    memo = '',
    menuCache = '',
    dialog = null
  const button = (name) => $('[data-fx="' + name + '"]', stage)
  const label = (b, value) => {
    if (b.title !== value) {
      b.title = value
      b.setAttribute('aria-label', value)
      if ($('span', b)) $('span', b).textContent = value
    }
  }
  const watch = () => {
    watcher.observe(live)
    watcher.observe(map)
    watcher.observe(paper)
  }
  const n = () => foldCount(q.code)
  function restore() {
    if (!dialog) return
    const old = dialog
    dialog = null
    if (stage && host) host.append(stage)
    if (old.open) old.close()
    old.remove()
    if (stage) {
      label(button('expand'), t.enlarge)
      button('expand').innerHTML = icon('Maximize2', 17)
      button('expand').focus({ preventScroll: true })
    }
    schedule()
  }
  function expand() {
    if (dialog) return restore()
    pause()
    const d = document.createElement('dialog')
    dialog = d
    d.className = 'fxDialog'
    d.lang = q.lang
    d.setAttribute('aria-label', q.id + ' · ' + q.title)
    root.append(d)
    d.append(stage)
    d.addEventListener('cancel', (e) => {
      e.preventDefault()
      restore()
    })
    d.addEventListener('close', () => {
      if (dialog === d) restore()
    })
    label(button('expand'), t.shrink)
    button('expand').innerHTML = icon('Minimize2', 17)
    d.showModal()
    button('expand').focus({ preventScroll: true })
    schedule()
  }
  function pause() {
    if (!motion) return
    motion = null
    if (state && stage) schedule()
  }
  function take() {
    const old = state
    pause()
    restore()
    state = drag = null
    hovering = memo = menuCache = ''
    if (stage) {
      if (live) watcher.unobserve(live)
      if (map) watcher.unobserve(map)
      if (paper) watcher.unobserve(paper)
      stage.hidden = true
      stage.replaceChildren()
    }
    root.dataset.folding = 'false'
    return old
  }
  function show() {
    root.dataset.folding = String(!!state)
    if (!state || !stage) return
    stage.hidden = false
    stage.innerHTML = markup(q, t)
    heading = $('.fxNote', stage)
    select = $('select', stage)
    range = $('input', stage)
    live = $('[data-shape=live]', stage)
    map = $('[data-shape=map]', stage)
    paper = $('[data-shape=paper]', stage)
    memo = menuCache = ''
    select.onchange = () => {
      pause()
      state.selected = select.value
      hovering = ''
      schedule()
    }
    range.oninput = () => {
      pause()
      const value = within(+range.value, 0, n())
      if (value !== state.at) state.dir = value > state.at ? 1 : -1
      state.at = value
      state.orbit = {}
      hovering = ''
      schedule()
    }
    for (const element of [map, live, paper]) bindPointers(element)
    stage.onclick = (e) => {
      const key = e.target.closest('[data-fx]')?.dataset.fx
      if (!state || !key) return
      hovering = ''
      if (key === 'close') return onEnd()
      if (key === 'expand') return expand()
      if (key === 'run') return play()
      if (key === 'prev' || key === 'next') return advance(key === 'prev' ? -1 : 1)
      pause()
      if(key==='measure'&&q.code==='E20'){
        const {ratio}=foldGeometry(q,0,state).info.route
        return compareString(q,ratio,value=>{state.route=value;state.selected='';schedule()},()=>{if(dialog)restore()})
      }
      if (key === 'home') state.orbit = {}
      if (key === 'clear') {
        state.selected = ''
        select.focus({ preventScroll: true })
      }
      if (key === 'map' || key === 'paper') {
        state[key] = !state[key]
        syncPanels()
      }
      if (key === 'straight') {
        state.route = state.route === 'shortest' ? 0.34 : 'shortest'
        state.selected = ''
      }
      if (key === 'caps') {
        state.caps = !state.caps
        state.selected = ''
        menuCache = ''
      }
      schedule()
    }
    stage.onkeydown = keyboard
    syncPanels()
    watch()
    schedule()
  }
  function syncPanels() {
    $('.fxMap', stage).hidden = !state.map
    stage.dataset.map = String(state.map)
    $('.fxPaper', stage).hidden = !state.paper
    stage.dataset.paper = String(state.paper)
    button('paper').setAttribute('aria-pressed', String(state.paper))
    const b = button('map')
    b.setAttribute('aria-pressed', String(state.map))
    b.innerHTML = icon(state.map ? 'Check' : 'Plus', 16) + '<span>' + t.net + '</span>'
    b.title = t.side
  }
  function mount(item, resize) {
    restore()
    watcher = resize
    q = item
    t = foldWords(q.lang)
    host = $('.exBoard', root)
    stage = null
    if (state?.id !== item.id) state = null
    root.dataset.folding = String(!!state)
    if (!canFold(q.code)) return
    stage = document.createElement('section')
    stage.className = 'fxLesson'
    stage.setAttribute('aria-label', t.full)
    stage.hidden = true
    host.append(stage)
    show()
  }
  function begin(item, step, previousRead, from) {
    if (!stage || state) return
    q = item
    owner = from
    state = {
      id: q.id,
      at: 0,
      dir: 1,
      selected: '',
      map: true,
      paper: false,
      caps: q.code === 'E19',
      route: step >= 2 ? 'shortest' : 0.34,
      previousRead,
      orbit: {},
    }
    show()
    button('next').focus({ preventScroll: true })
    advance(1)
    if (innerWidth < 835) stage.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }
  function end(restoreFocus = true) {
    const prev = take()
    if (restoreFocus && owner?.isConnected) owner.focus({ preventScroll: true })
    owner = null
    schedule()
    return prev
  }
  function advance(dir, all = false) {
    pause()
    state.dir = dir
    hovering = ''
    const from = state.at
    const to = within(dir > 0 ? Math.floor(from + 0.00001) + 1 : Math.ceil(from - 0.00001) - 1, 0, n())
    if (to === from) return
    if (reduced() && !all) {
      state.at = to
      state.orbit = {}
    } else {
      motion = { from, to, all, start: 0, initial: { ...state.orbit }, hold: 0, dir }
    }
    schedule()
  }
  function play() {
    if (motion) return pause()
    advance(state.at >= n() ? -1 : state.at <= 0 ? 1 : state.dir, true)
  }
  function tick() {
    if (!motion) return
    if (document.hidden || ($('dialog[open]') && !dialog)) return pause()
    const time = performance.now()
    const m = motion
    if (m.hold) {
      if (time >= m.hold) advance(m.dir, true)
      schedule()
      return
    }
    if (!m.start) m.start = time
    const len = m.all ? 1420 : 1040
    const k = reduced() ? 1 : within((time - m.start) / (len * Math.max(0.38, Math.abs(m.to - m.from))))
    const eased = k * k * (3 - 2 * k)
    state.at = m.from + (m.to - m.from) * eased
    state.orbit = { yaw: (m.initial.yaw || 0) * (1 - eased), pitch: (m.initial.pitch || 0) * (1 - eased) }
    if (k === 1) {
      state.at = m.to
      state.orbit = {}
      if (m.all && m.to !== 0 && m.to !== n()) m.hold = time + (reduced() ? 2100 : 1080)
      else motion = null
    }
    if (motion) schedule()
  }

  function keyboard(e) {
    if (!state || e.isComposing || e.metaKey || e.altKey || e.ctrlKey || e.target === select) return
    if (e.key === 'Escape') {
      e.preventDefault()
      return dialog ? restore() : onEnd()
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      return advance(e.key === 'ArrowRight' ? 1 : -1)
    }
    if (e.target === live && q.code === 'E20' && ['ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault()
      pause()
      const { ratio, ideal } = foldGeometry(q, 0, state).info.route
      const value = within(ratio + (e.key === 'ArrowUp' ? 0.02 : -0.02), 0.02, 0.98)
      state.route = Math.abs(value - ideal) < 0.01 ? 'shortest' : value
      state.selected = ''
      return schedule()
    }
    if (![range, live].includes(e.target)) return
    if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault()
      pause()
      state.at = e.key === 'Home' ? 0 : n()
      state.orbit = {}
      state.selected = ''
      schedule()
    } else if (e.key === ' ') {
      e.preventDefault()
      play()
    }
  }
  function bindPointers(box) {
    const hit = (e) => e.target.closest?.('[data-piece]')?.dataset.piece || ''
    box.onpointerdown = (e) => {
      if (!state || !e.isPrimary || e.button !== 0) return
      pause()
      const record = box.frame
      const point = !!e.target.closest('[data-point]') && record?.bf
      const rect = box.getBoundingClientRect()
      drag = {
        pointer: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        part: hit(e),
        point,
        rect,
        yaw: state.orbit.yaw || 0,
        pitch: state.orbit.pitch || 0,
        rotate: box === live,
        frame: record,
        moved: false,
      }
      box.setPointerCapture(e.pointerId)
      if (box === live) box.focus({ preventScroll: true })
    }
    box.onpointermove = (e) => {
      if (!state) return
      if (!drag) {
        if (e.pointerType === 'mouse' && !motion && !state.selected) {
          const id = hit(e)
          if (hovering !== id) {
            hovering = id
            schedule()
          }
        }
        return
      }
      if (e.pointerId !== drag.pointer) return
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y
      if (!drag.moved && Math.hypot(dx, dy) < 3) return
      drag.moved = true
      hovering = ''
      if (drag.point) {
        const [b, f] = drag.point
        const wx = f[0] - b[0],
          wy = f[1] - b[1]
        const x = ((e.clientX - drag.rect.left) * drag.frame.w) / drag.rect.width
        const y = ((e.clientY - drag.rect.top) * drag.frame.h) / drag.rect.height
        const u = within(((x - b[0]) * wx + (y - b[1]) * wy) / Math.max(1, wx * wx + wy * wy), 0.015, 0.985)
        const target = box.frame.ideal
        state.route = Math.abs(u - target) < 0.018 ? 'shortest' : u
        state.selected = ''
      } else if (drag.rotate) {
        state.orbit = { yaw: (drag.yaw + dx * 0.45) % 360, pitch: within(drag.pitch + dy * 0.35, -78, 78) }
      }
      schedule()
    }
    box.onpointerleave = () => {
      if (!drag && hovering) {
        hovering = ''
        schedule()
      }
    }
    box.onpointerup = (e) => {
      if (!state || !drag || drag.pointer !== e.pointerId) return
      if (!drag.moved) {
        const part = drag.point ? 'APG' : drag.part
        state.selected = state.selected === part ? '' : part
        hovering = ''
      }
      drag = null
      schedule()
    }
    box.onpointercancel = box.onlostpointercapture = () => {
      drag = null
    }
  }
  function names(shape) {
    const groups = [...shape.faces, ...shape.edges].map((p) => p.id).join('.')
    if (menuCache === groups) return
    menuCache = groups
    const menu = (title, values) =>
      '<optgroup label="' +
      esc(title) +
      '">' +
      values.map(([id, part]) => '<option value="' + esc(id) + '">' + esc(part) + '</option>').join('') +
      '</optgroup>'
    select.innerHTML =
      '<option value="">' +
      t.parts +
      '</option>' +
      menu(
        t.faces,
        shape.faces.map((f) => [f.id, f.number + ' · ' + (t[f.id] || f.id)]),
      ) +
      menu(
        t.edges,
        [...new Set(shape.edges.map((e) => e.id))].map((id) => [id, t[id] || id]),
      )
    if (state.selected && ![...select.options].some((o) => o.value === state.selected)) state.selected = ''
  }
  function transport(index, selected, shape, part) {
    const pos = state.at
    stage.dataset.position = String(+pos.toFixed(4))
    stage.dataset.running = String(!!motion)
    stage.dataset.match = selected
    stage.dataset.locked = String(!!state.selected)
    stage.dataset.flat = String(pos >= n())
    button('prev').disabled = pos <= 0
    button('next').disabled = pos >= n()
    if (button('caps')) button('caps').setAttribute('aria-pressed', String(state.caps))
    if (button('straight')) {
      const line = state.route === 'shortest'
      label(button('straight'), line ? t.reset : t.snap)
      button('straight').setAttribute('aria-pressed', String(line))
      stage.dataset.shortest = String(line)
    }
    const running = button('run')
    const reverse = pos >= n() || (pos > 0 && state.dir < 0)
    const runText = motion ? t.pause : reverse ? t.reverse : t.run
    if (running.dataset.label !== runText) {
      running.dataset.label = runText
      running.innerHTML = icon(motion ? 'Pause' : 'Play', 18)
      label(running, runText)
      running.setAttribute('aria-pressed', String(!!motion))
      running.dataset.reverse = String(reverse)
    }
    range.value = String(pos)
    range.parentNode.style.setProperty('--filled', (100 * pos) / n() + '%')
    $$('.fxTrack i', stage).forEach((el, i) => el.classList.toggle('done', i <= pos))
    const face = shape.faces.find((f) => f.id === selected)
    const matches = shape.edges.filter((e) => e.id === selected)
    const nextPart = face
      ? t.face + ' ' + face.number + ' · ' + (t[selected] || selected)
      : t[selected] || selected
    const count = index + ' / ' + n()
    const title = count
    const reminder = face
      ? t.linked
      : selected === 'APG'
        ? t.thread
        : matches[0]?.rim
          ? t.smooth
          : matches[0]?.hinge
            ? t.hinge
            : matches.length > 1
              ? t.copies
              : t.trace
    const message = selected
      ? nextPart + ' · ' + reminder
      : q.code === 'E20' && state.route === 'shortest' && index === n()
        ? t.joined
        : part.line
    if ($('b', heading).textContent !== title) $('b', heading).textContent = title
    if ($('span', heading).textContent !== message) $('span', heading).textContent = message
    const value = t.step + ' ' + count + '. ' + part.line
    range.setAttribute('aria-valuetext', value)
    const hint = stage.clientWidth < 435 ? t.shortPick : t.parts
    if (select.options[0].text !== hint) select.options[0].text = hint
    if (select.value !== state.selected) select.value = state.selected
    select.title = t.match
    const code = $('.fxMap .fxTopline b', stage)
    if (code.textContent !== q.id) code.textContent = q.id
    const path = q.code === 'E20' ? ' · ' + t.moveP + ' ↑ ↓' : ''
    live.setAttribute('aria-label', q.title + ' · ' + value + path)
    map.setAttribute('aria-label', q.title + ' · ' + t.net + ' · ' + message)
  }
  function draw(item, view) {
    if (!state || !stage) return false
    q = item
    tick()
    const pos = state.at
    const index = within(Math.round(pos), 0, n())
    const part = foldStep(q, index)
    const flat = foldGeometry(q, n(), state)
    names(flat)
    const selected = state.selected || hovering
    if (state.paper && paper.clientWidth && paper.clientHeight) {
      // Keep the exam camera fixed even as the animated model turns.
      // Moving P changes the path in all three views. Printed papers
      // always use the original, unsolved path.
      const width = paper.clientWidth,
        height = paper.clientHeight
      const stamp = [q.id, q.start, q.lang, width, height, state.route, state.caps, selected].join('|')
      if (paper.dataset.scene !== stamp) {
        const scale = Math.max(1, Math.min(1.65, 255 / width), Math.min(1.7, 185 / height))
        const w = Math.round(width * scale),
          h = Math.round(height * scale)
        const printed = illustrate(q, {
          style: 'paper',
          static: true,
          project: true,
          view: { routeRatio: flat.info.route?.ratio },
          w,
          h,
        })
        paper.frame = paperMatch(foldGeometry(q, 0, state), flat, printed, w, h, selected)
        paper.innerHTML = paper.frame.svg
        paper.dataset.scene = stamp
        paper.setAttribute('aria-label', q.title + ' · ' + t.paper)
      }
    }
    const mode = { view, orbit: state.orbit, selected, primary: part.primary }
    const paint = (el, shape, reference) => {
      const w = el.clientWidth,
        h = el.clientHeight
      if (!w || !h) return
      const frame = drawFold(shape, { ...mode, w, h, reference })
      frame.ideal = shape.info.route?.ideal
      el.frame = frame
      el.innerHTML = frame.svg
    }
    const key = [
      q.id,
      q.start,
      q.lang,
      state.route,
      state.caps,
      selected,
      index,
      map.clientWidth,
      map.clientHeight,
    ].join('|')
    if (state.map && memo !== key && map.clientWidth) {
      paint(map, flat, true)
      memo = key
    }
    paint(live, foldGeometry(q, pos, state), false)
    transport(index, selected, flat, part)
    return true
  }
  return {
    mount,
    begin,
    draw,
    end,
    take,
    pause,
    active: () => !!state,
    load: (old) => {
      state = old || null
    },
  }
}
