'use client'

import { useState } from 'react'
import { CopyText } from './inspection'
import { useInteractive } from './use-interactive'

const plannerRequest = 'Sketch the task planner for a student saving their first task. Start with zero tasks. Show a labeled Add action, a title field and a Save action. I should be able to use Tab and Enter from the empty screen. If saving fails, tell me how to retry and keep what I typed. Show success when the exact title appears once in the list. Show what changes in the empty screen and the save form so I can review them.'

function TaskWireframe({ screen, hasNextAction, returning, onSaved }: {
  screen: 'A' | 'B'; hasNextAction: boolean; returning: boolean; onSaved?: () => void
}) {
  const interactive = useInteractive()
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState('')
  const [tasks, setTasks] = useState<string[]>(returning ? ['Check class schedule'] : [])
  const [feedback, setFeedback] = useState('')
  return <section className="task-wireframe" aria-labelledby={`wireframe-${screen}`}>
    <h3 id={`wireframe-${screen}`}>Screen {screen}</h3>
    <div className="wireframe-page">
      <h4>My tasks</h4>
      {tasks.length ? <ul>{tasks.map((task, index) => <li key={index}>{task}</li>)}</ul> : <p>No tasks yet.</p>}
      {hasNextAction && <>
        <button className="button" disabled={!interactive} aria-expanded={editing} aria-controls={`wireframe-form-${screen}`} onClick={() => setEditing(!editing)}>Add a task</button>
        <form id={`wireframe-form-${screen}`} hidden={!editing} className="wireframe-form" onSubmit={event => {
          event.preventDefault()
          const next = title.trim()
          if (!next) { setFeedback('Enter a task title before saving.'); return }
          setTasks([...tasks, next])
          setTitle('')
          setFeedback('Saved. The new task appears in your list.')
          onSaved?.()
        }}>
          <label>Task title<input value={title} onChange={event => setTitle(event.target.value)} /></label>
          <button className="button primary">Save task</button>
        </form>
      </>}
      <p role="status">{feedback}</p>
    </div>
  </section>
}

export function JourneyExample() {
  const interactive = useInteractive()
  const [returning, setReturning] = useState(false)
  const [diagnosis, setDiagnosis] = useState('')
  const [repaired, setRepaired] = useState(false)
  const [testedRepair, setTestedRepair] = useState(false)
  const [check, setCheck] = useState('')
  const [observation, setObservation] = useState('')
  const [reveal, setReveal] = useState(false)
  return <section className="concept planner-journey" aria-labelledby="task-wireframes-heading">
    <h2 id="task-wireframes-heading">Help Sam save a first task</h2>
    <p>Sam opens an empty planner to save “Read lecture notes.” The <strong>user interface (UI)</strong> is what Sam sees and can press. The <strong>user experience (UX)</strong> is whether Sam can finish and know it worked.</p>
    <p>“Make a clean planner” can yield a full list with Add in its toolbar. If the toolbar only appears with tasks, the empty screen has no Add. Describe how Sam starts before asking AI for a <strong>wireframe</strong>, a sketch you can try before building.</p>
    <h3>Walk through the empty planner</h3>
    <p>Try both simulated AI drafts. Use Tab to look for Add. If you can save “Read lecture notes,” check the list for that title.</p>
    <label className="check-line"><input type="checkbox" disabled={!interactive} checked={returning} onChange={event => {
      setReturning(event.target.checked)
      setReveal(false)
    }} /> Try a separate returning-user example with an existing task</label>
    <div className="wireframe-pair">
      <TaskWireframe key={`A-${returning}`} screen="A" hasNextAction={returning || repaired} returning={returning}
        onSaved={repaired && !returning ? () => setTestedRepair(true) : undefined} />
      <TaskWireframe key={`B-${returning}`} screen="B" hasNextAction returning={returning} />
    </div>
    <label>Where did Sam first get stuck, and what could Sam no longer do?
      <textarea rows={2} value={diagnosis} onChange={event => setDiagnosis(event.target.value)} />
    </label>
    <button className="button" disabled={!interactive || !diagnosis.trim() || returning || repaired} onClick={() => setRepaired(true)}>
      Put Add on the empty Screen A
    </button>
    <p role="status">{repaired ? 'Screen A now has Add. Go back to Screen A and try Sam’s task from the start.' : ''}</p>
    <h3>Use your check on another screen</h3>
    <label>In one sentence, what should Sam be able to do from an empty list, and what would prove it worked?
      <textarea rows={2} value={check} onChange={event => setCheck(event.target.value)} />
    </label>
    <p>Sam opens a different, empty planner. Try to start a task here using your check.</p>
    <section className="wireframe-page" aria-label="Changed planner">
      <h4>Assignments</h4><p>No assignments yet.</p>
      <button className="button" disabled>Add an assignment</button>
    </section>
    <label>What did you try on the assignment screen, and what happened?
      <textarea rows={2} value={observation} onChange={event => setObservation(event.target.value)} />
    </label>
    <p>Test the repaired Screen A and record your check and observation to read the example feedback.</p>
    <button className="button" disabled={!interactive || !testedRepair || !check.trim() || !observation.trim()}
      aria-expanded={reveal} aria-controls="wireframe-findings" onClick={() => setReveal(!reveal)}>
      {reveal ? 'Hide example feedback' : 'Read example feedback'}
    </button>
    <div id="wireframe-findings" hidden={!reveal}>
      <p>Empty Screen A originally had no action that opens a form. Coming back through the menu with an existing task exposed Add, so testing only that route could miss the problem.</p>
      <p>In the assignment planner, Add is visible but disabled. A useful check would catch both defects. “Starting from zero, I can reach Add with Tab, enter a title, save it and see that exact title once in the list.”</p>
    </div>
    <h3>Ask AI for a screen you can verify</h3>
    <blockquote>{plannerRequest}</blockquote>
    <CopyText text={plannerRequest} kind="prompt" />
    <p>In the actual app, start with a fresh list. Use Tab and Enter to add a title you chose. Look for that exact title. Try a failed save if your app lets you simulate one. Check that the draft stays and retry adds one task. The sketches on this page clear when you leave.</p>
    <p>The model below lets you replay the three starting points and record course progress. Next, check whether Sam can finish the task without a mouse.</p>
  </section>
}
