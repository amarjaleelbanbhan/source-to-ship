'use client'
import {
  addBoundary, addTask, clickProgram, emptyTray, initialBoundary, initialHandler, markTask, setLimit, tally,
} from '@/sim/first-program'
import { TechnicalExercise, Switch } from './technical-exercise'

export function HandlerWorkbench() {
  return <TechnicalExercise id="01.02" initial={initialHandler} initialInput={{ connected: true }} ticket="Click event"
    results={['Rendered count: 4', 'Rendered count: 5']} actions={[{ label: 'Press Add', run: clickProgram }]}
    controls={(input, set) => <Switch label="Handler connected" value={input.connected} setValue={connected => set({ connected })} />}
    stations={(state, input) => [
      { name: 'Browser event', body: <p className="paper-card">Add button</p> },
      { name: 'Handler and assignment', body: <p className="gate mono">{input.connected ? 'Registered' : 'Disconnected'} · count {state.count}</p> },
      { name: 'Rendered output', body: <p className="receipt mono">Rendered count: {state.rendered}</p> },
    ]}
  />
}
export function BoundaryWorkbench() {
  return <TechnicalExercise id="01.03" initial={initialBoundary} initialInput={{ step: '2', proposedLimit: '3' }} ticket="Rule check"
    results={['Count increases', 'Count unchanged', 'Limit changed', 'Limit unchanged', 'Invalid input']}
    actions={[{ label: 'Add', run: addBoundary }, { label: 'Set limit', run: setLimit }]}
    controls={(input, set) => <>
      <label>Step<input inputMode="numeric" value={input.step} onChange={event => set({ ...input, step: event.target.value })} /></label>
      <label>Limit to set<input inputMode="numeric" value={input.proposedLimit} onChange={event => set({ ...input, proposedLimit: event.target.value })} /></label>
    </>}
    stations={(state, input) => [
      { name: 'Input slots', body: <p className="paper-card mono">Step: {input.step}</p> },
      { name: 'Rule plate', body: <p className="gate mono">Limit: {state.limit}</p> },
      { name: 'Count tray', body: <p className="receipt mono">Count: {state.count}</p> },
    ]}
  />
}
export function TaskWorkbench() {
  return <TechnicalExercise id="01.04" initial={emptyTray} initialInput={{ title: 'Read notes', selectedId: '1' }} ticket="Task card"
    results={['Task added', 'Title rejected', 'Task completed', 'Already complete', 'Task not found']}
    actions={[{ label: 'Add task', run: addTask }, { label: 'Mark done', run: markTask }]}
    controls={(input, set, state) => <>
      <label>Task title<input value={input.title} onChange={event => set({ ...input, title: event.target.value })} /></label>
      <label>Task to mark done
        <select value={state.tasks.some(task => String(task.id) === input.selectedId) ? input.selectedId : ''}
          onChange={event => set({ ...input, selectedId: event.target.value })}>
          <option value="">Choose a task</option>
          {state.tasks.map((task, index) => <option key={task.id} value={task.id}>{task.title} · task {index + 1}{task.done ? ' (done)' : ''}</option>)}
        </select>
      </label>
    </>}
    stations={(state, input) => [
      { name: 'Task card', body: <p className="paper-card">{input.title || 'Empty title'}</p> },
      { name: 'Rule plate', body: <p className="gate">Validate title or find the selected ID.</p> },
      { name: 'Task tray', body: <><p className="receipt mono">{tally(state)}</p>
        {state.tasks.length ? <ul>{state.tasks.map(task => <li key={task.id}>
          <span className="mono">#{task.id}</span> {task.title} · {task.done ? 'Done' : 'Pending'}
        </li>)}</ul> : <p>No tasks</p>}
      </> },
    ]}
  />
}

export const workbenches = {
  '01.02': HandlerWorkbench,
  '01.03': BoundaryWorkbench,
  '01.04': TaskWorkbench,
}
