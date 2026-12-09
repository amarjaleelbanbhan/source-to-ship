import { expect, it } from 'vitest'
import { active, initialTrace, traceReducer, type Run } from '../../src/sim/trace'
import { checkEnvironment, initialInstall, initialPort, initialReport, installTree, probePort, startPort, stopPort } from '../../src/sim/preparation'
import {
  approvePr, commitFile, editFile, fetchMain, head, ignoreFile, initialBranch, initialGit, initialHygiene, mergePr,
  openPr, pushFeature, resolveTitle, revertChange, stageFile,
} from '../../src/sim/git'
import {
  createRecord, displayedRows, editRecord, initialCreate, initialEdit, initialEditInput, initialHandoff, initialPersistence,
  inspectPatch, loadStored, runBaseline, saveStored, stageHandoff,
} from '../../src/sim/implementation'
import { compareRefactor, debugClick, initialDebug, initialReproduce, reproduce } from '../../src/sim/debugging'

function finish<T>(state: T, run: Run<T>) {
  let trace = traceReducer(initialTrace(state), { type: 'start', run })
  while (active(trace)) trace = traceReducer(trace, { type: 'advance', generation: trace.generation })
  return trace.domain
}

it('09.01 diagnoses folder before PATH', () => {
  expect(checkEnvironment(initialReport, { folder: 'downloads', node: false }).result).toBe('Wrong folder')
  expect(checkEnvironment(initialReport, { folder: 'planner', node: false }).result).toBe('node not found on PATH')
  expect(checkEnvironment(initialReport, { folder: 'planner', node: true }).result).toBe('Runtime identified')
})
it.each([
  ['match', true, true], ['drift', true, false], ['missing', true, false], ['match', false, false],
] as const)('09.02 checks lock %s, approved %s', (lock, approved, installed) => {
  expect(finish(initialInstall, installTree(initialInstall, { lock, approved })).installed).toBe(installed)
})
it('09.03 verifies a bind, occupied address, invalid settings and stopped probe', () => {
  const socket = finish(initialPort, startPort(initialPort, { configuration: true, free: true }))
  expect(probePort(socket).result).toBe('HTTP 200')
  expect(startPort(socket, { configuration: true, free: true }).result).toBe('Already running')
  expect(probePort(finish(socket, stopPort())).result).toBe('No HTTP response')
  expect(startPort(initialPort, { configuration: false, free: true }).steps[0].message).toBe('Missing or invalid setting')
  expect(startPort(initialPort, { configuration: true, free: false }).steps[1].message).toBe('Address in use')
})
it('10.01 commits the index while preserving an unstaged edit', () => {
  expect(commitFile(initialGit).result).toBe('No staged changes')
  const a = finish(initialGit, editFile(initialGit, { value: 'A' }))
  const index = finish(a, stageFile(a))
  const b = finish(index, editFile(index, { value: 'B' }))
  const first = finish(b, commitFile(b))
  expect(head(first)).toEqual({ id: 'C1', value: 'A' })
  expect(first.working).toBe('B')
  const second = finish(first, stageFile(first))
  expect(head(finish(second, commitFile(second)))).toEqual({ id: 'C2', value: 'B' })
})
it('10.02 needs a pushed resolution and matching approval before merging', () => {
  expect(openPr(initialBranch).result).toBe('Push feature first')
  let state = initialBranch
  for (const op of [pushFeature, fetchMain, openPr, mergePr]) state = finish(state, op(state))
  expect(state.conflict).toBe(true)
  state = finish(state, resolveTitle(state, { title: 'Study' }))
  expect(mergePr(state).result).toBe('Push the resolution first')
  state = finish(state, pushFeature(state))
  expect(mergePr(state).result).toBe('Current approval required')
  state = finish(state, approvePr(state))
  state = finish(state, mergePr(state))
  expect(state.remoteMain).toBe('Study')
  expect(mergePr(state).result).toBe('Already merged')
})
it('10.03 appends an inverse change and preserves tracked status after ignore', () => {
  const next = finish(initialHygiene, revertChange(initialHygiene))
  expect(next.commits).toEqual(['C0 Working', 'C1 Broken', 'C2 Working'])
  expect(finish(next, revertChange(next))).toBe(next)
  expect(ignoreFile(next, { tracked: true }).result).toBe('Review exposure')
  expect(ignoreFile(next, { tracked: false }).result).toBe('.env omitted from new staging')
})
it.each([
  [true, true, 'Ready to edit'], [false, true, 'Edit blocked'], [true, false, 'Revise plan'],
] as const)('12.01 checks baseline %s and scope %s', (baseline, narrow, result) => {
  expect(runBaseline(initialReport, { baseline, narrow }).result).toBe(result)
})
it.each([
  ['valid', 'Ready to stage'], ['count', 'Repair'], ['extra', 'Nothing staged'],
] as const)('12.02 checks patch %s', (patch, result) => expect(inspectPatch(initialReport, { patch }).result).toBe(result))
it('12.03 requires observed checks and records one commit', () => {
  const input = { scope: true, checks: true, limitation: true }
  expect(stageHandoff(initialHandoff, { ...input, checks: false }).result).toBe('No commit')
  const state = finish(initialHandoff, stageHandoff(initialHandoff, input))
  expect(state.committed).toBe(true)
  expect(stageHandoff(state, input).result).toBe('HEAD C1')
})
it('13.01 checks actual stored and projected rows', () => {
  expect(finish(initialCreate, createRecord(initialCreate, { source: 'live', title: '' })).rows).toHaveLength(0)
  const input = { source: 'live', title: 'Read notes' } as const
  const first = finish(initialCreate, createRecord(initialCreate, input))
  const second = finish(first, createRecord(first, input))
  expect(second.rows.map(row => row.id)).toEqual([1, 2])
  const constant = { ...input, source: 'constant', title: 'Distinct title' } as const
  const third = finish(initialCreate, createRecord(initialCreate, constant))
  expect(third.rows[0].title).toBe('Distinct title')
  expect(displayedRows(third, constant)[0].title).toBe('Example task')
})
it('13.02 uses stable IDs for reorder, edit and removal', () => {
  const done = finish(initialEdit, editRecord(initialEdit, { ...initialEditInput, reverse: true }))
  expect(done.rows.find(row => row.id === 8)?.completed).toBe(true)
  expect(done.rows.find(row => row.id === 3)?.completed).toBe(false)
  const renamed = finish(done, editRecord(done, { ...initialEditInput, action: 'edit' }))
  expect(renamed.rows.find(row => row.id === 8)?.title).toBe('Write draft')
  expect(finish(done, editRecord(done, { ...initialEditInput, action: 'edit', title: '  ' }))).toBe(done)
  expect(finish(done, editRecord(done, { ...initialEditInput, action: 'delete', id: '3' })).rows.map(row => row.id)).toEqual([8])
  expect(finish(done, editRecord(done, { ...initialEditInput, action: 'delete', id: '9' }))).toBe(done)
})
it('13.03 isolates corrupt data, blocked writes, and already committed candidates', () => {
  const loaded = finish(initialPersistence, loadStored(initialPersistence, { mode: 'healthy' }))
  expect(loaded.working.map(task => task.title)).toEqual(['Setup'])
  const saved = finish(loaded, saveStored(loaded, { mode: 'healthy' }))
  expect(saved.working.map(task => task.id)).toEqual([1, 2])
  expect(saveStored(saved, { mode: 'healthy' }).result).toBe('Candidate already stored')
  const corrupt = finish(loaded, loadStored(loaded, { mode: 'corrupt' }))
  expect(corrupt.stored).toBe(loaded.stored)
  expect(saveStored(corrupt, { mode: 'corrupt' }).result).toBe('Save blocked')
  const blocked = finish(loaded, saveStored(loaded, { mode: 'blocked' }))
  expect(blocked.stored).toBe(loaded.stored)
})
it('14.01 reproduces the first-index defect in reverse only', () => {
  expect(reproduce(initialReproduce, { reverse: false }).result).toBe('Symptom absent')
  const reverse = reproduce(initialReproduce, { reverse: true })
  expect(reverse.steps.map(step => step.message)).toEqual(['Expected #8', 'Handler receives index 0', 'Changed #3', 'Mismatch'])
  expect(finish(finish(initialReproduce, reverse), reverse).completed).toBe(3)
})
it('14.02 halts playback on its breakpoint before the write', () => {
  const run = debugClick(initialDebug, { breakAt: 'Write', stable: false })
  let trace = traceReducer(initialTrace(initialDebug), { type: 'start', run })
  trace = traceReducer(trace, { type: 'play', value: true })
  trace = traceReducer(trace, { type: 'advance', generation: trace.generation })
  trace = traceReducer(trace, { type: 'advance', generation: trace.generation })
  expect(trace.playing).toBe(false)
  expect(trace.domain).toEqual({ target: 3, completed: null, stack: 'render > toggle > update' })
  trace = traceReducer(trace, { type: 'advance', generation: trace.generation })
  expect(trace.domain.completed).toBe(3)
  expect(debugClick(initialDebug, { breakAt: 'Resolve', stable: true }).result).toBe('Wrote #8')
})
it.each([
  ['mapped', 'Behavior fix verified in fixture'], ['helper', 'Behavior preserved in fixture'], ['blank', 'Changed behavior'],
] as const)('14.03 identifies the expected oracle for %s', (patch, result) => expect(compareRefactor(initialReport, { patch }).result).toBe(result))
