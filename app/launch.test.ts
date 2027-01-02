import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'


describe('Classroom 006', () => {
  it('uses the new brand on the toolbar, projection and printout', () => {
    for (const file of ['frame', 'board', 'records']) {
      const source = readFileSync('lesson/room/' + file + '.mjs', 'utf-8')
      expect(source.includes('alt="Open Starling 365"')).toBe(true)
      expect(source.includes('alt="DD365"')).toBe(false)
    }
    for (const variant of ['logo', 'reverse']) {
      const svg = readFileSync('lesson/room/' + variant + '.svg', 'utf8')
      expect(svg).toContain('viewBox="0 0 440 160"')
      expect(svg).toContain('aria-label="Open Starling 365"')
    }
  })
})
