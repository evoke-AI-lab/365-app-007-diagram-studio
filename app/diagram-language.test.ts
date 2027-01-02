import { afterEach, describe, expect, it, vi } from 'vitest'
import { setDiagramLanguage, tr } from '@/lib/diagram-i18n'

const load = (path: string) => import('../lesson/' + path)
const variation = () => load('week-one/src/variations.js')
const models = () => load('first-five/src/relations.js')
const zh = /\p{Script=Han}/u

afterEach(() => {
  setDiagramLanguage('zh-HK')
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('Diagrams use one numerical model in both languages', () => {
  it('switches all five labs, their presets, feedback and worked steps without changing the code or answer', async () => {
    const { initial, solve, familyFor, validFigure } = await models()
    const { examples, lesson, inquiry, names } = await variation()
    const { diagramCode, diagramFrom } = await load('week-one/src/preset.js')
    const { scaleFor, measure, pairEvidence } = await load('week-one/src/measure-pair.js')
    const { textFor } = await load('first-five/src/publishing.js')
    expect(names).toHaveLength(5)
    for (const name of names) {
      const seed = initial(name)
      const cases = [seed]
      for (const boundary of [false, true]) {
        for (const { fig } of examples(seed, boundary).rows) cases.push(fig)
      }
      for (const [, change] of familyFor(name).quick) cases.push({ kind: name, p: { ...seed.p, ...change(seed.p) } })
      for (const fig of cases) {
        expect(validFigure(fig)).toBe(true)
        const original = structuredClone(fig)
        const code = diagramCode(fig)
        const before = inquiry(fig)
        const numeric = (f: unknown) => Object.entries(solve(f))
          .filter(([, x]) => x === null || typeof x === 'number' || typeof x === 'boolean')
        const values = numeric(fig)
        expect(before.title).toMatch(zh)
        setDiagramLanguage('en')
        const after = inquiry(fig)
        const scale = scaleFor(fig)
        const a = measure(fig, scale.lo, scale)
        const b = measure(fig, scale.hi, scale)
        const text = JSON.stringify([
          familyFor(name), after, lesson(fig), scale, examples(fig), examples(fig, true),
          textFor(fig, 3), pairEvidence(fig, a, b),
        ])
        expect(text).not.toMatch(zh)
        expect(text).not.toMatch(/undefined|NaN|Infinity|\{\d+\}/)
        expect(after.correct).toBe(before.correct)
        expect(numeric(fig)).toEqual(values)
        expect(textFor(fig, 0)).toEqual([solve(fig).ask])
        expect(textFor(fig, 3)).toEqual([solve(fig).ask, ...solve(fig).steps, solve(fig).result])
        expect(diagramCode(fig)).toBe(code)
        expect(diagramFrom(code)).toEqual(fig)
        expect(fig).toEqual(original)
        setDiagramLanguage('zh-HK')
        expect(inquiry(fig)).toEqual(before)
      }
    }
  })

  it('marks a zero resultant only on a labelled solution and never assigns a direction', async () => {
    const { diagram } = await load('first-five/src/diagrams.js')
    const balanced = { kind: 'force', p: { a: 5, b: 5, θ: 180 } }
    for (const language of ['zh-HK', 'en'] as const) {
      setDiagramLanguage(language)
      for (const step of [0, 1, 2]) expect(diagram(balanced, step).svg).not.toContain('R = 0 N')
      const { svg, solved } = diagram(balanced, 3)
      expect(solved).toMatchObject({ mag: 0, direction: null })
      expect(svg).toContain('R = 0 N')
      expect(diagram(balanced, 3, { labels: false }).svg).not.toContain('R = 0 N')
      for (const [b, direction] of [[4.99, 0], [5.01, 180]]) {
        const small = diagram({ kind: 'force', p: { a: 5, b, θ: 180 } }, 3)
        expect(small.svg).not.toContain('R = 0 N')
        expect(small.solved.mag).toBeCloseTo(0.01, 10)
        expect(small.solved.direction).toBe(direction)
      }
      const right = diagram({ kind: 'force', p: { a: 5, b: 4, θ: 90 } }, 3)
      expect(right.solved).toMatchObject({ x: 5, y: 4, dx: 0 })
    }
  })

  it('distinguishes grazing refraction from rounded input across a language switch', async () => {
    const { diagramFrom } = await load('week-one/src/preset.js')
    const { solve } = await models()
    const exact = diagramFrom('F04-81NM-TZB')
    const rounded = diagramFrom('F04-81NG-7F0')
    setDiagramLanguage('en')
    expect(solve(exact).ask).toContain('exactly the critical angle')
    expect(solve(exact).result).toContain('90°')
    expect(solve(rounded).ask).toContain('41.81°')
    expect(solve(rounded).result).toContain('89.799°')
    expect(solve({ kind: 'ray', p: { ...rounded.p, i: 41.82 } }).result).toContain('Total internal reflection')
    setDiagramLanguage('zh-HK')
    expect(solve(exact).ask).toContain('恰等於臨界角')
  })

  it('reorders authored placeholders once without interpreting their values', () => {
    setDiagramLanguage('en')
    expect(tr('{0} 應介乎 {1} 至 {2} 之間。', 'x {2}', -4, 4))
      .toBe('Enter a value from -4 to 4 for x {2}.')
    expect(tr('constructor')).toBe('constructor')
  })
})

describe('Address and tab title of a live diagram', () => {
  it('updates the exercise on a previous classroom URL without changing the language', async () => {
    const { replaceHash, titleFor } = await load('week-one/src/diagram-navigation.js')
    const address = { href: 'https://school.invalid/diagram-studio?ddstep=3&ddlang=en#E20B-T8' }
    const replaceState = vi.fn()
    vi.stubGlobal('location', address)
    vi.stubGlobal('history', { state: { keep: true }, replaceState })
    vi.stubGlobal('document', { title: '' })
    replaceHash('E02')
    titleFor('E02', 'DSE')
    expect(document.title).toMatch(/^E02 · DSE · Open Starling 365 006$/)
    expect(replaceState.mock.calls[0][2].hash).toBe('#E02')
    replaceState.mockClear()
    address.href = 'https://school.invalid/diagram-studio?week=1#F01'
    replaceHash('F01')
    expect(replaceState).not.toHaveBeenCalled()
    replaceHash('E20B-T8')
    expect(replaceState.mock.calls[0][0]).toEqual({ keep: true })
    expect(replaceState.mock.calls[0][2].href).toBe('https://school.invalid/diagram-studio?week=1#E20B-T8')
  })

  it('coalesces pointer moves and never writes over an incoming link', async () => {
    const { replaceHash } = await load('week-one/src/diagram-navigation.js')
    vi.useFakeTimers()
    const address = { href: 'https://school.invalid/diagram-studio#E20B' }
    const replaceState = vi.fn()
    vi.stubGlobal('location', address)
    vi.stubGlobal('history', { state: null, replaceState })
    replaceHash('E20B-T8', true)
    replaceHash('E20B-T9', true)
    expect(replaceState).not.toHaveBeenCalled()
    vi.runAllTimers()
    expect(replaceState).toHaveBeenCalledTimes(1)
    expect(replaceState.mock.calls[0][2].hash).toBe('#E20B-T9')
    replaceHash('E20B-T10', true)
    address.href = 'https://school.invalid/diagram-studio#F03'
    vi.runAllTimers()
    expect(replaceState).toHaveBeenCalledTimes(1)
  })
})
