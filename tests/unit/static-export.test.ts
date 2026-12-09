import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { expect, it } from 'vitest'

const script = resolve('scripts/normalize-export-segments.mjs')

it('aliases nested route payloads losslessly and rejects conflicting exports', () => {
  const fixture = mkdtempSync(join(tmpdir(), 'source-to-ship-export-'))
  try {
    const route = join(fixture, 'out', 'chapters', 'counter', '01.01')
    const nested = join(route, '__next.chapters', '$d$chapter', '$d$lesson', '__PAGE__.txt')
    const alias = join(route, '__next.chapters.$d$chapter.$d$lesson.__PAGE__.txt')
    mkdirSync(dirname(nested), { recursive: true })
    writeFileSync(nested, 'route payload')
    const normalize = () => spawnSync(process.execPath, [script], { cwd: fixture, encoding: 'utf8', timeout: 15_000 })
    expect(normalize()).toMatchObject({ status: 0, stdout: expect.stringContaining('aliases created: 1') })
    expect(readFileSync(alias, 'utf8')).toBe('route payload')
    expect(readFileSync(nested, 'utf8')).toBe('route payload')
    expect(normalize()).toMatchObject({ status: 0, stdout: expect.stringContaining('aliases created: 0') })
    writeFileSync(alias, 'wrong payload')
    expect(normalize()).toMatchObject({ status: 1, stderr: expect.stringContaining('Conflicting static route segment') })
    expect(readFileSync(alias, 'utf8')).toBe('wrong payload')
  } finally {
    rmSync(fixture, { recursive: true, force: true })
  }
})
