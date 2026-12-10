'use client'
import type { ReactNode } from 'react'
import { TechnicalExercise, Selector, Switch } from './technical-exercise'
import { initialReport } from '@/sim/preparation'
import {
  checkMerge, checkWorkflow, gateNames, initialGates, runGates, triggerJob,
  type GateInput, type TriggerInput, type WorkflowInput,
} from '@/sim/release'
import {
  correlate, initialRestore, rehearseRestore, reviewOwnership, type IncidentInput, type OwnershipInput, type RestoreInput,
} from '@/sim/maintenance'
import {
  assessRubric, reviewBrief, rubric, rubricCategories, verifyDossier, type BriefInput, type DossierInput, type RubricInput,
} from '@/sim/capstone'

function stations(items: [string, ReactNode][]) {
  return items.map(([name, body]) => ({ name, body: <div className="paper-card">{body}</div> }))
}

export function TriggerWorkbench() {
  return <TechnicalExercise id="19.01" initial={initialReport}
    initialInput={{ event: 'pr', lock: true } satisfies TriggerInput} ticket="Workflow event"
    results={['No runner assigned', 'Install succeeded', 'Job failed']} actions={[{ label: 'Send event', run: triggerJob }]}
    controls={(input: TriggerInput, set) => <>
      <Selector label="Event" value={input.event} items={[['pr', 'PR to main'], ['push', 'Push feature'], ['manual', 'Manual']]}
        setValue={event => set({ ...input, event })} />
      <Switch label="Matching lockfile" value={input.lock} setValue={lock => set({ ...input, lock })} />
    </>}
    stations={(state, input) => stations([['Trigger filter', 'pull_request → main'], ['Runner inputs', input.lock ? 'Lockfile matched' : 'Lockfile missing'], ['Job result', state.outcome]])}
  />
}
export function GateWorkbench() {
  return <TechnicalExercise id="19.02" initial={initialGates}
    initialInput={{ candidate: 'C1', fail: 'Test', enforcement: true } satisfies GateInput} ticket="CI candidate"
    results={['No artifact', 'Artifact C1', 'Artifact C2', 'Review required', 'Merge eligible', 'Merge blocked']}
    actions={[{ label: 'Start checks', run: runGates }, { label: 'Check merge', run: checkMerge }]}
    controls={(input: GateInput, set) => <>
      <Selector label="Candidate" value={input.candidate} items={[['C1', 'C1'], ['C2', 'C2']]} setValue={candidate => set({ ...input, candidate })} />
      <Selector label="First failed gate" value={input.fail} items={[['None', 'None'], ...gateNames.map(gate => [gate, gate] as const)]}
        setValue={fail => set({ ...input, fail })} />
      <Switch label="Enforce required checks" value={input.enforcement} setValue={enforcement => set({ ...input, enforcement })} />
    </>}
    stations={state => stations([['Source checks', 'Lint → Types'], ['Verification', 'Test → Security'],
      ['Build ledger', <ol key="runs">{state.runs.map(run => <li key={run.id}>Run {run.id} · {run.candidate} · {run.artifact ? 'Artifact' : 'No artifact'}</li>)}</ol>]])}
  />
}
export function WorkflowWorkbench() {
  return <TechnicalExercise id="19.03" initial={initialReport}
    initialInput={{ job: 'verify', scope: 'read', reviewed: false, matches: false } satisfies WorkflowInput} ticket="Workflow handoff"
    results={['Job eligible', 'Release eligible', 'Hold']} actions={[{ label: 'Inspect job', run: checkWorkflow }]}
    controls={(input: WorkflowInput, set) => <>
      <Selector label="Job" value={input.job} items={[['verify', 'Verify'], ['deploy', 'Deploy']]} setValue={job => set({ ...input, job })} />
      <Selector label="Permissions" value={input.scope} items={[['read', 'Read'], ['deploy', 'Deploy scoped']]}
        setValue={scope => set({ ...input, scope })} />
      <Switch label="Source reviewed" value={input.reviewed} setValue={reviewed => set({ ...input, reviewed })} />
      <Switch label="Artifact matches commit" value={input.matches} setValue={matches => set({ ...input, matches })} />
    </>}
    stations={(state, input) => stations([['Job', input.job], ['Permission scope', input.scope], ['Release handoff', state.outcome]])}
  />
}
export function IncidentWorkbench() {
  return <TechnicalExercise id="21.01" initial={initialReport}
    initialInput={{ reported: true, released: false, smoked: false } satisfies IncidentInput} ticket="Incident evidence"
    results={['Impact not yet confirmed', 'Mitigation needed', 'Release correlated; cause unknown']}
    actions={[{ label: 'Correlate evidence', run: correlate }]}
    controls={(input: IncidentInput, set) => <>
      <Switch label="Report 10:03" value={input.reported} setValue={reported => set({ ...input, reported })} />
      <Switch label="Release 10:01" value={input.released} setValue={released => set({ ...input, released })} />
      <Switch label="Smoke failure 10:05" value={input.smoked} setValue={smoked => set({ ...input, smoked })} />
    </>}
    stations={(state, input) => stations([['Release', input.released ? '10:01 · C2' : 'No release record'],
      ['Impact evidence', <><p>{input.reported ? '10:03 · Add fails' : 'No report'}</p><p>{input.smoked ? '10:05 · Smoke fails on C2' : 'No smoke observation'}</p></>],
      ['Incident finding', <><p>{state.outcome}</p>
        {state.outcome === 'Mitigation needed' && <p>The smoke test reproduced the failed Add action. Check who is affected and verify a mitigation.</p>}
      </>]])}
  />
}
export function RestoreWorkbench() {
  return <TechnicalExercise id="21.02" initial={initialRestore}
    initialInput={{ action: 'restore', backup: 'healthy' } satisfies RestoreInput} ticket="Recovery candidate"
    results={['Verified 2/2', 'Recovery failed', 'Data restore remains untested', 'Hold']}
    actions={[{ label: 'Rehearse recovery', run: rehearseRestore }]}
    controls={(input: RestoreInput, set) => <>
      <Selector label="Action" value={input.action} items={[['restore', 'Restore isolated'], ['rollback', 'Code rollback']]}
        setValue={action => set({ ...input, action })} />
      <Selector label="Backup fixture" value={input.backup} items={[['healthy', 'Healthy backup'], ['incomplete', 'Incomplete backup'], ['schema', 'Schema mismatch']]}
        setValue={backup => set({ ...input, backup })} />
    </>}
    stations={(state, input, reviewed) => {
      const restored = state.outcome === 'Verified 2/2' || state.outcome === 'Recovery failed'
      const inspecting = state.outcome === 'Inspecting' && input.action === 'restore'
      return stations([
        ['Running source', 'IDs ' + JSON.stringify(state.source)],
        ['Current recovery attempt', reviewed ? <>
          <p>{reviewed.action === 'rollback' ? 'Code rollback' : 'Restore isolated'} · {reviewed.backup === 'schema' ? 'Schema mismatch' : reviewed.backup === 'healthy' ? 'Healthy backup' : 'Incomplete backup'}</p>
          <p>{restored ? 'IDs restored in this attempt: ' + JSON.stringify(state.isolated) : 'No data restored in this attempt.'}</p>
          <p>{state.outcome}</p>
        </> : inspecting ? 'Checking isolated IDs ' + JSON.stringify(state.isolated) + ' against the source'
          : 'Finish the rehearsal to see its result.'],
        ['Last verified isolated restore', state.lastVerified ? 'Verified IDs ' + JSON.stringify(state.lastVerified) : 'No verified restore yet.'],
      ])
    }}
  />
}
export function OwnershipWorkbench() {
  return <TechnicalExercise id="21.03" initial={initialReport}
    initialInput={{ action: 'update', regression: false, exported: false, owner: true } satisfies OwnershipInput} ticket="Ownership decision"
    results={['Decision held', 'Update ready', 'Hold dependency update', 'Verify export before retirement', 'Communicate retirement']}
    actions={[{ label: 'Review ownership', run: reviewOwnership }]}
    controls={(input: OwnershipInput, set) => <>
      <Selector label="Maintenance action" value={input.action} items={[['update', 'Update'], ['retire', 'Retire']]}
        setValue={action => set({ ...input, action })} />
      <Switch label="Regression passes" value={input.regression} setValue={regression => set({ ...input, regression })} />
      <Switch label="Export verified" value={input.exported} setValue={exported => set({ ...input, exported })} />
      <Switch label="Owner assigned" value={input.owner} setValue={owner => set({ ...input, owner })} />
    </>}
    stations={(state, input) => stations([['Maintenance action', input.action], ['Owner', input.owner ? 'Assigned' : 'Unassigned'], ['Decision', state.outcome]])}
  />
}

type CapstoneBriefInput = BriefInput & { rule: 'vague' | 'checkable' }
export function CapstoneBriefWorkbench() {
  return <TechnicalExercise id="22.01" initial={initialReport}
    initialInput={{ project: 'clone', problem: false, acceptance: false, architecture: false, risk: false, rule: 'vague' } satisfies CapstoneBriefInput}
    ticket="Project dossier" results={['Choose independent problem', 'Problem evidence missing', 'Acceptance rule missing', 'Architecture missing', 'Risk missing', 'Ready for brief review']}
    actions={[{ label: 'Inspect dossier', run: reviewBrief }]}
    controls={(input: CapstoneBriefInput, set) => <>
      <Selector label="Project proposal" value={input.project} items={[['clone', 'Planner clone'], ['quiz', 'Vocabulary quiz']]} setValue={project => set({ ...input, project })} />
      <Switch label="Problem evidence" value={input.problem} setValue={problem => set({ ...input, problem })} />
      <Switch label="Acceptance rule" value={input.acceptance} setValue={acceptance => set({ ...input, acceptance })} />
      {input.project === 'quiz' && input.acceptance && <Selector label="Rule to inspect" value={input.rule}
        items={[['vague', 'The quiz feels useful'], ['checkable', 'One correct answer adds one point']]} setValue={rule => set({ ...input, rule })} />}
      <Switch label="Architecture choice" value={input.architecture} setValue={architecture => set({ ...input, architecture })} />
      <Switch label="Risk card" value={input.risk} setValue={risk => set({ ...input, risk })} />
    </>}
    stations={(state, input, reviewed) => [
      { name: 'Project evidence', body: input.project === 'clone' ? <p>The planner repeats the guided project. Choose an independent problem.</p> : <>
        <h3>Vocabulary quiz · synthetic dossier</h3>
        <dl>
          <dt>Problem observation</dt><dd>{input.problem ? 'In this fictional study session, a learner recognized a word while reading but could not recall its meaning when the translation was covered.' : 'No observation attached.'}</dd>
          <dt>Acceptance rule</dt><dd>{!input.acceptance ? 'No rule attached.' : input.rule === 'vague' ? 'The quiz feels useful.' :
            'Given a three-card quiz at zero points, selecting the correct answer adds exactly one point. Selecting it again leaves the score unchanged.'}</dd>
          <dt>Architecture choice</dt><dd>{input.architecture ? 'Use a browser-only quiz with three built-in cards and an in-memory score.' : 'No architecture attached.'}</dd>
          <dt>Risk and response</dt><dd>{input.risk ? 'A double click could inflate the score. Verify that submitting twice for the same card still scores once.' : 'No risk attached.'}</dd>
        </dl>
      </> },
      { name: 'Evidence quality', body: <div aria-live="polite">
        <p>Completeness counts attached cards. Quality depends on what those cards let someone verify.</p>
        {input.project === 'quiz' && input.acceptance && <p>{input.rule === 'vague'
          ? 'The rule is present but weak. It names no action or measurable outcome.'
          : 'A reviewer can start at zero, answer once, answer again, and compare both readings with the expected score of one.'}</p>}
      </div> },
      { name: 'Review docket', body: <>
        <p>{reviewed && Object.keys(input).every(key => input[key as keyof CapstoneBriefInput] === reviewed[key as keyof CapstoneBriefInput])
          ? state.outcome : 'Inspect the selected cards to check completeness.'}</p>
        <p>A person reviews your real project brief and evidence before acceptance.</p>
      </> },
    ]}
  />
}
export function DossierWorkbench() {
  return <TechnicalExercise id="22.02" initial={initialReport}
    initialInput={{ test: 'C1', audit: false, release: false, runbook: false } satisfies DossierInput}
    ticket="Versioned evidence" results={['Hold', 'Evidence packet ready for human review']} actions={[{ label: 'Submit evidence', run: verifyDossier }]}
    controls={(input: DossierInput, set) => <>
      <Selector label="Test evidence SHA" value={input.test} items={[['C1', 'Test C1'], ['C2', 'Test C2']]} setValue={test => set({ ...input, test })} />
      <Switch label="Critical audit clear" value={input.audit} setValue={audit => set({ ...input, audit })} />
      <Switch label="Release C2 included" value={input.release} setValue={release => set({ ...input, release })} />
      <Switch label="Runbook present" value={input.runbook} setValue={runbook => set({ ...input, runbook })} />
    </>}
    stations={(state, input) => stations([['Candidate', 'C2'], ['Test identity', input.test], ['Evidence review', state.outcome]])}
  />
}
export function RubricWorkbench() {
  return <TechnicalExercise id="22.03" initial={initialReport} initialInput={{ fixture: 'incomplete' } satisfies RubricInput}
    ticket="Scoring record" results={['Revision required', 'Score threshold met; verify independent exercise', 'Completion held']}
    actions={[{ label: 'Assess rubric', run: assessRubric }]}
    controls={(input: RubricInput, set) => <Selector label="Rubric fixture" value={input.fixture}
      items={[['incomplete', 'Workshop signup'], ['passing', 'Tool lending'], ['critical', 'Rehearsal calendar'], ['full', 'Book swap']]}
      setValue={fixture => set({ fixture })} />}
    stations={(state, input) => stations([['Category scores', <dl key="scores">{rubricCategories.map((label, i) => <div key={label}>
      <dt>{label}</dt><dd className="mono">{rubric[input.fixture].scores[i]} / {rubric.full.scores[i]}</dd></div>)}</dl>],
      ['Submission evidence', rubric[input.fixture].veto
        ? 'The synthetic release evidence shows a credential still in use was included in the public build. Hold completion until the credential is revoked and the corrected build is verified.'
        : 'The synthetic submission has no recorded critical blocker. A reviewer still needs to observe the independent change.'],
      ['Independent assessment', state.outcome]])}
  />
}

export const workbenches = {
  '19.01': TriggerWorkbench,
  '19.02': GateWorkbench,
  '19.03': WorkflowWorkbench,
  '21.01': IncidentWorkbench,
  '21.02': RestoreWorkbench,
  '21.03': OwnershipWorkbench,
  '22.01': CapstoneBriefWorkbench,
  '22.02': DossierWorkbench,
  '22.03': RubricWorkbench,
}
