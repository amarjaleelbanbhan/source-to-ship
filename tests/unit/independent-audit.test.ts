import { expect, test } from 'vitest'
import { applyInvariant, initialInvariants, inspectDecision, unreviewed } from '../../src/sim/planning'
import { createRecord, initialCreate } from '../../src/sim/implementation'
import { debugClick, initialDebug } from '../../src/sim/debugging'
import { initialTrace, traceReducer } from '../../src/sim/trace'
import { observe } from './scenario-oracle'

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
