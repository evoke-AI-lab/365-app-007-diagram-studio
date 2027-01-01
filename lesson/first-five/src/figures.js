// icons: CircleDashed ChartNoAxesCombined TriangleRight Spline MoveUpRight FlipHorizontal2 LibraryBig GalleryHorizontalEnd Move FileText Ruler Presentation GripVertical SlidersHorizontal CirclePlus ChevronUp ChevronsLeft ListOrdered Link2 ImageDown Grid2X2
import { diagramLanguage, tr } from '../../../lib/diagram-i18n.ts'
import {
  $,
  $$,
  ic,
  esc,
  btn,
  dialog,
  frame,
  tips,
  touch,
  onActions,
  say,
  ensure,
  ledger,
  openWork,
  saveWork,
  confirmAction,
  shortcuts,
  point,
  printHTML,
  worksheetHead,
  worksheetName,
  canvas,
  asBlob,
  imageOf,
  download,
} from './ui.js'
import { initial, families, familyFor, validBook, solve, trim, critical } from './relations.js'
import { diagram } from './diagrams.js'
import { W, H, clamp, pt } from './ink.js'
import { pngDensity } from './raster.js'
import { publish, pxWidth, textFor, filenames } from './publishing.js'
import { keeps } from '../../kept.mjs'
const newBook = () => ({ at: 0, figures: [initial()], width: 110, mono: false, grid: true, labels: true })
const history = ledger(newBook())
const book = () => history.value
const figure = (b = book()) => b.figures[b.at]
const family = (b = book()) => familyFor(figure(b).kind)
const save = () => saveWork(book(), tr('數理插圖冊'))
function actionLabel(button, text) {
  $('span', button).textContent = text
  button.setAttribute('aria-label', text)
}

let loadedFigureBook = false
let step = 3,
  view = 0,
  activeDrag = null,
  handles = [],
  draft = null

function page() {
  frame({
    tools: btn('book', tr('插圖冊'), 'LibraryBig', 'collapse') + btn('output', tr('匯出'), 'Download', 'primary'),
    more: () =>
      btn('add', tr('新增插圖'), 'FilePlus2') +
      btn('same', tr('複製此圖'), 'Copy') +
      btn('save', tr('另存插圖冊'), 'Save') +
      btn('read', tr('打開插圖冊'), 'FolderOpen') +
      btn('fresh', tr('另開新冊'), 'BookOpen') +
      '<div class="rule"></div>' +
      btn('format', tr('出版設定'), 'Ruler') +
      btn('print', tr('實際尺寸試印'), 'Printer') +
      btn('show', tr('課堂展示'), 'Presentation'),
    instructions: () => tips([
      [tr('先改題'), tr('拖動有色控制點，或者直接輸入數值。條件改變時，題圖和解答會同時重畫。')],
      [tr('逐步講解'), tr('切換「講解」逐步揭示作圖關係。課堂展示時只會先顯示題目，然後由你決定何時揭示答案。')],
      [tr('準備一份卷'), tr('開插圖冊新增其他圖形，或者複製再改數值。可以調動次序、另存成冊，再一次匯出全部圖形。')],
      [tr('印前核對'), tr('在出版設定中選擇實際闊度、黑白或雙色。試印頁附 50 mm 校尺，請在列印視窗選 100% 原大。')],
      [
        tr('匯出題圖'),
        tr('題目 SVG、PNG 和 Word 全部獨立重畫。插圖冊會保留全部參數，方便稍後修改。計算用未捨入數值，答案可能取近似值。'),
      ],
    ]),
    body: `<div class="frame artboard">
  <div class="spread titleBar">
    <div class="line"><button data-do="add" id="kindBtn" title="選擇圖形，新增一題"></button><span id="posIndex"></span></div>
    <div class="line editTools">${btn('undo', tr('復原'), 'Undo2', 'sq flat') + btn('redo', tr('重做'), 'Redo2', 'sq flat')}<i></i>${btn('format', tr('出版設定'), 'SlidersHorizontal', 'sq flat') + btn('show', tr('課堂展示'), 'Presentation', 'tint')}</div>
  </div>
  <div class="spread mobileNav"><div class="segments">${[tr('題目'), tr('講解'), tr('解答')].map((s, i) => btn('mobileTab', s, '', '', 'data-view="' + i + '"')).join('')}</div>${btn('show', tr('課堂展示'), 'Presentation', 'sq flat')}</div>
  <div id="sheets" data-screen="0">
   <section class="panel sheetPage drawing">
    <header class="spread"><h2><span class="pill">A</span> <span id="questionTitle">題目</span></h2><span class="fine line">${ic('Move', 16)}<span id="direction"></span></span></header>
    <div id="edit" class="drawingSpace" role="group" aria-label="拖動控制點修改圖形，亦可在下方輸入數值">
     <div id="question"></div><svg id="grips" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 440"></svg></div>
    <div class="sidenote" id="task"></div>
   </section>
   <div class="sync" role="img" aria-label="同步更新">${ic('Link2', 20)}</div>
   <section class="panel sheetPage solving">
    <header class="spread"><h2><span class="pill">B</span><span id="rightTitle">解答</span></h2>
      <div class="segments">${btn('explain', tr('逐步講解')) + btn('answer', tr('解答'))}</div></header>
    <div id="solution" class="drawingSpace"></div>
    <div class="sidenote" id="proof" aria-live="polite"></div>
   </section>
  </div>
  <section class="panel inspector">
   <div class="specific"><div id="fields"></div><div id="quick" class="wrap"></div></div>
   <div id="inspectorFoot" class="spread"><small id="note"></small><button data-do="format" class="slim flat" id="dimensions"></button></div>
  </section></div>`,
  })
  render()
}
function handlesSvg(list) {
  const attr = (i) => 'data-handle="' + i + '"'
  return (
    list
      .map((h, i) =>
        h.area ? `<path ${attr(i)} d="${h.area}" stroke="transparent" stroke-width="45" fill="none"/>` : '',
      )
      .join('') +
    list
      .map(
        ({ p, title, color }, i) =>
          `<g ${attr(i)} transform="translate(${pt(p)})" class="${color}"><title>${title}</title><circle r="35" fill="transparent"/><circle r="18" fill="currentColor" opacity=".12"/><circle r="10.5" fill="currentColor" stroke="white" stroke-width="3.5"/><circle r="3" fill="white"/></g>`,
      )
      .join('')
  )
}
function precision(f, p) {
  return f.id === 'i' && Math.abs(critical(p) - p.i) < 1e-8 && critical(p) !== null ? 6 : 2
}
function render() {
  const b = book(),
    f = family(),
    v = figure()
  $('#kindBtn').innerHTML = ic(f.icon, 25) + '<span>' + f.name + '</span>' + ic('ChevronDown', 18)
  $('#kindBtn').setAttribute('aria-label', tr('{0}，選擇圖形新增一題', f.name))
  $('#posIndex').innerHTML = btn(
    'book',
    String(b.at + 1).padStart(2, '0') + ' / ' + String(b.figures.length).padStart(2, '0'),
    '',
    'flat slim',
  )
  $('#fields').innerHTML = f.fields
    .map(
      (t) =>
        `<label class="parameter"><span>${t.name}</span><div><input type="number" inputmode="decimal" autocomplete="off" data-field="${t.id}" min="${t.min}" max="${t.max}" step="${t.step}" value="${trim(v.p[t.id], precision(t, v.p))}" aria-label="${t.name}">${t.unit ? '<small>' + t.unit + '</small>' : ''}</div></label>`,
    )
    .join('')
  $('#quick').innerHTML = f.quick
    .map(([s], i) => btn('quick', s, '', 'slim', 'data-option="' + i + '"'))
    .join('')
  $('#direction').textContent = f.drag
  $('#note').textContent = f.hint
  $('#dimensions').innerHTML =
    ic('Ruler', 17) + '<span>' + b.width + ' mm · ' + (b.mono ? tr('黑白') : tr('雙色')) + '</span>'
  draw(b)
  buttons()
}
function buttons() {
  $('[data-do=undo]').disabled = !history.back
  $('[data-do=redo]').disabled = !history.forward
}
function draw(b = book(), except = '') {
  const v = figure(b),
    q = diagram(v, 0, b),
    a = diagram(v, step, b),
    r = q.solved
  $('#question').innerHTML = q.svg
  $('#grips').innerHTML = handlesSvg(q.handles)
  handles = q.handles
  $('#solution').innerHTML = a.svg
  $('#rightTitle').textContent = step === 3 ? tr('解答') : tr('講解')
  $('[data-do=answer]').setAttribute('aria-pressed', String(step === 3))
  $('[data-do=explain]').setAttribute('aria-pressed', String(step !== 3))
  $('#task').textContent = r.ask
  const nav =
    step < 3
      ? '<div class="line">' +
        btn('prevStep', tr('上一步'), 'ChevronLeft', 'sq flat', step === 1 ? 'disabled' : '') +
        '<b>' +
        step +
        ' / 3</b>' +
        btn('nextStep', tr('下一步'), 'ChevronRight', 'sq tint') +
        '</div>'
      : ''
  $('#proof').innerHTML =
    '<div class="fill">' +
    (step === 3 ? '<strong>' + esc(r.result) + '</strong>' : '') +
    '<p>' +
    esc(r.steps[step - 1]) +
    '</p></div>' +
    nav
  $('#sheets').dataset.screen = view
  $$('[data-do=mobileTab]').forEach((x) => x.setAttribute('aria-pressed', String(+x.dataset.view === view)))
  for (const f of family(b).fields)
    if (f.id !== except) {
      const el = $('[data-field="' + f.id + '"]')
      const value = String(trim(v.p[f.id], precision(f, v.p)))
      if (el.value !== value) el.value = value
    }
}
function resetView() {
  view = 0
  step = 3
}
function setStep(n) {
  step = n
  view = step === 3 ? 2 : 1
  draw()
}
function patch(b, changes) {
  const v = figure(b)
  const next = { ...v.p }
  for (const field of family(b).fields) {
    const { id, min, max } = field
    if (!Object.hasOwn(changes, id)) continue
    const x = +changes[id]
    if (!Number.isFinite(x)) continue
    next[id] = clamp(trim(x, 2), min, max)
    if (id === 'i' && critical(next) !== null && Math.abs(x - critical(next)) < 1e-9) next[id] = x
  }
  if (v.kind === 'ray' && Math.abs(next.i - (critical(next) ?? -1)) > 1e-9) next.i = trim(next.i, 2)
  const figures = b.figures.slice()
  figures[b.at] = { kind: v.kind, p: next }
  return { ...b, figures }
}
function commit(next, full = false) {
  ensure(validBook(next), tr('數值有誤，請檢查每一個欄位。'))
  history.set(next)
  if (full) render()
  else {
    draw()
    buttons()
  }
}
function wire() {
  const el = $('#edit')
  el.onpointerdown = (e) => {
    const h = e.target.closest('[data-handle]')
    if (activeDrag || !h || !e.isPrimary || e.button !== 0) return
    e.preventDefault()
    el.setPointerCapture(e.pointerId)
    activeDrag = { handle: handles[+h.dataset.handle], start: point(e, el, W, H), id: e.pointerId }
    el.classList.add('dragging')
  }
  el.onpointermove = (e) => {
    if (e.pointerId !== activeDrag?.id) return
    const z = point(e, el, W, H),
      start = activeDrag.start
    const change = activeDrag.handle.update([z.x, z.y], [z.x - start.x, z.y - start.y])
    draft = patch(book(), change)
    draw(draft)
  }
  function finish(e) {
    if (e.pointerId !== activeDrag?.id) return
    activeDrag = null
    el.classList.remove('dragging')
    if (draft && e.type === 'pointerup') commit(draft)
    else draw()
    draft = null
  }
  el.onpointerup = el.onpointercancel = el.onlostpointercapture = finish
  const pane = $('#fields')
  function typed(e, done) {
    const el = e.target,
      id = el.dataset.field
    if (!id) return
    const { min, max } = family().fields.find((x) => x.id === id)
    if (el.value === '' || !Number.isFinite(+el.value) || +el.value < min || +el.value > max) {
      if (done) {
        say(tr('請輸入 {0} 至 {1}，已還原。', min, max))
        draw()
      }
      return
    }
    const edited = patch(book(), { [id]: +el.value })
    if (done) {
      if (Math.abs(figure(edited).p[id] - Number(el.value)) > 0.0001) say(tr('已對齊可用刻度。'))
      commit(edited)
    } else draw(edited, id)
  }
  pane.oninput = (e) => typed(e, false)
  pane.onchange = (e) => typed(e, true)
  pane.onfocusout = (e) => {
    if (e.target.dataset.field) draw()
  }
  pane.onkeydown = (e) => {
    if (e.key === 'Enter') e.target.blur()
  }
}
function jump(n) {
  if (n < 0 || n >= book().figures.length) return
  resetView()
  const b = book()
  // Selection is navigation. It is not counted as an edit.
  b.at = n
  render()
}
function add(fig) {
  const b = book()
  ensure(b.figures.length < 32, tr('每冊最多 32 幅。請另存本冊，再開新冊。'))
  resetView()
  commit({ ...b, at: b.figures.length, figures: [...b.figures, structuredClone(fig)] }, true)
}
function choose() {
  const d = dialog(
    tr('選擇一幅圖加入插圖冊'),
    `<div class="gallery">${Object.entries(families)
      .map(
        ([kind, v]) =>
          `<button data-kind="${kind}"><div>${diagram(initial(kind), 3, { width: 70, mono: false }).svg}</div><b>${tr(v.name)}</b><small>${tr(v.task)}</small></button>`,
      )
      .join('')}</div><p class="fine">${tr('原圖會保留在插圖冊，隨時可以修改。')}</p>`,
    { cls: 'large' },
  )
  d.onclick = (e) => {
    const el = e.target.closest('[data-kind]')
    if (el) {
      d.close()
      add(initial(el.dataset.kind))
    }
  }
}
function collection() {
  const d = dialog(tr('插圖冊'), '<div class="bookRows"></div>', {
    foot:
      btn('close', tr('完成')) + btn('clone', tr('複製此圖'), 'Copy') + btn('newFigure', tr('新增'), 'Plus', 'primary'),
  })
  function paint() {
    const b = book()
    $('.bookRows', d).innerHTML = b.figures
      .map(
        (fig, i) => `<div class="spread bookRow" data-ix="${i}">
   <button class="flat fill" data-do="jump" aria-pressed="${i === b.at}"><span>${i + 1}</span><div>${diagram(fig, 0, b).svg}</div><div>${familyFor(fig.kind).name}<small>${esc(solve(fig).result)}</small></div></button>
   <div class="line">${btn('up', tr('向上移'), 'ChevronUp', 'sq flat', i ? '' : 'disabled') + btn('down', tr('向下移'), 'ChevronDown', 'sq flat', i === b.figures.length - 1 ? 'disabled' : '') + btn('dropFig', tr('移除'), 'Trash2', 'sq flat danger', b.figures.length === 1 ? 'disabled' : '')}</div></div>`,
      )
      .join('')
  }
  const n = (el) => +el.closest('[data-ix]').dataset.ix
  function move(el, delta) {
    const b = book(),
      i = n(el),
      figures = b.figures.slice(),
      to = i + delta
    const current = figure()
    figures.splice(to, 0, figures.splice(i, 1)[0])
    commit({ ...b, at: figures.indexOf(current), figures }, true)
    paint()
  }
  onActions(
    {
      jump: (el) => {
        d.close()
        jump(n(el))
      },
      up: (el) => move(el, -1),
      down: (el) => move(el, 1),
      dropFig: async (el) => {
        const i = n(el)
        if (await confirmAction(tr('移除第 {0} 幅？', (i + 1)), tr('按「復原」可還原。'), tr('移除'), true)) {
          const b = book(),
            figures = b.figures.filter((x, j) => j !== i)
          resetView()
          commit(
            { ...b, figures, at: i === b.at ? Math.min(i, figures.length - 1) : figures.indexOf(figure()) },
            true,
          )
          paint()
        }
      },
      clone: () => {
        d.close()
        add(figure())
      },
      newFigure: () => {
        d.close()
        choose()
      },
    },
    d,
  )
  paint()
}
function present() {
  let idx = book().at,
    level = 0
  const d = dialog(tr('課堂展示'), '<div class="presentation"></div>', {
    cls: 'large projector',
    foot:
      btn('prevCard', tr('上一題'), 'ArrowLeft', 'sq') +
      btn('nextCard', tr('下一題'), 'ArrowRight', 'sq') +
      '<div class="fill"></div>' +
      btn('prior', tr('上一步'), 'ChevronLeft', 'sq flat') +
      btn('reveal', tr('揭示下一步'), 'ArrowRight', 'primary'),
  })
  function repaint() {
    const b = book(),
      f = b.figures[idx],
      v = solve(f)
    $('h2', d).textContent = idx + 1 + ' / ' + b.figures.length + '　' + familyFor(f.kind).name
    $('.presentation', d).innerHTML =
      `<div>${diagram(f, level, b).svg}</div><p>${esc(v.ask)}</p>${level ? '<p class="stepText">' + esc(v.steps[level - 1]) + '</p>' : ''}${level === 3 ? '<strong>' + esc(v.result) + '</strong>' : ''}`
    $('[data-do=prior]', d).disabled = level === 0
    $('[data-do=prevCard]', d).disabled = idx === 0
    $('[data-do=nextCard]', d).disabled = idx === b.figures.length - 1
    actionLabel($('[data-do=reveal]', d),
      level === 3 ? tr('返回題目') : level === 2 ? tr('看答案') : tr('揭示下一步'))
  }
  function next() {
    level = (level + 1) % 4
    repaint()
  }
  function prior() {
    level = Math.max(level - 1, 0)
    repaint()
  }
  onActions(
    {
      reveal: next,
      prior,
      prevCard: () => {
        idx--
        level = 0
        repaint()
      },
      nextCard: () => {
        idx++
        level = 0
        repaint()
      },
    },
    d,
  )
  d.onkeydown = (e) => {
    if (e.key === 'ArrowRight') next()
    if (e.key === 'ArrowLeft') prior()
  }
  repaint()
}
function config() {
  const b = book()
  const d = dialog(
    tr('出版設定'),
    `<div class="stack">
 <label class="field">${tr('每幅圖實際闊度（65 至 170 mm）')}<input id="millimeters" type="number" min="65" max="170" value="${b.width}" inputmode="numeric"></label>
 <fieldset><label><input type="checkbox" id="mono" ${b.mono ? 'checked' : ''}>${tr('黑白印刷')}</label>
 <label><input type="checkbox" id="letters" ${b.labels ? 'checked' : ''}>${tr('保留圖上標籤')}</label>
 <label><input type="checkbox" id="gridOpt" ${b.grid ? 'checked' : ''}>${tr('坐標圖顯示方格')}</label></fieldset>
 <div id="printPreview"></div>
 <p class="fine">${tr('套用於整本插圖冊。關閉標籤只適合自行加字，匯出題幹仍然沿用原有記號。')}</p></div>`,
    { foot: btn('close', tr('取消')) + btn('applyFormat', tr('套用'), 'Check', 'primary') },
  )
  function get() {
    const width = Number($('#millimeters', d).value)
    return {
      ...b,
      width,
      mono: $('#mono', d).checked,
      labels: $('#letters', d).checked,
      grid: $('#gridOpt', d).checked,
    }
  }
  function preview() {
    const v = get()
    $('#printPreview', d).innerHTML = diagram(figure(), 3, { ...v, width: 110 }).svg
  }
  d.oninput = preview
  preview()
  onActions(
    {
      applyFormat: () => {
        const v = get()
        ensure(validBook(v), tr('闊度必須是 65 至 170 毫米之間的整數。'))
        d.close()
        commit(v, true)
      },
    },
    d,
  )
}
function printPage(book, steps, all = false) {
  const pages = []
  for (const st of steps)
    for (const [i, f] of book.figures.entries()) {
      if (i !== book.at && !all) continue
      const [ask, ...work] = textFor(f, st)
      pages.push(`<section class="figurePrint">${worksheetHead(tr('數理　/　{0}', tr(filenames[st])), st === 3)}<div class="lessonTitle"><h2>${i + 1}　${familyFor(f.kind).name}</h2>${!st ? worksheetName() : ''}</div>
   <p>${esc(ask)}</p>${diagram(f, st, book).svg}
   ${work.length ? work.map((s, j) => '<p>' + (j === 3 ? '<strong>' + esc(s) + '</strong>' : j + 1 + '. ' + esc(s)) + '</p>').join('') : '<h3>' + tr('寫出計算過程及答案') + '</h3>' + '<div class="writeLines"></div>'.repeat(book.width > 142 ? 4 : 6)}
   <footer>${tr('校尺　50 mm')} <div></div><span>${tr('原圖闊 {0} mm　 /　列印比例 100%', book.width)}</span></footer></section>`)
    }
  printHTML(pages.join(''))
}
async function raster(svg, width) {
  const w = pxWidth(width),
    h = Math.round((w * H) / W)
  const sized = svg.replace(/width="[^"]+" height="[^"]+"/, 'width="' + w + '" height="' + h + '"')
  const url = URL.createObjectURL(new Blob([sized], { type: 'image/svg+xml;charset=utf-8' }))
  try {
    const src = await imageOf(url)
    const c = canvas(w, h),
      ctx = c.getContext('2d')
    ctx.drawImage(src, 0, 0, w, h)
    const bytes = new Uint8Array(await (await asBlob(c)).arrayBuffer())
    c.width = c.height = 1
    return pngDensity(bytes, w, width)
  } finally {
    URL.revokeObjectURL(url)
  }
}
function output() {
  const b = book()
  const d = dialog(
    tr('匯出插圖'),
    `<div class="stack">
 <div id="twins" class="line">${[0, 3].map((i) => `<figure>${diagram(figure(), i, b).svg}<figcaption>${tr(filenames[i])}</figcaption></figure>`).join('')}</div>
 <label class="field">${tr('版本')}<select id="versions"><option value="0,3">${tr('題目、解答分開兩份')}</option><option value="0">${tr('只要題目')}</option><option value="3">${tr('只要解答')}</option><option value="0,1,2,3">${tr('題目、兩步講解及解答')}</option></select></label>
 <label class="field">${tr('用途')}<select id="format"><option value="docx">${tr('Word 文件　連題目文字')}</option><option value="svg">${tr('SVG 向量插圖　透明背景')}</option><option value="png">${tr('PNG 高清圖片　360 dpi')}</option><option value="paper">${tr('原大試印 ／ 存為 PDF')}</option></select></label>
 ${b.figures.length > 1 ? `<label><input type="checkbox" id="whole">${tr('匯出成冊（{0} 幅）', b.figures.length)}</label>` : ''}
 <p class="fine" id="explainFormat"></p><div class="fault" hidden></div>
 <div id="progress" role="status"></div></div>`,
    { foot: btn('close', tr('取消')) + btn('getFile', tr('下載'), 'Download', 'primary') },
  )
  const go = $('[data-do=getFile]', d)
  function values() {
    return {
      format: $('#format', d).value,
      steps: $('#versions', d).value.split(',').map(Number),
      all: !!$('#whole', d)?.checked,
    }
  }
  function explain() {
    const { format, steps, all } = values()
    const multiple = steps.length > 1 || (format !== 'docx' && all)
    const detail = format === 'paper'
      ? tr('請選擇 100% 原大，並用頁底 50 mm 校尺核對。')
      : tr('{0}{1}{2}匯出時會移除控制點。',
          format === 'png' ? tr('{0} px 闊。', pxWidth(b.width)) : '',
          multiple ? tr('多份檔案會打包成 ZIP。') : '',
          format === 'docx' ? tr('請使用已安裝繁體中文字型的電腦開啟文件。') : '')
    $('#explainFormat', d).textContent = tr('圖闊 {0} mm · {1}。{2}', b.width, b.mono ? tr('黑白') : tr('雙色'), detail)
    actionLabel(go, format === 'paper' ? tr('試印') : multiple ? tr('下載 ZIP') : tr('下載'))
    $('#twins', d).innerHTML = steps
      .slice(0, 4)
      .map((i) => `<figure>${diagram(figure(), i, b).svg}<figcaption>${tr(filenames[i])}</figcaption></figure>`)
      .join('')
  }
  d.onchange = explain
  explain()
  onActions(
    {
      getFile: async () => {
        const opt = values()
        if (opt.format === 'paper') {
          d.close()
          printPage(b, opt.steps, opt.all)
          return
        }
        go.disabled = true
        $$('select,input', d).forEach((n) => (n.disabled = true))
        $('#progress', d).textContent = tr('整理插圖中…')
        try {
          const result = await publish(
            b,
            opt,
            async (...args) => {
              if (!d.open) throw Error('aborted')
              return await raster(...args)
            },
            (i, total) => ($('#progress', d).textContent = tr('已處理 {0} / {1} 幅', i, total)),
          )
          if (d.open) {
            download(result.name, result.bytes, result.mime)
            d.close()
            say(tr('已要求下載，請核對檔案。'))
          }
        } catch (err) {
          if (d.open) {
            $('.fault', d).hidden = false
            $('.fault', d).textContent = tr('未能匯出。請嘗試減少圖形數量或改用 SVG。')
            $('#progress', d).textContent = ''
          }
        } finally {
          go.disabled = false
          $$('select,input', d).forEach((n) => (n.disabled = false))
        }
      },
    },
    d,
  )
}
function back(forward = false) {
  if (!activeDrag && history.step(forward)) render()
}
function readBook(data) {
  ensure(validBook(data))
  return data
}
function putBook(data, isLoaded) {
  loadedFigureBook = isLoaded
  history.reset(data)
  resetView()
  render()
}
keeps('book', {
  data: book,
  read: readBook,
  begun: () => history.back || history.forward || loadedFigureBook,
  put(data) {
    const isLoaded = JSON.stringify(data) !== JSON.stringify(newBook())
    putBook(data, isLoaded)
    touch(isLoaded) // it is in no file, which counts again when the user stops keeping it
  },
})
page()
wire()
shortcuts({ save, undo: back })
onActions({
  read: () => openWork((data) => putBook(readBook(data), true)),
  save,
  undo: () => back(),
  redo: () => back(true),
  format: config,
  show: present,
  book: collection,
  output,
  print: () => printPage(book(), [0, 3]),
  answer: () => setStep(3),
  explain: () => setStep(1),
  nextStep: () => setStep(Math.min(step + 1, 3)),
  prevStep: () => setStep(Math.max(step - 1, 1)),
  mobileTab: (el) => {
    const id = +el.dataset.view
    if (id) setStep(id === 2 ? 3 : 1)
    else {
      view = 0
      draw()
    }
  },
  quick: (el) => {
    const v = family().quick[+el.dataset.option][1](figure().p)
    commit(patch(book(), v))
  },
  add: choose,
  same: () => add(figure()),
  fresh: async () => {
    if (await confirmAction(tr('另開新冊？'), tr('請先下載現有插圖冊，未儲存的修改將會遺失。'), tr('另開新冊'), true)) {
      putBook(newBook(), false)
      touch(false)
    }
  },
})

// The Week 01 explorer has its own transient copy. The workbook remains the
// only owner of committed edits and keeps its original undo/redo stack.
export function drawingRoom() {
  return {
    refreshLanguage() {
      $('.artboard').lang = diagramLanguage()
      $('#kindBtn').title = tr('選擇圖形，新增一題')
      $('#edit').setAttribute('aria-label', tr('拖動控制點修改圖形，亦可在下方輸入數值'))
      $('.sheetPage.drawing').dataset.instruction = tr('拖有色控制點，或者直接改下方數值。')
      $('.sync').setAttribute('aria-label', tr('同步更新'))
      $('#questionTitle').textContent = tr('題目')
      $('.mastname h1').textContent = tr('數理插圖工作室')
      render()
    },
    current: () => structuredClone(figure()),
    options: () => structuredClone(book()),
    insert(rows) {
      const b = book()
      const same = rows.length === 1 && JSON.stringify(rows[0]) === JSON.stringify(figure())
      if (same) return b.at
      // A new document starts with a single example. Do not silently replace any user work.
      const empty = b.figures.length === 1 && !history.back && !history.forward &&
        JSON.stringify(figure()) === JSON.stringify(initial()) && !loadedFigureBook
      const figs = empty ? [] : b.figures
      const next = { ...b, figures: [...figs, ...rows], at: figs.length }
      if (!validBook(next)) throw Error(tr('每冊最多 32 幅。請先另存插圖冊，再另開一冊。'))
      resetView()
      commit(next, true)
      return next.at
    },
    printPage,
    raster,
  }
}
