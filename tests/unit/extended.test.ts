import { expect, it } from 'vitest'
import { active, initialTrace, traceReducer, type Run } from '../../src/sim/trace'
import {
  addBoundary, addTask, clickProgram, emptyTray, initialBoundary, initialHandler, markTask, setLimit, tally,
} from '../../src/sim/first-program'
import { initialApproval, initialApprovalInput, initialBrief, initialBriefInput, inspectBrief, processNote } from '../../src/sim/agent-context'
import {
  clearBrowser, clickPage, initialApi, initialApiInput, initialFiles, initialFilesInput, initialStorage, initialStorageInput,
  initialVisit, initialVisitInput, loadPage, localSlot, reloadPage, requestApi, saveTitle, switchOrigin, visit,
} from '../../src/sim/web'

function settle<T>(domain: T, run: Run<T>): T {
  let trace = traceReducer(initialTrace(domain), { type: 'start', run })
  while (active(trace)) trace = traceReducer(trace, { type: 'advance', generation: trace.generation })
  return trace.domain
}
it('01.02 skips the disconnected handler and separates assignment from render', () => {
  const disconnected = clickProgram(initialHandler, { connected: false })
  expect(disconnected.steps.map(step => step.message)).toEqual(['Click', 'No handler registered', 'Rendered count: 4'])
  const connected = clickProgram(initialHandler, { connected: true })
  expect(connected.steps[3].state).toEqual({ count: 5, rendered: 4 })
  const rendered = settle(initialHandler, connected)
  expect(rendered).toEqual({ count: 5, rendered: 5 })
  expect(clickProgram(rendered, { connected: true }).steps.map(step => step.message)).toContain('Limit reached')
})
it('01.03 rejects one over the exact limit and protects a configured active run', () => {
  const input = { step: '2', proposedLimit: '5' }
  const state = settle(initialBoundary, addBoundary(initialBoundary, input))
  expect(state.count).toBe(2)
  expect(settle(state, addBoundary(state, input))).toBe(state)
  expect(settle(state, setLimit(state, input))).toBe(state)
  expect(settle(state, addBoundary(state, { ...input, step: '1' }))).toEqual({ count: 3, limit: 3 })
})
it('01.04 rejects blank and derives the summary from records after repeated completion', () => {
  const input = { title: 'Read notes', selectedId: '1' }
  expect(settle(emptyTray, addTask(emptyTray, { ...input, title: '   ' }))).toBe(emptyTray)
  const added = settle(emptyTray, addTask(emptyTray, input))
  expect(tally(added)).toBe('Done: 0/1')
  const done = settle(added, markTask(added, input))
  expect(tally(done)).toBe('Done: 1/1')
  expect(settle(done, markTask(done, input))).toBe(done)
  expect(markTask(done, { ...input, selectedId: '5' }).result).toBe('Task not found')
})
it.each([[true, true, 1], [true, false, 0], [false, true, 1]])('04.01 reloads fixture CSS %s and JS %s', (css, script, count) => {
  const input = { ...initialFilesInput, css, script }
  const loaded = settle(initialFiles, loadPage(initialFiles, input))
  expect(loaded.loaded).toEqual(input)
  expect(settle(loaded, clickPage(loaded)).count).toBe(count)
})
it.each([
  [{}, 'HTTP 200'], [{ dns: false }, 'No HTTP response'],
  [{ https: false }, 'No HTTP response'], [{ path: '/missing' }, 'HTTP 404'],
] as const)('04.02 separates network from HTTP for %j', (input, expected) => {
  const result = visit(initialVisit, { ...initialVisitInput, ...input })
  expect(result.result).toBe(expected)
  if (expected === 'No HTTP response') expect(result.steps.some(step => step.message.startsWith('GET'))).toBe(false)
})
it('04.03 routes first and only writes on a valid POST', () => {
  const get = settle(initialApi, requestApi(initialApi, initialApiInput))
  expect(get.http.rows).toBe(initialApi.http.rows)
  expect(settle(get, requestApi(get, initialApiInput)).http.rows).toHaveLength(2)
  const missing = requestApi(get, { ...initialApiInput, path: '/api/other' })
  expect(missing.result).toBe('HTTP 404')
  const put = settle(get, requestApi(get, { ...initialApiInput, method: 'PUT' }))
  expect(put.response).toContain('Allow: GET, POST')
  expect(put.http.rows).toBe(get.http.rows)
  expect(settle(put, requestApi(put, { ...initialApiInput, method: 'POST' })).http.rows).toHaveLength(3)
})
it('04.05 resets memory, separates origin slots, and protects the server slot from browser clearing', () => {
  const input = initialStorageInput
  const first = settle(initialStorage, saveTitle(initialStorage, input))
  expect(settle(first, reloadPage(first, input)).memory).toBeNull()
  const browserInput = { ...input, store: 'browser' } as const
  const browser = settle(first, saveTitle(first, browserInput))
  expect(localSlot(settle(browser, reloadPage(browser, browserInput)))).toBe('Read notes')
  expect(localSlot(settle(browser, switchOrigin(browser)))).toBeNull()
  const records = settle(browser, saveTitle(browser, { ...input, store: 'server' }))
  const cleared = settle(records, clearBrowser(records))
  expect(cleared.A).toBeNull()
  expect(cleared.server).toBe('Read notes')
})
it.each([
  [initialBriefInput, 'incomplete'],
  [{ ...initialBriefInput, profile: 'codex' }, 'mismatch'],
  [{ ...initialBriefInput, profile: 'codex', guide: 'codex', evidence: true }, 'ready'],
  [{ ...initialBriefInput, profile: 'manual', guide: 'manual', evidence: true }, 'manual'],
] as const)('11.01 checks matching guide and task brief for %j', (input, key) => {
  expect(inspectBrief(initialBrief, input).evidence).toBe(key)
})
it.each([
  [initialApprovalInput, 'untrusted-declined', false],
  [{ source: 'untrusted', decision: 'approve' }, 'blocked', false],
  [{ source: 'trusted', decision: 'approve' }, 'scoped-read', true],
  [{ source: 'trusted', decision: 'decline' }, 'trusted-declined', false],
] as const)('11.03 only reads the separately approved scoped note for %j', (input, key, expected) => {
  const run = processNote(initialApproval, input)
  expect(run.evidence).toBe(key)
  expect(settle(initialApproval, run).evidence).toBe(expected)
})
