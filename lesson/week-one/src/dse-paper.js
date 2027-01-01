import publication from '../../release.json' with { type: 'json' }
import { spatial } from './dse-space.js'
import { safe } from './dse-ink.js'
import { illustrate } from './dse-scenes.js'
import { question, words, codeOf, codes } from './dse-maths.js'

export const sources = [
  ['hkeaa', 'https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/math/2026hkdse-c-math.pdf#page=2'],
  ['edb', 'https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/ma/curr/EN_CP_tc.pdf'],
]
export function marks(q, t) {
  const n = q.marks.reduce((sum, x) => sum + x, 0)
  return n === 1 ? t.one : n + t.marks
}
export function bodyText(q, print = false, paired = null) {
  let cue = 0
  const format = (parts) =>
    parts
      .map((text, i) => {
        if (!(i % 2)) return safe(text).replace(/^([，。？！、])/, '&#8288;$1')
        const j = cue++
        if (paired && paired.cues[j].text !== text) return '<mark>' + safe(text) + '</mark>'
        return print
          ? '<strong>' + safe(text) + '</strong>'
          : '<button type="button" class="exTerm" data-w="exFocus" data-v="' +
              j +
              '" aria-pressed="false">' +
              safe(text) +
              '</button>'
      })
      .join('')
  const t = words(q.lang)
  const paragraph = format(q.parts)
  const target = (task, i) => {
    const text = format(task.split(/\[([^\]]+)\]/))
    if (print) return paired && paired.tasks[i] !== task ? '<mark>' + text + '</mark>' : text
    // Some prompts also contain a selectable given. Keep the two controls siblings.
    const mixed = task.includes('[')
    const title = safe(t.locate + ' · ' + task.replace(/[\[\]]/g, ''))
    const pin =
      '<svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10" cy="10" r="6.5"/><circle cx="10" cy="10" r="2" fill="currentColor"/><path d="M1 10h4m10 0h4M10 1v4m0 10v4"/></svg>'
    return (
      (mixed ? text : '') +
      '<button type="button" data-w="exFind" class="exFind" data-v="' +
      i +
      '" aria-label="' +
      title +
      '" title="' +
      title +
      '" aria-pressed="false">' +
      (mixed ? '' : text + '&#8288;') +
      pin +
      '</button>'
    )
  }
  const tasks = q.tasks
    .map(
      (task, i) =>
        '<div class="exTask">' +
        (q.choices ? '' : '<b>(' + 'ab'[i] + ')</b>') +
        '<span>' +
        target(task, i) +
        '</span>' +
        (q.choices ? '' : '<small>(' + q.marks[i] + t.marks + ')</small>') +
        '</div>',
    )
    .join('')
  return (
    '<p class="exStem">' +
    paragraph +
    '</p><div class="exTasks">' +
    tasks +
    '</div>' +
    (q.round ? '<p class="exPrecision">' + safe(t.precision) + '</p>' : '')
  )
}
export function finalKey(q) {
  if (q.keyText) return q.keyText
  return q.answers
    .map(
      (a, i) => q.labels[i] + ' = ' + a + (q.units[i] && !/^[π°]/.test(q.units[i]) ? ' ' : '') + q.units[i],
    )
    .join('　')
}
export function selection(id, range) {
  const v = Number(id.endsWith('B'))
  if (range === 'space') return selection(id, 'both').filter((key) => spatial(key.slice(0, 3)))
  if (range === 'both') return [0, 1].flatMap((b) => codes.map((c) => codeOf(c, b)))
  if (range === 'all') return codes.map((c) => codeOf(c, v))
  if (range === 'pair') return [id.slice(0, 3), id.slice(0, 3) + 'B']
  return [id]
}
// The exported SVG uses the same fixed camera, labels and line weights as
// the A4 student page. Transient highlights, ink and answers never enter it.
export function examDrawing(q, standalone = false) {
  const svg = illustrate(q, { print: true, style: 'paper', w: 720, h: 400, view: { mode: 'solid' } }).svg
  if (!standalone) return svg
  return svg.replace(
    'aria-hidden="true">',
    'width="720" height="400" role="img"><title>' +
      safe(q.id + ' · ' + q.title) +
      '</title><rect width="720" height="400" fill="white"/>',
  )
}
function studentViews(q, t, paired) {
  if (!paired || !spatial(q.code)) return '<div class="exPaperPic">' + examDrawing(q) + '</div>'
  const picture = (style) =>
    illustrate(q, { print: true, style, w: 452, h: 336, view: { mode: 'solid' } }).svg
  return (
    '<div class="exPaperViews"><div><b>' +
    t.paperView +
    '</b>' +
    picture('paper') +
    '</div><div><b>' +
    (q.code === 'E01' ? t.frontSlice : t[q.flat]) +
    '</b>' +
    picture('flat') +
    '</div></div>'
  )
}
function printItem(q, teacher, n, total, paired) {
  const t = words(q.lang)
  const heading =
    '<div class="exLetterhead"><strong>Open Starling 365　/　' + publication.day + '</strong><span>DSE　' +
    t.worksheetTitle +
    '</span><b>' +
    (teacher ? t.solution : t.sheet) +
    '</b></div>'
  const type = q.choices ? t.paper2 : t.paper1
  const byline = teacher
    ? t.suggest + '　' + marks(q, t)
    : t.name + ' ___________________　' + t.class + ' _______'
  const top =
    '<div class="exByline"><b>' +
    type +
    '　·　' +
    (q.live ? t.updated : q.version ? t.twin : t.base) +
    '</b><span>' +
    byline +
    '</span></div>' +
    '<h2><span>' +
    q.id +
    '</span>' +
    safe(q.title) +
    '</h2>' +
    bodyText(q, true)
  const choices = q.choices
    ? '<div class="exPrintChoices">' +
      q.choices.map((v, i) => '<div><b>' + 'ABCD'[i] + '</b> ' + safe(v) + '</div>').join('') +
      '</div>'
    : ''
  const writing =
    '<div class="exWriting"><strong>' + t.pen + '</strong><div></div><div></div><div></div><div></div></div>'
  const answers =
    '<div class="exWriteFields">' +
    (q.choices
      ? t.answer + '　________'
      : q.labels
          .map((label, i) => '<span>' + safe(label) + ' = ________ ' + q.units[i] + '</span>')
          .join('')) +
    '</div>'
  const student = () =>
    studentViews(q, t, paired) +
    '<div class="exPaperNote">' +
    t.printed +
    '</div>' +
    choices +
    writing +
    answers
  const solutions = () =>
    choices +
    '<div class="exWorked">' +
    q.steps
      .map((step, i) => {
        const working =
          q.kind === 'space' &&
          (i === 2 || q.code === 'E18' || (i === 1 && ['E13', 'E14', 'E15', 'E17', 'E20'].includes(q.code)))
        const art = illustrate(q, {
          w: 530,
          h: 318,
          print: true,
          step: i + 1,
          style: working ? 'flat' : 'model',
        })
        return (
          '<div class="exWorkedRow"><div>' +
          art.svg +
          '</div><div><b>0' +
          (i + 1) +
          '</b> ' +
          safe(step.why) +
          '<strong>' +
          safe(step.math) +
          '</strong></div></div>'
        )
      })
      .join('') +
    '</div><div class="exWriteFields"><b>' +
    t.answer +
    '</b> ' +
    safe(finalKey(q)) +
    '</div>' +
    '<div class="exCompare"><b>' +
    (q.live ? t.illustrate : t.other) +
    '</b>　' +
    safe(q.compare) +
    '</div>'
  return (
    '<section lang="' +
    q.lang +
    '" class="exPage ' +
    (teacher ? 'exSolutions' : 'exStudent') +
    '">' +
    heading +
    top +
    (teacher ? solutions() : student()) +
    '<footer><span>' +
    t.notice +
    '</span><b>' +
    q.id +
    '　·　' +
    n +
    ' / ' +
    total +
    '</b></footer></section>'
  )
}
export function paper(ids, lang, teacher = false, current = null, paired = false) {
  return ids
    .map((id, i) =>
      printItem(
        ids.length === 1 && current?.id === id && current.lang === lang ? current : question(id, lang),
        teacher,
        i + 1,
        ids.length,
        paired,
      ),
    )
    .join('')
}
