'use client'
import { useRef, type ReactNode } from 'react'
import {
  applyInvariant, assessEvidence, attachments, briefFields, briefText, candidates, claims, classify, costs,
  evaluateCost, initialInvariants, inspectArchitecture, inspectDecision, inspectProblem, inspectScope,
  problems, requirementCards, reviewAcceptance, reviewBoundary, scopeCost, scopeCosts, scopeItems, unreviewed,
  type AcceptanceInput, type ArchitectureInput, type BoundaryInput, type ClassificationInput, type DecisionInput,
  type EvidenceInput, type FeasibilityInput, type InvariantInput, type ProblemInput, type ScopeInput,
} from '@/sim/planning'
import {
  checkLayout, initialJourney, initialLayout, initialSave, saveTask, walkJourney,
  type JourneyInput, type JourneyState, type LayoutInput, type SaveInput, type SaveState,
} from '@/sim/ux'
import { TechnicalExercise, Selector, Switch } from './technical-exercise'

function desk(input: ReactNode, rule: ReactNode, outcome: ReactNode, labels: [string, string, string]) {
  return [
    { name: labels[0], body: <div className="paper-card">{input}</div> },
    { name: labels[1], body: <div className="gate">{rule}</div> },
    { name: labels[2], body: <div className="receipt">{outcome}</div> },
  ]
}

export function ProblemsWorkbench() {
  return <TechnicalExercise id="05.01" initial={unreviewed} initialInput={{ statement: 'solution' } satisfies ProblemInput} ticket="Problem card"
    results={['Can investigate', 'Missing audience and observed obstacle', 'Missing specific situation']}
    actions={[{ label: 'Inspect statement', run: inspectProblem }]}
    controls={(input: ProblemInput, set) => <Selector label="Statement" value={input.statement}
      items={[['solution', problems.solution], ['observed', 'Miss deadlines after dates change'], ['broad', problems.broad]]}
      setValue={statement => set({ statement })} />}
    stations={(state, input) => desk(problems[input.statement], 'Audience · situation · obstacle', state.verdict,
      ['Problem statement', 'Evidence standard', 'Review receipt'])}
  />
}
export function EvidenceWorkbench() {
  return <TechnicalExercise id="05.02" initial={unreviewed} initialInput={{ claim: 'paper', source: 'notes' } satisfies EvidenceInput} ticket="Evidence card"
    results={['Supported for three synthetic participants', 'Supported in fixture', 'Unsupported population claim', 'Unsupported', 'Source out of scope']}
    actions={[{ label: 'Assess claim', run: assessEvidence }]}
    controls={(input: EvidenceInput, set) => <>
      <Selector label="Claim" value={input.claim} items={[['paper', claims.paper], ['sync', claims.sync], ['calendar', claims.calendar]]}
        setValue={claim => set({ ...input, claim })} />
      <Selector label="Source card" value={input.source} items={[['notes', 'Sample notes'], ['manual', 'Product manual'], ['opinion', 'Generated opinion']]}
        setValue={source => set({ ...input, source })} />
    </>}
    stations={(state, input, reviewed) => desk(claims[input.claim], attachments[input.source], <>
      {(!reviewed || input.claim !== reviewed.claim || input.source !== reviewed.source) &&
        <p>Current selection has not been checked.</p>}
      {reviewed && <div aria-label="Reviewed claim and source">
        <p><strong>{claims[reviewed.claim]}</strong></p>
        <p>{attachments[reviewed.source]}</p>
        <p>{state.verdict}</p>
      </div>}
    </>, ['Selected claim', 'Selected source', 'Review result'])}
  />
}
export function FeasibilityWorkbench() {
  return <TechnicalExercise id="05.03" initial={unreviewed} initialInput={{ feature: 'offline', budget: '10', permission: false } satisfies FeasibilityInput}
    ticket="Feature bid" results={['Feasible in fixture', 'Over budget', 'Permission unknown', 'Enter a whole budget from 0 to 15']}
    actions={[{ label: 'Evaluate', run: evaluateCost }]}
    controls={(input: FeasibilityInput, set) => <>
      <Selector label="Feature" value={input.feature} items={[['offline', 'Offline list'], ['sync', 'Sync'], ['calendar', 'Reuse calendar']]}
        setValue={feature => set({ ...input, feature })} />
      <label>Budget<input inputMode="numeric" value={input.budget} onChange={event => set({ ...input, budget: event.target.value })} /></label>
      <Switch label="Permission reviewed" value={input.permission} setValue={permission => set({ ...input, permission })} />
    </>}
    stations={(state, input) => desk('Feature cost: ' + costs[input.feature] + ' units', 'Budget: ' + input.budget + ' units', state.verdict,
      ['Feature cost', 'Feasibility balance', 'Decision'])}
  />
}
export function DecisionWorkbench() {
  return <TechnicalExercise id="05.04" initial={unreviewed}
    initialInput={{ choice: 'simplify', cards: { Problem: true, Evidence: true, Metric: false, Unknown: false } } satisfies DecisionInput}
    ticket="Decision brief" results={['Incomplete brief', 'Ready to discuss: build', 'Ready to discuss: reuse', 'Ready to discuss: simplify', 'Ready to discuss: abandon']}
    actions={[{ label: 'Inspect decision', run: inspectDecision }]}
    controls={(input: DecisionInput, set) => <>
      <Selector label="Decision" value={input.choice} items={[['build', 'Build'], ['reuse', 'Reuse'], ['simplify', 'Simplify'], ['abandon', 'Abandon']]}
        setValue={choice => set({ ...input, choice })} />
      {briefFields.map(field => <Switch key={field} label={field} value={input.cards[field]}
        setValue={attached => set({ ...input, cards: { ...input.cards, [field]: attached } })} />)}
    </>}
    stations={(state, input) => desk(input.choice, <ul>{briefFields.map(field =>
      <li key={field}>{field}: {input.cards[field] ? briefText[field] : 'Missing'}</li>)}</ul>, state.verdict,
      ['Proposed decision', 'Evidence checklist', 'Discussion docket'])}
  />
}
export function ClassificationWorkbench() {
  return <TechnicalExercise id="06.01" initial={unreviewed}
    initialInput={{ card: 'function', prediction: 'function' } satisfies ClassificationInput}
    ticket="Requirement card" results={['Function', 'Quality', 'Needs revision']} recordsPrediction={false} actions={[{ label: 'Compare', run: classify }]}
    controls={(input: ClassificationInput, set) => <>
      <Selector label="Requirement card" value={input.card}
        items={[['function', requirementCards.function], ['quality', requirementCards.quality], ['revise', requirementCards.revise]]}
        setValue={card => set({ ...input, card })} />
      <Selector label="Classify as" value={input.prediction} items={[['function', 'Function'], ['quality', 'Quality'], ['revise', 'Needs revision']]}
        setValue={prediction => set({ ...input, prediction })} />
    </>}
    stations={(state, input) => desk(requirementCards[input.card], 'Can someone observe the result?', state.verdict,
      ['Requirement', 'Measurement check', 'Classification'])}
  />
}
export function ScopeWorkbench() {
  return <TechnicalExercise id="06.02" initial={unreviewed}
    initialInput={{ Create: true, 'Mark done': true, Persist: true, Sync: false } satisfies ScopeInput}
    ticket="Scope slip" results={['Sequence Create, Mark done, Persist', 'Sequence Create, Mark done', 'Over budget',
      'Missing prerequisite: Create', 'Missing prerequisite: Persist', 'Missing required flow: Create', 'Missing required flow: Mark done']}
    actions={[{ label: 'Inspect scope', run: inspectScope }]}
    controls={(input: ScopeInput, set) => scopeItems.map(item => <Switch key={item} label={item + ' · ' + scopeCosts[item] + ' points'}
      value={input[item]} setValue={include => set({ ...input, [item]: include })} />)}
    stations={(state, input) => [
      { name: 'Feature dependencies', body: <>
        <ol className="scope-order">
          {([['Create', 'Start a task'], ['Persist', 'Keep it after reload'], ['Sync', 'Use it on another device']] as const).map(([feature, purpose]) => {
            const selected = input[feature]
            return <li key={feature}><strong>{feature}</strong><span>{purpose} · {selected ? 'Included' : 'Omitted'}</span></li>
          })}
        </ol>
        <p>Create and Mark done are the required one-device path. Each later step in the list needs the step above it.</p>
      </> },
      { name: 'Scope budget', body: <>
        <meter min={0} max={13} high={7} optimum={0} value={scopeCost(input)} aria-label="Selected feature cost" />
        <p>{scopeCost(input)} / 7 points</p>
      </> },
      { name: 'Delivery sequence', body: <p>{state.verdict}</p> },
    ]}
  />
}
export function AcceptanceWorkbench() {
  const existing = ['Check class schedule', 'Bring notebook']
  const titles = { blank: '   ', '80': 'A'.repeat(80), '81': 'A'.repeat(81) }
  const titlesInList = (title?: string) => <ul>
    {existing.map(task => <li key={task}>{task}</li>)}
    {title !== undefined && <li style={{ overflowWrap: 'anywhere' }}>{title.trim() || '(blank title)'}</li>}
  </ul>
  return <TechnicalExercise id="06.03" initial={unreviewed} initialInput={{ title: 'blank', proposesAdd: true } satisfies AcceptanceInput}
    ticket="Acceptance case" results={['Matches', 'Revise expectation']} actions={[{ label: 'Review case', run: reviewAcceptance }]}
    controls={(input: AcceptanceInput, set) => <>
      <Selector label="Title fixture" value={input.title} items={[['blank', 'Three spaces'], ['80', '80 letters A'], ['81', '81 letters A']]}
        setValue={title => set({ ...input, title })} />
      <Switch label="Expect one row added" value={input.proposesAdd} setValue={proposesAdd => set({ ...input, proposesAdd })} />
    </>}
    stations={(state, input, reviewed) => desk(
      <>{titlesInList()}<p>Try: {input.title === 'blank' ? 'three spaces' : `${input.title} letters A`}</p></>,
      titlesInList(input.proposesAdd ? titles[input.title] : undefined),
      <>{reviewed && <p>Last reviewed title: {reviewed.title === 'blank' ? 'three spaces' : `${reviewed.title} letters A`}</p>}
        {reviewed && titlesInList((state.verdict === 'Matches') === reviewed.proposesAdd ? titles[reviewed.title] : undefined)}
        <p>{state.verdict}</p></>,
      ['Starting list', 'Your expected list', 'List after the modeled action'],
    )}
  />
}
export function JourneyWorkbench() {
  const arrivals = {
    empty: { complete: false, returning: false },
    repaired: { complete: true, returning: false },
    returning: { complete: false, returning: true },
  } satisfies Record<string, JourneyInput>
  type Arrival = keyof typeof arrivals
  return <TechnicalExercise<JourneyState, Arrival> id="07.01" initial={initialJourney} initialInput="repaired"
    ticket="Task journey" results={['Task appears', 'Journey blocked']}
    actions={[{ label: 'Walk through', run: (state, input) => walkJourney(state, arrivals[input]) }]}
    controls={(input, set) => <Selector label="Planner starting point" value={input} setValue={set} items={[
      ['empty', 'Screen A, empty'], ['repaired', 'Screen with Add, empty'], ['returning', 'Screen A, existing task'],
    ]} />}
    stations={(state, input) => desk(arrivals[input].returning ? 'Returning user' : 'New user',
      arrivals[input].complete || arrivals[input].returning ? 'Add task control' : 'Blank empty state',
      <><p>{state.tasks} {state.tasks === 1 ? 'task' : 'tasks'}</p><p>{state.outcome}</p></>, ['Arrival', 'Wireframe', 'Completed task'])}
  />
}
export function LayoutWorkbench() {
  return <TechnicalExercise id="07.02" initial={initialLayout} initialInput={{ repaired: false, width: '320' } satisfies LayoutInput}
    ticket="Focus probe" results={['Layout fits', 'Cannot complete']} actions={[{ label: 'Inspect keyboard path', run: checkLayout }]}
    controls={(input: LayoutInput, set) => <>
      <Switch label="Repaired fixture" value={input.repaired} setValue={repaired => set({ ...input, repaired })} />
      <Selector label="Model viewport" value={input.width} items={[['320', '320 CSS px'], ['768', '768 CSS px']]} setValue={width => set({ ...input, width })} />
    </>}
    stations={(state, input) => desk(
      <>
        <svg viewBox="0 0 820 96" aria-hidden="true" className="model-width-gauge">
          <rect x="20" y="12" width={Number(input.width)} height="72" fill="var(--white)" stroke="var(--ink)" vectorEffect="non-scaling-stroke" />
          <rect x="20" y="32" width={input.repaired ? Number(input.width) - 24 : 640} height="31"
            fill="var(--stone)" stroke="var(--ink)" vectorEffect="non-scaling-stroke" />
          {!input.repaired && input.width === '320' &&
            <rect x="340" y="32" width="320" height="31" fill="var(--accent-tint)" stroke="var(--accent)" vectorEffect="non-scaling-stroke" />}
        </svg>
        <p>Viewport: {input.width} CSS px</p><p>{input.repaired ? 'Panel wraps inside viewport' : 'Fixed panel: 640 CSS px'}</p>
      </>,
      <>
        <div className="model-focus-rail" aria-hidden="true" data-showing-order={state.focus === 'Task title → Add task'}>
          <span data-focused={state.focus === 'Task title' || state.focus.startsWith('Field')}>{input.repaired ? 'Task title' : 'Placeholder'}</span>
          {state.focus === 'Task title → Add task' && <b>→</b>}
          <span data-focused={state.focus === 'Add task'}>{input.repaired ? 'Add task' : 'Click-only Add'}</span>
        </div>
        <p>Focus: {state.focus}</p><p>{input.repaired ? 'Task title → Add task' : 'Placeholder alone · click-only Add'}</p>
      </>,
      state.receipt, ['Width gauge', 'Focus rail', 'Keyboard outcome'])}
  />
}
export function SaveWorkbench() {
  const titleRef = useRef<HTMLInputElement>(null)
  return <TechnicalExercise<SaveState, SaveInput> id="07.03" initial={initialSave} initialInput={{ title: 'Read notes', saveWorks: true } satisfies SaveInput}
    ticket="Save request" results={['Task added', 'Draft retained', 'Nothing saved']} actions={[{ label: 'Add task', run: saveTask }]}
    afterRun={(input, run) => run.result === 'Task added' ? { ...input, title: '' } : input}
    onFinish={run => { if (run.evidence === 'invalid') titleRef.current?.focus() }}
    controls={(input: SaveInput, set, state) => {
      const invalid = state.status.startsWith('Enter a ') && (!input.title.trim() || Array.from(input.title.trim()).length > 80)
      return <>
      <div>
        <label>Task title<input ref={titleRef} value={input.title} aria-invalid={invalid || undefined}
          aria-describedby={invalid ? 'save-title-error' : undefined} onChange={event => set({ ...input, title: event.target.value })} /></label>
        {invalid && <span id="save-title-error">{state.status}</span>}
      </div>
      <Switch label="Save works" value={input.saveWorks} setValue={saveWorks => set({ ...input, saveWorks })} />
    </> }}
    stations={(state, input) => desk(input.title || 'Empty draft', state.status,
      <ul>{state.tasks.map((task, index) => <li key={index}>{task}</li>)}</ul>, ['Draft', 'Storage status', 'Task list'])}
  />
}
export function BoundaryDesignWorkbench() {
  return <TechnicalExercise id="08.01" initial={unreviewed} initialInput={{ need: 'same', stack: 'browser' } satisfies BoundaryInput}
    ticket="System boundary" results={['Same-device need met', 'Requirement gap', 'Additional operations', 'Requires identity and operating plan']}
    actions={[{ label: 'Review system', run: reviewBoundary }]}
    controls={(input: BoundaryInput, set) => <>
      <Selector label="Requirement" value={input.need} items={[['same', 'Same device'], ['cross', 'Cross device']]} setValue={need => set({ ...input, need })} />
      <Selector label="Stack" value={input.stack} items={[['browser', 'Browser only'], ['api', 'API + shared store']]} setValue={stack => set({ ...input, stack })} />
    </>}
    stations={(state, input) => desk(input.need === 'same' ? 'Same device' : 'Cross device',
      <code>{input.stack === 'browser' ? 'Browser → local storage' : 'Browser → API → shared store'}</code>,
      state.verdict, ['Requirement', 'System diagram', 'Boundary review'])}
  />
}
export function InvariantWorkbench() {
  return <TechnicalExercise id="08.02" initial={initialInvariants} initialInput={{ record: 'good' } satisfies InvariantInput}
    ticket="Task record" results={['Row accepted: 3', 'ID already exists', 'Expected boolean', 'Invalid title']}
    actions={[{ label: 'Apply candidate', run: applyInvariant }]}
    controls={(input: InvariantInput, set) => <Selector label="Candidate" value={input.record}
      items={[['good', 'Valid record'], ['duplicate', 'Duplicate ID 2'], ['string', 'String flag'], ['blank', 'Blank title']]}
      setValue={record => set({ record })} />}
    stations={(state, input) => desk(<code>{JSON.stringify(candidates[input.record])}</code>, state.verdict,
      <ul>{state.rows.map(row => <li key={row.id}>#{row.id} {row.title} · {row.completed ? 'Done' : 'Pending'}</li>)}</ul>,
      ['Candidate', 'Invariant check', 'Accepted records'])}
  />
}
export function ArchitectureWorkbench() {
  return <TechnicalExercise id="08.03" initial={unreviewed}
    initialInput={{ stack: 'managed', need: 'cross', boundary: 'api', exit: false, terms: false } satisfies ArchitectureInput}
    ticket="Architecture record" results={['Ready for decision review', 'Review blocked', 'Portability unknown', 'Terms unknown']}
    actions={[{ label: 'Inspect decision', run: inspectArchitecture }]}
    controls={(input: ArchitectureInput, set) => <>
      <Selector label="Stack" value={input.stack} items={[['managed', 'Managed API'], ['static', 'Static + browser store']]}
        setValue={stack => set({ ...input, stack })} />
      <Selector label="Requirement" value={input.need} items={[['cross', 'Cross device'], ['same', 'Single device']]}
        setValue={need => set({ ...input, need })} />
      <Selector label="Trust boundary" value={input.boundary} items={[['api', 'Browser/API'], ['store', 'Browser/store']]}
        setValue={boundary => set({ ...input, boundary })} />
      <Switch label="JSON export" value={input.exit} setValue={exit => set({ ...input, exit })} />
      <Switch label="Terms reviewed" value={input.terms} setValue={terms => set({ ...input, terms })} />
    </>}
    stations={(state, input) => desk(input.stack === 'managed' ? 'Managed API' : 'Static + browser store',
      <ul><li>Boundary: Browser/{input.boundary}</li><li>Exit: {input.exit ? 'JSON export' : 'None'}</li><li>Terms: {input.terms ? 'Reviewed' : 'Unknown'}</li></ul>,
      state.verdict, ['Architecture choice', 'Risk and portability', 'Decision review'])}
  />
}

export const workbenches = {
  '05.01': ProblemsWorkbench,
  '05.02': EvidenceWorkbench,
  '05.03': FeasibilityWorkbench,
  '05.04': DecisionWorkbench,
  '06.01': ClassificationWorkbench,
  '06.02': ScopeWorkbench,
  '06.03': AcceptanceWorkbench,
  '07.01': JourneyWorkbench,
  '07.02': LayoutWorkbench,
  '07.03': SaveWorkbench,
  '08.01': BoundaryDesignWorkbench,
  '08.02': InvariantWorkbench,
  '08.03': ArchitectureWorkbench,
}
