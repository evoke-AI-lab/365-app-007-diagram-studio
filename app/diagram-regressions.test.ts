import { describe, expect, it } from 'vitest'
const load = (path: string) => import('../lesson/' + path)
const practice = () => load('week-one/src/dse-practice.js')
const original = (value: string) => JSON.stringify({
  format: 'DD365-007-Practice', version: 1, current: 'E13',
  items: [['E20', 1, []], ['E13', null, [value, '36.87']]],
})

describe('Diagram Studio file compatibility', () => {
  it('opens both questions from the previously exported practice with a trailing tab', async () => {
    const { restorePractice, serialisePractice } = await practice()
    const file = original('12.5\t')
    expect(file.length).toBe(114)
    const { answers, current } = restorePractice(file)
    expect(current).toBe('E13')
    expect(answers.get('E20').selected).toBe(1)
    expect(answers.get('E13').answer).toEqual(['12.5', '36.87'])
    expect(JSON.parse(serialisePractice(answers))).toEqual(JSON.parse(original('12.5')).items)
  })

  it('writes a readable numeric field without losing precision or changing other attempts', async () => {
    const { serialisePractice, restorePractice } = await practice()
    for (const value of ['12.50\t', '\t12.50', ' \t12.50\t ', '12.50', ' 12.50 ']) {
      const answers = new Map([['E13', { answer: [value, '36.870'], selected: null }]])
      const items = JSON.parse(serialisePractice(answers))
      expect(items[0][2][0]).not.toContain('\t')
      const saved = restorePractice(JSON.stringify({ ...JSON.parse(original('')), items }))
      const fields = saved.answers.get('E13').answer
      expect(fields[0].trim()).toBe('12.50')
      expect(fields[1]).toBe('36.870')
    }
  })

  it('never joins digits through an embedded control character or accepts a corrupt row', async () => {
    const { restorePractice } = await practice()
    for (const field of ['1\t2.5', '12\n5', '\u000012.5', '12.5\u202e', '1'.repeat(19)]) {
      expect(() => restorePractice(original(field))).toThrow()
    }
    const stale = JSON.parse(original('12.5\t'))
    stale.items.push(stale.items[0])
    expect(() => restorePractice(JSON.stringify(stale))).toThrow()
  })

})

describe('Classroom question parameters', () => {
  it('recognises built-in and numeric question codes without treating a failed lookup as F01', async () => {
    const { validQuestionCode } = await practice()
    for (const code of ['F01', 'E20B', 'e20b-t8', 'F04-81NM-TZB', 'F02-YCRQ-YAVJ-M']) {
      expect(validQuestionCode(code)).toBe(true)
    }
    for (const code of ['', 'E20B-T21', 'F04-81NM-TZA', 'NOT-A-QUESTION', 'F06', '#F01', 'E20B-T08']) {
      expect(validQuestionCode(code)).toBe(false)
    }
  })

  it('treats earlier classroom URLs as ordinary local practice', async () => {
    const { questionURL } = await load('room/model.mjs')
    for (const target of ['E01B', 'F05', 'E20B-T9']) {
      for (const step of [1, 2, 3]) {
        const pinned = 'https://school.invalid/diagram-studio?ddstep=' + step + '#E20B-T8'
        expect(questionURL(pinned, target).hash).toBe('#' + target)
      }
      expect(questionURL('https://school.invalid/?prepare=10#E20B',target).href)
        .toBe('https://school.invalid/?prepare=10#' + target)
    }
  })

  it('distinguishes the critical preset and the literal rounded angle', async () => {
    const { diagramTask } = await practice()
    const exact = diagramTask('F04-81NM-TZB')
    const rounded = diagramTask('F04-81NG-7F0')
    expect(exact.data).not.toEqual(rounded.data)
    expect(JSON.stringify(exact.data)).toContain('≈')
    expect(JSON.stringify(rounded.data)).toContain('41.81°')
    expect(JSON.stringify(rounded.data)).not.toContain('≈')
  })

  it('uses the same increment and preserves old decimal slopes through the public question code', async () => {
    const { initial, families } = await load('first-five/src/relations.js')
    const { diagramCode, diagramFrom } = await load('week-one/src/preset.js')
    const { lesson: model, editValue } = await load('week-one/src/variations.js')
    const { scaleFor } = await load('week-one/src/measure-pair.js')
    const fig = initial('graph')
    expect(model(fig).step).toBe(scaleFor(fig).step)
    expect(model(fig).step).toBe(0.05)
    for (const { id, step } of families.graph.fields) {
      if (id === 'm' || id === 'k') expect(step).toBe(model(fig).step)
    }
    for (const k of [-4,-1.05,0,1.05,1.12,4]) {
      const updated = editValue(fig, { k })
      expect(diagramFrom(diagramCode(updated))).toEqual(updated)
    }
  })
})
