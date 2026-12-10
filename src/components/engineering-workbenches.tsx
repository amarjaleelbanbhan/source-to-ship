'use client'
import { useState, type ReactNode } from 'react'
import { writeEvidence } from '@/course/progress-store'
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
  initialPersistence, inspectPatch, loadStored, patchObservations, rawEnvelope, runBaseline, saveStored, stageHandoff,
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
    ticket="Dependency request" actions={[{ label: 'Check preflight and simulate npm ci', run: installTree }]} results={['Install succeeded (fixture)', 'Install blocked', 'No install modeled']}
    controls={(input: InstallInput, set) => <>
      <Selector label="Lockfile" value={input.lock} items={[['match', 'Match'], ['drift', 'Drift'], ['missing', 'Missing']]}
        setValue={lock => set({ ...input, lock })} />
      <Switch label="Team preflight approved" value={input.approved} setValue={approved => set({ ...input, approved })} />
    </>}
    stations={(state, input, reviewed) => [
      { name: 'package.json · excerpt', body: <pre><code>{'"dependencies": {\n  "task-format": "1.2.0"\n}'}</code></pre> },
      { name: 'package-lock.json · excerpt', body: input.lock === 'missing' ? <p>No lockfile exists.</p> :
        <pre><code>{'"node_modules/task-format": {\n  "version": "' + (input.lock === 'match' ? '1.2.0' : '1.1.0') + '"\n}'}</code></pre> },
      { name: 'Preflight and command result', body: <>
        <p>Team review happens before the command. npm checks whether the recorded dependency versions match.</p>
        {reviewed?.lock === input.lock && reviewed.approved === input.approved ? <p>{!reviewed.approved
          ? 'Command not run. The team has not approved the preflight.'
          : reviewed.lock === 'missing' ? 'Command ran in the model and rejected the missing lockfile.'
          : reviewed.lock === 'drift' ? 'Command ran in the model and rejected the version mismatch.'
          : 'Command ran in the model and installed task-format 1.2.0.'}</p> : <p>Current selection has no install result.</p>}
        <p>{state.installed ? 'Installed tree is present in the model.' : 'No dependency tree in the model.'}</p>
      </> },
    ]}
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
    actions={[{ label: 'Push feature', run: pushFeature }, { label: 'Fetch main locally', run: fetchMain }, { label: 'Open PR', run: openPr },
      { label: 'Rehearse merge', run: mergePr }, { label: 'Resolve conflict', run: resolveTitle }, { label: 'Approve', run: approvePr }]}
    results={['Remote feature F', 'origin/main M', 'PR open', 'Conflict: title', 'Resolution: Study', 'Resolution: Today',
      'Resolved feature pushed', 'Approved', 'Remote main updated: Study', 'Remote main updated: Today', 'Already merged',
      'Push feature first', 'Fetch main first', 'Open a pull request first', 'Current approval required', 'Push the resolution first', 'No conflict to resolve', 'Push the resolution before approval']}
    controls={(input: BranchInput, set) => <Selector label="Resolution title" value={input.title} items={[['Study', 'Study'], ['Today', 'Today']]}
      setValue={title => set({ title })} />}
    stations={state => [
      { name: 'Your local copy', body: <><p>Local main: C0</p><p>Local feature: {state.resolved ?? 'F · Study'}</p>
        <p>Local remote-tracking ref <code>origin/main</code>: {state.fetchedMain ?? 'C0 · before fetch'}</p></> },
      { name: 'GitHub’s hosted copy', body: <><p>Hosted base <code>main</code>: {state.remoteMain}</p>
        <p>Hosted feature: {state.remoteResolution ?? state.remoteFeature}</p><p>PR status: {state.pr}</p>
        <p>PR approval: {state.approved ? 'Approved' : 'Review pending'}</p></> },
      { name: 'Where the merge happens', body: <>
        <p>Fetching updates your local record of the hosted branch. It leaves hosted main and PR approval as they were. This rehearsal uses that local copy to prepare a conflict resolution.</p>
        <p>GitHub can merge eligible pull requests on its own server. Local fetch is optional for a hosted merge.</p>
      </> },
    ]}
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
    stations={(state, input, reviewed) => panels([
      ['Before any edits', <>
        <p>Open the original planner (C0). Expect the existing task to appear.</p>
        <ul><li>Check class schedule</li></ul>
        {reviewed && <p>Last starting check: {reviewed.baseline ? '“Check class schedule” appeared.' : 'The list opened empty. The existing task was missing.'}</p>}
      </>],
      ['Proposed delivery', input.narrow ? <>
        <p>Enter “Read lecture notes” and save. The proposed change should show both tasks.</p>
        <ul><li>Check class schedule</li><li>Read lecture notes</li></ul>
      </> : <p>Rewrite the list, storage and layout as well as adding task entry. The extra changes make a failure harder to isolate.</p>],
      ['Edit gate', state.outcome],
    ])}
  />
}
export function PatchWorkbench() {
  const [decision, setDecision] = useState<{ patch: PatchInput['patch']; value: string }>()
  const reviewCases = {
    count: { decision: 'Repair', evidence: 'repair' },
    valid: { decision: 'Accept', evidence: 'valid' },
    extra: { decision: 'Stop', evidence: 'scope' },
  }
  return <TechnicalExercise id="12.02" initial={initialReport} initialInput={{ patch: 'count' } satisfies PatchInput} ticket="Patch review"
    reviewDecisionRequired
    results={['Ready to stage', 'Repair', 'Nothing staged']} actions={[{ label: 'Inspect and verify', run: inspectPatch }]}
    controls={(input: PatchInput, set) => <Selector label="Patch" value={input.patch}
      items={[['count', 'Patch A'], ['valid', 'Patch B'], ['extra', 'Patch C']]} setValue={patch => { setDecision(undefined); set({ patch }) }} />}
    onFinish={() => setDecision(undefined)}
    stations={(state, input, reviewed) => {
      const current = reviewed?.patch === input.patch
      const checks = current ? patchObservations(input.patch) : []
      const review = reviewCases[input.patch]
      return [
        { name: 'Requirement and diff', body: <>
          <p>Start with two saved tasks. Accept titles from 1 to 80 characters, add one task for each accepted title, and keep every existing task. The examples use ASCII titles.</p>
          <pre><code>{'  const length = [...title.trim()].length;\n- if (length < 1 || length > 60) return;\n'}<mark>{'+ if (length < 1 || length > ' + (input.patch === 'count' ? '79' : '80') + ') return;'}</mark>{input.patch === 'extra' && <>{"\n"}<mark>{'+ tasks.length = 0;'}</mark></>}{'\n  tasks.push(title.trim());'}</code></pre>
        </> },
        { name: 'Check the evidence', body: !current ? <p>Inspect this patch to check its scope and behavior.</p> : checks.length === 0 ?
          <p>Checks skipped. The added <code>tasks.length = 0</code> clears saved tasks before adding the new one. Nothing staged.</p> :
          <table className="ledger"><caption>Task count after one submission</caption>
            <thead><tr><th scope="col">Title length</th><th scope="col">Expected</th><th scope="col">Observed</th></tr></thead>
            <tbody>{checks.map(check => <tr key={check.name}><th scope="row">{check.name} ({check.length})</th>
              <td>{check.expected}</td><td>{check.observed} · {check.expected === check.observed ? 'Pass' : 'Fail'}</td></tr>)}</tbody>
          </table> },
        { name: 'Make a review decision', body: current ? <>
          <p>Use the scope and observed checks to choose a decision. A matching decision records this case.</p>
          <div className="controls">{['Accept', 'Repair', 'Stop'].map(value => <button key={value} type="button" className="button"
            aria-pressed={decision?.patch === input.patch && decision.value === value}
            onClick={() => {
              setDecision({ patch: input.patch, value })
              if (value === review.decision) {
                writeEvidence('12.02', previous => previous.cases.includes(review.evidence)
                  ? previous : { ...previous, cases: [...previous.cases, review.evidence] })
              }
            }}>{value}</button>)}</div>
          <p role="status">{decision?.patch === input.patch ? (
            decision.value === review.decision
              ? state.outcome === 'Ready to stage' ? 'Accept. The checks agree with the requirement.' : state.outcome === 'Repair'
                ? 'Repair. The 80-character title should add a task.' : 'Stop. The patch would delete saved work.'
              : 'Review the changed lines and compare the expected and observed counts. Try again.'
          ) : ''}</p>
        </> : <p>Make a decision after inspecting the evidence.</p> },
      ]
    }}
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
    stations={(state, input, reviewed) => {
      const packet = reviewed ?? input
      return panels([['Change under review', state.committed ? 'Task-entry change recorded in C1' : 'Pending: add title field and append one valid task'],
        [reviewed ? 'Evidence at last attempt' : 'Evidence packet to submit', <ul key="evidence-packet">
          <li>{packet.scope ? 'Scope: title field and list update. Existing task stays.' : 'Change review missing.'}</li>
          <li>{packet.checks ? 'Fixture check: “Read lecture notes” appeared once. A blank title left the list unchanged.' : 'Observed result missing.'}</li>
          <li>{packet.limitation ? 'Limitation: this first version holds tasks only until reload.' : 'Known limitation missing.'}</li>
        </ul>],
        ['Commit track', state.committed ? 'HEAD C1' : 'HEAD C0'],
      ])
    }}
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
    stations={(state, input) => panels([['Selected patch', input.patch === 'mapped' ? 'Resolve by ID' : input.patch === 'helper' ? 'Extract the existing title check' : 'Extract a helper that accepts spaces'],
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
