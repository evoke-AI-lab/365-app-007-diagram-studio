import { beforeEach, describe, expect, it, vi } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { dd365Texts, keptWords } from '@/lib/i18n'
import type { Kept, Shelf } from '@/lib/kept-work'

const load = (path: string) => import('../lesson/' + path)

/** One user's place in one browser. It stays when the page is opened again. `isFull`: it takes nothing more. */
function browser() {
  const it = { there: null as Kept | null, isFull: false }
  const shelf: Shelf = {
    read: async () => it.there,
    async replace(over, kept) {
      if (it.isFull) throw new Error('QuotaExceededError')
      if ((it.there?.mark ?? null) !== over) return false
      it.there = kept
      return true
    },
    clear: async () => void (it.there = null),
    noteSent: async () => {},
  }
  return Object.assign(it, { shelf })
}

/** The page as one visit has it: its modules are new, and it has two projects with a number each. Above 9 nobody could read it again. */
async function visit(shelf: Shelf) {
  vi.resetModules()
  const kept = await load('kept.mjs')
  const page = { book: 0, practice: 0 }
  for (const name of ['book', 'practice'] as const) {
    kept.keeps(name, {
      data: () => page[name],
      read(n: unknown) {
        if (!Number.isInteger(n) || Number(n) > 9) throw Error(name)
        return n
      },
      begun: () => page[name] > 0,
      put: (n: number) => void (page[name] = n),
    })
  }
  return { ...kept, page, isBack: await kept.openKept(shelf) }
}

/** What the frame hears of unsaved work, the last of each project. */
function frame() {
  const heard = new Map<string, boolean>()
  const window = new EventTarget()
  window.addEventListener('dd365:project', (e) => {
    const { channel, dirty } = (e as CustomEvent).detail
    heard.set(channel, dirty)
    e.preventDefault()
  })
  vi.stubGlobal('window', window)
  return heard
}

const settled = () => vi.advanceTimersByTimeAsync(1100)

beforeEach(() => {
  vi.useFakeTimers()
  return () => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  }
})

describe('work that stays in this browser', () => {
  it('keeps nothing before the user asks for it', async () => {
    const at = browser()
    const first = await visit(at.shelf)
    first.page.book = 3
    first.keptChanged()
    await settled()
    expect(at.there).toBeNull()
    expect(first.keptState()).toBe('off')
    expect(first.keptButton()).toBe('keep')
  })

  it('brings the workbook and the practice back together at the next visit, with the last change of each', async () => {
    const at = browser()
    const first = await visit(at.shelf)
    first.page.book = 3
    await first.pressKept('keep')
    first.page.practice = 4
    first.keptChanged()
    expect(first.isKept()).toBe(false)
    await settled()
    expect(first.isKept()).toBe(true)

    const second = await visit(at.shelf)
    expect(second.isBack).toBe(true)
    expect(second.page).toEqual({ book: 3, practice: 4 })
    expect(second.keptButton()).toBe('forget')
  })

  it('is gone from the browser when the user stops, and stays on the page', async () => {
    const at = browser()
    const first = await visit(at.shelf)
    first.page.book = 3
    await first.pressKept('keep')
    await first.pressKept('forget')
    expect(at.there).toBeNull()
    expect(first.page.book).toBe(3)
    expect((await visit(at.shelf)).isBack).toBe(false)
  })

  it('leaves the last good copy alone when the page has something that could not be opened again, and says that it is not kept', async () => {
    const at = browser()
    const first = await visit(at.shelf)
    first.page.book = 3
    await first.pressKept('keep')
    first.page.practice = 10
    first.keptChanged()
    await settled()
    expect(first.keptState()).toBe('failed')
    expect((await visit(at.shelf)).page).toEqual({ book: 3, practice: 0 })
  })

  it('puts nothing on the page from a text that is not its own, and does not write over it', async () => {
    for (const text of ['', 'null', '{"format":"DD365-007-Practice","version":1}', '{"format":"DD365-007-Kept","version":2,"work":{"book":1,"practice":1}}',
      '{"format":"DD365-007-Kept","version":1,"work":{"book":1}}']) {
      const at = browser()
      at.there = { text, mark: 'other' }
      const first = await visit(at.shelf)
      expect(first.isBack).toBe(false)
      expect(first.page).toEqual({ book: 0, practice: 0 })
      expect(first.keptState()).toBe('unreadable')
      first.page.book = 2
      first.keptChanged()
      await settled()
      expect(at.there?.text).toBe(text)
    }
  })

  it('has words in both languages for whatever it can say', () => {
    for (const state of ['off', 'saving', 'kept', 'failed', 'elsewhere', 'unreadable', 'keep', 'keepAsk', 'forget', 'forgetAsk'] as const) {
      for (const lang of ['zh-HK', 'en'] as const) expect(keptWords[state][lang].trim(), state).toBeTruthy()
    }
    for (const lang of ['zh-HK', 'en'] as const) expect(dd365Texts[lang].keepHint).toContain(keptWords.keep[lang])
  })
})

describe('the warning before leaving', () => {
  async function withReceipt() {
    const at = browser(), heard = frame()
    const page = await visit(at.shelf)
    const { downloadReceipt } = await load('first-five/src/download-receipt.js')
    return { at, heard, page, receipt: downloadReceipt('practice') }
  }

  it('is there while work is only on the page, goes once it is kept, and is back when the user stops', async () => {
    const { heard, page, receipt } = await withReceipt()
    receipt.change(true)
    expect([heard.get('practice'), receipt.unsaved()]).toEqual([true, true])
    await page.pressKept('keep')
    expect([heard.get('practice'), receipt.unsaved()]).toEqual([false, false])
    await page.pressKept('forget')
    expect([heard.get('practice'), receipt.unsaved()]).toEqual([true, true])
  })

  it('does not blink on the toolbar at every change, and still holds who leaves before the change is written', async () => {
    const { heard, page, receipt } = await withReceipt()
    await page.pressKept('keep')
    page.keptChanged()
    receipt.change(true)
    expect([heard.get('practice'), receipt.unsaved()]).toEqual([false, true])
    await settled()
    expect([heard.get('practice'), receipt.unsaved()]).toEqual([false, false])
  })

  it('comes back when the browser is full', async () => {
    const { at, heard, page, receipt } = await withReceipt()
    await page.pressKept('keep')
    at.isFull = true
    page.keptChanged()
    receipt.change(true)
    await settled()
    expect([heard.get('practice'), receipt.unsaved()]).toEqual([true, true])
  })

  it('asks whether a file has arrived only when that file is the only copy', async () => {
    const { page, receipt } = await withReceipt()
    receipt.change(true)
    expect(receipt.request(() => {})).toBe(true)
    await page.pressKept('keep')
    expect(receipt.request(() => {})).toBe(false)
  })
})

describe('the practice file', () => {
  it('has the same form as before, so that files and kept work open in the same way', async () => {
    const { practiceFile, restorePractice } = await load('week-one/src/dse-practice.js')
    const file = JSON.stringify({ format: 'DD365-007-Practice', version: 1, current: 'E13', items: [['E20', 1, []], ['E13', null, ['12.5', '36.87']]] })
    const { answers, current } = restorePractice(file)
    expect(JSON.stringify(practiceFile(answers, current))).toBe(file)
    expect(restorePractice(JSON.stringify(practiceFile(new Map(), undefined))).answers.size).toBe(0)
  })
})

it('reaches the browser\'s storage through the one shared tool only', () => {
  const sources = readdirSync('lesson', { recursive: true, encoding: 'utf8' }).filter((file) => /\.(?:js|mjs|ts)$/.test(file) && !file.startsWith('resources'))
  expect(sources.length).toBeGreaterThan(40)
  for (const file of sources) expect(readFileSync('lesson/' + file, 'utf8'), file).not.toMatch(/localStorage|sessionStorage|indexedDB|caches\.open|navigator\.storage/)
})
