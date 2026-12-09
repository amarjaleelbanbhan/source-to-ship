import { expect, it } from 'vitest'
import {
  applyInvariant, assessEvidence, classify, evaluateCost, initialInvariants, inspectArchitecture, inspectDecision,
  inspectProblem, inspectScope, reviewAcceptance, reviewBoundary, unreviewed,
} from '../../src/sim/planning'
import { checkLayout, initialJourney, initialLayout, initialSave, saveTask, walkJourney } from '../../src/sim/ux'

it('05.01 separates observed problems and proposed solutions', () => {
  expect(inspectProblem(unreviewed, { statement: 'solution' }).result).toBe('Missing audience and observed obstacle')
  expect(inspectProblem(unreviewed, { statement: 'observed' }).result).toBe('Can investigate')
  expect(inspectProblem(unreviewed, { statement: 'broad' }).result).toBe('Missing specific situation')
})
it.each([
  ['paper', 'notes', 'Supported for three synthetic participants'], ['sync', 'notes', 'Unsupported population claim'],
  ['calendar', 'manual', 'Supported in fixture'], ['sync', 'opinion', 'Unsupported'], ['paper', 'manual', 'Source out of scope'],
] as const)('05.02 checks claim %s with source %s', (claim, source, expected) => {
  expect(assessEvidence(unreviewed, { claim, source }).result).toBe(expected)
})
it.each([
  ['offline', '10', false, 'Feasible in fixture'], ['sync', '10', true, 'Over budget'],
  ['calendar', '3', false, 'Permission unknown'], ['calendar', '3', true, 'Feasible in fixture'],
  ['offline', '16', false, 'Enter a whole budget from 0 to 15'],
] as const)('05.03 checks %s cost and permission', (feature, budget, permission, expected) => {
  expect(evaluateCost(unreviewed, { feature, budget, permission }).result).toBe(expected)
})
it('05.04 requires evidence separate from the decision', () => {
  const cards = { Problem: true, Evidence: true, Metric: false, Unknown: false }
  expect(inspectDecision(unreviewed, { cards, choice: 'simplify' }).result).toBe('Incomplete brief')
  for (const choice of ['simplify', 'abandon'] as const) {
    expect(inspectDecision(unreviewed, { cards: { ...cards, Metric: true, Unknown: true }, choice }).result).toBe('Ready to discuss: ' + choice)
  }
})
it.each([
  ['function', 'function', 'Function'], ['quality', 'quality', 'Quality'], ['revise', 'function', 'Needs revision'],
] as const)('06.01 classifies %s by actual requirement', (card, prediction, result) => {
  expect(classify(unreviewed, { card, prediction }).result).toBe(result)
})
it('06.02 enforces dependencies before the required path and budget', () => {
  const scope = { Create: true, 'Mark done': true, Persist: true, Sync: false }
  expect(inspectScope(unreviewed, scope).result).toBe('Sequence Create, Mark done, Persist')
  expect(inspectScope(unreviewed, { ...scope, Sync: true }).result).toBe('Over budget')
  expect(inspectScope(unreviewed, { ...scope, Create: false, 'Mark done': false }).result).toBe('Missing prerequisite: Create')
  expect(inspectScope(unreviewed, { ...scope, 'Mark done': false, Persist: false }).result).toBe('Missing required flow: Mark done')
})
it.each([
  ['blank', true, 'Revise expectation', 'Delta: 0'], ['blank', false, 'Matches', 'Delta: 0'],
  ['80', true, 'Matches', 'Delta: 1'], ['81', false, 'Matches', 'Delta: 0'],
] as const)('06.03 checks requirement boundary %s', (title, proposesAdd, result, delta) => {
  const run = reviewAcceptance(unreviewed, { title, proposesAdd })
  expect(run.result).toBe(result)
  expect(run.steps[1].message).toBe(delta)
})
it.each([[true, false, 1], [false, false, 0], [false, true, 2]])('07.01 walks selected wireframe', (complete, returning, tasks) => {
  expect(walkJourney(initialJourney, { complete, returning }).steps.at(-1)?.state?.tasks).toBe(tasks)
})
it.each([[false, '320', 'Cannot complete'], [true, '320', 'Layout fits'], [true, '768', 'Layout fits']] as const)(
  '07.02 inspects repaired %s at width %s',
  (repaired, width, result) => expect(checkLayout(initialLayout, { repaired, width }).result).toBe(result),
)
it('07.03 keeps a draft on failed save, clears only on commit and rejects blank', () => {
  expect(saveTask(initialSave, { title: '   ', saveWorks: true }).result).toBe('Nothing saved')
  const failed = saveTask(initialSave, { title: 'Read notes', saveWorks: false })
  const failedState = failed.steps[2].state!
  expect(failedState.tasks).toEqual([])
  expect(failed.result).toBe('Draft retained')
  const retry = saveTask(failedState, { title: 'Read notes', saveWorks: true })
  expect(retry.steps[2].state?.tasks).toEqual(['Read notes'])
  expect(retry.steps[3].message).toBe('Title cleared')
})
it.each([
  ['browser', 'same', 'Same-device need met'], ['browser', 'cross', 'Requirement gap'],
  ['api', 'cross', 'Requires identity and operating plan'], ['api', 'same', 'Additional operations'],
] as const)('08.01 checks %s against %s', (stack, need, result) => {
  expect(reviewBoundary(unreviewed, { stack, need }).result).toBe(result)
})
it('08.02 preserves row invariants and rejects replay', () => {
  for (const record of ['duplicate', 'string', 'blank'] as const) {
    expect(applyInvariant(initialInvariants, { record }).steps.at(-1)?.state?.rows).toBe(initialInvariants.rows)
  }
  const first = applyInvariant(initialInvariants, { record: 'good' }).steps.at(-1)?.state
  if (!first) throw new Error('Expected row commit')
  expect(first.rows).toHaveLength(3)
  expect(applyInvariant(first, { record: 'good' }).steps.at(-1)?.state?.rows).toBe(first.rows)
})
it('08.03 holds a wrong boundary and an unknown operating term', () => {
  const input = { stack: 'managed', need: 'cross', boundary: 'api', exit: false, terms: false } as const
  expect(inspectArchitecture(unreviewed, input).result).toBe('Terms unknown')
  expect(inspectArchitecture(unreviewed, { ...input, boundary: 'store' }).result).toBe('Review blocked')
  expect(inspectArchitecture(unreviewed, { ...input, exit: true, terms: true }).result).toBe('Ready for decision review')
  expect(inspectArchitecture(unreviewed, { stack: 'static', need: 'same', boundary: 'store', exit: true, terms: true }).result).toBe('Ready for decision review')
})
