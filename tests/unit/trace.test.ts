import { describe, expect, it } from 'vitest'
import { initialHttp, initialHttpInput, rawSql, sendHttp } from '../../src/sim/http'
import { active, initialTrace, traceReducer, type Run } from '../../src/sim/trace'
import { initialAgent, initialAgentInput, feedAgent } from '../../src/sim/agent'
import { checkSchema, initialBuild, initialNetwork, initialNetworkInput, initialRollback, probe, promote, rollBack, sendEnvelope, startBuild } from '../../src/sim/deploy'
import { add } from '../../src/sim/counter'
import { readCatalog } from '../../src/course/catalog'
import { complete, decodeProgress, stageComplete } from '../../src/course/progress'

it('rejects a duplicate one-checkpoint dispatch and an automatic tick queued before pausing', () => {
  const initial = initialTrace({ count: 0 })
  const one = add({ count: 0 }, { step: '0' })
  const short = { ...one, steps: one.steps.slice(0, 1) }
  const event = { type: 'start', run: short, expectedGeneration: initial.generation } as const
  const settled = traceReducer(initial, event)
  expect(traceReducer(settled, event)).toBe(settled)
  const started = traceReducer(settled, { type: 'start', run: add(settled.domain, { step: '1' }) })
  const playing = traceReducer(started, { type: 'play', value: true })
  const paused = traceReducer(playing, { type: 'play', value: false })
  expect(traceReducer(paused, { type: 'advance', generation: paused.generation, automatic: true })).toBe(paused)
  expect(traceReducer(paused, { type: 'advance', generation: paused.generation }).cursor).toBe(1)
})

function finish<T>(state: T, run: Run<T>): T {
  let trace = traceReducer(initialTrace(state), { type: 'start', run })
  while (active(trace)) trace = traceReducer(trace, { type: 'advance', generation: trace.generation })
  return trace.domain
}

describe('04.04 ledger', () => {
  it.each([
    [{}, 201, 3],
    [{ valid: false, allowed: false, title: '' }, 401, 2],
    [{ allowed: false, title: '' }, 403, 2],
    [{ title: '  ' }, 400, 2],
    [{ title: 'A'.repeat(81) }, 400, 2],
    [{ available: false }, 500, 2],
    [{ title: '𐐀'.repeat(80) }, 201, 3],
  ] as const)('checks ordered guards for %j', (input, status, count) => {
    const original = initialHttp()
    const result = finish(original, sendHttp(original, { ...initialHttpInput, ...input }))
    expect(result.receipt?.status).toBe(status)
    expect(result.rows).toHaveLength(count)
    expect(result.nextId).toBe(count + 1)
    if (status !== 201) expect(result.rows).toEqual(original.rows)
    if (status >= 400 && status < 500) {
      expect(result.receipt?.parameter).toBeUndefined()
    }
  })
  it('recovers and separates parameters from SQL text', () => {
    const original = initialHttp()
    const input = { ...initialHttpInput, title: "  Read Sam's notes  " }
    const down = finish(original, sendHttp(original, { ...input, available: false }))
    expect(down.receipt?.status).toBe(500)
    const saved = finish(down, sendHttp(down, input))
    const again = finish(saved, sendHttp(saved, input))
    expect(again.rows.slice(-2)).toEqual([{ id: 3, title: "Read Sam's notes" }, { id: 4, title: "Read Sam's notes" }])
    expect(rawSql(again.receipt!)).toContain('VALUES ($1)')
    expect(rawSql(again.receipt!)).toContain('$1 = "Read Sam\'s notes"')
  })
  it('cancels active runs, rejects duplicate starts, and does not reapply history', () => {
    const original = initialHttp()
    const run = sendHttp(original, initialHttpInput)
    const started = traceReducer(initialTrace(original), { type: 'start', run })
    expect(traceReducer(started, { type: 'start', run })).toBe(started)
    const reset = traceReducer(started, { type: 'reset', domain: original })
    expect(traceReducer(reset, { type: 'advance', generation: started.generation })).toBe(reset)
    let trace = started
    while (active(trace)) trace = traceReducer(trace, { type: 'advance', generation: trace.generation })
    const historical = traceReducer(trace, { type: 'back' })
    const replay = traceReducer(historical, { type: 'advance', generation: trace.generation })
    expect(replay.domain).toBe(trace.domain)
    expect(replay.domain.rows).toHaveLength(3)
  })
})

describe('11.02 inspection gate', () => {
  it.each([
    [initialAgentInput, 0, 1, 0],
    [{ ...initialAgentInput, permission: 'all' }, 1, 0, 1],
    [{ ...initialAgentInput, response: 'follow', permission: 'all' }, 0, 0, 0],
    [{ ...initialAgentInput, fixture: 'label', permission: 'label' }, 1, 0, 0],
  ] as const)('separates advice and permissions for %j', (input, accepted, denied, defects) => {
    const result = finish(initialAgent, feedAgent(initialAgent, input))
    expect(result).toMatchObject({ accepted, denied, defects })
    expect(result.chute).toBe(denied ? 'Notes edit' : 'Empty')
  })
})

describe('20 deployment tracks', () => {
  it.each([
    [{}, true],
    [{ source: 'phone' }, false],
    [{ source: 'phone', destination: 'lan', service: 'lan' }, true],
    [{ source: 'phone', destination: 'lan', service: 'blocked' }, false],
    [{ source: 'outside', destination: 'lan' }, false],
    [{ source: 'outside', destination: 'public', service: 'public' }, true],
  ] as const)('evaluates addresses for %j', (input, ok) => {
    const result = sendEnvelope(initialNetwork, { ...initialNetworkInput, ...input })
    expect(result.result).toBe(ok ? 'HTTP 200 (model)' : 'No HTTP response')
  })
  it.each(['none', 'checks', 'build', 'preview'] as const)('requires exact preview success for %s', failure => {
    const built = finish(initialBuild, startBuild(initialBuild, { failure }))
    expect(built.production).toBe('C1')
    expect(built.preview).toBe(failure === 'none' ? 'passing' : failure === 'preview' ? 'failing' : 'absent')
    const result = finish(built, promote(built))
    expect(result.production).toBe(failure === 'none' ? 'C2' : 'C1')
    if (failure === 'none') expect(promote(result).result).toBe('Already serving C2')
  })
  it('holds a code rollback on changed schema and requires a new smoke test', () => {
    const failed = finish(initialRollback, probe(initialRollback))
    expect(failed.smoke).toBe('Smoke failed')
    expect(checkSchema(failed, { compatibility: 'changed' }).result).toBe('Hold and consult recovery plan')
    expect(finish(failed, rollBack(failed, { compatibility: 'changed' })).production).toBe('C2')
    const reverted = finish(failed, rollBack(failed, { compatibility: 'compatible' }))
    expect(reverted).toEqual({ production: 'C1', smoke: 'Retest required' })
    expect(finish(reverted, probe(reverted)).smoke).toBe('Smoke passed')
  })
})

it('counts only whole valid steps within the upper bound', () => {
  expect(finish({ count: 0 }, add({ count: 0 }, { step: '2' })).count).toBe(2)
  expect(finish({ count: 4 }, add({ count: 4 }, { step: '2' })).count).toBe(4)
  expect(add({ count: 0 }, { step: '0' }).result).toBe('Invalid input')
})

it('retains corrupt and unknown versions and rejects unearned flags', () => {
  expect(decodeProgress('{').readOnly).toBe(true)
  expect(decodeProgress('{"version":2}').readOnly).toBe(true)
  const { progress } = decodeProgress(JSON.stringify({ version: 1, lessons: {
    '01.01': { cases: ['increased', 'limited', 'made-up'], explained: ['increased', 'increased', 'made-up'], attested: true },
  } }))
  expect(progress.lessons['01.01']).toEqual({ cases: ['increased', 'limited'], explained: ['increased'], attested: true })
  expect(complete('01.01', progress)).toBe(false)
  expect(stageComplete('01.01', { cases: ['increased', 'limited'], explained: ['limited', 'increased'], attested: false })).toBe(true)
})

it('indexes the complete curriculum without miscounting fixtures', () => {
  const chapters = readCatalog()
  const lessons = chapters.flatMap(chapter => chapter.lessons)
  expect(chapters).toHaveLength(22)
  expect(new Set(lessons.map(lesson => lesson.id)).size).toBe(75)
  expect(lessons.reduce((count, lesson) => count + lesson.cases.length, 0)).toBe(285)
})

it('holds production when required build configuration is absent', () => {
  const broken = startBuild(initialBuild, { failure: 'none', configured: false })
  expect(broken.steps.map(step => step.message)).toContain('Missing build configuration')
  expect(finish(initialBuild, broken)).toEqual(initialBuild)
  expect(promote(finish(initialBuild, broken)).result).toBe('Promotion blocked')
})
