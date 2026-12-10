'use client'
import { useEffect, useReducer, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { LiveLesson } from '@/course/live'
import { emptyEvidence, requirements, stageComplete } from '@/course/progress'
import { useProgress, writeEvidence } from '@/course/progress-store'
import { active, initialTrace, traceReducer, type Run } from '@/sim/trace'
import { Drawer } from './inspection'
import { useInteractive } from './use-interactive'

interface Action<T, Input> {
  label: string
  run: (domain: T, input: Input) => Run<T>
}

interface Station { name: string; body: ReactNode; className?: string }

interface ExerciseProps<T, Input> {
  id: LiveLesson
  initial: T
  initialInput: Input
  results: string[]
  recordsPrediction?: boolean
  reviewDecisionRequired?: boolean
  actions: Action<T, Input>[]
  controls: (input: Input, setInput: (input: Input) => void, state: T) => ReactNode
  stations: (state: T, input: Input, reviewedInput?: Input) => Station[]
  raw?: (state: T) => ReactNode
  ticket: string
  mechanism?: 'http-ledger' | 'inspection-gate' | 'network-boundary'
  afterRun?: (input: Input, run: Run<T>) => Input
  onFinish?: (run: Run<T>) => void
}

type Choice<T> = readonly [T, string]

const timelines = new Set<LiveLesson>([
  '01.02', '02.04', '03.03', '03.04', '03.05', '04.01', '07.01', '09.01',
  '10.01', '10.02', '10.03', '12.01', '12.02', '14.01', '14.02', '16.03',
  '19.01', '20.03', '21.01', '21.02', '22.02',
])
const pipeline = new Set<LiveLesson>(['19.02', '19.03', '20.02'])
export function Selector<T extends string>({ label, value, items, setValue }: {
  label: string; value: T; items: Choice<T>[]; setValue: (value: T) => void
}) {
  return <label>{label}<select value={value} onChange={event => {
    const choice = items.find(item => item[0] === event.target.value)
    if (choice) setValue(choice[0])
  }}>
    {items.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
  </select></label>
}

export function Switch({ label, value, setValue }: { label: string; value: boolean; setValue: (value: boolean) => void }) {
  return <button className="button switch" type="button" role="switch" aria-checked={value} aria-label={label}
    onClick={() => setValue(!value)}><span>{label}</span><span className="lever mono">{value ? 'ON' : 'OFF'}</span></button>
}

function useTraceExercise<T, Input>(props: ExerciseProps<T, Input>) {
  const { id, initial, initialInput } = props
  const interactive = useInteractive()
  const [trace, dispatch] = useReducer(traceReducer<T>, initialTrace(initial))
  const [draft, setDraft] = useState({ value: initialInput, generation: 0 })
  const [runInput, setRunInput] = useState(initialInput)
  const [prediction, setPrediction] = useState('')
  const [capturedPrediction, setCapturedPrediction] = useState('')
  const [explanation, setExplanation] = useState('')
  const [feedback, setFeedback] = useState('')
  const { progress } = useProgress()
  const evidence = progress.lessons[id] ?? emptyEvidence
  const requiredCases = requirements[id]
  const verified = stageComplete(id, evidence)
  const running = active(trace)
  const inHistory = trace.cursor < trace.frontier
  const locked = running || inHistory
  const run = trace.run
  const finished = run !== null && !locked
  const input = locked ? runInput : finished && run && props.afterRun && draft.generation !== trace.generation
    ? props.afterRun(runInput, run) : draft.value
  function setInput(value: Input) {
    setDraft({ value, generation: trace.generation })
    setPrediction('')
  }
  const editedAfterRun = finished && draft.generation === trace.generation
  const checkpoint = run?.steps[trace.cursor]
  const saved = run?.steps.slice(0, trace.cursor + 1).findLast(step => step.state !== undefined)
  const [startState, setStartState] = useState(initial)
  const lastFinished = useRef<Run<T> | null>(null)
  const shownState = inHistory ? saved?.state ?? startState : trace.domain

  useEffect(() => {
    if (!trace.playing) return
    const advance = () => {
      if (!document.hidden) dispatch({ type: 'advance', generation: trace.generation, automatic: true })
    }
    const pauseWhenHidden = () => {
      if (document.hidden) dispatch({ type: 'play', value: false })
    }
    const interval = window.setInterval(advance, 700)
    document.addEventListener('visibilitychange', pauseWhenHidden)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener('visibilitychange', pauseWhenHidden)
    }
  }, [trace.playing, trace.generation])

  const onFinish = props.onFinish
  const reviewDecisionRequired = props.reviewDecisionRequired === true
  useEffect(() => {
    if (!finished || !run || lastFinished.current === run) return
    lastFinished.current = run
    if (!reviewDecisionRequired && requiredCases.includes(run.evidence)) {
      writeEvidence(id, previous => previous.cases.includes(run.evidence)
        ? previous : { ...previous, cases: [...previous.cases, run.evidence] })
    }
    onFinish?.(run)
  }, [finished, id, onFinish, reviewDecisionRequired, requiredCases, run])

  function start(action: Action<T, Input>) {
    if (locked) return
    setCapturedPrediction(prediction)
    setPrediction('')
    setExplanation('')
    setFeedback('')
    setStartState(trace.domain)
    setRunInput(input)
    dispatch({ type: 'start', run: action.run(trace.domain, input), expectedGeneration: trace.generation })
  }
  function reset() {
    dispatch({ type: 'reset', domain: initial })
    setDraft({ value: initialInput, generation: trace.generation + 1 })
    setRunInput(initialInput)
    setPrediction('')
    setCapturedPrediction('')
    setExplanation('')
    setFeedback('')
  }
  function checkExplanation() {
    if (!finished || !run || explanation === '') return
    const matched = Number(explanation) === run.cause
    setFeedback(matched ? 'That event explains the result.' : 'Look for the decision that caused the outcome, then try again.')
    if (matched && requiredCases.includes(run.evidence)) {
      writeEvidence(id, previous => !previous.cases.includes(run.evidence) || previous.explained.includes(run.evidence)
        ? previous : { ...previous, explained: [...previous.explained, run.evidence] })
    }
  }
  return { interactive, trace, dispatch, prediction, setPrediction, capturedPrediction, explanation, setExplanation,
    feedback, evidence, requiredCases, verified, inHistory, locked, run, finished, editedAfterRun, input, setInput,
    checkpoint, shownState, runInput, start, reset, checkExplanation }
}

export function TechnicalExercise<T, Input>(props: ExerciseProps<T, Input>) {
  const { actions, id, results } = props
  const {
    interactive, trace, dispatch, prediction, setPrediction, capturedPrediction, explanation, setExplanation,
    feedback, evidence, requiredCases, verified, inHistory, locked, run, finished, editedAfterRun, input, setInput,
    checkpoint, shownState, runInput, start, reset, checkExplanation,
  } = useTraceExercise(props)
  const stations = props.stations(shownState, input, finished ? runInput : undefined)
  const presentation = props.mechanism || pipeline.has(id) ? 'mechanical' : timelines.has(id) ? 'sequence' : 'comparison'
  const hideModelVerdict = props.reviewDecisionRequired && finished
  const visibleSteps = hideModelVerdict ? run?.steps.slice(0, -1) : run?.steps
  const readings = stations.map((station, index) => ({
    ...station,
    active: checkpoint?.station === index,
    message: !hideModelVerdict && checkpoint?.station === index ? checkpoint.message : undefined,
  }))
  return <>
    <section className="machine-frame" data-presentation={presentation} aria-label="Simulation workbench">
      <h2 className="sr-only">Simulation workbench</h2>
      <div className="machine-kicker mono">SIMULATION · no external execution</div>
      <fieldset className="controls machine-inputs" disabled={locked || !interactive}>
        <legend className="sr-only">Simulation inputs</legend>{props.controls(input, setInput, shownState)}
      </fieldset>
      {editedAfterRun && <p className="lesson-observe">Inputs edited. The result and checkpoints below are from the previous run. Run again to test these settings.</p>}
      <div className="controls prediction">
        <div className="controls" role="group" aria-label="Run simulation">
        {actions.map((action, index) => <button key={action.label} className={'button ' + (index === 0 ? 'primary' : '')}
          disabled={locked || !interactive} onClick={() => start(action)}>{action.label}</button>)}
        </div>
        {props.recordsPrediction !== false && !props.reviewDecisionRequired && <details className="optional-exercise-control">
          <summary>Record a prediction</summary>
          <p className="caption">Predict the outcome before running, then compare it with what happened. Completion records the cases you ran and the results you explained.</p>
          <label>What do you expect to happen?
            <select value={prediction} disabled={locked || !interactive} onChange={event => setPrediction(event.target.value)}>
              <option value="">Choose a prediction</option>{results.map(result => <option key={result}>{result}</option>)}
            </select>
          </label>
        </details>}
      </div>
      {presentation === 'mechanical'
        ? <MechanicalRun stations={readings} mechanism={props.mechanism}
            ticket={run ? (checkpoint?.path === 'return' ? 'HTTP receipt' : props.ticket) : undefined}
            path={checkpoint?.path} position={checkpoint?.station ?? 0} />
        : presentation === 'sequence'
          ? <TraceSequence readings={readings} />
          : <EvidenceComparison readings={readings} />}
      <div className="status-strip">
        <p className="mono" role="status">{hideModelVerdict ? 'Choose a review decision' : <>
          {checkpoint?.message ?? 'Ready'}{finished && run && run.result !== checkpoint?.message ? ' · ' + run.result : ''}
        </>}</p>
        <div className="controls">
          <button className="button" disabled={!locked} onClick={() => dispatch({ type: 'advance', generation: trace.generation })}>{checkpoint?.pause && !inHistory ? 'Continue' : 'Next step'}</button>
          <button className="button" disabled={!interactive} onClick={reset}>Reset workbench</button>
          <details className="optional-exercise-control">
            <summary>Trace controls</summary>
            <div className="controls">
              <button className="button" disabled={trace.cursor <= 0} onClick={() => dispatch({ type: 'back' })}>Previous step</button>
              <button className="button" disabled={!locked} onClick={() => dispatch({ type: 'play', value: !trace.playing })}>
                {trace.playing ? 'Pause' : 'Play trace'}
              </button>
            </div>
          </details>
        </div>
        {finished && run && capturedPrediction && <p className="prediction-record mono">
          Prediction: {capturedPrediction} · Observed: {run.result} · {capturedPrediction === run.result ? 'Match' : 'Mismatch'}
        </p>}
      </div>
    </section>
    {props.raw && <Drawer title="Raw HTTP and SQL">{props.raw(shownState)}</Drawer>}
    <Drawer title="Evidence log">
      {visibleSteps ? <ol aria-label="Checkpoint log" className="trace-list mono">
        {visibleSteps.slice(0, trace.cursor + 1).map((step, index) => <li key={index}>{step.message}</li>)}
      </ol> : <p>No checkpoints yet.</p>}
      {finished && run && <>
        {!hideModelVerdict && <p>{capturedPrediction ? 'Prediction: ' + capturedPrediction + ' · Observed: ' + run.result : 'Observed: ' + run.result}</p>}
        <label>Which event explains the outcome?
          <select value={explanation} onChange={event => setExplanation(event.target.value)}>
            <option value="">Choose a checkpoint</option>
            {visibleSteps?.map((step, index) => <option key={index} value={index}>{index + 1}. {step.message}</option>)}
          </select>
        </label>
        <button className="button" disabled={!explanation} onClick={checkExplanation}>Check explanation</button>
        <p role="status">{feedback}</p>
      </>}
    </Drawer>
    <Drawer title="Completion evidence">
      <p role="status">{verified ? 'Simulation evidence verified' : 'Simulation evidence incomplete'}</p>
      <p>{evidence.cases.filter(item => requiredCases.includes(item)).length}/{requiredCases.length} required cases · {evidence.explained.length} explanations</p>
      <p>Run each listed case and explain the outcome of at least two.</p>
      <ul>{requiredCases.map(item => <li key={item}>
        {item.replaceAll('-', ' ')} · {evidence.explained.includes(item) ? 'Explained' : evidence.cases.includes(item) ? 'Run completed' : 'Still to run'}
      </li>)}</ul>
      <label className="check-line">
        <input type="checkbox" checked={evidence.attested} disabled={!interactive} onChange={event => {
          const attested = event.target.checked
          writeEvidence(id, previous => ({ ...previous, attested }))
        }} /> External practice · self-attested
      </label>
    </Drawer>
  </>
}

type Reading = Station & { active: boolean; message?: string }

function ReadingSection({ reading, heading }: { reading: Reading; heading: string }) {
  return <section className={'station ' + (reading.className ?? '')} data-active={reading.active || undefined}
    aria-current={reading.active ? 'step' : undefined}>
    <h3 className={heading}>{reading.name}</h3>
    <div className="station-body">{reading.body}
      {reading.message && <p className="station-event mono">{reading.message}</p>}
    </div>
  </section>
}

function TraceSequence({ readings }: { readings: Reading[] }) {
  return <ol className="mechanism trace-readings">
    {readings.map(reading => <li key={reading.name}>
      <ReadingSection reading={reading} heading="station-heading mono" />
    </li>)}
  </ol>
}

function EvidenceComparison({ readings }: { readings: Reading[] }) {
  return <div className="mechanism">
    <div className="stations" style={{ '--station-count': readings.length } as CSSProperties}>
      {readings.map(reading => <ReadingSection key={reading.name} reading={reading} heading="station-heading mono" />)}
    </div>
  </div>
}

function MechanicalRun({ stations, mechanism, ticket, path, position }: {
  stations: Reading[]; mechanism?: string; ticket?: string; path?: string; position: number
}) {
  return <div className="mechanism" data-mechanism={mechanism} style={{ '--station-count': stations.length } as CSSProperties}>
    <div className="track" aria-hidden="true">
      <svg viewBox="0 0 100 42" preserveAspectRatio="none">
        <path d="M2 16H98M95 12L98 16 95 20" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <path d="M98 33H2M5 29L2 33 5 37" fill="none" stroke="currentColor" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
      </svg>
      {mechanism === 'inspection-gate' && <span className="permission-blade" data-lowered={path === 'reject'} />}
      {ticket && <span className={'paper-ticket mono ' + (path ?? '')} style={{ '--position': position } as CSSProperties}>{ticket}</span>}
    </div>
    <div className="stations">
      {stations.map(reading => <ReadingSection key={reading.name} reading={reading} heading="station-heading mono" />)}
    </div>
  </div>
}
