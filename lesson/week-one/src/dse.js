import publication from '../../release.json' with { type: 'json' }
import {
  $,
  $$,
  icon,
  btn,
  on,
  panel,
  esc,
  clamp,
  goTop,
  printPaper,
  reduced,
  tell,
  brand,
  dl,
  confirmBox,
} from './dom.js'
import {examCode, exerciseFor, practiceFile, practiceKey, serialisePractice, restorePractice, practiceEvidence, typedValue} from './dse-practice.js'
import { keeps, keptChanged } from '../../kept.mjs'
import {downloadReceipt} from '../../first-five/src/download-receipt.js'
import { replaceHash, titleFor } from './diagram-navigation.js'
import { dseTexts } from './dse-words.js'
import { panes } from './dse-views.js'
import { folding } from './dse-fold.js'
import { foldPrompt } from './dse-fold-words.js'
import { canFold } from './dse-fold-geometry.js'
import { spatial } from './dse-space.js'
import { sphereInk } from './cut.js'
import { assess, codes, codeOf, entryFor, parameter, question, sameValue, words } from './dse-maths.js'
import { animateDrawing, readingActions, readingState, readingText, sequence } from './dse-read.js'
import { illustrate } from './dse-scenes.js'
import { bodyText, finalKey, marks, selection, paper, sources, examDrawing } from './dse-paper.js'
import { fmt } from '../../first-five/src/relations.js'

const { subject: dseSubject } = dseTexts
const blank = () => ({ answer: [], selected: null, reply: null, seen: false, solved: false })
const fresh = () => ({ mode: 'solid', yaw: -25, pitch: 27 })
const press = (v) => 'aria-pressed="' + !!v + '"'
const option = (act, caption, val, selected) => btn(act, caption, '', 'ghost', val, press(selected))
const tool = (act, caption, symbol, only = false) =>
  btn(act, caption, symbol, (only ? 'only ' : '') + 'ghost')
const setLabel = (b, c) => {
  b.title = c
  b.setAttribute('aria-label', c)
}
const markLang = (d, lang, t) => {
  d.lang = lang
  setLabel($('[data-w=wDismiss]', d), t.close)
}
export function dseSession(lab, getTopic, restoreCode) {
  const root = document.createElement('section')
  root.id = 'examLab'
  root.hidden = true
  lab.append(root)
  const free = [$('.mathBar', lab), $('.mathGrid', lab), $('[data-w=mathBook]'), $('[data-w=mathSeries]')]
  const entry = $('[data-w=mathDse]')
  const answers = new Map()
  const receipt=downloadReceipt('practice')
  let baseline='[]', pendingPractice=false
  function practiceChanged() {
    pendingPractice=serialisePractice(answers)!==baseline
    receipt.change(pendingPractice)
  }
  /** The answers are others, and not only their file is saved. */
  function answered() {
    practiceChanged()
    keptChanged()
  }
  window.addEventListener('beforeunload',e=>{
    if(!receipt.unsaved())return
    e.preventDefault()
    e.returnValue=''
  })
  function savePractice(){
    const rows=serialisePractice(answers)
    const data=JSON.stringify(practiceFile(answers,examCode(q)))
    // Only issue a receipt for a file the same reader can reopen.
    try { restorePractice(data) } catch { return tell(t.practiceInvalid) }
    dl('Open-Starling-365-'+publication.day+'-'+q.id+(isEn()?'-Practice.json':'-我的練習.json'),data,'application/json')
    const asks=receipt.request(()=>{
      if(serialisePractice(answers)===rows){baseline=rows;practiceChanged()}
    })
    if(!asks)tell(isEn()?'Check your Downloads.':'請在「下載項目」查看練習檔。')
  }
  /** In the place of every answer there is. */
  function putAnswers(saved){
    answers.clear()
    for(const [key,value] of saved.answers)answers.set(key,value)
  }
  /** Where the current question has an answer, the page shows it. */
  const showAnswer=()=>{if(response.selected!==null||response.answer.some(Boolean))fullQuestion(true)}
  keeps('practice',{
    data:()=>practiceFile(answers,q&&examCode(q)),
    read:input=>restorePractice(JSON.stringify(input)),
    begun:()=>serialisePractice(answers)!=='[]',
    put(saved){
      putAnswers(saved)
      practiceChanged()
      if(!active||project)return
      open(examCode(q),false,false)
      showAnswer()
    },
  })
  function readPractice(){
    const chooser=document.createElement('input')
    chooser.type='file'
    chooser.onchange=async()=>{
      const file=chooser.files?.[0]
      if(!file)return
      try{
        if(file.size>2e6)throw Error('Size')
        const saved=restorePractice(await file.text())
        if(!active||project)return
        if(pendingPractice&&!await confirmBox(isEn()?'Open this practice file?':'開啟這份練習檔？',isEn()?'Unsaved attempts will be replaced.':'現有未儲存的練習答案會被取代。',isEn()?'Open':'開啟'))return
        putAnswers(saved)
        baseline=serialisePractice(answers)
        answered()
        open(saved.current)
        showAnswer()
        tell(isEn()?'Attempts restored. Check the answers again.':'已重開練習。可重新核對答案。')
      }catch{tell(isEn()?'Choose a practice file from this activity.':'請選擇「我的練習」儲存的檔案。')}
    }
    chooser.click()
  }
  function practicePanel(){
    if(project)return
    pause()
    const english=isEn(), items=JSON.parse(serialisePractice(answers))
    const text=practiceEvidence(q,response)
    const d=panel(english?'My practice':'我的練習',
      '<p class="epHelp">'+(english?'Your practice file keeps your answers across questions.':'練習檔會保留各題的作答內容，供你下次繼續。')+'</p>'+
      '<div class="epFiles">'+btn('exStore',english?'Save practice':'儲存練習','Save','fill')+btn('exRecover',english?'Open practice':'重開練習','FolderOpen','pale')+'</div>'+
      '<h3>'+esc(q.id)+'　'+(english?'My answer':'我的答案')+'</h3><p>'+esc(text||(english?'Try this question first.':'請先作答。'))+'</p>'+
      (items.length?'<h3>'+(english?'My attempts':'已作答的練習')+'　'+items.length+'</h3><div class="epList">'+items.map(([key],i)=>{
        const [id,n]=key.split('@'), item=question(id,lang,n===undefined?undefined:+n)
        return btn('exRevisit',id+(item.live?' · '+item.symbol+' '+item.given+' '+item.unit:''),'','ghost',i)
      }).join('')+'</div>':''),
      'epDialog')
    on({
      exStore:()=>{d.close();savePractice()},
      exRecover:()=>{d.close();readPractice()},
      exRevisit:i=>{
        const [id,n]=items[+i][0].split('@')
        d.close()
        open(examCode(question(id,lang,n===undefined?undefined:+n)))
        fullQuestion(true)
      },
    },d)
  }
  let lang = document.documentElement.lang === 'en' ? 'en' : 'zh-HK',
    t = words(lang),
    q,
    response
  let focus = -1,
    target = -1,
    hint = false,
    step = 0,
    z,
    drag,
    view = fresh(),
    last,
    board = null,
    active = false
  let renderId = 0,
    turnId = 0,
    project = null
  let read = 0,
    reveal = false,
    playing = false,
    timer = 0
  const b = (w) => $('[data-w="' + w + '"]', root)
  const select = (s) => $(s, root)
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  canvas.className = 'exGlass'
  const sizeWatch = new ResizeObserver(schedule)
  const deck = panes(root, schedule, pause)
  const fold = folding(root, schedule, leaveFold)
  root.dataset.subject = dseSubject.id
  let category = 'all'
  const isEn = () => lang === 'en'
  function updateEntry() {
    entry.innerHTML =
      icon('GraduationCap', 20) +
      '<span>DSE</span><span class="exLong">' +
      esc(t.short + ' · ' + t.subject) +
      '</span>'
    setLabel(entry, t.enter + ' · ' + t.subject)
    entry.lang = lang
  }
  updateEntry()
  function pause() {
    fold.pause()
    clearTimeout(timer)
    timer = 0
    if (!playing) return
    playing = false
    if (active && read >= 0) readingState(root, q, t, read, false)
  }
  function stop() {
    pause()
    cancelAnimationFrame(renderId)
    cancelAnimationFrame(turnId)
    renderId = turnId = 0
    drag = null
  }
  function close(changeHash = true) {
    if (!active) return
    fold.take()
    stop()
    sizeWatch.disconnect()
    active = false
    project = null
    root.hidden = true
    document.body.classList.remove('examOpen')
    free.forEach((el) => (el.hidden = false))
    if (changeHash) replaceHash(restoreCode())
    goTop()
    entry.focus({ preventScroll: true })
  }
  function newView(at = 0) {
    stop()
    read = at
    focus = at >= 0 && at < 3 ? at : -1
    target = at >= 3 ? at - 3 : -1
    reveal = read >= 0
    step = 0
    hint = false
    view = fresh()
    z = q.start
  }
  function identify() {
    root.dataset.exercise = examCode(q)
    titleFor(root.dataset.exercise, t.enter + ' · ' + t.subject)
  }
  function useQuestion(item) {
    q = item
    z = q.start
    identify()
    const key = practiceKey(q)
    if (project) response = blank()
    else {
      if (!answers.has(key)) answers.set(key, blank())
      response = answers.get(key)
    }
  }
  function open(id, sync = true, jump = true) {
    const next = exerciseFor(id,lang)
    if (!next) return
    const pose = fold.take()
    const compare = pose && next.code === q.code && q.id !== next.id
    pause()
    useQuestion(next)
    if (!menuCodes().includes(q.code)) category = 'all'
    active = true
    // A student comparing the original and its variant should be able to
    // watch the same edge in the same pose, at the new measurement.
    newView(compare ? read : 0)
    if (compare) fold.load({ ...pose, id: next.id })
    if (sync) replaceHash(examCode(q))
    document.body.classList.add('examOpen')
    free.forEach((el) => (el.hidden = true))
    root.hidden = false
    render()
    if (jump) goTop()
  }
  function setLanguage(value) {
    if (lang === value) return
    lang = value
    t = words(lang)
    updateEntry()
    if (!active) return
    pause()
    q = question(q.id, lang, z)
    render()
  }
  queueMicrotask(() => {
    const host = $('dd365-bar')
    if (!host) return
    root.dataset.hosted = 'true'
    const sync = () => setLanguage(host.lang === 'en' ? 'en' : 'zh-HK')
    sync()
    new MutationObserver(sync).observe(host, { attributes: true, attributeFilter: ['lang'] })
  })
  function navigation() {
    return (
      '<div class="exNav">' +
      tool('exPrev', t.previous, 'ChevronLeft', true) +
      '<button type="button" class="exPicker" data-w="exChoose" aria-haspopup="dialog" aria-label="' +
      t.menu +
      ' ' +
      q.id +
      '">' +
      icon('LayoutGrid') +
      '<b>' +
      q.id +
      '</b><span>' +
      (category === 'all'
        ? '/ ' + codes.length
        : category === 'fold'
          ? t.foldTopics
          : category === 'space'
            ? '3D'
            : '2D') +
      '</span>' +
      icon('ChevronDown', 17) +
      '</button>' +
      tool('exNext', t.next, 'ChevronRight', true) +
      '</div>'
    )
  }
  function render() {
    const origin = document.activeElement
    const action = root.contains(origin) ? origin.dataset.w : ''
    stop()
    last = null
    root.lang = lang
    root.dataset.code = q.id
    identify()
    root.dataset.kind = q.kind
    root.dataset.present = !!project
    const cuts = q.code === 'E01'
    const rooms = deck.markup(q, t)
    root.innerHTML = `
      <div class="exTop">
        <div class="exBrand"><span>${brand}</span><div><small>Open Starling 365　/　${publication.day}</small><b>${t.enter}<span class="exSubject" aria-label="${t.subject}">${dseSubject.label}</span></b></div></div>
        ${navigation()}
        <div class="exTools">
          ${project?'':tool('exPractice',isEn()?'My practice':'我的練習','NotebookPen')}
          ${tool('exLeave', t.back, 'Move3D') + tool('exPrint', t.print, 'Printer') + tool('exTeach', t.teacher, 'BookOpen', true) + tool('stage', t.projection, 'Maximize', true)}
          <button class="exLang" type="button" data-w="exLang" title="${t.language}" aria-label="${t.language}">${t.lang}</button>
        </div>
      </div>
      <div class="exGrid">
        <div class="exStage">
          <div class="exBoard">
            <div class="exHud">
              <span class="exStatus"></span>
              ${rooms.tabs}
              <button type="button" data-w="exHint" class="exGuide">${icon('Lightbulb', 18)}<span></span></button>
              <span class="exBuildCount" hidden></span>
            </div>
            ${rooms.deck}
            <div class="exCaption" aria-live="polite"><div></div></div>
          </div>
          <div class="exControls">
            <div class="exCompareHead">
              <div class="exValue"><label for="exDial"></label><input type="text" id="exNumber" inputmode="decimal" autocomplete="off" maxlength="10" placeholder="?" title="${t.current}"><span></span></div>
              <span></span>${tool('exReset', t.reset, 'RotateCcw')}
            </div>
            <div class="exSlider">${tool('exMinus', t.decrease, 'Minus', true)}
              <input type="range" min="${q.min}" max="${q.max}" step="${q.tick}" id="exDial" value="${z}">
              ${tool('exPlus', t.increase, 'Plus', true)}</div>
          </div>
          <div class="exDerive" hidden></div>
        </div>
        <div class="exPanel">
          <div class="exRead">
            <div class="exMeta"><span>${q.choices ? t.paper2 : t.paper1}　·　${marks(q, t)}</span>
              <div class="exVersion">${option('exPair', t.base, '0', !q.version) + option('exPair', t.twin, '1', q.version)}</div>
            </div>
            <h2></h2>
            <div class="exPrompt"></div>
          </div>
          <div class="exResponse"></div>
        </div>
      </div>
      <div class="exSource"><span>${t.notice}</span><span>${t.results}</span></div>`
    const box = select('.exPicture')
    box.prepend(canvas)
    if (cuts && !board) board = sphereInk(canvas, schedule)
    bind(box)
    sizeWatch.disconnect()
    sizeWatch.observe(box)
    fold.mount(q, sizeWatch)
    deck.observe(
      sizeWatch,
      (line, hit) => {
        if (read >= 0 && line != null) moveToLine(+line)
        else if (hit != null) focusCue(+hit)
      },
      !!project,
    )
    prompt()
    controls()
    reflect()
    if (action === 'exPair') {
      select('[data-w=exPair][data-v="' + q.version + '"]')?.focus({ preventScroll: true })
    } else if (action === 'exCheck') {
      b('exChoose').focus({ preventScroll: true })
    } else if (['exChoose', 'exNext', 'exPrev', 'exLang', 'exSwap'].includes(action)) {
      b(action)?.focus({ preventScroll: true })
    }
  }
  function prompt() {
    root.dataset.read = read
    root.dataset.build = read >= 0
    select('.exRead h2').textContent = q.title
    select('.exPrompt').innerHTML =
      read >= 0
        ? readingText(q, t)
        : '<div class="exFullHead">' +
          btn('exRead', t.build, 'BookOpen', 'ghost') +
          (q.live ? '<span>' + icon('Check', 16) + t.linked + '</span>' : '') +
          '</div>' +
          bodyText(q)
    $$('.exTerm', root).forEach((el, i) => {
      el.dataset.changed = String(q.live && i === q.link)
    })
  }
  function contrast() {
    return (
      '<button type="button" data-w="exContrast" class="exCompareLink" aria-haspopup="dialog"><span>' +
      icon('FlipHorizontal2', 18) +
      ' ' +
      (q.live ? t.originals : t.other) +
      '</span><b>' +
      esc(q.live ? t.changedPrompt : q.change) +
      '</b>' +
      icon('ChevronRight', 18) +
      '</button>'
    )
  }
  function controls() {
    const body = select('.exResponse')
    if (read >= 0) {
      body.innerHTML = readingActions(t)
      body.oninput = body.onkeydown = null
      return
    }
    if (step) {
      const detail = q.steps[step - 1]
      body.innerHTML = `<div class="exSteps">
        <div class="exProgress"><b>${t.step}　${step} / 3</b>${[1, 2, 3].map((n) => '<i class="' + (step >= n ? 'filled' : '') + '"></i>').join('')}</div>
        <div class="exWhy" aria-live="polite">${esc(detail.why)}</div>
        ${step === 3 ? '<div class="exFinal">' + esc(finalKey(q)) + '</div>' : ''}
        </div>${step === 3 ? contrast() : ''}<div class="exAction"><div class="exStepButtons">
        ${btn('exBack', step === 1 ? t.try : t.stepBack, 'ArrowLeft', 'ghost')}
        ${step === 3 ? btn('exSwap', q.version ? t.pickBase : t.pickTwin, 'FlipHorizontal2', 'fill') : btn('exForward', t.stepNext, 'ArrowRight', 'fill')}
        </div>${step === 1 ? '' : btn('exTry', t.try, 'RotateCcw', 'ghost')}</div>`
      return
    }
    const answer = q.choices
      ? '<div class="exChoices" role="group" aria-label="' +
        t.options +
        '">' +
        q.choices
          .map(
            (str, i) =>
              '<button type="button" data-w="exChoice" data-v="' +
              i +
              '" ' +
              press(response.selected === i) +
              '><b>' +
              'ABCD'[i] +
              '</b><span>' +
              esc(str) +
              '</span></button>',
          )
          .join('') +
        '</div>'
      : '<div class="exFields">' +
        q.labels
          .map(
            (str, i) =>
              '<label><span>' +
              esc(str) +
              ' =</span><input type="text" inputmode="decimal" autocapitalize="off" autocomplete="off" maxlength="18" data-index="' +
              i +
              '" value="' +
              esc(response.answer[i] || '') +
              '" aria-label="' +
              esc(str + ' ' + q.units[i]) +
              '"><small>' +
              esc(q.units[i]) +
              '</small></label>',
          )
          .join('') +
        '</div>'
    body.innerHTML = `${project ? '<div class="exSafe">' + icon('Presentation') + t.safe + '</div>' + (q.choices ? answer : '') : (q.choices ? '' : '<div class="exAsk">' + t.inputs + '</div>') + answer}
      <div class="exReply" role="status" hidden></div>
      <div class="exAction"><div class="exStepButtons">${
        btn('exExplain', t.explain, 'ListChecks', project ? 'fill' : 'pale') +
        (project ? '' : btn('exCheck', t.check, 'Check', 'fill'))
      }</div></div>${contrast()}`
    body.oninput = (e) => {
      if (!e.target.matches('input[data-index]')) return
      const value = typedValue(e.target.value)
      if(value !== e.target.value)e.target.value = value
      response.answer[Number(e.target.dataset.index)] = value
      if(!project)answered()
      response.reply = null
      displayCheck()
    }
    body.onkeydown = (e) => {
      if (e.key === 'Enter' && e.target.matches('input') && !e.isComposing) {
        e.preventDefault()
        const next = $$('input', body).find((x) => !x.value.trim())
        if (next && next !== e.target) next.focus()
        else b('exCheck')?.click()
      }
    }
    displayCheck()
  }
  function displayCheck() {
    const r = response.reply,
      reply = select('.exReply')
    if (!reply) return
    reply.hidden = !r
    if (!r) reply.textContent = ''
    else if (r.missing) reply.textContent = q.choices ? t.choose : t.numbers
    else if (r.ok) reply.textContent = t.correct
    else if (r.retryPart >= 0) {
      const fields = r.fields.map((correct, i) => q.labels[i] + ' ' + (correct ? t.rightField : t.wrongField))
      reply.textContent = fields.join('　·　') + '　' + q.trap
    } else reply.textContent = t.wrong + ' ' + q.trap
    reply.classList.toggle('ok', !!r?.ok)
    $$('[data-w=exChoice]', root).forEach((el, i) => {
      el.setAttribute('aria-pressed', String(i === response.selected))
      el.dataset.feedback = r && !r.missing && response.selected === i ? String(r.ok) : ''
    })
    $$('.exFields input', root).forEach((el, i) => {
      const ok = r?.fields[i]
      el.dataset.feedback = ok == null ? '' : String(ok)
      el.setAttribute('aria-invalid', String(ok === false))
    })
    if (b('exCheck')) {
      b('exCheck').innerHTML = r?.ok
        ? icon('ArrowRight') + '<span>' + t.next + '</span>'
        : icon('Check') + '<span>' + t.check + '</span>'
      setLabel(b('exCheck'), r?.ok ? t.next : t.check)
    }
  }
  function schedule() {
    if (active && !renderId) renderId = requestAnimationFrame(draw)
  }
  function draw() {
    renderId = 0
    if (!active) return
    if (fold.draw(q, view)) {
      const readout = select('.exCompareHead>span')
      const value = q.live ? q.cues[q.link].text : t.adjust
      if (readout.textContent !== value) readout.textContent = value
      reveal = false
      return
    }
    const box = select('.exPicture')
    const w = box.clientWidth,
      h = box.clientHeight
    const state = { z, focus, target, step, read, view, hint }
    const visible = deck.model() && w && h
    if (visible) {
      const previous = last
      last = illustrate(q, { w, h, ...state, glass: board })
      canvas.hidden = !last.gl
      const svg = select('.exSvg')
      if (last.svg !== previous?.svg || reveal) svg.innerHTML = last.svg
      if (reveal) animateDrawing(svg, read)
    } else {
      last = null
      canvas.hidden = true
      select('.exSvg').replaceChildren()
    }
    const readout = select('.exCompareHead>span')
    const showGiven = (read >= 0 && read !== q.link && innerWidth < 835) || q.code === 'E06'
    readout.textContent = q.live
      ? showGiven
        ? q.cues[q.link].text
        : t.linked
      : read >= 0
        ? t.adjust
        : !visible
          ? t.changeTip
          : spatial(q.code) && view.mode === 'solid'
            ? t.rotateTip
            : view.mode === 'disk'
              ? t.moveHint
              : t.drag
    box.setAttribute(
      'aria-label',
      [
        q.title,
        read >= 0 ? sequence(q)[read].replace(/[\[\]]/g, '') : '',
        step ? q.steps[step - 1].math : caption(),
      ]
        .filter(Boolean)
        .join('. '),
    )
    deck.draw(q, state, reveal, box.getAttribute('aria-label'))
    reveal = false
  }
  function caption() {
    if (read >= 0) return read < 3 ? q.cues[read].note : q.targets[read - 3]
    if (target >= 0) return q.targets[target]
    if (step) return focus >= 0 ? t.illustrate + ' · ' + q.cues[focus].text : t.solutionHint
    if (q.code === 'E01' && view.mode === 'disk') return t.diskNote
    if (hint) return q.hint
    return focus >= 0 ? q.cues[focus].note : t.prompt
  }
  function reflect() {
    root.dataset.step = step
    root.dataset.read = read
    root.dataset.build = read >= 0
    const changed = q.live
    root.dataset.moved = changed
    $$('[data-w=exPair]', root).forEach((el) =>
      el.setAttribute('aria-pressed', String(!changed && +el.dataset.v === q.version)),
    )
    root.dataset.mode = view.mode
    select('.exControls').hidden = !!step
    select('.exDerive').hidden = !step
    const progress = select('.exBuildCount')
    progress.hidden = read < 0
    if (read >= 0) {
      progress.textContent = read + 1 + ' / ' + sequence(q).length
      readingState(root, q, t, read, playing)
    }
    if (step) {
      select('.exDerive').innerHTML =
        '<small>' + t.step + '　0' + step + '</small><strong>' + esc(q.steps[step - 1].math) + '</strong>'
    }
    $$('.exTerm', root).forEach((el) => el.setAttribute('aria-pressed', String(+el.dataset.v === focus)))
    $$('.exFind', root).forEach((el) => {
      el.setAttribute('aria-pressed', String(+el.dataset.v === target))
      el.disabled = !!step
    })
    $$('[data-w=exView]', root).forEach((el) => {
      el.setAttribute('aria-pressed', String(el.dataset.v === view.mode))
      el.disabled = el.dataset.v === 'disk' && read === 0
    })
    const guide = b('exHint')
    guide.hidden = !!step || read >= 0
    guide.setAttribute('aria-pressed', String(hint))
    $('span', guide).textContent = hint ? t.clearHint : t.reveal
    setLabel(guide, hint ? t.clearHint : t.reveal)
    const dial = select('#exDial')
    const angleToSurface = q.code === 'E09' && q.version
    const low = angleToSurface ? 90 - q.max : q.min,
      high = angleToSurface ? 90 - q.min : q.max
    const value = q.given
    dial.min = low
    dial.max = high
    dial.value = value
    dial.style.setProperty('--at', ((value - low) / (high - low)) * 100 + '%')
    const home = angleToSurface ? 90 - q.origin : q.origin
    dial.style.setProperty('--original', ((home - low) / (high - low)) * 100 + '%')
    const title =
      q.code === 'E04' || q.code === 'E05'
        ? t.slopes + ' k'
        : q.code === 'E09'
          ? angleToSurface
            ? t.toSurface
            : t.toNormal + ' θ'
          : q.symbol
    const number = select('#exNumber')
    const shown = q.unknown && !angleToSurface ? '' : String(value)
    const name = title + ' = ' + (shown ? fmt(value) + q.unit : '?')
    number.value = shown
    number.style.setProperty('--digits', Math.max(2.25, shown.length + 0.85) + 'ch')
    number.setAttribute('aria-label', t.current + ' · ' + title + ' ' + q.unit)
    number.title = t.current + ' (' + fmt(low) + ' – ' + fmt(high) + ')'
    select('.exCompareHead label').textContent = title + ' ='
    select('.exValue span').textContent = q.unit
    dial.setAttribute('aria-valuetext', name)
    b('exMinus').disabled = value <= low
    b('exPlus').disabled = value >= high
    const status = select('.exStatus')
    status.textContent = changed ? t.moving : step ? t.step : t[q.kind]
    const note = select('.exCaption div')
    const line = caption()
    const symbol = hint ? 'Lightbulb' : focus >= 0 || target >= 0 ? 'LocateFixed' : 'MousePointer2'
    note.innerHTML = icon(symbol, 19) + '<span>' + esc(line) + '</span>'
    note.dataset.cue = hint ? '' : target >= 0 ? 'goal' : focus
    schedule()
  }
  function moveToLine(i, auto = false) {
    if (i < 0 || i >= sequence(q).length) return
    if (fold.active() && i < 2) fold.end(false)
    if (!auto) pause()
    const entering = read < 0
    reveal = i >= read
    read = i
    step = 0
    focus = i < 3 ? i : -1
    target = i >= 3 ? i - 3 : -1
    hint = false
    if (view.mode === 'disk' && i < 3) view.mode = 'solid'
    if (entering) {
      prompt()
      controls()
    }
    reflect()
    if (entering) {
      b('exLater')?.focus({ preventScroll: true })
      if (innerWidth < 835) select('.exRead').scrollIntoView({ block: 'start' })
    }
  }
  function fullQuestion(answer = false) {
    pause()
    reveal = false
    read = -1
    target = focus = -1
    hint = false
    prompt()
    controls()
    reflect()
    const button = answer ? b('exChoice') || select('.exFields input') || b('exExplain') : b('exRead')
    if (button && (!button.matches('input') || innerWidth >= 835)) button.focus({ preventScroll: true })
    if (innerWidth < 835)
      select(answer ? '.exResponse' : '.exRead').scrollIntoView({ block: answer ? 'nearest' : 'start' })
  }
  function nextLine() {
    if (read === sequence(q).length - 1) fullQuestion(true)
    else moveToLine(read + 1)
  }
  function play() {
    if (playing) return pause()
    if (read === sequence(q).length - 1) moveToLine(0)
    playing = true
    const advance = () => {
      if (read === sequence(q).length - 1) return pause()
      const line = sequence(q)[read]
      const duration = clamp(line.length * (isEn() ? 76 : 162) + 1600, 4200, 10000)
      timer = setTimeout(() => {
        if (!playing || !active || $('dialog[open]') || document.hidden) return pause()
        moveToLine(read + 1, true)
        advance()
      }, duration)
    }
    reflect()
    advance()
  }
  function resetQuestion() {
    pause()
    useQuestion(question(q.id, lang))
    replaceHash(examCode(q))
    newView(read)
    prompt()
    controls()
    reflect()
  }
  function find(i) {
    if (step || i < 0 || i >= q.targets.length) return
    target = target === i ? -1 : i
    hint = false
    focus = -1
    if (q.code === 'E01' && target === 1 && !deck.flat()) changeView('disk')
    reflect()
  }
  function focusCue(i) {
    if (i < 0 || i >= q.cues.length) return
    if (read >= 0) return moveToLine(i)
    target = -1
    focus = focus === i ? -1 : i
    if (!step) {
      hint = false
      if (view.mode === 'disk' && i !== 1) view.mode = 'front'
    }
    reflect()
    if (!reduced()) {
      select('.exCaption div').animate(
        [
          { opacity: 0.35, transform: 'translateY(3px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 200 },
      )
    }
  }
  function slide(value) {
    if (step || !Number.isFinite(value)) return
    pause()
    const n = parameter(q, value)
    if (sameValue(z, n)) {
      select('#exDial').value = q.given
      return
    }
    useQuestion(question(q.id, lang, n))
    replaceHash(examCode(q), !!drag || select('#exDial').matches(':active'))
    reveal = false
    if (read >= 0) {
      // Advance to the given being changed, but never erase a later construction.
      if (read < q.link) read = q.link
      if (view.mode === 'disk' && read === 2) view.mode = 'solid'
      focus = read < 3 ? read : -1
      target = read >= 3 ? read - 3 : -1
    } else if (target < 0 && !hint) {
      focus = q.link
    }
    // Leave the slider, picture and captured pointer intact while rebuilding
    // the words and the appropriate response controls from the same model.
    prompt()
    if (read < 0) controls()
    reflect()
  }
  function fromGiven(number) {
    return q.code === 'E09' && q.version ? 90 - number : number
  }
  function bind(box) {
    const dial = select('#exDial')
    const number = select('#exNumber')
    number.onfocus = () => {
      pause()
      number.select()
    }
    number.onchange = () => {
      const entry = number.value.normalize('NFKC').trim().replace('−', '-')
      if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(entry)) {
        if (entry) tell(t.invalid)
        reflect()
        return
      }
      const value = fromGiven(Number(entry))
      if (!sameValue(value, parameter(q, value))) tell(t.accepted)
      slide(value)
      reflect()
    }
    number.onkeydown = (e) => {
      if (e.isComposing) return
      if (e.key === 'Enter') {
        e.preventDefault()
        number.blur()
      } else if (e.key === 'Escape') {
        e.preventDefault()
        reflect()
        number.blur()
      } else if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault()
        slide(fromGiven(q.given + (e.key === 'ArrowDown' ? -1 : 1) * q.tick))
        number.select()
      }
    }
    dial.oninput = () => slide(fromGiven(+dial.value))
    box.onkeydown = (e) => {
      if (step) return
      if (!['Home', 'ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return
      e.preventDefault()
      slide(
        e.key === 'Home'
          ? q.origin
          : fromGiven(q.given + (['ArrowLeft', 'ArrowDown'].includes(e.key) ? -1 : 1) * q.tick),
      )
    }
    box.onpointerdown = (e) => {
      if (!last || !e.isPrimary || e.button !== 0 || turnId) return
      const rect = box.getBoundingClientRect()
      const x = e.clientX - rect.left,
        y = e.clientY - rect.top
      const handle =
        !step &&
        last.handle &&
        Math.hypot(x - last.handle[0], y - last.handle[1]) < (e.pointerType === 'mouse' ? 21 : 30)
      const rotate = spatial(q.code) && view.mode === 'solid'
      const hit = e.target.closest('[data-hit]')?.dataset.hit
      const line = e.target.closest('[data-line]')?.dataset.line
      const hitLine = read >= 0 && line != null ? line : hit
      const slot = {
        E01: [1, 2],
        E02: [1, 2],
        E03: [1],
        E04: [1],
        E05: [1],
        E06: [1],
        E07: [2],
        E08: [0],
        E09: [2],
        E10: [1],
        E11: [1],
        E12: [1, 2],
        E13: [1],
        E14: [1],
        E15: [1],
        E16: [2],
        E17: [2],
        E18: [2],
        E19: [1],
        E20: [1],
      }[q.code]
      const pull =
        !handle && last.handle && slot?.includes(+hit) && e.target.matches('polyline,text,circle,rect')
      const knob = !!(handle || pull)
      if (!knob && !rotate && hitLine === undefined) return
      pause()
      box.setPointerCapture(e.pointerId)
      drag = {
        id: e.pointerId,
        knob,
        rotate,
        x: e.clientX,
        y: e.clientY,
        transform: last.drag,
        target: handle ? q.link : hitLine,
        start: pull ? [x, y] : undefined,
        moved: false,
        ...view,
      }
    }
    box.onpointermove = (e) => {
      if (!drag || e.pointerId !== drag.id) return
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y
      if (Math.hypot(dx, dy) < 3 && !drag.moved) return
      drag.moved = true
      if (drag.knob) slide(drag.transform(dx, dy, drag.start))
      else if (drag.rotate) {
        const orbit = q.kind === 'space'
        view.yaw = orbit ? (drag.yaw + 0.4 * dx) % 360 : clamp(drag.yaw + 0.4 * dx, -62, 62)
        view.pitch = orbit ? clamp(drag.pitch + 0.34 * dy, 8, 68) : clamp(drag.pitch + 0.34 * dy, -53, 59)
        schedule()
      }
    }
    box.onpointerup = (e) => {
      if (!drag || e.pointerId !== drag.id) return
      if (!drag.moved && drag.target != null) {
        if (read >= 0) moveToLine(+drag.target)
        else focusCue(+drag.target)
      }
      drag = null
    }
    box.onlostpointercapture = box.onpointercancel = () => {
      drag = null
    }
  }
  function changeView(mode) {
    if (mode === view.mode) return
    const old = view.mode
    cancelAnimationFrame(turnId)
    turnId = 0
    if (reduced() || mode === 'disk' || old === 'disk') {
      view.mode = mode
      reflect()
      return
    }
    const { yaw, pitch } = view
    const start = performance.now()
    view.mode = 'solid'
    function frame(ms) {
      const f = clamp((ms - start) / 420, 0, 1)
      const k = f * f * (3 - 2 * f),
        a = old === 'front' ? k : 1 - k
      view.yaw = yaw * a
      view.pitch = pitch * a
      if (k < 1) {
        schedule()
        turnId = requestAnimationFrame(frame)
      } else {
        view = { mode, yaw, pitch }
        turnId = 0
        reflect()
      }
    }
    turnId = requestAnimationFrame(frame)
  }
  function walk(n) {
    if (fold.active()) fold.end(false)
    stop()
    step = n
    target = -1
    hint = false
    focus = step ? q.steps[step - 1].light : -1
    if (step === 3 && !project) response.seen = true
    if (q.code === 'E01' && !deck.flat()) view.mode = step === 3 ? 'disk' : step ? 'front' : 'solid'
    controls()
    reflect()
    const nextAction = b(step ? (step === 3 ? 'exSwap' : 'exForward') : 'exExplain')
    nextAction?.focus({ preventScroll: true })
    if (innerWidth < 835) {
      const stage = select('.exStage')
      const top = stage.getBoundingClientRect().top
      if (top < 0 || top > innerHeight * 0.32) stage.scrollIntoView({ block: 'start' })
    }
  }
  function enterFold(_, button) {
    if (!canFold(q.code) || fold.active()) return
    pause()
    const from = read
    if (read >= 0 && read < 2) moveToLine(2)
    fold.begin(q, step, from, button)
    reflect()
  }
  function leaveFold() {
    const previous = fold.end()
    if (previous && read === 2 && previous.previousRead >= 0 && previous.previousRead < 2)
      moveToLine(previous.previousRead)
    else reflect()
  }
  function matchesTopic(id, key) {
    return key === 'all' || (key === 'fold' ? canFold(id) : spatial(id) === (key === 'space'))
  }
  function menuCodes() {
    return codes.filter((id) => matchesTopic(id, category))
  }
  function choose(filter, version, initialFocus) {
    // Native dialog cancellation should return to the opener, including
    // on browsers where clicking a button does not give it focus.
    b('exChoose').focus({ preventScroll: true })
    const d = panel(
      t.menu,
      '<div class="exTopicFilter" role="group" aria-label="' +
        t.topic +
        '">' +
        [
          ['all', t.allTopics, codes.length],
          ['space', t.spaceTopics, codes.filter(spatial).length],
          ['fold', t.foldTopics, codes.filter(canFold).length],
          ['plane', t.planeTopics, codes.filter((c) => !spatial(c)).length],
        ]
          .map(([key, label, n]) => option('exFilter', label + ' · ' + n, key, key === filter))
          .join('') +
        '</div><div class="exPickList">' +
        codes
          .map((id) => {
            const item = question(codeOf(id, version), lang)
            const done = answers.get(item.id)
            return (
              '<button type="button" data-w="exLoad" data-topic="' +
              (spatial(id) ? 'space' : 'plane') +
              '" data-v="' +
              item.id +
              '" aria-current="' +
              (q.id === item.id) +
              '">' +
              '<div class="exThumb">' +
              illustrate(item, { w: 480, h: 285, static: true, view: { mode: 'solid' } }).svg +
              '</div>' +
              '<div><small>' +
              item.id +
              (spatial(id) ? '　·　3D　·　' : '　·　') +
              (item.choices ? t.paper2 : t.paper1) +
              '</small><strong>' +
              esc(item.title) +
              '</strong>' +
              (project
                ? ''
                : done?.solved
                  ? '<span>' + icon('CircleCheck', 15) + t.completed + '</span>'
                  : done?.seen
                    ? '<span>' + icon('Eye', 15) + t.shown + '</span>'
                    : '') +
              '</div></button>'
            )
          })
          .join('') +
        '</div>',
      'exChooser',
      '<div class="exPickFoot"><span>' +
        t.practice +
        '　·　' +
        (version ? t.twin : t.base) +
        '</span>' +
        btn('exMenuSwap', version ? t.pickBase : t.pickTwin, 'FlipHorizontal2', 'pale') +
        '</div>',
    )
    markLang(d, lang, t)
    const applyFilter = (key) => {
      filter = key
      $$('[data-w=exLoad]', d).forEach((el) => (el.hidden = !matchesTopic(el.dataset.v.slice(0, 3), filter)))
      $$('[data-w=exFilter]', d).forEach((el) =>
        el.setAttribute('aria-pressed', String(el.dataset.v === filter)),
      )
      $('.wbody', d).scrollTop = 0
    }
    applyFilter(filter)
    const list = $('.exPickList', d)
    const filters = $('.exTopicFilter', d)
    const visible = () => $$('[data-w=exLoad]:not([hidden])', list)
    const focusCard = (card) => {
      if (!card) return
      card.focus({ preventScroll: true })
      const rect = card.getBoundingClientRect()
      if (rect.top < filters.getBoundingClientRect().bottom || rect.bottom > $('.wbody', d).getBoundingClientRect().bottom)
        card.scrollIntoView({ block: 'center', inline: 'nearest' })
    }
    if (initialFocus === 'current') focusCard($('[aria-current=true]:not([hidden])', list) || visible()[0])
    if (initialFocus === 'swap') $('[data-w=exMenuSwap]', d).focus({ preventScroll: true })
    d.addEventListener('keydown', (e) => {
      if (e.isComposing || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return
      if (!['Home', 'End', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return
      const isFilter = e.target.dataset.w === 'exFilter'
      if (!isFilter && e.target.dataset.w !== 'exLoad') return
      e.preventDefault()
      e.stopPropagation()
      const cards = visible()
      const items = isFilter ? $$('[data-w=exFilter]', filters) : cards
      const index = items.indexOf(e.target)
      const columns = getComputedStyle(list).gridTemplateColumns.split(' ').length
      if (isFilter && e.key === 'ArrowDown') return focusCard(cards[0])
      if (e.key === 'ArrowUp' && (isFilter || index < columns)) {
        return $('[aria-pressed=true]', filters).focus()
      }
      const positions = {
        Home: 0, End: items.length - 1,
        ArrowLeft: index - 1, ArrowRight: index + 1,
        ArrowUp: index - columns, ArrowDown: index + columns,
      }
      const item = items[clamp(positions[e.key], 0, items.length - 1)]
      if (isFilter) item.focus()
      else focusCard(item)
    })
    on(
      {
        exFilter: applyFilter,
        exLoad: (id) => {
          category = filter
          d.close()
          open(id)
          b('exChoose').focus({ preventScroll: true })
        },
        exMenuSwap: (_, button, event) => {
          d.close()
          choose(filter, +!version, event.detail === 0 ? 'swap' : '')
        },
      },
      d,
    )
  }
  function comparePair() {
    const items = q.live ? [question(q.id, lang), q] : [0, 1].map((v) => question(codeOf(q.code, v), lang))
    const d = panel(
      q.live ? t.originals : t.other,
      '<h3 class="exPairPrompt">' +
        esc(q.live ? t.changedPrompt : q.change) +
        '</h3><div class="exTwo"></div><p class="exLinkText" role="status" hidden></p>',
      'exPairDialog',
      btn('exPairReveal', t.revealPair, 'Eye', 'fill'),
    )
    markLang(d, lang, t)
    let seen = false
    const display = () => {
      const compact = window.matchMedia('(max-width: 580px)').matches
      $('.exTwo', d).innerHTML = items
        .map((item, i) => {
          const figure = illustrate(item, {
            w: compact ? 292 : 520,
            h: compact ? 256 : 300,
            static: true,
            step: seen ? 3 : 0,
            view: { mode: seen ? 'front' : 'solid' },
          })
          return (
            '<div><strong><b>' +
            item.id +
            '</b> ' +
            (item.live ? t.updated : item.version ? t.twin : t.base) +
            '</strong><div class="exPairPic">' +
            figure.svg +
            '</div>' +
            bodyText(item, true, items[1 - i]) +
            (seen
              ? '<em>' +
                finalKey(item)
                  .split('　')
                  .map((value) => '<span>' + esc(value) + '</span>')
                  .join('') +
                '</em>'
              : '') +
            (q.live
              ? btn('exPickChange', i ? t.keep : t.restore, i ? 'Check' : 'RotateCcw', 'ghost', i)
              : btn('exPickPair', t.workPair + ' ' + item.id, 'ArrowRight', 'ghost', item.id)) +
            '</div>'
          )
        })
        .join('')
      const text = $('.exLinkText', d)
      text.hidden = !seen
      text.textContent = seen ? q.compare : ''
      const reveal = $('[data-w=exPairReveal]', d),
        value = seen ? t.hidePair : t.revealPair
      reveal.innerHTML = icon(seen ? 'EyeOff' : 'Eye') + '<span>' + value + '</span>'
      setLabel(reveal, value)
      reveal.setAttribute('aria-pressed', String(seen))
    }
    on(
      {
        exPairReveal: () => {
          seen = !seen
          display()
          const content = $('.wbody', d)
          content.scrollTop = seen ? content.scrollHeight : 0
        },
        exPickPair: (id) => {
          d.close()
          open(id)
        },
        exPickChange: (i) => {
          d.close()
          if (!+i) resetQuestion()
        },
      },
      d,
    )
    display()
  }
  function worksheets() {
    const d = panel(
      t.print,
      `
      <fieldset class="exOptions"><legend>${t.scope}</legend>
      ${[
        ['this', q.id + '　' + t.this + (q.live ? ' · ' + t.updated : '')],
        ['pair', t.pair],
        ['space', t.solidsOnly],
        ['all', t.all + ' · ' + (q.version ? t.twin : t.base)],
        ['both', t.allBoth],
      ]
        .map(
          ([key, caption], i) =>
            '<label><input type="radio" name="exRange" value="' +
            key +
            '" ' +
            (i ? '' : 'checked') +
            '>' +
            esc(caption) +
            '</label>',
        )
        .join('')}</fieldset>
      <label class="exPrintExtra"><input type="checkbox" name="exFlat"><span>${t.includeFlat}</span></label>
      ${q.live ? '<p>' + t.printLive + '</p>' : ''}<p>${t.printNote}</p><p>${t.caution}</p>${btn('exDiagram', t.diagramFile, 'Download', 'pale')}`,
      'exPrintDialog',
      btn('exMake', t.solution, 'Printer', 'ghost', 'solutions') +
        btn('exMake', t.sheet, 'Printer', 'fill', 'student'),
    )
    markLang(d, lang, t)
    const hideUnavailable = () => {
      const range = $('[name=exRange]:checked', d).value
      $('.exPrintExtra', d).hidden = !spatial(q.code) && ['this', 'pair'].includes(range)
    }
    d.addEventListener('change', hideUnavailable)
    hideUnavailable()
    on(
      {
        exDiagram: () =>
          dl(
            'Open-Starling-365-' + publication.day + '-' + q.id + (q.live ? '-' + q.start : '') + '-' + q.lang + '.svg',
            examDrawing(q, true),
            'image/svg+xml;charset=utf-8',
          ),
        exMake: (key) => {
          const range = $('[name=exRange]:checked', d).value
          const content = paper(
            selection(q.id, range),
            lang,
            key === 'solutions',
            q,
            $('[name=exFlat]', d).checked,
          )
          d.close()
          printPaper(content)
        },
      },
      d,
    )
  }
  function teach() {
    const d = panel(
      t.teacher,
      `<div class="exTeacher">
      <div class="exAskClass"><small>${q.id}　·　${t.concept}</small><h3>${esc(q.live ? t.changedPrompt : q.change)}</h3><p>${t.teacherAsk}</p>${canFold(q.code) ? '<p class="fxAsk">' + esc(foldPrompt(q)) + '</p>' : ''}</div>
      <h4>${t.sources}</h4><p>${t.notice}</p>
      ${sources.map(([k, url]) => '<a target="_blank" rel="noreferrer noopener" href="' + url + '">' + esc(t[k]) + icon('ArrowUpRight', 15) + '</a>').join('')}</div>`,
      'exNotes',
      btn('exSheets', t.print, 'Printer') + btn('exPresent', t.projection, 'Maximize', 'fill'),
    )
    markLang(d, lang, t)
    on(
      {
        exSheets: () => {
          d.close()
          worksheets()
        },
        exPresent: () => {
          d.close()
          b('stage').click()
        },
      },
      d,
    )
  }
  function switchBy(offset) {
    const set = menuCodes()
    const index = (set.indexOf(q.code) + offset + set.length) % set.length
    open(codeOf(set[index], q.version))
  }
  function check() {
    if (response.reply?.ok) return switchBy(1)
    response.reply = assess(q, q.choices ? response.selected : response.answer)
    if (response.reply.ok) response.solved = true
    if (!response.reply.missing) {
      if (!response.reply.ok) {
        target = response.reply.retryPart ?? -1
        hint = target < 0
        focus = -1
        if (q.code === 'E01' && !deck.flat()) view.mode = target === 1 ? 'disk' : 'front'
      }
      reflect()
    }
    displayCheck()
    select('.exReply').scrollIntoView({ block: 'nearest' })
  }
  root.addEventListener(
    'click',
    (e) => {
      if (playing && !e.target.closest('[data-w=exPlay]')) pause()
      if (fold.active() && !e.target.closest('.fxLesson')) fold.pause()
    },
    true,
  )
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause()
  })
  window.addEventListener('keydown', (e) => {
    if (active && fold.active() && !e.defaultPrevented && !$('dialog[open]') && e.key === 'Escape') {
      e.preventDefault()
      leaveFold()
      return
    }
    if (
      !active ||
      read < 0 ||
      e.defaultPrevented ||
      e.isComposing ||
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      $('dialog[open]') ||
      e.target.closest?.('input,select,textarea,[contenteditable=true],.exPicture')
    )
      return
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    if (e.key === 'ArrowRight') nextLine()
    else moveToLine(Math.max(0, read - 1))
  })
  on(
    {
      exLine: (i) => moveToLine(+i),
      exUnfold: enterFold,
      exJump: (i) => moveToLine(+i),
      exRead: () => moveToLine(0),
      exWhole: () => fullQuestion(),
      exEarlier: () => moveToLine(read - 1),
      exLater: nextLine,
      exRewind: () => moveToLine(0),
      exPlay: play,
      exNext: () => switchBy(1),
      exPrev: () => switchBy(-1),
      exChoose: (_, button, event) => choose(category, q.version, event.detail === 0 ? 'current' : ''),
      exLeave: () => close(),
      exLang: () => setLanguage(isEn() ? 'zh-HK' : 'en'),
      exPair: (v) => {
        if (+v !== q.version) open(codeOf(q.code, +v))
        else if (q.live) resetQuestion()
      },
      exSwap: () => open(codeOf(q.code, !q.version)),
      exFocus: (i) => focusCue(+i),
      exFind: (i) => find(+i),
      exView: changeView,
      exPane: deck.toggle,
      exStartSketch: () => deck.toggle('sketch'),
      exHide: deck.toggle,
      exSolo: deck.solo,
      exHome: () => {
        view = fresh()
        reflect()
      },
      exHint: () => {
        hint = !hint
        target = -1
        focus = -1
        if (q.code === 'E01' && hint && !deck.flat()) changeView('front')
        reflect()
      },
      exReset: resetQuestion,
      exMinus: () => slide(fromGiven(q.given - q.tick)),
      exPlus: () => slide(fromGiven(q.given + q.tick)),
      exChoice: (i) => {
        response.selected = +i
        if(!project)answered()
        response.reply = null
        displayCheck()
      },
      exContrast: comparePair,
      exCheck: check,
      exExplain: () => walk(1),
      exForward: () => walk(Math.min(3, step + 1)),
      exBack: () => walk(step - 1),
      exTry: () => walk(0),
      exPrint: worksheets,
      exTeach: teach,
      exPractice:practicePanel,
    },
    root,
  )
  on({ mathDse: () => open(entryFor[getTopic()] || 'E01') })
  // Browser shortcuts should also produce a clean, answer-free student page.
  window.addEventListener('beforeprint', () => {
    const page = $('#paper')
    if (!active || !page || document.body.classList.contains('wPrinting')) return
    page.innerHTML = paper([q.id], lang, false, q)
    document.body.classList.add('wPrinting')
    window.addEventListener(
      'afterprint',
      () => {
        document.body.classList.remove('wPrinting')
        page.replaceChildren()
      },
      { once: true },
    )
  })
  return {
    active: () => active,
    code: () => (active ? examCode(q) : null),
    open,
    close,
    prepare() {
      if (!active) return
      project = {
        id: q.id,
        z,
        view: { ...view },
        step,
        hint,
        focus,
        target,
        read,
        panes: deck.save(),
        fold: fold.take(),
        category,
      }
      newView(read >= 0 ? read : 0)
      response = blank()
      render()
      goTop()
    },
    leave() {
      if (!project) return
      const old = project
      project = null
      if (!active) return
      pause()
      useQuestion(question(old.id, lang, old.z))
      ;({ z, view, step, hint, focus, target, read } = old)
      deck.restore(old.panes)
      fold.take()
      fold.load(old.fold)
      category = old.category
      replaceHash(examCode(q))
      render()
    },
  }
}
