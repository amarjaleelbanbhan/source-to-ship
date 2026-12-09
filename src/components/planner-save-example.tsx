'use client'

import { useEffect, useRef, useState } from 'react'
import { initialSave, saveTask } from '@/sim/ux'
import { useInteractive } from './use-interactive'

export function PlannerSaveExample() {
  const interactive = useInteractive()
  const [title, setTitle] = useState('')
  const [failNext, setFailNext] = useState(false)
  const [state, setState] = useState(initialSave)
  const field = useRef<HTMLInputElement>(null)
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null)
  const invalid = state.status.startsWith('Enter a ')
  const saving = state.status === 'Saving'

  useEffect(() => () => {
    if (pending.current !== null) clearTimeout(pending.current)
  }, [])

  function submit() {
    if (!interactive || pending.current !== null) return
    const run = saveTask(state, { title, saveWorks: !failNext })
    const result = run.steps.findLast(step => step.state)?.state
    if (!result) return
    if (run.evidence === 'invalid') {
      setState(result)
      field.current?.focus()
      return
    }
    setFailNext(false)
    setState({ ...state, status: 'Saving' })
    pending.current = setTimeout(() => {
      pending.current = null
      setState(result)
      if (run.result === 'Task added') setTitle('')
    }, 450)
  }

  return <section className="concept" aria-labelledby="planner-save-heading">
    <h2 id="planner-save-heading">Keep Sam’s first task when saving fails</h2>
    <p>Sam has typed “Read lecture notes.” Clearing the field as soon as Sam presses Save would erase the only copy if the write failed. Keep the draft until the new task appears.</p>
    <p>Try it with a title of your choice. Turn on “Fail next save” and submit. Look for the draft and check the list. Retry without typing again, then look for one copy of your title.</p>
    <p className="caption">This planner simulates a save in this page’s memory. Reloading clears it.</p>
    <label className="check-line"><input type="checkbox" checked={failNext} disabled={!interactive || saving}
      onChange={event => setFailNext(event.target.checked)} /> Fail next save</label>
    <section className="wireframe-page" aria-labelledby="planner-save-list">
      <h3 id="planner-save-list">My tasks</h3>
      {state.tasks.length
        ? <ul>{state.tasks.map((task, index) => <li key={index}>{task}</li>)}</ul>
        : <p>No tasks yet.</p>}
      <form className="wireframe-form" onSubmit={event => { event.preventDefault(); submit() }}>
        <label>Your task title
          <input ref={field} value={title} readOnly={saving} aria-invalid={invalid || undefined}
            aria-describedby={invalid ? 'planner-save-status' : undefined}
            onChange={event => {
              setTitle(event.target.value)
              if (invalid) setState({ ...state, status: 'Ready' })
            }} />
        </label>
        <button className="button primary" disabled={!interactive} aria-disabled={saving || undefined}>
          {state.retry && !saving ? 'Retry save' : 'Save task'}
        </button>
      </form>
      <p id="planner-save-status" role="status">{state.status}</p>
    </section>
    <p>Next, submit the blank field. The planner can reject a missing title immediately. Compare that with a save that started and failed. In your own app, check the visible list and the draft after each attempt.</p>
    <p>The separate model below lets you pause at each step and record course progress.</p>
  </section>
}
