'use client'
import type { ReactNode } from 'react'
import { TechnicalExercise, Selector, Switch } from './technical-exercise'
import { initialReport } from '@/sim/preparation'
import { sql } from '@/sim/http'
import {
  auditWrite, initialAudit, measure, reviewCandidate, runAssertion, runLevel, runOracle, testIsolation, timings, traceEvidence, weighFinding,
  type AuditInput, type FindingInput, type IsolationInput, type LevelInput, type MeasureInput, type OracleInput,
  type ReleaseInput, type TraceEvidenceInput, type WeakInput,
} from '@/sim/quality'
import {
  checkOwner, initialBoundary, initialOwner, initialResidual, inspectBinding, inspectResidual,
  type BoundaryInput, type OwnerInput, type ResidualInput,
} from '@/sim/defense'

function panels(items: [string, ReactNode][]) {
  return items.map(([name, body]) => ({ name, body: <div className="paper-card">{body}</div> }))
}
export function AuditWorkbench() {
  return <TechnicalExercise id="15.01" initial={initialAudit}
    initialInput={{ code: 'constant', storage: true } satisfies AuditInput} ticket="Write evidence"
    results={['Defect: display disconnected', 'Receipt agrees', 'Defect: false success', 'Save failed']}
    actions={[{ label: 'Add unique title', run: auditWrite }]}
    controls={(input: AuditInput, set) => <>
      <Selector label="Code fixture" value={input.code}
        items={[['live', 'Live view'], ['constant', 'Constant rows'], ['false-receipt', 'Reports saved after error']]}
        setValue={code => set({ ...input, code })} />
      <Switch label="Storage healthy" value={input.storage} setValue={storage => set({ ...input, storage })} />
    </>}
    stations={state => panels([['Stored value', state.stored ?? 'Empty'], ['Visible value', state.visible ?? 'Empty'], ['Write receipt', state.receipt]])}
  />
}
export function AssertionWorkbench() {
  return <TechnicalExercise id="15.02" initial={initialReport}
    initialInput={{ code: 'constant', meaningful: false } satisfies WeakInput} ticket="Assertion"
    results={['Pass despite defect', 'Fail: Unique draft absent', 'Pass']} actions={[{ label: 'Run check', run: runAssertion }]}
    controls={(input: WeakInput, set) => <>
      <Selector label="Implementation" value={input.code} items={[['constant', 'Constant'], ['live', 'Live']]}
        setValue={code => set({ ...input, code })} />
      <Switch label="Assert distinct title" value={input.meaningful} setValue={meaningful => set({ ...input, meaningful })} />
    </>}
    stations={(state, input) => panels([['Input', 'Unique draft'], ['Assertion', input.meaningful ? 'Distinct title displayed' : 'Header exists'], ['Test report', state.outcome]])}
  />
}
export function FindingWorkbench() {
  const findings = { keyboard: 'Cannot add via keyboard', duplicate: 'Duplicate helper', license: 'Unknown license' }
  const evidence = {
    walkthrough: ['Keyboard walkthrough · synthetic observation', 'Tab moved from Title to the next section. It never reached Save. No task appeared.'],
    diff: ['Source diff · authored excerpt', 'Two files define the same title check. A diff cannot show which control receives focus in the browser.'],
    license: ['Dependency record · synthetic excerpt', 'Source and license fields are missing. Check the package’s source and terms before using it.'],
  }
  return <TechnicalExercise id="15.03" initial={initialReport}
    initialInput={{ finding: 'keyboard', evidence: 'diff' } satisfies FindingInput} ticket="Review finding"
    results={['Run keyboard walkthrough', 'Blocks core task', 'Maintenance review', 'License review pending', 'Evidence does not establish claim']}
    actions={[{ label: 'Compare evidence', run: weighFinding }]}
    controls={(input: FindingInput, set) => <>
      <Selector label="Finding" value={input.finding}
        items={[['keyboard', 'Cannot add via keyboard'], ['duplicate', 'Duplicate helper'], ['license', 'Unknown license']]}
        setValue={finding => set({ ...input, finding })} />
      <Selector label="Evidence" value={input.evidence}
        items={[['walkthrough', 'Keyboard walkthrough'], ['diff', 'Diff only'], ['license', 'License missing']]}
        setValue={evidence => set({ ...input, evidence })} />
    </>}
    stations={(state, input) => panels([['Finding', findings[input.finding]], ['Evidence card', <>
      <p><strong>{evidence[input.evidence][0]}</strong></p><p>{evidence[input.evidence][1]}</p>
    </>], ['Review verdict', state.outcome]])}
  />
}
export function OracleWorkbench() {
  return <TechnicalExercise id="16.01" initial={initialReport} initialInput={{ fixture: '80', inclusive: false } satisfies OracleInput}
    ticket="Title specimen" results={['PASS', 'FAIL']} actions={[{ label: 'Run boundary check', run: runOracle }]}
    controls={(input: OracleInput, set) => <>
      <Selector label="Fixture" value={input.fixture} items={[['0', '0 letters'], ['1', '1 letter'], ['80', '80 letters'], ['81', '81 letters'], ['spaces', 'Spaces only']]}
        setValue={fixture => set({ ...input, fixture })} />
      <Switch label="Use inclusive upper bound" value={input.inclusive} setValue={inclusive => set({ ...input, inclusive })} />
    </>}
    stations={(state, input) => panels([['Input specimen', input.fixture], ['Comparisons', <><p>Oracle: PLAN-01</p><code>{input.inclusive ? 'length ≤ 80' : 'length < 80'}</code></>], ['Test report', state.outcome]])}
  />
}
export function LevelWorkbench() {
  return <TechnicalExercise id="16.02" initial={initialReport}
    initialInput={{ defect: 'storage', level: 'unit' } satisfies LevelInput} ticket="Test boundary"
    results={['Storage unexamined', 'Keyboard unexamined', 'FAIL']} actions={[{ label: 'Run selected check', run: runLevel }]}
    controls={(input: LevelInput, set) => <>
      <Selector label="Defect" value={input.defect} items={[['rule', 'Rule accepts blank'], ['storage', 'Storage loses record'], ['keyboard', 'Keyboard handler disconnected']]}
        setValue={defect => set({ ...input, defect })} />
      <Selector label="Check level" value={input.level} items={[['unit', 'Unit'], ['integration', 'Integration'], ['browser', 'Browser']]}
        setValue={level => set({ ...input, level })} />
    </>}
    stations={(state, input) => panels([['Failure specimen', input.defect], ['Check reach', input.level === 'unit' ? 'Rule' : input.level === 'integration' ? 'Rule and adapter' : 'Keyboard, rule and adapter'],
      ['Evidence report', state.outcome]])}
  />
}
export function IsolationWorkbench() {
  return <TechnicalExercise id="16.03" initial={initialReport}
    initialInput={{ reset: true, seed: false } satisfies IsolationInput} ticket="Test sequence"
    results={['PASS', 'FAIL: leaked setup', 'FAIL: seeded unexpected row']} actions={[{ label: 'Run cases A and B', run: testIsolation }]}
    controls={(input: IsolationInput, set) => <>
      <Switch label="Reset store between cases" value={input.reset} setValue={reset => set({ ...input, reset })} />
      <Switch label="Defect seeds a row" value={input.seed} setValue={seed => set({ ...input, seed })} />
    </>}
    stations={(state, input) => panels([['Case A', 'Write Setup'], ['Store boundary', input.reset ? 'Reset before B' : 'Retain after A'],
      ['Case B', <><p>Expect []</p><p>{state.outcome}</p></>]])}
  />
}
export function TraceEvidenceWorkbench() {
  return <TechnicalExercise id="17.01" initial={initialReport}
    initialInput={{ requirement: 'keyboard', evidence: 'lint' } satisfies TraceEvidenceInput} ticket="Verification record"
    results={['Verified for tested boundary', 'Release blocker', 'Observe use', 'Required evidence missing']}
    actions={[{ label: 'Compare coverage', run: traceEvidence }]}
    controls={(input: TraceEvidenceInput, set) => <>
      <Selector label="Requirement" value={input.requirement} items={[['title', 'PLAN-01 title'], ['keyboard', 'PLAN-04 keyboard'], ['problem', 'Problem-validation goal']]}
        setValue={requirement => set({ ...input, requirement })} />
      <Selector label="Evidence" value={input.evidence} items={[['boundary', 'Unit boundary pass'], ['keyboard', 'Keyboard failed'], ['lint', 'Lint clean']]}
        setValue={evidence => set({ ...input, evidence })} />
    </>}
    stations={(state, input) => panels([['Requirement', input.requirement], ['Evidence attached', input.evidence], ['Verification decision', state.outcome]])}
  />
}
export function MeasureWorkbench() {
  return <TechnicalExercise id="17.02" initial={initialReport} initialInput={{ dataset: 'fast', budget: '120', context: true } satisfies MeasureInput}
    ticket="Lab measurement" results={['No budget verdict', 'Meets lab budget', 'Budget exceeded']} actions={[{ label: 'Evaluate samples', run: measure }]}
    controls={(input: MeasureInput, set) => <>
      <Selector label="Dataset" value={input.dataset} items={[['fast', 'Fast samples'], ['slow', 'Slow samples']]} setValue={dataset => set({ ...input, dataset })} />
      <Selector label="Budget" value={input.budget} items={[['120', '120 ms'], ['150', '150 ms']]} setValue={budget => set({ ...input, budget })} />
      <Switch label="Measurement context recorded" value={input.context} setValue={context => set({ ...input, context })} />
    </>}
    stations={(state, input) => panels([['Lab samples', <ol key="samples">{timings[input.dataset].map(ms => <li key={ms}>{ms} ms</li>)}</ol>],
      ['Maximum budget', input.budget + ' ms'], ['Lab verdict', state.outcome]])}
  />
}
export function CandidateWorkbench() {
  return <TechnicalExercise id="17.03" initial={initialReport} initialInput={{ fixture: 'persistence', owner: false } satisfies ReleaseInput}
    ticket="Release docket" results={['Hold', 'Candidate accepted']} actions={[{ label: 'Review candidate', run: reviewCandidate }]}
    controls={(input: ReleaseInput, set) => <>
      <Selector label="Candidate condition" value={input.fixture}
        items={[['persistence', 'Missing persistence check'], ['keyboard', 'Keyboard failure'], ['copy', 'Minor copy issue'], ['clean', 'Clean']]}
        setValue={fixture => set({ ...input, fixture })} />
      <Switch label="Issue owner assigned" value={input.owner} setValue={owner => set({ ...input, owner })} />
    </>}
    stations={(state, input) => panels([['Candidate', input.fixture], ['Issue ownership', input.owner ? 'Assigned' : 'Unassigned'], ['Release verdict', state.outcome]])}
  />
}
export function OwnerWorkbench() {
  return <TechnicalExercise id="18.01" initial={initialOwner} initialInput={{ identity: 'A' } satisfies OwnerInput}
    ticket="Update request" results={['Saved: Reviewed', '403 Forbidden', '401 Unauthorized']} actions={[{ label: 'Send update', run: checkOwner }]}
    controls={(input: OwnerInput, set) => <Selector label="Request identity" value={input.identity}
      items={[['A', 'Member A'], ['B', 'Member B'], ['none', 'None']]} setValue={identity => set({ identity })} />}
    stations={(state, input) => panels([['Resolved identity', input.identity], ['Required owner', 'Member A'],
      ['Protected record', <><p>Title: {state.title}</p><p>{state.receipt}</p></>]])}
  />
}
export function BindingWorkbench() {
  const title = '<strong>Bring notes</strong>'
  return <>
  <section className="concept">
    <h2>Keep a task title as text on the page</h2>
    <p>Sam pasted a title that contains HTML tags. Which preview keeps every character Sam entered?</p>
    <dl className="debug-values">
      <div><dt>Insert as text</dt><dd>{title}</dd></div>
      <div><dt>Interpret as markup (illustrated)</dt><dd><strong>Bring notes</strong></dd></div>
    </dl>
    <p>Use a text node or <code>textContent</code> for a plain title. Letting a title become HTML gives it a different job. The exercise below checks a separate boundary where a database query receives a title as a value.</p>
  </section>
  <TechnicalExercise id="18.02" initial={initialBoundary} initialInput={{ sample: 'title', safe: true } satisfies BoundaryInput}
    ticket="Title value" results={['No record prepared', 'Operation blocked', 'SQL parameter $1 attached']}
    actions={[{ label: 'Inspect handling', run: inspectBinding }]}
    controls={(input: BoundaryInput, set) => <>
      <Selector label="Synthetic title" value={input.sample} items={[['title', "Read Sam's notes"], ['spaces', 'Spaces']]}
        setValue={sample => set({ ...input, sample })} />
      <Switch label="Validate and bind" value={input.safe} setValue={safe => set({ ...input, safe })} />
    </>}
    stations={(state, input) => panels([['Input', input.sample === 'title' ? "Read Sam's notes" : 'Spaces'],
      ['Handler', input.safe ? 'Validate and bind' : 'Build statement from text'],
      ['Model output', state.value ? <><pre className="response-pre">{sql}</pre><p>$1: {state.value}</p></> : state.outcome]])}
  />
  </>
}
export function ResidualWorkbench() {
  return <TechnicalExercise id="18.03" initial={initialResidual}
    initialInput={{ scenario: 'marker', recovery: 'none' } satisfies ResidualInput} ticket="Risk review"
    results={['Hold', 'Release hold', 'Ready for review']} actions={[{ label: 'Review controls', run: inspectResidual }]}
    controls={(input: ResidualInput, set) => <>
      <Selector label="Review fixture" value={input.scenario} items={[['marker', 'Tracked synthetic marker'], ['token', 'Broad deploy token'],
        ['dependency', 'Dependency unreviewed'], ['reviewed', 'Controls reviewed']]} setValue={scenario => set({ ...input, scenario })} />
      <Selector label="Recovery card" value={input.recovery} items={[['none', 'None'], ['rotate', 'Rotate and coordinate cleanup'],
        ['scope', 'Scope token to deploy'], ['review', 'Review lock and source']]} setValue={recovery => set({ ...input, recovery })} />
      <label>Synthetic residual issue<input maxLength={140} value={input.residual ?? ''} onChange={event => set({ ...input, residual: event.target.value })} /></label>
      <label>Reviewer role<input maxLength={40} value={input.reviewer ?? ''} onChange={event => set({ ...input, reviewer: event.target.value })} /></label>
    </>}
    stations={(state, input) => panels([['Risk fixture', input.scenario], ['Selected action', input.recovery], ['Release evidence', <><p>{state.outcome}</p><p>Residual issue: {state.residual || 'Unrecorded'}</p><p>Reviewer role: {state.reviewer || 'Unassigned'}</p></>]])}
  />
}

export const workbenches = {
  '15.01': AuditWorkbench,
  '15.02': AssertionWorkbench,
  '15.03': FindingWorkbench,
  '16.01': OracleWorkbench,
  '16.02': LevelWorkbench,
  '16.03': IsolationWorkbench,
  '17.01': TraceEvidenceWorkbench,
  '17.02': MeasureWorkbench,
  '17.03': CandidateWorkbench,
  '18.01': OwnerWorkbench,
  '18.02': BindingWorkbench,
  '18.03': ResidualWorkbench,
}
