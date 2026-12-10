'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useInteractive } from './use-interactive'

export function NotebookProgram() {
  const interactive = useInteractive()
  const [quantity, setQuantity] = useState(2)
  const [price, setPrice] = useState(100)
  const [line, setLine] = useState(-1)
  const [printed, setPrinted] = useState<number | null>(null)
  const total = quantity * price
  const lines = [
    [`const price = ${price};`, `Call the price of one notebook price. Its value is ${price}.`],
    [`const quantity = ${quantity};`, `Call the number of notebooks quantity. Its value is ${quantity}.`],
    ['const total = price * quantity;', `Multiply the two values. The new name total holds ${total}.`],
    ['console.log(total);', `This instruction would print ${total} in a JavaScript console, where developers can inspect output.`],
  ]

  return <section className="concept notebook-concept" aria-labelledby="notebooks-heading">
    <h2 id="notebooks-heading">What should the shopkeeper charge?</h2>
    <p>One notebook costs PKR 100. Two cost PKR 200. Add a notebook and watch the total. Then change the price and see how much the same stack costs.</p>
    <div className="notebook-sale">
      <div>
        <label>Notebooks <input type="range" min={0} max={6} value={quantity} aria-valuetext={quantity + (quantity === 1 ? ' notebook' : ' notebooks')} disabled={!interactive} onChange={event => { setQuantity(event.target.valueAsNumber); setLine(-1); setPrinted(null) }} /></label>
        <label>Price per notebook (PKR) <input type="range" min={50} max={200} step={50} value={price} aria-valuetext={price + ' Pakistani rupees'} disabled={!interactive} onChange={event => { setPrice(event.target.valueAsNumber); setLine(-1); setPrinted(null) }} /></label>
      </div>
      <div>
        <div className="notebook-stack" aria-hidden="true">{Array.from({ length: quantity }, (_, index) =>
          <svg viewBox="0 0 44 54" width="36" height="44" key={index}><path d="M4 3h35v48H4z" fill="var(--accent-tint)" stroke="currentColor" strokeWidth="2"/><path d="M11 3v48M18 16h14M18 22h10" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
        )}</div>
        <p className="mono" id="notebook-preview-label">Live total preview</p>
        <output className="notebook-total" aria-labelledby="notebook-preview-label">{quantity} × PKR {price} = <strong>PKR {total}</strong></output>
      </div>
    </div>
    <p>A program is a set of instructions a computer follows. This one uses a rule you already know: <code>total = price * quantity</code>. JavaScript writes multiplication with <code>*</code>.</p>
    <h3>Read the instruction and see its effect</h3>
    <p>A variable gives a value a name. The preview changes as you move a slider. Step through the example to see how JavaScript would calculate and print the same number. This page models the displayed code without running it.</p>
    <ol className="instruction-list">
      {lines.map(([code, effect], index) => <li key={code} aria-current={line === index ? 'step' : undefined}>
        <code>{code}</code>{line === index && <span>{effect}</span>}
      </li>)}
    </ol>
    <div className="controls">
      <button className="button" disabled={!interactive} onClick={() => {
        const next = line === 3 ? 0 : line + 1
        setLine(next)
        setPrinted(next === 3 ? price * quantity : null)
      }}>{line === 3 ? 'Start from line one' : 'Next instruction'}</button>
      <button className="button primary" disabled={!interactive} onClick={() => { setPrinted(price * quantity); setLine(3) }}>Run example</button>
    </div>
    <div className="notebook-console">
      <h4 className="mono" id="notebook-console-label">Simulated console</h4>
      <output aria-labelledby="notebook-console-label" aria-live="off">{printed === null ? 'No result yet. Run the example or step to the last line.' : printed}</output>
    </div>
    <span className="sr-only" role="status">{line >= 0 ? lines[line][1] : ''}</span>
    <p>In the Student Task Planner, a click can change a stored value too. When a student records finished tasks, the planner adds that number to the total already recorded and displays the result. Try it below.</p>
  </section>
}

const replies = {
  vague: { request: 'Improve my task list.', reply: 'Add reminders and make completed tasks disappear.', evidence: 'The request leaves the desired behavior open. Hiding completed tasks is a suggestion without a stated requirement.' },
  specific: { request: 'Keep completed tasks visible. Show their count separately. Use the existing task list.', reply: 'The planner now shows both tasks and reports one completed task.', evidence: 'Try one open task and one completed task. The list must still show both tasks and the completed count must be 1.' },
}

const plannerTasks = [{ title: 'Read notes', done: false }, { title: 'Submit exercise', done: true }]
const observations = {
  none: null,
  full: { rows: plannerTasks, completed: 1 },
  hidden: { rows: plannerTasks.filter(task => !task.done), completed: 1 },
}
type ClaimVerdict = 'Supported' | 'Contradicted' | 'Unverified'

export function AIConversation() {
  const interactive = useInteractive()
  const [version, setVersion] = useState<keyof typeof replies>('vague')
  const [record, setRecord] = useState<keyof typeof observations>('none')
  const [classification, setClassification] = useState<ClaimVerdict | null>(null)
  const { request, reply, evidence } = replies[version]
  const observed = observations[record]
  const verdict = !observed ? 'Unverified' : observed.rows.length === 2 && observed.completed === 1 ? 'Supported' : 'Contradicted'
  const reason = !observed ? 'No planner result was supplied. The reply alone cannot establish what the planner does.'
    : verdict === 'Supported' ? 'Both tasks are visible and one is marked complete. The displayed count is 1.'
    : 'The displayed count is 1, but Submit exercise is missing. The claim says both tasks are visible.'
  return <section className="concept">
    <h2>Same goal, different information</h2>
    <p>A language model generates text from the context it receives. It cannot read your unstated requirements. Add a constraint to the example request and compare the two authored replies.</p>
    <button className="button" disabled={!interactive} aria-pressed={version === 'specific'} onClick={() => {
      setVersion(version === 'vague' ? 'specific' : 'vague')
      setRecord('none')
      setClassification(null)
    }}>Include the requirement</button>
    <ol className="conversation-example">
      <li><strong>Student</strong><span>{request}</span></li>
      <li><strong>Illustrative reply</strong><span>{reply}</span></li>
      <li><strong>Independent check</strong><span>{evidence}</span></li>
    </ol>
    {version === 'specific' && <section aria-labelledby="planner-claim-heading">
      <h3 id="planner-claim-heading">What does the planner actually show?</h3>
      <label>Planner result to inspect
        <select value={record} onChange={event => {
          const value = event.target.value
          if (value === 'none' || value === 'full' || value === 'hidden') setRecord(value)
          setClassification(null)
        }}>
          <option value="none">No result supplied</option>
          <option value="full">Planner run A</option>
          <option value="hidden">Planner run B</option>
        </select>
      </label>
      <section className="claim-observation" aria-label="Observed planner result">
        {observed ? <>
          <h4>Tasks</h4>
          <ul>{observed.rows.map(task => <li key={task.title}>{task.title} · {task.done ? 'Done' : 'Open'}</li>)}</ul>
          <p>Completed tasks: {observed.completed}</p>
        </> : <p>No observation attached.</p>}
      </section>
      <fieldset className="claim-classification controls">
        <legend>How does this evidence bear on the claim?</legend>
        {(['Supported', 'Contradicted', 'Unverified'] as const).map(choice =>
          <button key={choice} className="button" aria-pressed={classification === choice} onClick={() => setClassification(choice)}>{choice}</button>
        )}
      </fieldset>
      <p role="status">{classification && <>{classification === verdict ? 'That fits the evidence. ' : `The evidence makes this claim ${verdict.toLowerCase()}. `}{reason}</>}</p>
    </section>}
    <p className="caption">These are written examples. No AI service is called.</p>
  </section>
}

export function VariableMemory() {
  const [step, setStep] = useState(0)
  const [asText, setAsText] = useState(false)
  return <section className="concept">
    <h2>Follow a value as the program runs</h2>
    <p>The planner has two tasks left. Give that quantity a name, then add one. Try the same operation with the text <code>&quot;2&quot;</code> and compare the result.</p>
    <label className="check-line"><input type="checkbox" checked={asText} onChange={event => { setAsText(event.target.checked); setStep(0) }} /> Start with text instead of a number</label>
    <div className="memory-demo">
      <ol className="instruction-list">
        <li aria-current={step === 1 ? 'step' : undefined}><code>let remaining = {asText ? '"2"' : '2'};</code></li>
        <li aria-current={step === 2 ? 'step' : undefined}><code>remaining = remaining + 1;</code></li>
      </ol>
      <div className="memory-value"><strong>remaining</strong><output aria-live="polite">{step === 0 ? 'No value yet' : asText ? (step === 1 ? '"2" · text' : '"21" · text') : (step === 1 ? '2 · number' : '3 · number')}</output></div>
    </div>
    <button className="button" onClick={() => setStep(current => current === 2 ? 0 : current + 1)}>{step === 2 ? 'Reset lines' : 'Run next line'}</button>
    {step === 2 && <p role="status">{asText ? 'JavaScript joins the text “2” and “1” to make “21”. Quotation marks signaled text on the first line.' : 'JavaScript adds the two numbers. The name remaining now holds 3.'}</p>}
  </section>
}

const exchange = [
  ['Browser sends a request', 'The browser asks for the page at /tasks. GET means it wants to read it.'],
  ['Server sends a response', 'The server finds the page and sends back its HTML. Status 200 means this request succeeded.'],
  ['Browser displays the page', 'The browser reads the HTML and gives it a visible heading. Styling and scripts can arrive in separate responses.'],
]

export function BrowserExchange() {
  const [phase, setPhase] = useState(-1)
  return <section className="concept">
    <h2>How does a page get to your screen?</h2>
    <p>Think about opening the planner’s address. Your browser, the app showing this page, asks another program for a file. The program that answers is the server.</p>
    <div className="browser-exchange">
      <span>Browser</span>
      <div className="exchange-packet" data-response={phase === 1}>{phase === 0 ? 'GET /tasks →' : phase === 1 ? '← 200 OK · HTML' : phase === 2 ? 'Tasks' : 'Waiting'}</div>
      <span>Server</span>
    </div>
    <button className="button" onClick={() => setPhase(current => current === 2 ? -1 : current + 1)}>{['Show response', 'Show page', 'Reset exchange'][phase] ?? 'Ask for the page'}</button>
    <p role="status">{phase >= 0 ? <><strong>{exchange[phase][0]}. </strong>{exchange[phase][1]}</> : 'Follow the message out to the server and the answer back.'}</p>
    <p className="caption">This walkthrough models the messages. It sends no network request.</p>
    <p><Link className="inline-lesson-link" href="/chapters/04-software-web/04.01">See what HTML, CSS and JavaScript each contribute.</Link></p>
  </section>
}

export function BranchGraph() {
  const [phase, setPhase] = useState(0)
  const explanations = [
    'Both branch names point to A, a saved snapshot. A branch names the latest snapshot on its line of work.',
    'Commit B records your draft on the planner branch. main still points to A.',
    'Another change records C on main. B and C now have the same parent and neither contains the other.',
    'Merge records M with both B and C as parents. This example assumes Git can combine the changes without a conflict.',
  ]
  return <section className="concept">
    <h2>Change the planner while someone fixes the README</h2>
    <p>You can both start from the same saved version. Advance the graph one change at a time and watch which branch label moves.</p>
    <svg className="branch-diagram" viewBox="0 0 440 145" role="img" aria-label={explanations[phase]}>
      <g fill="none" stroke="var(--ink)" strokeWidth="2">
        {phase >= 1 && <path d="M32 41L145 105" />}{phase >= 2 && <path d="M32 41H222" />}{phase >= 3 && <path d="M222 41H330M145 105L330 41" />}
      </g>
      {[['A', 32, 41], ['B', 145, 105], ['C', 222, 41], ['M', 330, 41]].slice(0, phase + 1).map(([name, x, y]) =>
        <g key={name}><circle cx={x} cy={y} r="16" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2"/><text x={x} y={Number(y) + 5} textAnchor="middle">{name}</text></g>)}
      <text x={phase >= 3 ? 356 : phase >= 2 ? 248 : 58} y="45">main</text>
      <text x={phase >= 1 ? 170 : 58} y={phase >= 1 ? 110 : 70}>planner</text>
    </svg>
    <button className="button" onClick={() => setPhase(current => (current + 1) % 4)}>{['Commit planner draft', 'Commit README fix on main', 'Merge planner into main', 'Reset graph'][phase]}</button>
    <p role="status">{explanations[phase]}</p>
    <p className="caption">The graph models Git history. It does not run Git.</p>
  </section>
}

export function TestComparison() {
  const interactive = useInteractive()
  const [trim, setTrim] = useState(false)
  const cases = [{ title: 'Read notes', want: true }, { title: '', want: false }, { title: '   ', want: false }]
  return <section className="concept" aria-labelledby="title-tests-heading">
    <h2 id="title-tests-heading">Why did the program accept a blank title?</h2>
    <p>The planner should keep titles that contain text and reject empty titles and titles made only of spaces. The current rule checks length. Three spaces still count as three characters.</p>
    <label className="check-line"><input type="checkbox" disabled={!interactive} checked={trim} onChange={event => setTrim(event.target.checked)} /> Remove outside whitespace before checking length</label>
    <p><code>{trim ? 'title.trim().length > 0' : 'title.length > 0'}</code></p>
    <table className="lesson-comparison"><caption>Compare what the program does with what the rule requires</caption><thead><tr><th scope="col">Input</th><th scope="col">Requirement</th><th scope="col">Program result</th><th scope="col">Test verdict</th></tr></thead><tbody>
      {cases.map(({ title, want }) => {
        const actual = (trim ? title.trim() : title).length > 0
        return <tr key={title} className={want === actual ? undefined : 'test-mismatch'}><th scope="row">{title === '' ? 'Empty' : title.trim() ? title : '3 spaces'}</th><td>{want ? 'Accept' : 'Reject'}</td><td>{actual ? 'Accept' : 'Reject'}</td><td>{want === actual ? 'Pass' : 'Fail'}</td></tr>
      })}
    </tbody></table>
    <p role="status">{trim ? 'The program now rejects three spaces. The test passes because that result matches the requirement.' : 'The program accepts three spaces. The test fails because it expected the program to reject them.'}</p>
  </section>
}

export function NetworkReach() {
  const [source, setSource] = useState<'laptop' | 'phone' | 'remote'>('laptop')
  const [target, setTarget] = useState<'loopback' | 'lan' | 'public'>('loopback')
  const reachable = target === 'public' || (target === 'lan' && source !== 'remote') || (target === 'loopback' && source === 'laptop')
  return <section className="concept">
    <h2>Which device can open the planner?</h2>
    <p>A local address and a public address reach different places. Choose where the request starts and which copy of the site you want to reach.</p>
    <fieldset className="reach-sources"><legend>Where are you opening it?</legend>
      <label className="check-line"><input type="radio" name="reach-source" checked={source === 'laptop'} onChange={() => setSource('laptop')} /> Developer’s laptop</label>
      <label className="check-line"><input type="radio" name="reach-source" checked={source === 'phone'} onChange={() => setSource('phone')} /> Phone on the same network</label>
      <label className="check-line"><input type="radio" name="reach-source" checked={source === 'remote'} onChange={() => setSource('remote')} /> Away from home</label>
    </fieldset>
    <label>Which copy? <select value={target} onChange={event => {
      const value = event.target.value
      if (value === 'loopback' || value === 'lan' || value === 'public') setTarget(value)
    }}><option value="loopback">Laptop only (localhost)</option><option value="lan">Laptop shared on local network</option><option value="public">Publicly hosted copy</option></select></label>
    <div className="reach-path"><span>{source === 'phone' ? 'Local phone' : source === 'remote' ? 'Remote device' : 'Laptop'}</span><span aria-hidden="true">{reachable ? '──→' : '──×'}</span><span>{target === 'public' ? 'Public host' : target === 'lan' ? 'Laptop server' : 'Same device'}</span></div>
    <p role="status">{reachable ? 'Reachable in this example. ' : 'No connection to the planner. '}{target === 'loopback' ? 'Localhost points back to the device making the request.' : target === 'lan' ? 'The laptop accepts local network requests in this example. Devices outside that network have no route here.' : 'The public host accepts requests from the internet in this example.'}</p>
    <p className="caption">This model assumes the relevant servers are running and the permitted routes are open.</p>
  </section>
}
