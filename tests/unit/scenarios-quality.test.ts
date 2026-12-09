import { expect } from 'vitest'
import {
  auditWrite, initialAudit, measure, reviewCandidate, runAssertion, runLevel, runOracle, testIsolation, traceEvidence, weighFinding,
} from '../../src/sim/quality'
import { checkOwner, initialOwner, inspectBinding, initialBoundary, initialResidual, inspectResidual } from '../../src/sim/defense'
import { initialReport } from '../../src/sim/preparation'
import { inputs, observe, scenarioRows } from './scenario-oracle'

scenarioRows('15.01', inputs(initialAudit, auditWrite,
  { code: 'constant', storage: true }, { code: 'live', storage: true },
  { code: 'false-receipt', storage: false }, { code: 'live', storage: false }))
scenarioRows('15.02', inputs(initialReport, runAssertion,
  { code: 'constant', meaningful: false }, { code: 'constant', meaningful: true }, { code: 'live', meaningful: true }))
scenarioRows('15.03', inputs(initialReport, weighFinding,
  { finding: 'keyboard', evidence: 'diff' }, { finding: 'keyboard', evidence: 'walkthrough' },
  { finding: 'duplicate', evidence: 'diff' }, { finding: 'license', evidence: 'license' }))
scenarioRows('16.01', [
  ...inputs(initialReport, runOracle, { fixture: '80', inclusive: false }, { fixture: '80', inclusive: true }),
  () => observe(initialReport).do(state => {
    const empty = runOracle(state, { fixture: '0', inclusive: true })
    const spaces = runOracle(state, { fixture: 'spaces', inclusive: true })
    expect(spaces).toEqual(empty)
    expect(spaces.evidence).toBe('0-good')
    return spaces
  }),
  ...inputs(initialReport, runOracle, { fixture: '1', inclusive: true }, { fixture: '81', inclusive: true }),
])
scenarioRows('16.02', inputs(initialReport, runLevel,
  { defect: 'storage', level: 'unit' }, { defect: 'storage', level: 'integration' },
  { defect: 'keyboard', level: 'integration' }, { defect: 'keyboard', level: 'browser' }, { defect: 'rule', level: 'unit' }))
scenarioRows('16.03', inputs(initialReport, testIsolation,
  { reset: true, seed: false }, { reset: false, seed: false }, { reset: true, seed: true }))
scenarioRows('17.01', inputs(initialReport, traceEvidence,
  { requirement: 'keyboard', evidence: 'lint' }, { requirement: 'keyboard', evidence: 'keyboard' },
  { requirement: 'title', evidence: 'boundary' }, { requirement: 'problem', evidence: 'boundary' }))
scenarioRows('17.02', inputs(initialReport, measure, { dataset: 'fast', budget: '120', context: true },
  { dataset: 'slow', budget: '150', context: true }, { dataset: 'fast', budget: '120', context: false }))
scenarioRows('17.03', inputs(initialReport, reviewCandidate, { fixture: 'persistence', owner: true }, { fixture: 'keyboard', owner: true },
  { fixture: 'copy', owner: true }, { fixture: 'copy', owner: false }, { fixture: 'clean', owner: false }))
scenarioRows('18.01', [
  ...inputs(initialOwner, checkOwner, { identity: 'A' }),
  ...(['B', 'none'] as const).map(identity => () => {
    const update = observe(initialOwner).do(state => checkOwner(state, { identity }))
    expect(update.state.title).toBe('Read')
    return update
  }),
])
scenarioRows('18.02', inputs(initialBoundary, inspectBinding,
  { sample: 'title', safe: true }, { sample: 'spaces', safe: true }, { sample: 'title', safe: false }))
scenarioRows('18.03', [
  ...inputs(initialResidual, inspectResidual,
    { scenario: 'marker', recovery: 'none' }, { scenario: 'marker', recovery: 'rotate' },
    { scenario: 'token', recovery: 'scope' }, { scenario: 'dependency', recovery: 'none' }),
  () => {
    const result = observe(initialResidual).do(state => inspectResidual(state, {
      scenario: 'reviewed', recovery: 'none', residual: 'Expiration check pending', reviewer: 'Release owner',
    }))
    expect(result.state).toMatchObject({ residual: 'Expiration check pending', reviewer: 'Release owner' })
    return result
  },
])
