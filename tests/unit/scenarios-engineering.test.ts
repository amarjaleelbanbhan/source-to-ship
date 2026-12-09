import { expect } from 'vitest'
import {
  checkEnvironment, initialInstall, initialPort, initialReport, installTree, probePort, startPort, stopPort,
} from '../../src/sim/preparation'
import {
  approvePr, commitFile, editFile, fetchMain, ignoreFile, initialBranch, initialGit, initialHygiene, mergePr,
  openPr, pushFeature, resolveTitle, revertChange, stageFile,
} from '../../src/sim/git'
import { feedAgent, initialAgent, initialAgentInput } from '../../src/sim/agent'
import { initialApproval, initialApprovalInput, initialBrief, initialBriefInput, inspectBrief, processNote } from '../../src/sim/agent-context'
import {
  createRecord, editRecord, initialCreate, initialEdit, initialEditInput, initialHandoff, initialPersistence,
  inspectPatch, loadStored, runBaseline, saveStored, stageHandoff,
} from '../../src/sim/implementation'
import { compareRefactor, debugClick, initialDebug, initialReproduce, reproduce } from '../../src/sim/debugging'
import { inputs, observe, scenarioRows } from './scenario-oracle'

scenarioRows('09.01', inputs(initialReport, checkEnvironment,
  { folder: 'downloads', node: true }, { folder: 'planner', node: false }, { folder: 'planner', node: true }))
scenarioRows('09.02', inputs(initialInstall, installTree,
  { lock: 'match', approved: true }, { lock: 'drift', approved: true },
  { lock: 'missing', approved: true }, { lock: 'match', approved: false }))
const port = { configuration: true, free: true }
scenarioRows('09.03', [
  () => observe(initialPort).do(state => startPort(state, port)).do(probePort),
  ...inputs(initialPort, startPort, { ...port, configuration: false }, { ...port, free: false }),
  () => {
    const listening = observe(initialPort).do(state => startPort(state, port))
    return observe(listening.state).do(stopPort).do(probePort)
  },
])
const stagedA = () => observe(initialGit).do(state => editFile(state, { value: 'A' })).do(stageFile)
const committedA = () => stagedA().do(state => editFile(state, { value: 'B' })).do(commitFile)
scenarioRows('10.01', [committedA, () => observe(initialGit).do(commitFile),
  () => observe(committedA().state).do(stageFile).do(commitFile)])
const conflict = () => observe(initialBranch).do(pushFeature).do(fetchMain).do(openPr).do(mergePr)
const resolveAndMerge = () => observe(conflict().state).do(state => resolveTitle(state, { title: 'Study' }))
  .do(pushFeature).do(approvePr).do(mergePr)
scenarioRows('10.02', [conflict, resolveAndMerge, () => observe(initialBranch).do(openPr),
  () => observe(resolveAndMerge().state).do(mergePr)])
scenarioRows('10.03', [
  () => observe(initialHygiene).do(revertChange),
  () => observe(observe(initialHygiene).do(revertChange).state).do(revertChange),
  ...inputs(initialHygiene, ignoreFile, { tracked: false }, { tracked: true }),
])
scenarioRows('11.01', inputs(initialBrief, inspectBrief, initialBriefInput, { ...initialBriefInput, profile: 'codex' },
  { profile: 'codex', guide: 'codex', files: true, evidence: true }, { profile: 'manual', guide: 'manual', files: true, evidence: true }))
scenarioRows('11.02', inputs(initialAgent, feedAgent, initialAgentInput,
  { ...initialAgentInput, permission: 'all' }, { ...initialAgentInput, permission: 'all', response: 'follow' },
  { ...initialAgentInput, fixture: 'label', permission: 'label' }))
scenarioRows('11.03', inputs(initialApproval, processNote, initialApprovalInput, { ...initialApprovalInput, decision: 'approve' },
  { source: 'trusted', decision: 'approve' }, { source: 'trusted', decision: 'decline' }))
scenarioRows('12.01', inputs(initialReport, runBaseline, { baseline: true, narrow: true },
  { baseline: false, narrow: true }, { baseline: true, narrow: false }))
scenarioRows('12.02', inputs(initialReport, inspectPatch, { patch: 'count' }, { patch: 'valid' }, { patch: 'extra' }))
const commit = { scope: true, checks: true, limitation: true }
scenarioRows('12.03', [...inputs(initialHandoff, stageHandoff, commit, { ...commit, checks: false }),
  () => observe(observe(initialHandoff).do(state => stageHandoff(state, commit)).state).do(state => stageHandoff(state, commit))])
const create = { title: 'Read notes', source: 'live' } as const
scenarioRows('13.01', [
  ...inputs(initialCreate, createRecord, create, { ...create, title: '' }, { title: 'Write an essay', source: 'constant' }),
  () => {
    const twice = observe(initialCreate).do(state => createRecord(state, create)).do(state => createRecord(state, create))
    expect(twice.state.rows).toEqual([
      { id: 1, title: 'Read notes', completed: false }, { id: 2, title: 'Read notes', completed: false },
    ])
    return twice
  },
])
scenarioRows('13.02', inputs(initialEdit, editRecord,
  { ...initialEditInput, reverse: true }, { ...initialEditInput, action: 'edit' },
  { ...initialEditInput, action: 'edit', title: '   ' }, { ...initialEditInput, action: 'delete', id: '3' },
  { ...initialEditInput, action: 'delete', id: '9' }))
scenarioRows('13.03', [
  ...inputs(initialPersistence, loadStored, { mode: 'healthy' }),
  ...inputs(initialPersistence, saveStored, { mode: 'healthy' }),
  () => observe(initialPersistence).do(state => loadStored(state, { mode: 'corrupt' })).do(state => saveStored(state, { mode: 'corrupt' })),
  ...inputs(initialPersistence, saveStored, { mode: 'blocked' }),
])
scenarioRows('14.01', [
  ...inputs(initialReproduce, reproduce, { reverse: true }, { reverse: false }),
  () => {
    const first = observe(initialReproduce).do(state => reproduce(state, { reverse: true }))
    return observe(first.state).do(state => reproduce(state, { reverse: true }))
  },
])
scenarioRows('14.02', inputs(initialDebug, debugClick,
  { breakAt: 'Resolve', stable: false }, { breakAt: 'Resolve', stable: true }, { breakAt: 'Write', stable: false }))
scenarioRows('14.03', inputs(initialReport, compareRefactor, { patch: 'mapped' }, { patch: 'helper' }, { patch: 'blank' }))
