import { expect } from 'vitest'
import { initialReport } from '../../src/sim/preparation'
import { checkMerge, checkWorkflow, initialGates, runGates, triggerJob } from '../../src/sim/release'
import {
  initialBuild, initialNetwork, initialNetworkInput, initialRollback, probe, promote, rollBack, sendEnvelope, startBuild,
} from '../../src/sim/deploy'
import { correlate, initialRestore, rehearseRestore, reviewOwnership } from '../../src/sim/maintenance'
import { assessRubric, reviewBrief, verifyDossier } from '../../src/sim/capstone'
import { inputs, observe, scenarioRows } from './scenario-oracle'

scenarioRows('19.01', inputs(initialReport, triggerJob, { event: 'pr', lock: true },
  { event: 'push', lock: true }, { event: 'pr', lock: false }))
const cleanC2 = { candidate: 'C2', fail: 'None', enforcement: true } as const
const runC2 = () => observe(initialGates).do(state => runGates(state, cleanC2))
scenarioRows('19.02', [
  ...inputs(initialGates, runGates, { candidate: 'C1', fail: 'Test', enforcement: true }),
  runC2,
  () => observe(runC2().state).do(state => checkMerge(state, { ...cleanC2, candidate: 'C1' })),
  () => observe(runC2().state).do(state => checkMerge(state, cleanC2)),
  () => observe(runC2().state).do(state => checkMerge(state, { ...cleanC2, enforcement: false })),
])
const verify = { job: 'verify', scope: 'read', reviewed: false, matches: true } as const
const deploy = { job: 'deploy', scope: 'deploy', reviewed: true, matches: true } as const
scenarioRows('19.03', inputs(initialReport, checkWorkflow,
  verify, { ...verify, scope: 'deploy' }, deploy, { ...deploy, matches: false }, { ...deploy, reviewed: false }))
scenarioRows('20.01', inputs(initialNetwork, sendEnvelope,
  initialNetworkInput, { ...initialNetworkInput, source: 'phone' }, { source: 'phone', service: 'lan', destination: 'lan' },
  { source: 'phone', service: 'blocked', destination: 'lan' }, { source: 'outside', service: 'lan', destination: 'lan' },
  { source: 'outside', service: 'public', destination: 'public' }))
const candidate = (failure: 'none' | 'build' | 'preview' | 'checks') => observe(initialBuild).do(state => startBuild(state, { failure }))
scenarioRows('20.02', [
  () => candidate('none'), () => candidate('build'), () => candidate('preview'), () => candidate('checks'),
  () => {
    const promoted = observe(candidate('none').state).do(promote)
    expect(promoted.state.production).toBe('C2')
    return promoted
  },
  () => {
    const held = observe(candidate('preview').state).do(promote)
    expect(held.state.production).toBe('C1')
    return held
  },
])
const rollbackC1 = () => observe(initialRollback).do(state => rollBack(state, { compatibility: 'compatible' }))
scenarioRows('20.03', [() => observe(initialRollback).do(probe), rollbackC1,
  () => observe(rollbackC1().state).do(probe),
  ...inputs(initialRollback, rollBack, { compatibility: 'changed' })])
scenarioRows('21.01', inputs(initialReport, correlate, { reported: true, released: false, smoked: false },
  { reported: true, released: false, smoked: true }, { reported: true, released: true, smoked: true }))
scenarioRows('21.02', [
  ...(['healthy', 'incomplete'] as const).map(backup => () => {
    const restored = observe(initialRestore).do(state => rehearseRestore(state, { backup, action: 'restore' }))
    expect(restored.state.source).toEqual([1, 2])
    return restored
  }),
  ...inputs(initialRestore, rehearseRestore, { backup: 'schema', action: 'rollback' }, { backup: 'healthy', action: 'rollback' }),
])
const owner = { action: 'update', owner: true, regression: true, exported: true } as const
scenarioRows('21.03', inputs(initialReport, reviewOwnership, { ...owner, regression: false },
  owner, { ...owner, action: 'retire', exported: false }, { ...owner, action: 'retire' }, { ...owner, owner: false }))
const brief = { problem: true, acceptance: true, architecture: true, risk: true } as const
scenarioRows('22.01', inputs(initialReport, reviewBrief, { ...brief, project: 'clone' },
  { ...brief, project: 'quiz', risk: false }, { ...brief, project: 'quiz' }))
const packet = { test: 'C2', audit: true, release: true, runbook: true } as const
scenarioRows('22.02', inputs(initialReport, verifyDossier,
  { test: 'C1', audit: false, release: false, runbook: false }, { ...packet, audit: false, release: false, runbook: false },
  { ...packet, release: false, runbook: false }, { ...packet, runbook: false }, packet))
scenarioRows('22.03', inputs(initialReport, assessRubric,
  { fixture: 'incomplete' }, { fixture: 'passing' }, { fixture: 'critical' }, { fixture: 'full' }))
