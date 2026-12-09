import { expect } from 'vitest'
import { add } from '../../src/sim/counter'
import { addBoundary, addTask, clickProgram, emptyTray, initialBoundary, initialHandler, markTask, setLimit } from '../../src/sim/first-program'
import {
  assemblePrompt, confirmClaim, initialChat, initialClaim, initialContext, initialPrompt, initialSnippet,
  inspectSnippet, packContext, runSnippet, submitChat, type ClaimInput, type ContextInput, type ChatInput,
} from '../../src/sim/ai-literacy'
import {
  addValues, callFunction, checkCondition, countPredicate, initialAsync, initialCondition, initialFunction,
  initialLoop, loadTasks, noResult, runLoop, type TypesInput, type ConditionInput, type LoopInput,
  type FunctionInput, type AsyncInput, type AsyncState, type PredicateInput,
} from '../../src/sim/programming'
import { initialHttp, initialHttpInput, sendHttp, type HttpInput } from '../../src/sim/http'
import {
  clearBrowser, clickPage, initialApi, initialApiInput, initialFiles, initialStorage, initialStorageInput,
  initialVisit, initialVisitInput, loadPage, reloadPage, requestApi, saveTitle, switchOrigin, visit,
  type ApiInput, type VisitInput,
} from '../../src/sim/web'
import { observe, scenarioRows } from './scenario-oracle'

const counters = (count: number, step: string) => () => observe({ count }).do(state => add(state, { step }))
scenarioRows('01.01', [counters(0, '2'), counters(4, '2'), counters(0, '0')])
const button = (connected: boolean, state = initialHandler) => () => observe(state).do(before => clickProgram(before, { connected }))
scenarioRows('01.02', [button(true), button(false), button(true, { count: 5, rendered: 5 })])
const stepTwo = { step: '2', proposedLimit: '5' }
scenarioRows('01.03', [
  () => observe(initialBoundary).do(state => addBoundary(state, stepTwo)).do(state => addBoundary(state, stepTwo)),
  () => observe({ count: 2, limit: 3 }).do(state => addBoundary(state, { ...stepTwo, step: '1' })),
  () => observe({ count: 2, limit: 3 }).do(state => setLimit(state, stepTwo)),
])
const task = { title: 'Read notes', selectedId: '1' }
scenarioRows('01.04', [
  () => {
    const tray = observe(emptyTray).do(state => addTask(state, task)).do(state => markTask(state, task))
    expect(tray.state.tasks).toEqual([{ id: 1, title: 'Read notes', done: true }])
    return tray
  },
  () => observe(emptyTray).do(state => addTask(state, { ...task, title: '   ' })),
  () => observe({ nextId: 2, tasks: [{ id: 1, title: 'Read notes', done: true }] }).do(state => markTask(state, task)),
])

const claim = (input: ClaimInput) => () => observe(initialClaim).do(state => confirmClaim(state, input))
scenarioRows('02.01', [claim({ sample: 'A', source: true }), claim({ sample: 'B', source: true }), claim({ sample: 'B', source: false })])
const pack = (input: ContextInput, causalCheckpoint: string) => () => observe(initialContext).do(state => {
  const run = packContext(state, input)
  expect(run.steps[run.cause].message).toBe(causalCheckpoint)
  return run
})
scenarioRows('02.02', [
  pack({ Goal: true, Code: true, Boundary: true }, 'Boundary omitted: requires 3'),
  pack({ Goal: true, Code: false, Boundary: true }, 'Boundary loaded: 6/8'),
  pack({ Goal: false, Code: false, Boundary: false }, 'No context supplied'),
])
scenarioRows('02.03', [
  () => observe(initialClaim).do(state => assemblePrompt(state, initialPrompt)),
  () => observe(initialClaim).do(state => assemblePrompt(state, { Goal: true, Context: true, Constraint: true, Verification: true })),
  () => observe(initialClaim).do(state => assemblePrompt(state, { ...initialPrompt, Goal: false })),
])
const chat = (input: ChatInput) => () => observe(initialChat).do(state => submitChat(state, input))
scenarioRows('02.04', [
  chat({ mode: 'chat', action: 'edit', permission: false }), chat({ mode: 'agent', action: 'edit', permission: false }),
  chat({ mode: 'agent', action: 'edit', permission: true }), chat({ mode: 'agent', action: 'read', permission: false }),
])
function snippet(input: ClaimInput, run: boolean) {
  return () => {
    const workbench = observe(initialSnippet).do(state => inspectSnippet(state, input))
    return run ? workbench.do(state => runSnippet(state, input)) : workbench
  }
}
scenarioRows('02.05', [snippet({ sample: 'B', source: false }, true), snippet({ sample: 'A', source: true }, true), snippet({ sample: 'B', source: true }, false)])

const types = (input: TypesInput) => () => observe(noResult).do(state => addValues(state, input))
scenarioRows('03.01', [types({ x: 'number', y: 'number' }), types({ x: 'string', y: 'string' }), types({ x: 'number', y: 'string' })])
const condition = (input: ConditionInput) => () => observe(initialCondition).do(state => checkCondition(state, input))
scenarioRows('03.02', [condition({ done: false, rule: 'read' }), condition({ done: true, rule: 'read' }), condition({ done: false, rule: 'assign' })])
const loop = (input: LoopInput) => () => observe(initialLoop).do(state => runLoop(state, input))
scenarioRows('03.03', [loop({ collection: 'mixed', inclusive: false }), loop({ collection: 'empty', inclusive: false }),
  loop({ collection: 'empty', inclusive: true }), loop({ collection: 'done', inclusive: false })])
const call = (input: FunctionInput) => () => observe(initialFunction).do(state => callFunction(state, input))
scenarioRows('03.04', [
  call({ collection: 'mixed', exported: true, pop: false }), call({ collection: 'mixed', exported: true, pop: true }),
  call({ collection: 'mixed', exported: false, pop: false }), call({ collection: 'empty', exported: true, pop: false }),
])
const asyncFixture = (input: AsyncInput) => () => observe<AsyncState>(initialAsync).do(state => loadTasks(state, input))
scenarioRows('03.05', [asyncFixture({ fulfills: true, catches: true }), asyncFixture({ fulfills: false, catches: true }),
  asyncFixture({ fulfills: false, catches: false })])
const filter = (input: PredicateInput) => () => observe(initialLoop).do(state => countPredicate(state, input))
scenarioRows('03.06', [filter({ collection: 'done', countDone: true }), filter({ collection: 'done', countDone: false }),
  filter({ collection: 'pending', countDone: false }), filter({ collection: 'empty', countDone: false }), filter({ collection: 'mixed', countDone: false })])

const fileFixture = (css: boolean, script: boolean) => () => observe(initialFiles).do(state => loadPage(state, { css, script })).do(clickPage)
scenarioRows('04.01', [fileFixture(true, true), fileFixture(true, false), fileFixture(false, true)])
const visitFixture = (input: Partial<VisitInput>) => () => observe(initialVisit).do(state => visit(state, { ...initialVisitInput, ...input }))
scenarioRows('04.02', [visitFixture({}), visitFixture({ dns: false }), visitFixture({ https: false }), visitFixture({ path: '/missing' })])
const api = (input: Partial<ApiInput>) => () => observe(initialApi).do(state => requestApi(state, { ...initialApiInput, ...input }))
scenarioRows('04.03', [api({}), () => {
  const request = api({ method: 'POST' })()
  expect(request.state.http.rows[2]).toEqual({ id: 3, title: 'Write tests' })
  return request
}, api({ path: '/api/other' }), api({ method: 'PUT' })])
const httpFixture = (input: Partial<HttpInput>) => () => observe(initialHttp()).do(state => sendHttp(state, { ...initialHttpInput, ...input }))
scenarioRows('04.04', [
  httpFixture({}), httpFixture({ valid: false, allowed: false, title: '' }), httpFixture({ allowed: false, title: '' }),
  () => {
    const spaces = httpFixture({ title: '  ' })()
    const tooLong = httpFixture({ title: '𐐀'.repeat(81) })()
    expect(tooLong.log).toEqual(spaces.log)
    expect(spaces.state.rows).toEqual(initialHttp().rows)
    expect(tooLong.state.rows).toEqual(initialHttp().rows)
    return spaces
  },
  httpFixture({ available: false }), httpFixture({ title: '𐐀'.repeat(80) }),
])
const memory = initialStorageInput
const browser = { ...memory, store: 'browser' } as const
const server = { ...memory, store: 'server' } as const
scenarioRows('04.05', [
  () => observe(initialStorage).do(state => saveTitle(state, memory)).do(state => reloadPage(state, memory)),
  () => observe(initialStorage).do(state => saveTitle(state, browser)).do(state => reloadPage(state, browser)),
  () => observe(initialStorage).do(state => saveTitle(state, server)).do(clearBrowser),
  () => observe(initialStorage).do(state => saveTitle(state, browser)).do(switchOrigin),
])
