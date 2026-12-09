'use client'
import type { ReactNode } from 'react'
import { TechnicalExercise, Selector, Switch } from './technical-exercise'
import {
  checkEnvironment, initialInstall, initialPort, initialReport, installTree, probePort, startPort, stopPort,
  type EnvironmentInput, type InstallInput, type PortInput,
} from '@/sim/preparation'
import {
  approvePr, commitFile, editFile, fetchMain, head, ignoreFile, initialBranch, initialGit, initialHygiene,
  mergePr, openPr, pushFeature, resolveTitle, revertChange, stageFile, type BranchInput, type GitInput,
} from '@/sim/git'
import {
  createRecord, displayedRows, editRecord, initialCreate, initialEdit, initialEditInput, initialHandoff,
  initialPersistence, inspectPatch, loadStored, rawEnvelope, runBaseline, saveStored, stageHandoff,
  type BaselineInput, type CreateInput, type CreateState, type HandoffInput, type PatchInput, type PersistenceInput,
} from '@/sim/implementation'
import {
  compareRefactor, debugClick, initialDebug, initialReproduce, reproduce,
  type BreakpointInput, type RefactorInput,
} from '@/sim/debugging'

function panels(items: [string, ReactNode][]) {
  return items.map(([name, body]) => ({ name, body: <div className="paper-card">{body}</div> }))
}
export function EnvironmentWorkbench() {
  return <TechnicalExercise id="09.01" initial={initialReport} initialInput={{ folder: 'downloads', node: true } satisfies EnvironmentInput}
    ticket="Runtime check" actions={[{ label: 'Check environment', run: checkEnvironment }]}
    results={['Wrong folder', 'node not found on PATH', 'Runtime identified']}
    controls={(input: EnvironmentInput, set) => <>
      <Selector label="Current folder" value={input.folder} items={[['planner', 'Planner'], ['downloads', 'Downloads']]}
        setValue={folder => set({ ...input, folder })} />
      <Switch label="Node on PATH" value={input.node} setValue={node => set({ ...input, node })} />
    </>}
    stations={(state, input) => panels([['Project folder', input.folder], ['Executable search', input.node ? 'Node on PATH' : 'Node absent'], ['Check receipt', state.outcome]])}
  />
}
export function InstallWorkbench() {
  return <TechnicalExercise id="09.02" initial={initialInstall} initialInput={{ lock: 'match', approved: true } satisfies InstallInput}
    ticket="Dependency request" actions={[{ label: 'Run npm ci', run: installTree }]} results={['Install succeeded (fixture)', 'Install blocked', 'No install modeled']}
    controls={(input: InstallInput, set) => <>
      <Selector label="Lockfile" value={input.lock} items={[['match', 'Match'], ['drift', 'Drift'], ['missing', 'Missing']]}
        setValue={lock => set({ ...input, lock })} />
      <Switch label="Manifest approved" value={input.approved} setValue={approved => set({ ...input, approved })} />
    </>}
    stations={(state, input) => panels([['Manifest', input.approved ? 'Reviewed' : 'Unreviewed'], ['Lockfile', input.lock],
      ['Dependency tree', <><p>{state.installed ? 'Tree installed' : 'No dependency tree'}</p><p>{state.outcome}</p></>]])}
  />
}
export function PortWorkbench() {
  return <TechnicalExercise id="09.03" initial={initialPort} initialInput={{ configuration: true, free: true } satisfies PortInput}
    ticket="Loopback probe" actions={[{ label: 'Start', run: startPort }, { label: 'Probe', run: probePort }, { label: 'Stop', run: stopPort }]}
    results={['Listening on 127.0.0.1:4173', 'Not listening', 'HTTP 200', 'No HTTP response', 'Stopped', 'Already running']}
    controls={(input: PortInput, set) => <>
      <Switch label="Configuration present" value={input.configuration} setValue={configuration => set({ ...input, configuration })} />
      <Switch label="Port 4173 free" value={input.free} setValue={free => set({ ...input, free })} />
    </>}
    stations={(state, input) => panels([['Configuration', input.configuration ? 'Present' : 'Invalid'], ['Bind address', '127.0.0.1:4173'],
      ['Loopback listener', <><p>{state.listening ? 'Listening' : 'Stopped'}</p><p>{state.outcome}</p></>]])}
  />
}
export function GitIndexWorkbench() {
  return <TechnicalExercise id="10.01" initial={initialGit} initialInput={{ value: 'A' } satisfies GitInput} ticket="Snapshot"
    actions={[{ label: 'Edit file', run: editFile }, { label: 'Stage file', run: stageFile }, { label: 'Commit', run: commitFile }]}
    results={['Working tree updated', 'Index updated', 'Commit saved', 'No staged changes']}
    controls={(input: GitInput, set) => <Selector label="File contents to edit" value={input.value}
      items={[['Base', 'Base'], ['A', 'A'], ['B', 'B']]} setValue={value => set({ value })} />}
    stations={state => panels([['Working tree', <code key="working">task.txt: {state.working}</code>], ['Staging index', <code key="index">task.txt: {state.index}</code>],
      ['Commit track', <><p><code>HEAD {head(state).id}</code></p><ol>{state.history.map(item => <li key={item.id}>{item.id}: {item.value}</li>)}</ol></>]])}
  />
}
export function GitBranchWorkbench() {
  return <TechnicalExercise id="10.02" initial={initialBranch} initialInput={{ title: 'Study' } satisfies BranchInput} ticket="Branch change"
    actions={[{ label: 'Push feature', run: pushFeature }, { label: 'Fetch main', run: fetchMain }, { label: 'Open PR', run: openPr },
      { label: 'Merge', run: mergePr }, { label: 'Resolve conflict', run: resolveTitle }, { label: 'Approve', run: approvePr }]}
    results={['Remote feature F', 'origin/main M', 'PR open', 'Conflict: title', 'Resolution: Study', 'Resolution: Today',
      'Resolved feature pushed', 'Approved', 'Remote main updated: Study', 'Remote main updated: Today', 'Already merged',
      'Push feature first', 'Fetch main first', 'Open a pull request first', 'Current approval required', 'Push the resolution first', 'No conflict to resolve', 'Push the resolution before approval']}
    controls={(input: BranchInput, set) => <Selector label="Resolution title" value={input.title} items={[['Study', 'Study'], ['Today', 'Today']]}
      setValue={title => set({ title })} />}
    stations={state => panels([['Local branches', <><p>Main: C0</p><p>Feature: {state.resolved ?? 'F · Study'}</p></>],
      ['Remote refs', <><p>Main: {state.remoteMain}</p><p>Feature: {state.remoteFeature}</p><p>Fetched: {state.fetched ? 'Yes' : 'No'}</p></>],
      ['Pull request', <><p>Status: {state.pr}</p><p>{state.conflict ? 'Conflict: title' : state.approved ? 'Approved' : 'Review pending'}</p></>]])}
  />
}
export function HygieneWorkbench() {
  return <TechnicalExercise id="10.03" initial={initialHygiene} initialInput={{ tracked: false }} ticket="History update"
    actions={[{ label: 'Revert C1', run: revertChange }, { label: 'Add ignore rule', run: ignoreFile }]}
    results={['C2 restores Working', 'C2 unchanged', '.env omitted from new staging', 'Review exposure']}
    controls={(input, set) => <Switch label=".env already tracked" value={input.tracked} setValue={tracked => set({ tracked })} />}
    stations={(state, input) => panels([['Commit track', <ol key="history">{state.commits.map(commit => <li key={commit}>{commit}</li>)}</ol>],
      ['Ignore rule', state.ignored ? '.env listed' : 'No ignore rule'], ['Tracking status', input.tracked ? 'Tracked fixture' : 'Untracked fixture']])}
  />
}

export function BaselineWorkbench() {
  return <TechnicalExercise id="12.01" initial={initialReport} initialInput={{ baseline: true, narrow: true } satisfies BaselineInput}
    ticket="Slice proposal" results={['Ready to edit', 'Edit blocked', 'Revise plan']} actions={[{ label: 'Start check', run: runBaseline }]}
    controls={(input: BaselineInput, set) => <>
      <Switch label="Baseline passes" value={input.baseline} setValue={baseline => set({ ...input, baseline })} />
      <Switch label="Single slice" value={input.narrow} setValue={narrow => set({ ...input, narrow })} />
    </>}
    stations={(state, input) => panels([['Baseline', 'Original C0'], ['Proposed delivery', input.narrow ? 'Create form + validate + append' : 'Full rewrite'], ['Edit gate', state.outcome]])}
  />
}
export function PatchWorkbench() {
  return <TechnicalExercise id="12.02" initial={initialReport} initialInput={{ patch: 'count' } satisfies PatchInput} ticket="Patch review"
    results={['Ready to stage', 'Repair', 'Nothing staged']} actions={[{ label: 'Inspect and verify', run: inspectPatch }]}
    controls={(input: PatchInput, set) => <Selector label="Patch" value={input.patch}
      items={[['count', 'Scoped wrong count'], ['valid', 'Scoped valid'], ['extra', 'Extra data deletion']]} setValue={patch => set({ patch })} />}
    stations={(state, input) => panels([['Proposed diff', input.patch === 'extra' ? 'Delete existing task records' : 'Task counter update'],
      ['Checks', 'Normal case and title boundary'], ['Staging review', state.outcome]])}
  />
}
export function HandoffWorkbench() {
  return <TechnicalExercise id="12.03" initial={initialHandoff} initialInput={{ scope: false, checks: false, limitation: false } satisfies HandoffInput}
    ticket="Commit evidence" results={['C1 committed', 'No commit', 'HEAD C1']} actions={[{ label: 'Stage commit', run: stageHandoff }]}
    controls={(input: HandoffInput, set) => <>
      <Switch label="Scope reviewed" value={input.scope} setValue={scope => set({ ...input, scope })} />
      <Switch label="Checks observed" value={input.checks} setValue={checks => set({ ...input, checks })} />
      <Switch label="Known limitation recorded" value={input.limitation} setValue={limitation => set({ ...input, limitation })} />
    </>}
    stations={(state, input) => panels([['Scoped diff', state.committed ? 'Clean' : 'Pending'], ['Evidence packet',
      [input.scope && 'Scope', input.checks && 'Checks', input.limitation && 'Limitation'].filter(Boolean).join(', ') || 'Empty'],
      ['Commit track', state.committed ? 'HEAD C1' : 'HEAD C0']])}
  />
}

function rows(items: { id: number; title: string; completed: boolean }[]) {
  return items.length ? <ul>{items.map(item => <li key={item.id}>
    <span className="mono">#{item.id}</span> {item.title} · {item.completed ? 'Done' : 'Pending'}
  </li>)}</ul> : <p>No tasks</p>
}
export function CreateWorkbench() {
  return <TechnicalExercise<CreateState, CreateInput> id="13.01" initial={initialCreate} initialInput={{ title: 'Read notes', source: 'live' }}
    ticket="Task write" results={['Task added', 'Invalid title', 'Preview unchanged']} actions={[{ label: 'Add task', run: createRecord }]}
    afterRun={(input, run) => run.result === 'Invalid title' ? input : { ...input, title: '' }}
    controls={(input, set) => <>
      <label>Task title<input value={input.title} onChange={event => set({ ...input, title: event.target.value })} /></label>
      <Selector label="Display source" value={input.source} items={[['live', 'Live'], ['constant', 'Constant preview']]} setValue={source => set({ ...input, source })} />
    </>}
    stations={(state, input) => panels([['Draft', input.title || 'Empty draft'], ['Stored records', rows(state.rows)],
      ['Displayed records', rows(displayedRows(state, input))]])}
  />
}
export function EditWorkbench() {
  return <TechnicalExercise id="13.02" initial={initialEdit} initialInput={initialEditInput} ticket="Row operation"
    actions={[{ label: 'Apply operation', run: editRecord }]}
    results={['Task completed', 'Title updated', 'Task deleted', 'Task not found', 'Invalid title', 'Already complete']}
    controls={(input, set) => <>
      <Selector label="Task ID" value={input.id} items={[['3', '3'], ['8', '8'], ['9', '9']]} setValue={id => set({ ...input, id })} />
      <Switch label="Reverse list order" value={input.reverse} setValue={reverse => set({ ...input, reverse })} />
      <Selector label="Operation" value={input.action} items={[['done', 'Mark done'], ['edit', 'Edit'], ['delete', 'Delete']]}
        setValue={action => set({ ...input, action })} />
      {input.action === 'edit' && <label>New title<input value={input.title} onChange={event => set({ ...input, title: event.target.value })} /></label>}
    </>}
    stations={(state, input) => panels([['Selected record', '#' + input.id], ['Stable ID check', input.action],
      ['Ordered records', rows(input.reverse ? [...state.rows].reverse() : state.rows)]])}
  />
}
export function SchemaWorkbench() {
  return <TechnicalExercise id="13.03" initial={initialPersistence} initialInput={{ mode: 'healthy' } satisfies PersistenceInput} ticket="Storage envelope"
    results={['Loaded', 'Saved', 'Recovery required', 'Save blocked', 'Draft retained', 'Candidate already stored']}
    actions={[{ label: 'Load', run: loadStored }, { label: 'Save candidate Read', run: saveStored }]}
    controls={(input: PersistenceInput, set) => <Selector label="Storage mode" value={input.mode}
      items={[['healthy', 'Healthy'], ['corrupt', 'Corrupt'], ['blocked', 'Write blocked']]} setValue={mode => set({ mode })} />}
    stations={(state, input) => panels([['Storage readout', <pre key="envelope" className="response-pre">{rawEnvelope(state, input)}</pre>],
      ['Storage status', state.status], ['Working state', rows(state.working)]])}
  />
}
export function ReproduceWorkbench() {
  return <TechnicalExercise id="14.01" initial={initialReproduce} initialInput={{ reverse: false }} ticket="Reproduction"
    actions={[{ label: 'Toggle visible first row', run: reproduce }]} results={['Mismatch', 'Symptom absent']}
    controls={(input, set) => <Switch label="Reverse display order" value={input.reverse} setValue={reverse => set({ reverse })} />}
    stations={(state, input) => panels([['Visible IDs', input.reverse ? '8 · 3' : '3 · 8'], ['Underlying IDs', '3 · 8'],
      ['Observed change', state.completed === null ? state.outcome : '#' + state.completed + ' completed · ' + state.outcome]])}
  />
}
export function BreakpointWorkbench() {
  return <TechnicalExercise id="14.02" initial={initialDebug}
    initialInput={{ breakAt: 'Resolve', stable: false } satisfies BreakpointInput} ticket="Execution trace"
    actions={[{ label: 'Run trace', run: debugClick }]} results={['Wrote #3', 'Wrote #8']}
    controls={(input: BreakpointInput, set) => <>
      <Selector label="Breakpoint" value={input.breakAt} items={[['Click', 'Click'], ['Resolve', 'Resolve'], ['Write', 'Write'], ['None', 'None']]}
        setValue={breakAt => set({ ...input, breakAt })} />
      <Switch label="Resolve by stable ID" value={input.stable} setValue={stable => set({ ...input, stable })} />
    </>}
    stations={state => panels([['Click target', '#8'], ['Call stack', <><p>{state.stack}</p><p>Resolved: {state.target ?? '—'}</p></>],
      ['Written row', state.completed === null ? 'Rows unchanged' : '#' + state.completed]])}
  />
}
export function RefactorWorkbench() {
  return <TechnicalExercise id="14.03" initial={initialReport} initialInput={{ patch: 'helper' } satisfies RefactorInput} ticket="Regression check"
    actions={[{ label: 'Run two oracles', run: compareRefactor }]}
    results={['Behavior fix verified in fixture', 'Behavior preserved in fixture', 'Changed behavior']}
    controls={(input: RefactorInput, set) => <Selector label="Patch" value={input.patch}
      items={[['mapped', 'Mapped ID'], ['helper', 'Helper extraction'], ['blank', 'Helper permits blank']]} setValue={patch => set({ patch })} />}
    stations={(state, input) => panels([['Selected patch', input.patch === 'mapped' ? 'Resolve by ID' : 'Extract helper'],
      ['Regression checks', 'Reversed update · blank edit'], ['Oracle receipt', state.outcome]])}
  />
}

export const workbenches = {
  '09.01': EnvironmentWorkbench,
  '09.02': InstallWorkbench,
  '09.03': PortWorkbench,
  '10.01': GitIndexWorkbench,
  '10.02': GitBranchWorkbench,
  '10.03': HygieneWorkbench,
  '12.01': BaselineWorkbench,
  '12.02': PatchWorkbench,
  '12.03': HandoffWorkbench,
  '13.01': CreateWorkbench,
  '13.02': EditWorkbench,
  '13.03': SchemaWorkbench,
  '14.01': ReproduceWorkbench,
  '14.02': BreakpointWorkbench,
  '14.03': RefactorWorkbench,
}
