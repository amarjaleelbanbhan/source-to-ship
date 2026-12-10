import { expect, test } from 'vitest'
import { applyInvariant, initialInvariants, inspectDecision, unreviewed } from '../../src/sim/planning'
import { createRecord, initialCreate } from '../../src/sim/implementation'
import { debugClick, initialDebug } from '../../src/sim/debugging'
import { initialTrace, traceReducer } from '../../src/sim/trace'
import { observe } from './scenario-oracle'
import { checkSchema, initialRollback, probe, rollBack } from '../../src/sim/deploy'
import { correlate } from '../../src/sim/maintenance'
import { initialReport } from '../../src/sim/preparation'
import { runAssertion, runLevel } from '../../src/sim/quality'
import { feedAgent, initialAgent, initialAgentInput } from '../../src/sim/agent'
import { approvePr, fetchMain, initialBranch, mergePr, openPr, pushFeature, resolveTitle } from '../../src/sim/git'

test('a successful insert leaves both invalid record checks reachable', () => {
  const workbench = observe(initialInvariants).do(state => applyInvariant(state, { record: 'good' }))
  const rows = workbench.state.rows
  expect(applyInvariant(workbench.state, { record: 'string' }).evidence).toBe('string')
  expect(applyInvariant(workbench.state, { record: 'blank' }).evidence).toBe('blank')
  workbench.do(state => applyInvariant(state, { record: 'string' }))
    .do(state => applyInvariant(state, { record: 'blank' }))
  expect(workbench.state.rows).toEqual(rows)
})

test('the first live save earns distinct evidence after a fixed-display save', () => {
  const workbench = observe(initialCreate).do(state => createRecord(state, { source: 'constant', title: 'First record' }))
  const live = { source: 'live', title: 'Second record' } as const
  expect(createRecord(workbench.state, live).evidence).toBe('live')
  workbench.do(state => createRecord(state, live))
  expect(workbench.state.rows.map(row => row.title)).toEqual(['First record', 'Second record'])
  expect(createRecord(workbench.state, live).evidence).toBe('repeat')
})

test('a new click breakpoint clears previous writes before continuing', () => {
  const workbench = observe(initialDebug).do(state => debugClick(state, { breakAt: 'None', stable: true }))
  expect(workbench.state.completed).toBe(8)
  const trace = traceReducer(initialTrace(workbench.state), {
    type: 'start', run: debugClick(workbench.state, { breakAt: 'Click', stable: false }), expectedGeneration: 0,
  })
  expect(trace.domain).toEqual(initialDebug)
})

test('missing brief evidence is the graded cause even when later fields are present', () => {
  const run = inspectDecision(unreviewed, {
    choice: 'build', cards: { Problem: true, Evidence: false, Metric: true, Unknown: true },
  })
  expect(run.steps[run.cause].message).toBe('Missing evidence')
})

test('an independent smoke failure can trigger mitigation before a report arrives', () => {
  const run = correlate(initialReport, { reported: false, released: true, smoked: true })
  expect(run.result).toBe('Mitigation needed')
  expect(run.steps[run.cause].message).toBe('Smoke failure 10:05')
})

test('a compatible rollback can still fail after an incompatible schema change', () => {
  const restored = observe(initialRollback).do(state => rollBack(state, { compatibility: 'compatible' }))
  expect(restored.state.production).toBe('C1')
  expect(probe(restored.state, { compatibility: 'compatible' }).result).toBe('Smoke passed')
  const failed = probe(restored.state, { compatibility: 'changed' })
  expect(failed.result).toBe('Smoke failed')
  expect(failed.steps[failed.cause].message).toContain('changed schema')
  expect(checkSchema(restored.state, { compatibility: 'changed' }).evidence).toBe('hold')
})

test('test evidence shows the defective fixture and the smallest sufficient check', () => {
  expect(runAssertion(initialReport, { code: 'live', meaningful: false }).evidence).not.toBe('header')
  expect(runAssertion(initialReport, { code: 'constant', meaningful: false }).evidence).toBe('header')
  expect(runLevel(initialReport, { defect: 'rule', level: 'browser' }).evidence).not.toBe('rule')
  expect(runLevel(initialReport, { defect: 'storage', level: 'browser' }).evidence).not.toBe('storage-caught')
  expect(runLevel(initialReport, { defect: 'storage', level: 'integration' }).evidence).toBe('storage-caught')
})

test('a denied request reports its own outcome while preserving a previous edit', () => {
  const bench = observe(initialAgent).do(state => feedAgent(state, { ...initialAgentInput, permission: 'all' }))
  const denied = feedAgent(bench.state, initialAgentInput)
  expect(denied.result).toBe('No new write; prior edits remain')
  expect(denied.steps.findLast(step => step.state)?.state?.worktree).toBe('Out-of-scope edit staged')
})

test('an amended conflict resolution needs its own push and approval', () => {
  expect(approvePr(initialBranch).result).toBe('Open a pull request first')
  const bench = observe(initialBranch).do(pushFeature).do(fetchMain).do(openPr).do(mergePr)
    .do(state => resolveTitle(state, { title: 'Study' })).do(pushFeature).do(approvePr)
    .do(state => resolveTitle(state, { title: 'Today' }))
  expect(bench.state.remoteResolution).toBe('Study')
  expect(mergePr(bench.state).result).toBe('Push the resolution first')
  bench.do(pushFeature)
  expect(mergePr(bench.state).result).toBe('Current approval required')
  bench.do(approvePr).do(mergePr)
  expect(bench.state.remoteMain).toBe('Today')
  expect(bench.state.pr).toBe('merged')
})
