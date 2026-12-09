import { expect } from 'vitest'
import {
  applyInvariant, assessEvidence, classify, evaluateCost, initialInvariants, inspectArchitecture, inspectDecision,
  inspectProblem, inspectScope, reviewAcceptance, reviewBoundary, unreviewed,
} from '../../src/sim/planning'
import { checkLayout, initialJourney, initialLayout, initialSave, saveTask, walkJourney } from '../../src/sim/ux'
import { inputs, observe, scenarioRows } from './scenario-oracle'

scenarioRows('05.01', inputs(unreviewed, inspectProblem, { statement: 'solution' }, { statement: 'observed' }, { statement: 'broad' }))
scenarioRows('05.02', inputs(unreviewed, assessEvidence,
  { claim: 'paper', source: 'notes' }, { claim: 'sync', source: 'notes' },
  { claim: 'calendar', source: 'manual' }, { claim: 'sync', source: 'opinion' }))
scenarioRows('05.03', inputs(unreviewed, evaluateCost,
  { feature: 'offline', budget: '10', permission: false }, { feature: 'sync', budget: '10', permission: false },
  { feature: 'calendar', budget: '3', permission: false }, { feature: 'calendar', budget: '3', permission: true },
  { feature: 'offline', budget: '16', permission: false }))
const fullBrief = { Problem: true, Evidence: true, Metric: true, Unknown: true }
scenarioRows('05.04', inputs(unreviewed, inspectDecision,
  { choice: 'build', cards: { ...fullBrief, Metric: false, Unknown: false } },
  { choice: 'simplify', cards: fullBrief }, { choice: 'abandon', cards: fullBrief }))
scenarioRows('06.01', inputs(unreviewed, classify,
  { card: 'function', prediction: 'function' }, { card: 'quality', prediction: 'quality' }, { card: 'revise', prediction: 'function' }))
const scope = { Create: true, 'Mark done': true, Persist: true, Sync: false }
scenarioRows('06.02', inputs(unreviewed, inspectScope,
  scope, { ...scope, Sync: true }, { ...scope, Create: false, 'Mark done': false },
  { ...scope, 'Mark done': false, Persist: false }))
scenarioRows('06.03', inputs(unreviewed, reviewAcceptance,
  { title: 'blank', proposesAdd: true }, { title: 'blank', proposesAdd: false },
  { title: '80', proposesAdd: true }, { title: '81', proposesAdd: false }))
scenarioRows('07.01', inputs(initialJourney, walkJourney,
  { complete: true, returning: false }, { complete: false, returning: false }, { complete: false, returning: true }))
scenarioRows('07.02', inputs(initialLayout, checkLayout,
  { repaired: false, width: '320' }, { repaired: true, width: '320' }, { repaired: true, width: '768' }))
const validDraft = { title: 'Read notes', saveWorks: true }
scenarioRows('07.03', [
  ...inputs(initialSave, saveTask, validDraft, { ...validDraft, saveWorks: false }),
  () => {
    const firstRun = observe(initialSave).do(state => saveTask(state, { ...validDraft, saveWorks: false }))
    expect(firstRun.state).toMatchObject({ tasks: [], retry: true })
    const retried = observe(firstRun.state).do(state => saveTask(state, validDraft))
    expect(retried.state).toMatchObject({ tasks: ['Read notes'], retry: false })
    return retried
  },
  ...inputs(initialSave, saveTask, { ...validDraft, title: '   ' }),
])
scenarioRows('08.01', inputs(unreviewed, reviewBoundary,
  { stack: 'browser', need: 'same' }, { stack: 'browser', need: 'cross' },
  { stack: 'api', need: 'cross' }, { stack: 'api', need: 'same' }))
scenarioRows('08.02', [
  ...inputs(initialInvariants, applyInvariant, { record: 'good' }, { record: 'duplicate' }, { record: 'string' }, { record: 'blank' }),
  () => {
    const inserted = observe(initialInvariants).do(state => applyInvariant(state, { record: 'good' }))
    const repeated = observe(inserted.state).do(state => applyInvariant(state, { record: 'good' }))
    expect(repeated.state.rows).toBe(inserted.state.rows)
    return repeated
  },
])
const managed = { stack: 'managed', need: 'cross', boundary: 'api', exit: false, terms: false } as const
scenarioRows('08.03', inputs(unreviewed, inspectArchitecture,
  managed, { ...managed, exit: true, terms: true }, { ...managed, boundary: 'store' },
  { stack: 'static', need: 'same', boundary: 'store', exit: true, terms: true }))
