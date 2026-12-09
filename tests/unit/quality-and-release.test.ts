import { expect, it } from 'vitest'
import { initialReport } from '../../src/sim/preparation'
import {
  auditWrite, initialAudit, measure, reviewCandidate, runAssertion, runLevel, runOracle, testIsolation, traceEvidence, weighFinding,
} from '../../src/sim/quality'
import { checkOwner, initialBoundary, initialOwner, initialResidual, inspectBinding, inspectResidual } from '../../src/sim/defense'
import { checkMerge, checkWorkflow, initialGates, runGates, triggerJob } from '../../src/sim/release'
import { correlate, initialRestore, rehearseRestore, reviewOwnership } from '../../src/sim/maintenance'
import { assessRubric, reviewBrief, verifyDossier } from '../../src/sim/capstone'

it.each([
  ['constant', true, 'Defect: display disconnected', 'Example', 'Saved'],
  ['live', true, 'Receipt agrees', 'Unique draft', 'Saved'],
  ['false-receipt', false, 'Defect: false success', null, 'Saved'],
  ['live', false, 'Save failed', null, 'Save failed'],
] as const)('15.01 audits state separately from receipt for %s', (code, storage, result, visible, receipt) => {
  const run = auditWrite(initialAudit, { code, storage })
  expect(run.result).toBe(result)
  expect(run.steps.at(-1)?.state).toEqual({ stored: storage ? 'Unique draft' : null, visible, receipt })
})
it.each([
  ['constant', false, 'Pass despite defect'], ['constant', true, 'Fail: Unique draft absent'], ['live', true, 'Pass'],
] as const)('15.02 distinguishes meaningful %s assertion', (code, meaningful, result) => {
  expect(runAssertion(initialReport, { code, meaningful }).result).toBe(result)
})
it.each([
  ['keyboard', 'diff', 'Run keyboard walkthrough'], ['keyboard', 'walkthrough', 'Blocks core task'],
  ['duplicate', 'diff', 'Maintenance review'], ['license', 'license', 'License review pending'],
] as const)('15.03 weighs %s from %s evidence', (finding, evidence, result) => {
  expect(weighFinding(initialReport, { finding, evidence }).result).toBe(result)
})
it.each([
  ['80', false, 'FAIL'], ['80', true, 'PASS'], ['0', true, 'PASS'], ['spaces', true, 'PASS'], ['1', true, 'PASS'], ['81', true, 'PASS'],
] as const)('16.01 runs boundary %s inclusive %s', (fixture, inclusive, result) => {
  expect(runOracle(initialReport, { fixture, inclusive }).result).toBe(result)
})
it.each([
  ['storage', 'unit', 'Storage unexamined'], ['storage', 'integration', 'FAIL'], ['keyboard', 'integration', 'Keyboard unexamined'],
  ['keyboard', 'browser', 'FAIL'], ['rule', 'unit', 'FAIL'],
] as const)('16.02 reaches %s with the %s test', (defect, level, result) => {
  expect(runLevel(initialReport, { defect, level }).result).toBe(result)
})
it.each([
  [true, false, 'PASS'], [false, false, 'FAIL: leaked setup'], [true, true, 'FAIL: seeded unexpected row'],
  [false, true, 'FAIL: leaked setup'],
] as const)('16.03 checks store reset %s with seed %s', (reset, seed, result) => {
  expect(testIsolation(initialReport, { reset, seed }).result).toBe(result)
})
it.each([
  ['keyboard', 'lint', 'Required evidence missing'], ['keyboard', 'keyboard', 'Release blocker'],
  ['title', 'boundary', 'Verified for tested boundary'], ['problem', 'boundary', 'Observe use'],
] as const)('17.01 checks scope of %s evidence %s', (requirement, evidence, result) => {
  expect(traceEvidence(initialReport, { requirement, evidence }).result).toBe(result)
})
it.each([
  ['fast', '120', true, 'Meets lab budget'], ['slow', '150', true, 'Budget exceeded'], ['fast', '150', false, 'No budget verdict'],
] as const)('17.02 checks max under the %s fixture', (dataset, budget, context, result) => {
  expect(measure(initialReport, { dataset, budget, context }).result).toBe(result)
})
it.each([
  ['persistence', false, 'Hold'], ['keyboard', true, 'Hold'], ['copy', true, 'Candidate accepted'],
  ['copy', false, 'Hold'], ['clean', false, 'Candidate accepted'],
] as const)('17.03 checks candidate %s with owner %s', (fixture, owner, result) => {
  expect(reviewCandidate(initialReport, { fixture, owner }).result).toBe(result)
})
it.each([
  ['A', 'Saved: Reviewed', 'Reviewed'], ['B', '403 Forbidden', 'Read'], ['none', '401 Unauthorized', 'Read'],
] as const)('18.01 restricts update to the owner for %s', (identity, result, title) => {
  const run = checkOwner(initialOwner, { identity })
  expect(run.result).toBe(result)
  expect(run.steps.findLast(step => step.state)?.state?.title).toBe(title)
})
it('18.02 binds a valid title out of band and does not prepare unsafe or blank values', () => {
  expect(inspectBinding(initialBoundary, { sample: 'title', safe: true }).steps.at(-1)?.state?.value).toBe("Read Sam's notes")
  expect(inspectBinding(initialBoundary, { sample: 'title', safe: false }).result).toBe('Operation blocked')
  expect(inspectBinding(initialBoundary, { sample: 'spaces', safe: true }).result).toBe('No record prepared')
})
it.each([
  ['marker', 'none', 'Release hold'], ['marker', 'rotate', 'Ready for review'], ['token', 'scope', 'Ready for review'],
  ['dependency', 'none', 'Hold'], ['reviewed', 'none', 'Ready for review'],
] as const)('18.03 verifies recovery for %s', (scenario, recovery, result) => {
  expect(inspectResidual(initialResidual, { scenario, recovery }).result).toBe(result)
})
it.each([
  ['pr', true, 'Install succeeded'], ['push', true, 'No runner assigned'], ['pr', false, 'Job failed'],
] as const)('19.01 triggers %s and handles lock availability', (event, lock, result) => {
  expect(triggerJob(initialReport, { event, lock }).result).toBe(result)
})
it('19.02 skips downstream gates and ties merge eligibility to the exact candidate', () => {
  const failed = runGates(initialGates, { candidate: 'C1', fail: 'Test', enforcement: true })
  expect(failed.steps.map(step => step.message)).toEqual([
    'Lint pass', 'Types pass', 'Test fail', 'Security skipped', 'Build skipped', 'No artifact',
  ])
  const first = failed.steps.at(-1)?.state
  if (!first) throw new Error('Expected failed run record')
  const second = runGates(first, { candidate: 'C2', fail: 'None', enforcement: true }).steps.at(-1)?.state
  if (!second) throw new Error('Expected passing run record')
  expect(checkMerge(second, { candidate: 'C1', fail: 'None', enforcement: true }).result).toBe('Merge blocked')
  expect(checkMerge(second, { candidate: 'C2', fail: 'None', enforcement: true }).result).toBe('Merge eligible')
  expect(checkMerge(second, { candidate: 'C2', fail: 'None', enforcement: false }).result).toBe('Review required')
})
it.each([
  ['verify', 'read', false, false, 'Job eligible'], ['verify', 'deploy', false, false, 'Hold'],
  ['deploy', 'deploy', true, true, 'Release eligible'], ['deploy', 'deploy', true, false, 'Hold'],
  ['deploy', 'deploy', false, true, 'Hold'],
] as const)('19.03 checks %s permissions', (job, scope, reviewed, matches, result) => {
  expect(checkWorkflow(initialReport, { job, scope, reviewed, matches }).result).toBe(result)
})
it.each([
  [false, false, 'Impact not yet confirmed'], [false, true, 'Mitigation needed'], [true, true, 'Release correlated; cause unknown'],
] as const)('21.01 correlates release %s and smoke %s', (released, smoked, result) => {
  expect(correlate(initialReport, { reported: true, released, smoked }).result).toBe(result)
})
it.each([
  ['healthy', 'restore', 'Verified 2/2', [1, 2]], ['incomplete', 'restore', 'Recovery failed', [1]],
  ['schema', 'rollback', 'Hold', []], ['healthy', 'rollback', 'Data restore remains untested', []],
] as const)('21.02 isolates backup %s during %s', (backup, action, result, isolated) => {
  const run = rehearseRestore(initialRestore, { backup, action })
  expect(run.result).toBe(result)
  expect(run.steps.findLast(step => step.state)?.state).toMatchObject({ isolated, source: [1, 2] })
})
it.each([
  ['update', false, false, true, 'Hold dependency update'], ['update', true, false, true, 'Update ready'],
  ['retire', false, false, true, 'Verify export before retirement'], ['retire', false, true, true, 'Communicate retirement'],
  ['update', true, true, false, 'Decision held'],
] as const)('21.03 checks owner and evidence for %s', (action, regression, exported, owner, expected) => {
  expect(reviewOwnership(initialReport, { action, regression, exported, owner }).result).toBe(expected)
})
it('22.01 checks independent scope before a complete brief', () => {
  const all = { problem: true, acceptance: true, architecture: true, risk: true }
  expect(reviewBrief(initialReport, { project: 'clone', ...all }).result).toBe('Choose independent problem')
  expect(reviewBrief(initialReport, { project: 'quiz', ...all, risk: false }).result).toBe('Risk missing')
  expect(reviewBrief(initialReport, { project: 'quiz', ...all }).result).toBe('Ready for brief review')
})
it.each([
  ['C1', false, false, false, 'identity'], ['C2', false, false, false, 'audit'],
  ['C2', true, false, false, 'release'], ['C2', true, true, false, 'recovery'], ['C2', true, true, true, 'ready'],
] as const)('22.02 requires ordered evidence for %s', (test, audit, release, runbook, key) => {
  expect(verifyDossier(initialReport, { test, audit, release, runbook }).evidence).toBe(key)
})
it.each([
  ['incomplete', 'Revision required'], ['passing', 'Score threshold met; verify independent exercise'],
  ['full', 'Score threshold met; verify independent exercise'], ['critical', 'Completion held'],
] as const)('22.03 applies threshold and veto to %s', (fixture, result) => {
  expect(assessRubric(initialReport, { fixture }).result).toBe(result)
})
