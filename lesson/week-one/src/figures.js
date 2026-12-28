// icons: Box TriangleRight Spline MoveUpRight Minus Plus ChartNoAxesCombined PanelRightOpen MoveHorizontal Paperclip PanelsTopLeft ChevronRight
import { $, $$, on, icon, btn, panel, esc, clamp, dl, tell, goTop, reduced, pngFile } from './dom.js'
import { families, initial, fmt, trim, validFigure, solve, critical } from '../../first-five/src/relations.js'
import { classLink, paintQR } from './school.js'
import { diagramCode, diagramFrom } from './preset.js'
import { diagram } from '../../first-five/src/diagrams.js'
import { publish, pxWidth } from '../../first-five/src/publishing.js'
import { pngDensity } from '../../first-five/src/raster.js'
import { names, toCode, getKind, lesson, inquiry, examples, editValue } from './variations.js'
import { inkScene, length } from './geo-ink.js'
import { paintCut, sphereInk } from './cut.js'
import * as math from './maths.js'
import { dseSession } from './dse.js'
import { scan } from './figures-scan.js'
import { exerciseFor,examCode } from './dse-practice.js'

const setText = (b, s) => {
  $('span', b).textContent = s
  b.setAttribute('aria-label', s)
}
const show = (b) => b.setAttribute('aria-pressed', 'true')
const defs = {
  circle: ['圓與直線', '球體截面', '拖動橙點移動切面，拖其他位置轉向。', 'Box'],
  graph: ['兩條直線', '直角坐標', '拖動橙點改變虛線斜率。', 'ChartNoAxesCombined'],
  triangle: ['三角形的高', '等底等高', '左右拖 A，觀察垂足。', 'TriangleRight'],
  ray: ['光線折射', '折射定律', '拖動光源改變入射角。只畫出所求的光路。', 'Spline'],
  force: ['兩力合成', '向量相加', '拖 F₂ 箭頭，改變兩力夾角。', 'MoveUpRight'],
}
const pressed = (b) => 'aria-pressed="' + Boolean(b) + '"'
const stage = `<section id="mathLab" class="frame">
 <header class="mathBar">
  <button data-w="mathMenu" aria-haspopup="dialog"></button>
  <div class="mathActions">${btn('mathDse', 'DSE 看圖解題 · 數學', 'GraduationCap', 'pale') + btn('mathSettings', '參數', 'SlidersHorizontal', 'ghost') + btn('mathCommit', '編輯題圖', 'Pencil', '')}</div></header>
 <div class="mathGrid">
  <div class="mathWindow">
   <div class="mathModel" id="mathModel">
    <canvas class="mathGlass" aria-hidden="true"></canvas><canvas class="mathPaint" tabindex="0" role="img"></canvas>
    <div class="mathMode"><span class="mathChip"></span>
     <div class="mathViews">${btn('mathFront', '正視', 'ScanLine', 'ghost') + btn('mathDouble', '再拼一塊', 'FlipHorizontal2', 'ghost') + btn('mathReset', '重設', 'RotateCcw', 'only ghost')}</div>
    </div>
    <div class="mathHint"></div><output class="mathFocusAnswer" hidden></output>
   </div>
   <div class="mathAdjust">
    <div class="mathRangeRow"><label for="mathRange"></label><output for="mathRange" id="mathRead"></output></div>
    <div class="mathRuler">${btn('mathMove', '減少', 'Minus', 'only ghost', -1)}<input type="range" id="mathRange" aria-label="數值">${btn('mathMove', '增加', 'Plus', 'only ghost', 1)}</div>
    <div class="mathQuick"></div>
   </div>
  </div>
  <div class="mathAside">
   <section class="mathAsk"><div class="mathPrompt"><span></span>${btn('mathTry', '再次預測', 'RotateCcw', 'ghost')}</div>
    <h2></h2><p class="mathProblem"></p><div class="mathOptions"></div>
    <div class="mathExplain" aria-live="polite"></div>
    <div class="mathClue"></div></section>
   <button class="mathRelated" data-w="mathSet" aria-haspopup="dialog">
    <div><b>三題對照</b>${icon('ChevronRight')}</div>
    <div class="variationStrip"></div>
    <span>${icon('FileDown', 17)} 分開匯出題目和解答</span>
   </button>
  </div>
 </div></section>`
const tag = (what, who) => `<span class="mathCount">${what}</span> <b>${esc(who)}</b>`
const mini = (fig, step = 0, width = 85, opts = {}) =>
  diagram(fig, step, { width, mono: false, labels: true, grid: true, ...opts }).svg
const createSet = (api, rows) => ({ ...api.options(), at: 0, figures: rows.map((x) => x.fig) })
async function raster(svg, width) {
  const w = pxWidth(width),
    h = Math.round((w * 440) / 640)
  const sized = svg.replace(/width="[^"]+" height="[^"]+"/, 'width="' + w + '" height="' + h + '"')
  const im = new Image(),
    url = URL.createObjectURL(new Blob([sized], { type: 'image/svg+xml;charset=utf-8' }))
  try {
    im.src = url
    await im.decode()
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    c.getContext('2d').drawImage(im, 0, 0, w, h)
    const buffer = new Uint8Array(await (await pngFile(c)).arrayBuffer())
    c.width = c.height = 1
    return pngDensity(buffer, w, width)
  } finally {
    URL.revokeObjectURL(url)
  }
}
export function extend(bundle) {
  const api = bundle.drawingRoom()
  const editor = $('.artboard'),
    mast = $('.mast'),
    tools = $('#tools')
  editor.insertAdjacentHTML('beforebegin', stage)
  tools.insertAdjacentHTML(
    'afterbegin',
    btn('mathBook', '插圖冊', 'Library', 'ghost') +
      btn('mathSeries', '三題對照', 'GalleryHorizontalEnd', 'fill') +
      btn('mathExplore', '探索此圖', 'Move3D', 'pale')
  )
  const lab = $('#mathLab'),
    canvas = $('.mathPaint'),
    gl = $('.mathGlass'),
    box = $('#mathModel')
  const range = $('#mathRange'),
    button = (k) => $('[data-w="' + k + '"]')
  let fig = diagramFrom(location.hash) ?? initial(getKind(location.hash)),
    sub = lesson(fig)
  let view = { seen: false, front: false, pitch: 23, yaw: -29, twice: false },
    drag = null,
    pick = null,
    live = null,
    turn = 0,
    previousAngles = null
  let exploring = true,
    memo = '',
    pending = 0,
    dirty = false
  const dse = dseSession(
    lab,
    () => fig.kind,
    () => diagramCode(fig)
  )
  const glass = sphereInk(gl, schedule)
  function schedule() {
    if (!pending && exploring) pending = requestAnimationFrame(draw)
  }
  function draw() {
    pending = 0
    if (!exploring || !canvas.clientWidth || !canvas.clientHeight) return
    const scene = inkScene(canvas)
    live = fig.kind === 'circle' ? paintCut(scene, fig, view, glass) : math[fig.kind](scene, fig, view)
    gl.hidden = !live.gl
    box.dataset.ink = live.gl ? 'glass' : fig.kind === 'circle' ? (view.front ? 'front' : 'vector') : 'plane'
  }
  function replace(next, reset = true) {
    fig = structuredClone(next)
    if (reset) {
      cancelAnimationFrame(turn)
      turn = 0
      previousAngles = null
      pick = null
      view = { seen: false, front: false, pitch: 23, yaw: -29, twice: false }
      memo = ''
      // Keep topic codes independent of personal workbook contents.
    }
    sub = lesson(fig)
    redraw()
  }
  function showLab(use) {
    if (!use && dse.active()) dse.close()
    cancelAnimationFrame(turn)
    turn = 0
    previousAngles = null
    exploring = !!use
    lab.hidden = !use
    editor.hidden = use
    document.body.classList.toggle('exploring', use)
    button('mathExplore').hidden = use
    for (const k of ['mathBook', 'mathSeries']) button(k).hidden = !use
    for (const x of $$('[data-do=book],[data-do=output],[data-do=files]', mast)) x.hidden = use
    drag = null
    goTop()
    if (use) redraw()
  }
  function commit(rows) {
    try {
      const at = api.insert(rows)
      showLab(false)
      tell(
        rows.length === 1
          ? '第 ' + (at + 1) + ' 幅，可以繼續改圖。'
          : '已加入第 ' + (at + 1) + ' 至 ' + (at + rows.length) + ' 幅。'
      )
      return true
    } catch (err) {
      tell(err.message)
      return false
    }
  }
  function updateChoice() {
    const { kind, p } = fig,
      q = inquiry(fig),
      r = q.model
    const ready = view.seen
    const stageAnswer = $('.mathFocusAnswer')
    stageAnswer.hidden = !ready
    stageAnswer.textContent = ready ? q.key : ''
    $('.mathPrompt>span').innerHTML = tag(ready ? '解' : '估', ready ? '對照圖形' : '先作預測')
    button('mathTry').hidden = !ready
    $('.mathAsk h2').textContent = q.title
    $('.mathProblem').textContent = q.focus
    const opt = $('.mathOptions'),
      xp = $('.mathExplain'),
      clue = $('.mathClue')
    opt.hidden = ready
    xp.hidden = !ready
    if (!ready) {
      opt.innerHTML = q.items
        .map(
          ([a], i) =>
            `<button data-w="mathPick" data-v="${i}"><span>${'ABC'[i]}</span><b>${esc(a)}</b>${icon('ChevronRight', 17)}</button>`
        )
        .join('')
      xp.innerHTML = ''
      clue.innerHTML = btn('mathSee', '看解法', 'Eye', 'ghost')
    } else {
      let reply = ''
      if (pick !== null) reply = pick === q.correct ? '預測正確。' : q.items[pick][1]
      xp.innerHTML = `${reply ? '<div class="mathReply ' + (pick === q.correct ? 'right' : '') + '">' + esc(reply) + '</div>' : ''}<div class="answerLive"><b>${esc(q.key)}</b><p>${esc(q.reason)}</p></div>`
      clue.innerHTML = btn('mathSteps', '逐步看圖', 'ListChecks', 'pale')
    }
    clue.insertAdjacentHTML('afterbegin',btn('mathCompare','疊圖實驗','ChartNoAxesCombined','fill'))
  }
  function redraw() {
    lab.dataset.exercise=diagramCode(fig)
    const { kind, p } = fig,
      d = defs[kind]
    const top = button('mathMenu')
    if (!top.dataset.kind || top.dataset.kind !== kind) {
      top.innerHTML = icon(d[3], 25) + '<span>' + d[0] + '</span>' + icon('ChevronDown', 19)
      top.dataset.kind = kind
      top.setAttribute('aria-label', d[0] + '，轉換課題')
      lab.dataset.kind = kind
    }
    button('mathFront').hidden = kind !== 'circle'
    button('mathDouble').hidden = kind !== 'triangle'
    setText(button('mathFront'), view.front ? '立體' : '正視')
    setText(button('mathDouble'), view.twice ? '單一三角形' : '再拼一塊')
    $('.mathHint').textContent =
      kind === 'circle'
        ? view.front
          ? '正視圖　·　沿橙點移動直線 ℓ。'
          : '橙色切面　·　拖動橙點移動切面，拖球轉向。'
        : d[2]
    $('.mathChip').textContent = sub.chip
    $('.mathRangeRow label').textContent = sub.name
    const v = p[sub.key],
      value =
        kind === 'ray' && solve(fig).edge
          ? '臨界角 ≈ ' + fmt(v, 3) + '°'
          : fmt(v) + (sub.unit === 'cm' ? ' ' : '') + sub.unit
    const prompt =
      kind === 'circle'
        ? '垂距 ' + fmt(Math.abs(v)) + ' cm　·　' + (v > 0 ? '上方' : v < 0 ? '下方' : '圓心')
        : value
    $('#mathRead').textContent = prompt
    range.min = sub.min
    range.max = sub.max
    range.step = v === trim(v, 2) && Number.isInteger((v - sub.min) / sub.step) ? sub.step : 'any'
    range.value = v
    range.setAttribute('aria-label', sub.name)
    range.setAttribute('aria-valuetext', prompt)
    range.style.setProperty('--pct', ((v - sub.min) / (sub.max - sub.min)) * 100 + '%')
    for (const b of $$('[data-w=mathMove]')) b.disabled = b.dataset.v === '-1' ? v <= sub.min : v >= sub.max
    const keys = sub.prompts.map((x) => x[0]).join('.')
    if (memo !== keys) {
      memo = keys
      $('.mathQuick').innerHTML = sub.prompts
        .map(([name], i) => btn('mathPreset', name, '', 'ghost', i))
        .join('')
    }
    $$('[data-w=mathPreset]').forEach((b, i) => {
      b.setAttribute('aria-pressed', String(Object.entries(sub.prompts[i][1]).every(([k, q]) => p[k] === q)))
    })
    updateChoice()
    const list = examples(fig).rows
    const st = $('.variationStrip'),
      finger = JSON.stringify(list)
    if (st.dataset.last !== finger) {
      st.innerHTML = list.map(({ fig: f }) => '<span>' + mini(f, 0, 75) + '</span>').join('')
      st.dataset.last = finger
    }
    canvas.setAttribute(
      'aria-label',
      d[0] + '。' + sub.chip + '，' + sub.name + ' ' + prompt + '。方向鍵改數值，Home 重設。'
    )
    schedule()
  }
  function change(v, exact = false) {
    const { min, max, key, step } = sub
    v = clamp(v, min, max)
    if (!exact) {
      if (fig.kind === 'circle') {
        const t = [0, fig.p.r, -fig.p.r].find((n) => Math.abs(n - v) < (max - min) * 0.009)
        v = t === undefined ? Math.round(v * 10) / 10 : t
      } else if (key === 'i') {
        const t = critical(fig.p)
        v = t !== null && Math.abs(t - v) < 0.46 ? t : trim(v, 1)
      } else v = trim(Math.round(v / step) * step, 2)
    }
    if (key !== 'i' || Math.abs(v - (critical(fig.p) ?? -1)) > 1e-9) v = trim(v, 2)
    if (v === fig.p[key]) {
      range.value = v
      return
    }
    pick = null
    replace(editValue(fig, { [key]: clamp(v, min, max) }), false)
  }
  const nudge = (n) =>
    change(trim(fig.p[sub.key] + n * { d: 0.1, x: 0.1, k: 0.25, i: 0.1, θ: 1 }[sub.key], 2), true)
  range.oninput = () => change(+range.value)
  const key = (e) => {
    if (e.key === 'Home' && e.target === canvas) {
      e.preventDefault()
      replace(initial(fig.kind))
      return
    }
    if (!['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'].includes(e.key)) return
    e.preventDefault()
    nudge(['ArrowUp', 'ArrowRight'].includes(e.key) ? 1 : -1)
  }
  range.onkeydown = canvas.onkeydown = key
  const point = (e) => {
    const b = canvas.getBoundingClientRect()
    return [e.clientX - b.left, e.clientY - b.top]
  }
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || !live || e.button !== 0 || turn) return
    const start = point(e),
      hit = length(start, live.handle) < (e.pointerType === 'mouse' ? 23 : 35)
    if (!hit && fig.kind !== 'circle') return
    if (!hit && view.front) return
    canvas.setPointerCapture(e.pointerId)
    drag = { at: start, id: e.pointerId, lens: live, hit, yaw: view.yaw, pitch: view.pitch }
  }
  canvas.onpointermove = (e) => {
    if (!drag || e.pointerId !== drag.id) return
    const q = point(e),
      dx = q[0] - drag.at[0],
      dy = q[1] - drag.at[1]
    if (drag.hit) change(drag.lens.drag(dx, dy))
    else {
      view.yaw = clamp(drag.yaw + dx * 0.42, -74, 74)
      view.pitch = clamp(drag.pitch + dy * 0.31, -57, 66)
      schedule()
    }
  }
  canvas.onpointercancel =
    canvas.onlostpointercapture =
    canvas.onpointerup =
      () => {
        drag = null
      }
  new ResizeObserver(schedule).observe(box)
  function turnView() {
    if (turn) return
    if (reduced()) {
      view.front = !view.front
      redraw()
      return
    }
    const past = view.front
    const start = past ? [0, 0] : [view.yaw, view.pitch]
    const end = past ? previousAngles || [-29, 23] : [0, 0]
    if (!past) previousAngles = start
    const now = performance.now()
    view.front = false
    const loop = (t) => {
      const a = clamp((t - now) / 390, 0, 1),
        v = a * a * (3 - 2 * a)
      view.yaw = start[0] + v * (end[0] - start[0])
      view.pitch = start[1] + v * (end[1] - start[1])
      if (a < 1) {
        schedule()
        turn = requestAnimationFrame(loop)
      } else {
        turn = 0
        view.front = !past
        if (view.front) [view.yaw, view.pitch] = previousAngles
        redraw()
      }
    }
    turn = requestAnimationFrame(loop)
  }
  function topics() {
    const d = panel(
      '選課題',
      `<div class="mathFamilies">${names
        .map((k) => {
          const id = toCode(k)
          return `<button data-w="mathOpen" data-v="${id}" ${pressed(fig.kind === k)}>
    <span>${mini(initial(k), 3, 72)}</span><strong>${families[k].name}</strong>
    <small>${families[k].task}</small></button>`
        })
        .join('')}</div>`,
      'mathChooser'
    )
    on(
      {
        mathOpen: (id) => {
          d.close()
          replace(initial(getKind(id)))
        },
      },
      d
    )
  }
  function settings() {
    const family = families[fig.kind],
      fields = family.fields
    const d = panel(
      '改數值',
      `<div class="mathFields">${fields.map((f) => `<label><b>${f.name} ${f.unit}</b><input type="number" data-prop="${f.id}" value="${fig.p[f.id]}" min="${f.min}" max="${f.max}" inputmode="decimal" step="any"><span>${fmt(f.min)} 至 ${fmt(f.max)}</span></label>`).join('')}</div><p class="mathHelp">${family.hint}${fig.kind === 'graph' ? ' 斜率以 0.25 為單位。' : ''}</p><span role="alert" class="invalidMath"></span>`,
      'mathSettings',
      btn('mathApply', '套用', 'Check', 'fill')
    )
    function apply() {
      try {
        const props = {}
        for (const { id, name, min, max } of fields) {
          const el = $('[data-prop="' + id + '"]', d),
            x = el.valueAsNumber
          if (!Number.isFinite(x) || x < min || x > max)
            throw Error(name + ' 應介乎 ' + min + ' 至 ' + max + ' 之間。')
          if (['m', 'k'].includes(id) && !Number.isInteger(x * 4)) throw Error('請用 0.25 的倍數，例如 1.5。')
          props[id] = id === 'i' && Math.abs(x - (critical(props) ?? -1)) < 1e-9 ? x : trim(x, 2)
        }
        const f = editValue(fig, props)
        replace(f)
        d.close()
      } catch (err) {
        $('.invalidMath', d).textContent = err.message
      }
    }
    on({ mathApply: apply }, d)
    d.onkeydown = (e) => {
      if (e.key === 'Enter' && e.target.matches('input')) {
        e.preventDefault()
        apply()
      }
    }
  }
  function steps() {
    const s = solve(fig)
    const d = panel(
      families[fig.kind].name,
      `<div class="mathWalk"><div></div><p>${esc(s.ask)}</p><ol></ol></div>`,
      'mathSteps',
      btn('proofBack', '上一步', 'ArrowLeft') + btn('proofNext', '下一步', 'ArrowRight', 'fill')
    )
    let at = 1
    const page = () => {
      $('.mathWalk>div', d).innerHTML = mini(fig, at, 120)
      $('.mathWalk ol', d).innerHTML =
        s.steps
          .slice(0, at)
          .map((t) => '<li>' + esc(t) + '</li>')
          .join('') + (at === 3 ? '<li class="lastStep">' + esc(s.result) + '</li>' : '')
      $('[data-w=proofBack]', d).disabled = at === 1
      setText($('[data-w=proofNext]', d), at === 3 ? '完成' : '下一步')
    }
    on(
      {
        proofBack: () => {
          at--
          page()
        },
        proofNext: () => {
          if (at === 3) d.close()
          else {
            at++
            page()
          }
        },
      },
      d
    )
    page()
  }
  async function pagesForPractice(rows) {
    const items = []
    for (const { fig } of rows) {
      const code = diagramCode(fig)
      if (!code) throw Error('無法編成題碼')
      const href = classLink(location.href, 'figures', code)
      if (!href) {
        items.push({ code })
        continue
      }
      const c = document.createElement('canvas')
      paintQR(c, href)
      const png = new Uint8Array(await (await pngFile(c)).arrayBuffer())
      items.push({ code, png })
    }
    return items
  }
  function collection() {
    let boundary = false,
      answers = false,
      rows,
      book
    const d = panel(
      '三題對照',
      `${fig.kind === 'circle' ? '<div class="mathSetSwitch">' + btn('chooseSet', '比較弦長', '', 'ghost', 0) + btn('chooseSet', '比較交點', '', 'ghost', 1) + '</div>' : ''}
   <p class="mathSetNote"></p>
   <div class="mathThrees"></div>
   <div class="mathBookOpts">${btn('mathAnswers', '對照解答', 'Eye', 'ghost') + btn('mathThreeUse', '加入插圖冊', 'Library', 'ghost')}</div>
   <label class="wordPractice"><input type="checkbox" id="includePractice"><span><b>Word 每題附課後試做碼${classLink(location.href, 'figures', 'F01') ? '及 QR 碼' : ''}</b><small>學生開題後可查看解法。測考請留空。</small></span></label>
   <p class="mathSetDetail">壓縮檔內有兩份 Word，每份三題。題目版有作答位置，教師版另有步驟和解答。請用繁體中文字型，列印選原大。</p><div class="mathSetReport" role="status"></div>`,
      'mathTriplet',
      btn('mathThreePaper', '列印', 'Printer') +
        btn('mathThreeExport', 'SVG', 'Image', '', 'svg') +
        btn('mathThreeExport', '下載 Word', 'FileDown', 'fill', 'docx')
    )
    function drawSet() {
      const group = examples(fig, boundary)
      rows = group.rows
      book = createSet(api, rows)
      $$('[data-w=chooseSet]', d).forEach((b, i) => b.setAttribute('aria-pressed', String(!!i === boundary)))
      $('.mathSetNote', d).textContent = group.note
      setText($('[data-w=mathAnswers]', d), answers ? '只看題目' : '對照解答')
      $('.mathThrees', d).innerHTML = rows
        .map(({ fig: f }, j) => {
          const r = solve(f)
          return `<button data-w="mathSelectOne" data-v="${j}" aria-label="開啟${'甲乙丙'[j]}題">
     <strong>${'甲乙丙'[j]}</strong><span>${mini(f, answers ? 3 : 0, 90, book)}</span>
     <div><b>${esc(answers ? r.result : r.ask)}</b><small>開啟此題 ${icon('ArrowUpRight', 15)}</small></div>
    </button>`
        })
        .join('')
    }
    const busy = (b) => $$('button:not([data-w=wDismiss]),input', d).forEach((x) => (x.disabled = b))
    on(
      {
        chooseSet: (n) => {
          boundary = !!+n
          drawSet()
        },
        mathAnswers: () => {
          answers = !answers
          drawSet()
        },
        mathThreeUse: () => {
          if (commit(rows.map((t) => t.fig))) d.close()
        },
        mathSelectOne: (k) => {
          d.close()
          replace(rows[+k].fig)
        },
        mathThreePaper: () => {
          d.close()
          api.printPage(book, [0, 3], true)
        },
        mathThreeExport: async (format) => {
          const report = $('.mathSetReport', d)
          busy(true)
          try {
            report.textContent = '準備題圖…'
            const practice = format === 'docx' && $('#includePractice', d).checked
            const references = practice ? await pagesForPractice(rows) : undefined
            const f = await publish(
              book,
              { steps: [0, 3], format, all: true, references },
              async (...args) => {
                if (!d.open) throw Error('已取消')
                return raster(...args)
              },
              (a, b) => (report.textContent = '已整理 ' + a + ' / ' + b + ' 幅')
            )
            if (d.open) {
              dl(
                families[fig.kind].name + '-三題對照-' + (practice ? '附試做碼-' : '') + format + '.zip',
                f.bytes,
                f.mime
              )
              report.textContent = '已要求下載。請只向學生派發「題目」版本。'
            }
          } catch {
            report.textContent = '未能準備檔案。可改用 SVG 或列印。'
          } finally {
            busy(false)
          }
        },
      },
      d
    )
    drawSet()
  }
  on({
    mathMenu: topics,
    mathCompare: () => scan(fig,next=>{pick=null;replace(next,false)}),
    mathSettings: settings,
    mathMove: (n) => nudge(+n),
    mathSeries: collection,
    mathSet: collection,
    mathBook: () => showLab(false),
    mathExplore: () => {
      replace(api.current())
      showLab(true)
    },
    mathCommit: () => commit([fig]),
    mathSteps: steps,
    mathReset: () => replace(initial(fig.kind)),
    mathPreset: (k) => {
      pick = null
      replace(editValue(fig, sub.prompts[+k][1]), false)
    },
    mathFront: turnView,
    mathDouble: () => {
      view.twice = !view.twice
      redraw()
    },
    mathPick: (n) => {
      pick = +n
      view.seen = true
      redraw()
    },
    mathSee: () => {
      pick = null
      view.seen = true
      redraw()
    },
    mathTry: () => {
      view.seen = false
      view.twice = false
      pick = null
      redraw()
    },
  })
  window.addEventListener('hashchange', () => {
    const exam = exerciseFor(location.hash)
    if (exam) {
      if (!exploring) showLab(true)
      dse.open(examCode(exam), false)
      return
    }
    const seed = diagramFrom(location.hash)
    if (seed) {
      dse.close(false)
      replace(seed)
      showLab(true)
    }
  })
  window.addEventListener(
    'keydown',
    (e) => {
      if (!exploring || (!e.ctrlKey && !e.metaKey) || $('dialog[open]')) return
      if (dse.active()) {
        if (['s', 'z'].includes(e.key.toLowerCase())) e.stopImmediatePropagation()
        return
      }
      if (e.key.toLowerCase() === 's') {
        e.preventDefault()
        e.stopImmediatePropagation()
        commit([fig])
        $('[data-do=files]').click()
      }
      if (e.key.toLowerCase() === 'z') {
        e.stopImmediatePropagation()
      }
    },
    true
  )
  showLab(true)
  const exam = exerciseFor(location.hash || document.body.dataset.exam)
  if (exam) dse.open(examCode(exam), false)
  return {
    getCode: () => dse.code() || diagramCode(exploring ? fig : api.current()),
    prepare: () => {
      if (dse.active()) return dse.prepare()
      if (!exploring) {
        replace(api.current())
        showLab(true)
      }
    },
    leave: () => {
      dse.leave()
      drag = null
    },
  }
}
