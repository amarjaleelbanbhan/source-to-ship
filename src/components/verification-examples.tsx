'use client'

import { useState } from 'react'
import { compareRefactor, refactorObservations, type RefactorInput } from '@/sim/debugging'
import { initialReport } from '@/sim/preparation'
import { measure, timings, type MeasureInput } from '@/sim/quality'
import { useInteractive } from './use-interactive'

const inlineCode = [
  'function maySave(title) {',
  '  return title.trim().length > 0;',
  '}',
]
const helperCode = [
  'function hasTitle(title) {',
  '  return title.trim().length > 0;',
  '}',
  'function maySave(title) {',
  '  return hasTitle(title);',
  '}',
]

function CodeRevision({ title, lines, changed }: { title: string; lines: string[]; changed: number[] }) {
  return <figure className="code-revision">
    <figcaption>{title}</figcaption>
    <pre><code>{lines.map((line, index) =>
      <span key={index}>{changed.includes(index) ? <mark>{line}</mark> : line}{'\n'}</span>
    )}</code></pre>
  </figure>
}

export function RefactorExample() {
  const interactive = useInteractive()
  const [patch, setPatch] = useState<RefactorInput['patch']>('helper')
  const [checked, setChecked] = useState(false)
  const observed = checked ? refactorObservations(patch) : null
  const mapped = patch === 'mapped'
  const before = mapped ? ['const task = originalOrder[index];', ...inlineCode] : ['const task = rows.find(t => t.id === clickedId);', ...inlineCode]
  const after = mapped ? ['const task = rows.find(t => t.id === clickedId);', ...inlineCode]
    : [before[0], ...helperCode.map((line, index) => patch === 'blank' && index === 1 ? '  return title.length > 0;' : line)]
  return <section className="concept review-example" aria-labelledby="refactor-example-title">
    <h2 id="refactor-example-title">Did the code move, or did the behavior change?</h2>
    <p>The student clicks task 8 after the list is reversed. A separate check tries saving a title made of three spaces. Keep those inputs fixed while you choose a change to the code.</p>
    <label>Change to compare
      <select disabled={!interactive} value={patch} onChange={event => {
        const chosen = event.target.value
        if (chosen === 'mapped' || chosen === 'helper' || chosen === 'blank') setPatch(chosen)
        setChecked(false)
      }}><option value="mapped">Find the clicked task by ID</option><option value="helper">Extract a title helper</option><option value="blank">Extract a helper without trimming</option></select>
    </label>
    <div className="refactor-diff">
      <CodeRevision title="Before" lines={before} changed={mapped ? [0] : [2]} />
      <CodeRevision title="After" lines={after} changed={mapped ? [0] : [1, 2, 5]} />
    </div>
    <p>{mapped ? 'The old position points to a different task. The new lookup uses the ID from the click.'
      : patch === 'blank' ? 'The helper dropped trim(). A string of spaces still has length.'
      : 'The same trimming rule moved into hasTitle(). The original function calls it.'}</p>
    <button className="button" disabled={!interactive} onClick={() => setChecked(true)}>Compare both checks</button>
    <table className="lesson-comparison refactor-results">
      <caption>Same inputs before and after</caption>
      <thead><tr><th scope="col">Check</th><th scope="col">Expected</th><th scope="col">Before</th><th scope="col">After</th></tr></thead>
      <tbody>
        <tr><th scope="row">Click task 8</th><td>Task 8</td>
          <td>{observed ? `Task ${observed.before.updated}` : '—'}</td><td>{observed ? `Task ${observed.after.updated}` : '—'}</td></tr>
        <tr><th scope="row">Save three spaces</th><td>Reject</td>
          <td>{observed ? observed.before.acceptsBlank ? 'Accept' : 'Reject' : '—'}</td>
          <td>{observed ? observed.after.acceptsBlank ? 'Accept' : 'Reject' : '—'}</td></tr>
      </tbody>
    </table>
    <p role="status">{!observed ? '' : `${compareRefactor(initialReport, { patch }).result}. ${mapped ? 'The selected task changed from 3 to 8.'
      : observed.after.acceptsBlank ? 'The blank-title check fails after the change.' : 'Both observed results still match.'}`}</p>
  </section>
}

const datasetNames = { fast: 'Fast', slow: 'Slow' } as const

export function PerformanceLab() {
  const interactive = useInteractive()
  const [input, setInput] = useState<MeasureInput>({ dataset: 'fast', budget: '120', context: true })
  const values = timings[input.dataset]
  const median = values.toSorted((a, b) => a - b)[1]
  const maximum = Math.max(...values)
  const budget = Number(input.budget)
  const verdict = measure(initialReport, input).result
  return <section className="concept review-example" aria-labelledby="performance-lab-title">
    <h2 id="performance-lab-title">The same median can hide a slow run</h2>
    <p>Compare two sets of task saves. Both have the same middle reading, the median. This lab budget asks whether the slowest observed save, the maximum, stayed within the limit.</p>
    <fieldset className="controls" disabled={!interactive}>
      <legend>Compare the lab readings</legend>
      <label>Lab sample set<select value={input.dataset} onChange={event => {
        const dataset = event.target.value
        if (dataset === 'fast' || dataset === 'slow') setInput({ ...input, dataset })
      }}>
        <option value="fast">{datasetNames.fast}</option><option value="slow">{datasetNames.slow}</option>
      </select></label>
      <label>Lab limit<select value={input.budget} onChange={event => {
        const value = event.target.value
        if (value === '120' || value === '150') setInput({ ...input, budget: value })
      }}>
        <option value="120">120 ms</option><option value="150">150 ms</option>
      </select></label>
      <label className="check-line"><input type="checkbox" checked={input.context}
        onChange={event => setInput({ ...input, context: event.target.checked })} /> Show recorded conditions</label>
    </fieldset>
    <section className="lab-conditions" aria-labelledby="lab-conditions-title">
      <h3 id="lab-conditions-title">Measurement conditions</h3>
      {input.context ? <dl>
        <div><dt>Browser and device</dt><dd>Same desktop Chrome setup, modeled without throttling</dd></div>
        <div><dt>Workload</dt><dd>Add one task to a fresh list of 20 tasks</dd></div>
        <div><dt>Procedure</dt><dd>Time from pressing Add to the new row appearing, three times</dd></div>
      </dl> : <p>Browser, workload and procedure are missing. The readings cannot establish a budget verdict for this lab scenario.</p>}
    </section>
    <figure className="performance-plot" aria-labelledby="sample-plot-title">
      <figcaption id="sample-plot-title">{datasetNames[input.dataset]} readings · scale 0 to 300 ms</figcaption>
      <p className="mono">Median {median} ms · Maximum {maximum} ms · Budget {budget} ms</p>
      <ol>{values.map((value, index) => <li key={index}>
        <span>Run {index + 1}: {value} ms{value === median ? ' · Median' : value === maximum ? ' · Maximum' : ''}</span>
        <div className="plot-track" aria-hidden="true">
          <span className="plot-bar" data-maximum={value === maximum} data-over={value > budget} style={{ width: `${value / 3}%` }} />
          <span className="plot-budget" style={{ left: `${budget / 3}%` }} />
        </div>
      </li>)}</ol>
      <p className="caption">The vertical mark shows the budget. Every bar uses the same scale.</p>
    </figure>
    <p role="status"><strong>{verdict}.</strong> {input.context
      ? `The maximum of ${maximum} ms is ${maximum > budget ? 'above' : 'within'} the ${budget} ms limit.`
      : 'The source conditions are required to compare the measurements with the limit.'}</p>
    <p className="caption">These are synthetic lab readings. They do not measure real visits.</p>
  </section>
}
