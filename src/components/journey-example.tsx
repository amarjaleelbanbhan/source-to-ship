'use client'

import { useState } from 'react'
import { useInteractive } from './use-interactive'

function TaskWireframe({ screen, hasNextAction }: { screen: 'A' | 'B'; hasNextAction: boolean }) {
  const interactive = useInteractive()
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState('')
  const [tasks, setTasks] = useState<string[]>([])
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
  const [reveal, setReveal] = useState(false)
  return <section className="concept" aria-labelledby="task-wireframes-heading">
    <h2 id="task-wireframes-heading">Can a new user add their first task?</h2>
    <p>A wireframe sketches a screen and where its actions go. Start with the two empty task lists. Try to add “Read notes” in each. Use Tab to find the first action.</p>
    <label className="check-line"><input type="checkbox" disabled={!interactive} checked={returning} onChange={event => {
      setReturning(event.target.checked)
      setReveal(false)
    }} /> Return to the list from the planner menu</label>
    <div className="wireframe-pair">
      <TaskWireframe key={`A-${returning}`} screen="A" hasNextAction={returning} />
      <TaskWireframe key={`B-${returning}`} screen="B" hasNextAction />
    </div>
    <button className="button" disabled={!interactive} aria-expanded={reveal} aria-controls="wireframe-findings" onClick={() => setReveal(!reveal)}>
      {reveal ? 'Hide walkthrough' : 'Compare the next steps'}
    </button>
    <p id="wireframe-findings" hidden={!reveal}>{returning
      ? 'Returning through the menu exposes the Add action on both screens. That route helps someone who already knows the planner.'
      : 'On Screen A, the empty list has no action that opens a form. Screen B gives a new user a way to enter a title and see the saved task.'}</p>
  </section>
}
