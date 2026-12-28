import { tr } from '../../../lib/diagram-i18n.ts'
import { families, initial, validFigure, solve, critical, fmt, trim, slopeStep } from '../../first-five/src/relations.js'

export const names = Object.keys(families)
export function toCode(kind) {
  const i = names.indexOf(kind)
  return i < 0 ? 'F01' : 'F0' + (i + 1)
}
export const getKind = (code) => names.find((k) => toCode(k) === code.toUpperCase().replace(/^#/, '')) || 'circle'
export const valueOf = (f, key) =>
  f.kind === 'ray' && key === 'i' && solve(f).edge
    ? tr('臨界角')
    : fmt(f.p[key]) + families[f.kind].fields.find((a) => a.id === key).unit
export const editValue = (f, changes) => {
  const next = { kind: f.kind, p: { ...f.p, ...changes } }
  if (f.kind === 'ray' && Math.abs(next.p.i - (critical(next.p) ?? -1)) > 1e-9) next.p.i = trim(next.p.i, 2)
  if (!validFigure(next)) throw Error(tr('數值超出範圍'))
  return next
}
const item = (label, f, p) => ({ label, fig: editValue(f, p) })
// Critical values are deliberately exact. Decimal labels are rounded only for display.
// The three sheets in a set share units and the same figure family.
export function examples(f, boundary = false) {
  const p = f.p
  const set = (note, fields) => ({ note, rows: fields.map(([label, c]) => item(label, f, c)) })
  if (f.kind === 'circle') {
    const sign = p.d < 0 ? -1 : 1
    const x = trim(0.6 * p.r * sign, 2),
      y = trim(0.8 * p.r * sign, 2)
    return boundary
      ? set(tr('半徑不變，觀察交點數目在哪個位置改變。'), [
          [tr('穿過'), { d: x }],
          [tr('相切'), { d: p.r * sign }],
          [tr('分離'), { d: trim((p.r + 1) * sign, 2) }],
        ])
      : set(
          tr('半徑不變，從最長的弦開始，比較三個垂距。'),
          [
            [0, 0],
            [1, x],
            [2, y],
          ].map(([, d]) => [tr('距 {0} cm', fmt(Math.abs(d))), { d }]),
        )
  }
  if (f.kind === 'triangle')
    return set(tr('固定底同高，只移動頂點 A。比較三幅圖的面積。'), [
      [tr('底邊內'), { x: trim(p.b / 2, 2) }],
      [tr('頂點 B'), { x: 0 }],
      [tr('延長線'), { x: -trim(Math.min(p.b * 0.25, 3.5), 2) }],
    ])
  if (f.kind === 'graph') {
    const c = p.c === p.b ? trim(p.b + (p.b > 0 ? -2 : 2), 2) : p.c
    const k = Math.abs(p.k - p.m) < 0.5 ? trim(p.m + (p.m < 0 ? 1 : -1), 2) : p.k
    return set(tr('實線固定。先改虛線斜率，再改截距，分清平行和重合。'), [
      [tr('相交'), { k, c }],
      [tr('平行'), { k: p.m, c }],
      [tr('重合'), { k: p.m, c: p.b }],
    ])
  }
  if (f.kind === 'ray') {
    const c = critical(p)
    return c === null
      ? set(
          tr('保持兩側折射率不變，角度由法線量起。'),
          [[0], [30], [60]].map(([i]) => [i + '°', { i }]),
        )
      : set(tr('固定兩側折射率，比較低於、等於和高於臨界角的光路。'), [
          [tr('低於'), { i: trim(c * 0.72, 1) }],
          [tr('等於'), { i: c }],
          [tr('高於'), { i: trim(Math.min(c + 14, 89), 1) }],
        ])
  }
  return set(
    tr('兩力大小固定。比較夾角改變時，合力的大小和方向。'),
    [0, 90, 180].map((θ) => [θ + '°', { θ }]),
  )
}
export function lesson(f) {
  const p = f.p,
    r = solve(f)
  const opts = (key, min, max, step, name, unit, prompts, chip, mark) => ({
    key,
    min,
    max,
    step,
    name,
    unit,
    prompts,
    chip,
    mark,
  })
  switch (f.kind) {
    case 'circle': {
      const sign = p.d < 0 ? -1 : 1,
        limit = Math.min(12, Math.max(Math.abs(p.d), trim(p.r + 1, 2)))
      return opts(
        'd',
        -limit,
        limit,
        0.01,
        tr('切面位置'),
        'cm',
        [
          [tr('過圓心'), { d: 0 }],
          [tr('相切'), { d: p.r * sign }],
          [tr('圓外'), { d: trim((p.r + 1) * sign, 2) }],
        ],
        tr('半徑 {0} cm', fmt(p.r)),
        tr('橙色平面與正面圓所在平面相交成直線 ℓ。'),
      )
    }
    case 'triangle':
      return opts(
        'x',
        -Math.max(3, -p.x),
        Math.max(p.x, p.b + 3),
        0.01,
        tr('頂點 A 的 x 坐標'),
        '',
        examples(f).rows.map((q) => [q.label, q.fig.p]),
        tr('底 {0}　高 {1}', fmt(p.b), fmt(p.h)),
        tr('拉住 A 水平移動。'),
      )
    case 'graph':
      return opts(
        'k',
        -4,
        4,
        slopeStep,
        tr('虛線斜率'),
        '',
        examples(f).rows.map((q) => [q.label, q.fig.p]),
        tr('實線　{0}', r.line1),
        tr('上下拖動虛線控制點。'),
      )
    case 'ray':
      return opts(
        'i',
        0,
        89,
        0.1,
        tr('入射角'),
        '°',
        examples(f).rows.map((q, index) => [
          r.crit ? (index === 1 ? tr('臨界角') : tr('{0}臨界角', q.label)) : q.label,
          q.fig.p,
        ]),
        'n₁ ' + fmt(p.n1) + '　→　n₂ ' + fmt(p.n2),
        tr('拖動入射光束，角度由法線量起。'),
      )
    case 'force':
      return opts(
        'θ',
        0,
        180,
        1,
        tr('兩力夾角'),
        '°',
        [
          [tr('同向'), { θ: 0 }],
          [tr('垂直'), { θ: 90 }],
          [tr('反向'), { θ: 180 }],
        ],
        'F₁ ' + fmt(p.a) + ' N　F₂ ' + fmt(p.b) + ' N',
        tr('拖動 F₂ 箭頭改變夾角。'),
      )
  }
}
// One answer and one misconception per distractor. Sorted by value for numeric questions.
// Very small or equal measurements are de-duplicated at display precision.
function measure(goal, unit, rows, backup) {
  const val = (x) => fmt(x, 3),
    seen = new Set([val(goal)]),
    choices = [[goal, '']]
  for (const [x, msg] of [...rows, ...backup.map((n) => [n, tr('留意長度、角度和單位。')])]) {
    if (choices.length === 3) break
    if (x < 0 || !Number.isFinite(x) || seen.has(val(x))) continue
    seen.add(val(x))
    choices.push([x, msg])
  }
  choices.sort((a, b) => a[0] - b[0])
  return [choices.findIndex(([x]) => x === goal), choices.map(([x, s]) => [val(x) + unit, s])]
}
export function inquiry(f) {
  const p = f.p,
    r = solve(f)
  const q = (title, focus, [correct, items], key, reason) => ({
    title,
    focus,
    items,
    correct,
    key,
    reason,
    model: r,
  })
  if (f.kind === 'circle') {
    if (r.count === 2) {
      const help = tr('只有通過圓心的弦才是直徑。')
      return q(
        tr('弦長是多少？'),
        tr('半徑 {0} cm，圓心到直線的垂距為 {1} cm。', fmt(p.r), fmt(r.d)),
        measure(
          2 * r.half,
          ' cm',
          [
            [r.half, tr('你選的是弦長的一半。請看看垂足的兩側。')],
            [2 * r.r, help],
            [r.r, tr('半徑只由圓心量到圓周。')],
            [r.r * 1.5, tr('試從圓心向直線作垂線。')],
          ],
          [1, 2, 3],
        ),
        'AB ' +
          (Math.abs(trim(2 * r.half, 3) - 2 * r.half) < 1e-9 ? '=' : '≈') +
          ' ' +
          fmt(2 * r.half, 3) +
          ' cm',
        r.d === 0
          ? tr('直線經過 O。AB 是直徑，所以長度等於半徑的兩倍。')
          : tr('OH 垂直平分 AB。根據畢氏定理求得 HB {0} {1} cm，弦長是其兩倍。', (Math.abs(trim(r.half, 3) - r.half) < 1e-9 ? '=' : '≈'), fmt(r.half, 3)),
      )
    }
    return q(
      tr('直線和圓有多少個交點？'),
      tr('半徑 {0} cm，垂距 {1} cm。', fmt(p.r), fmt(r.d)),
      [
        r.count,
        [
          [tr('0 個'), tr('垂距等於半徑，切點就是垂足。')],
          [tr('1 個'), tr('垂距超過半徑，直線與圓沒有交點。')],
          [tr('2 個'), tr('垂距小於半徑時才有兩個交點。')],
        ],
      ],
      r.result,
      r.steps.at(-1),
    )
  }
  if (f.kind === 'graph') {
    const i = r.same ? 2 : r.dm === 0 ? 0 : 1
    return q(
      tr('方程組有多少組解？'),
      tr('虛線　{0}', r.line2),
      [
        i,
        [
          [tr('無解'), tr('先比較兩條直線的斜率和截距。')],
          [tr('一組'), tr('兩條直線斜率相同，不會只有一個交點。')],
          [tr('無限多組'), tr('斜率和截距須同時相等。')],
        ],
      ],
      r.result,
      r.steps.at(-1),
    )
  }
  if (f.kind === 'triangle') {
    const h = Math.hypot(p.x, p.h)
    return q(
      tr('三角形的面積是多少？'),
      tr('BC = {0}，A({1}, {2})。單位為平方單位。', fmt(p.b), fmt(p.x), fmt(p.h)),
      measure(
        r.area,
        '',
        [
          [2 * r.area, tr('兩個這樣的三角形可拼成一個等底等高的平行四邊形。')],
          [0.5 * p.b * h, tr('AB 未必垂直於 BC，切勿把斜邊當作高。')],
          [r.area * 0.5, tr('底乘高只要除一次 2。')],
        ],
        [2, 6, 8],
      ),
      tr('面積 {0}', fmt(r.area, 5)),
      tr('{0} 高度保持 {1}，面積是底乘高的一半。', r.steps[0], fmt(p.h)),
    )
  }
  if (f.kind === 'ray') {
    return q(
      tr('光線到達界面後會怎樣傳播？'),
      r.edge ? tr('入射角恰好等於臨界角。') : tr('入射角 {0}°，角度由法線量起。', fmt(p.i)),
      [
        r.tir ? 2 : r.edge ? 1 : 0,
        [
          [tr('進入下層'), tr('代入折射定律，檢查 sin r 是否達到 1。')],
          [tr('沿界面'), tr('只限入射角恰好等於臨界角。')],
          [tr('全內反射'), tr('光須由折射率較高的介質射向折射率較低的介質，且入射角大於臨界角。')],
        ],
      ],
      r.result,
      r.steps[0] + ' ' + r.steps.at(-1),
    )
  }
  return q(
    tr('合力的大小是多少？'),
    tr('兩力夾角 {0}°。答案最多顯示三個小數位。', fmt(p.θ)),
    measure(
      r.mag,
      ' N',
      [
        [Math.abs(p.a - p.b), tr('只有方向相反時才可直接相減。')],
        [p.a + p.b, tr('只有方向相同時才可直接相加。')],
        [Math.hypot(p.a, p.b), tr('兩力互相垂直時才可直接用畢氏定理。')],
      ],
      [0, 2, 3],
    ),
    r.result,
    r.steps.at(-1),
  )
}
