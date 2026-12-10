'use client'

import { useState } from 'react'
import { cards, initialContext, initialContextInput, packContext } from '@/sim/ai-literacy'
import { debugClick, initialDebug } from '@/sim/debugging'
import { addTask, emptyTray, markTask } from '@/sim/first-program'
import { commitFile, editFile, head, initialGit, stageFile, type GitState } from '@/sim/git'
import { useInteractive } from './use-interactive'

const snapshotSteps = [
  { action: 'Edit task.txt to A', apply: (state: GitState) => editFile(state, { value: 'A' }) },
  { action: 'Stage A', apply: stageFile },
  { action: 'Edit task.txt to B', apply: (state: GitState) => editFile(state, { value: 'B' }) },
  { action: 'Commit staged A', apply: commitFile },
]

export function GitSnapshots() {
  const interactive = useInteractive()
  const [{ git, step }, setExample] = useState({ git: initialGit, step: 0 })
  const commit = head(git)
  const next = snapshotSteps[step]
  const explanations = [
    'Start with the same saved contents in all three places.',
    'The file you are editing now says A. The staged copy and the last commit still say Base.',
    'Staging copies A into the staging area. The last commit still says Base.',
    'The working file now says B. The staged copy still says A because editing the file does not stage it again. Committing now will save A.',
    'The new commit contains A because Git saved the staging area. B remains in the working file as an uncommitted edit.',
  ]
  return <section className="concept" aria-labelledby="git-snapshot-title">
    <h2 id="git-snapshot-title">Which version will Git commit?</h2>
    <p>You edit the same file twice but only want to save the first edit in Git history. Follow one action at a time and compare the copies of <code>task.txt</code>.</p>
    <table className="lesson-comparison git-snapshots">
      <caption>Copies of task.txt</caption>
      <thead><tr><th scope="col">Working file</th><th scope="col">Staged copy</th><th scope="col">Latest commit</th></tr></thead>
      <tbody><tr><td><code>{git.working}</code></td><td><code>{git.index}</code></td><td><code>{commit.value}</code> <span className="caption">({commit.id})</span></td></tr></tbody>
    </table>
    <p role="status">{explanations[step]}</p>
    <button className="button" disabled={!interactive} onClick={() => {
      if (!next) { setExample({ git: initialGit, step: 0 }); return }
      const updated = next.apply(git).steps.findLast(checkpoint => checkpoint.state)?.state
      if (updated) setExample({ git: updated, step: step + 1 })
    }}>{next?.action ?? 'Reset snapshot example'}</button>
    <p className="caption">This example models Git locally in the page. It does not edit an actual file or repository.</p>
  </section>
}

const contextNotes = {
  Goal: 'Show how many tasks are done.',
  Code: 'The existing list renders one done task and one open task.',
  Boundary: 'Keep finished tasks visible.',
}

export function ContextWindow() {
  const [input, setInput] = useState(initialContextInput)
  const steps = packContext(initialContext, input).steps
  const packed = steps.findLast(step => step.state)?.state ?? initialContext
  return <section className="concept">
    <h2>Which instructions can the model see?</h2>
    <p>Choose the notes to send. In this teaching example the model has room for eight units and each note uses three. The notes are considered in the order shown.</p>
    <fieldset className="context-notes">
      <legend>Notes available to send</legend>
      {cards.map(card => <label className="check-line" key={card}>
        <input type="checkbox" checked={input[card]} onChange={event => setInput({ ...input, [card]: event.target.checked })} />
        <span><strong>{card}</strong> · {contextNotes[card]}</span>
      </label>)}
    </fieldset>
    <div className="context-window"><strong>Available to the model</strong>
      <div className="context-budget" aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => <span key={index} data-used={index < packed.used} />)}
      </div>
      <p role="status">{packed.used} of 8 units used. {packed.loaded.length ? 'Included: ' + packed.loaded.join(', ') + '.' : 'No notes included.'} {packed.omitted.length > 0 && 'Did not fit: ' + packed.omitted.join(', ') + '.'}</p>
    </div>
    <p>When the boundary is missing, the model has no instruction to keep finished tasks visible. Real systems measure and manage context differently. This diagram explains the effect of leaving material out.</p>
  </section>
}

const tasks = [{ title: 'Read notes', done: true }, { title: 'Buy notebook', done: false }, { title: 'Submit exercise', done: true }]

export function IterateTasks() {
  const [processed, setProcessed] = useState(0)
  const [countDone, setCountDone] = useState(true)
  const total = tasks.slice(0, processed).filter(task => task.done === countDone).length
  const last = tasks[processed - 1]
  return <section className="concept">
    <h2>Count by visiting one task at a time</h2>
    <p>The count starts at zero. A loop visits each task once. The rule adds one only when the current task belongs to the group you chose.</p>
    <label>Which tasks count? <select value={countDone ? 'done' : 'open'} onChange={event => { setCountDone(event.target.value === 'done'); setProcessed(0) }}>
      <option value="done">Done</option><option value="open">Open</option>
    </select></label>
    <ol className="task-iteration">{tasks.map((task, index) =>
      <li key={task.title} aria-current={processed === index + 1 ? 'step' : undefined}>
        <strong>{task.title}</strong><span>{task.done ? 'Done' : 'Open'}</span><span>{index < processed ? (task.done === countDone ? '+1' : 'Skipped') : 'Unread'}</span>
      </li>
    )}</ol>
    <p><code>{countDone ? 'if (task.done) count += 1;' : 'if (!task.done) count += 1;'}</code></p>
    <button className="button" onClick={() => setProcessed(current => current === tasks.length ? 0 : current + 1)}>{processed === tasks.length ? 'Start again' : 'Read next task'}</button>
    <p role="status">{last ? last.title + (last.done === countDone ? ' matched. ' : ' did not match. ') : ''}Count: {total}.</p>
  </section>
}

export function TaskFormExample() {
  const [draft, setDraft] = useState('')
  const [tray, setTray] = useState(emptyTray)
  const [feedback, setFeedback] = useState('')
  return <section className="concept">
    <h2>Add something you need to do</h2>
    <p>Type a task and add it to your list. Select Mark done next to the task itself. The total comes from the list, so it changes only when a task is successfully completed.</p>
    <form className="controls" onSubmit={event => {
      event.preventDefault()
      const run = addTask(tray, { title: draft, selectedId: '' })
      const next = run.steps.findLast(step => step.state)?.state
      if (next) { setTray(next); setDraft('') }
      setFeedback(next ? 'Task added. It is open until you mark it done.' : 'Enter a title with 1 to 80 characters. The list stayed unchanged.')
    }}>
      <label>New task<input value={draft} onChange={event => setDraft(event.target.value)} /></label>
      <button className="button primary">Add to list</button>
    </form>
    <ul className="task-iteration">
      {tray.tasks.map(task => <li key={task.id}>
        <span>{task.title}</span>{task.done ? <span>Done</span> : <button className="button" aria-label={'Mark ' + task.title + ' done'} onClick={() => {
          const run = markTask(tray, { title: '', selectedId: String(task.id) })
          const next = run.steps.findLast(step => step.state)?.state
          if (next) setTray(next)
          setFeedback(task.title + ' is done.')
        }}>Mark done</button>}
      </li>)}
    </ul>
    <p role="status">{feedback} {tray.tasks.filter(task => task.done).length} of {tray.tasks.length} tasks completed.</p>
    <p className="caption">This introductory list clears when you leave the page. The exercise below checks repeat and failure cases.</p>
  </section>
}

export function FocusPreview() {
  const interactive = useInteractive()
  const [clear, setClear] = useState(false)
  const [width, setWidth] = useState(320)
  const [saved, setSaved] = useState('')
  const [tasks, setTasks] = useState<string[]>([])
  return <section className="concept">
    <h2>Can you add a task without a mouse?</h2>
    <p>Sam found Add in the last lesson. Now try to finish the same task using only keys. Tab moves focus, the outline showing where your next key press will act. Shift+Tab moves back.</p>
    <p>Tab to the title and start typing. The hint inside the field disappears. Keep the label visible, move the form width slider left, then Tab to Save example and press Enter. Check that you can see the label, focus outline and saved title at the narrow width.</p>
    <label className="check-line"><input type="checkbox" checked={clear} disabled={!interactive} onChange={event => setClear(event.target.checked)} /> Keep the label visible above the field</label>
    <label>Preferred form width <span aria-hidden="true">{width} CSS px</span>
      <input type="range" min={180} max={460} step={10} value={width} aria-valuetext={width + ' CSS pixels'} disabled={!interactive}
        onChange={event => setWidth(event.target.valueAsNumber)} /></label>
    <form className="focus-preview" style={{ width }} onSubmit={event => {
      event.preventDefault()
      const title = String(new FormData(event.currentTarget).get('title') ?? '').trim()
      if (title) {
        setTasks(previous => [...previous, title])
        event.currentTarget.reset()
      }
      setSaved(title ? 'Saved ' + title + ' in this example.' : 'Type a title before saving.')
    }}>
      <label><span className={clear ? undefined : 'sr-only'}>Example task title</span><input name="title" placeholder={clear ? undefined : 'Example task title'} disabled={!interactive} /></label>
      <button className="button" disabled={!interactive}>Save example</button>
    </form>
    <p role="status">{saved}</p>
    {tasks.length > 0 && <ul aria-label="Example tasks">{tasks.map((title, index) => <li key={index}>{title}</li>)}</ul>}
    <p>Your Tab presses here move actual browser focus. The separate model below illustrates a different defect, a control that responds to clicks but cannot be reached with Tab. Its “Repaired fixture” switch changes only that model.</p>
  </section>
}

export function DebugTrace() {
  const [stable, setStable] = useState(false)
  const [line, setLine] = useState(-1)
  const trace = debugClick(initialDebug, { stable, breakAt: 'None' }).steps
  const frame = trace[line]
  const code = ['const clickedId = event.taskId;', stable ? 'const target = tasks.find(task => task.id === clickedId);' : 'const target = tasks[0];', 'target.done = true;']
  return <section className="concept">
    <h2>Why did the wrong task change?</h2>
    <p>The learner clicks task 8, but task 3 is first in the array. Step through the click. Then change how the program finds the task and compare the record that gets written.</p>
    <label className="check-line"><input type="checkbox" checked={stable} onChange={event => { setStable(event.target.checked); setLine(-1) }} /> Find the task by the clicked task’s ID</label>
    <ol className="instruction-list">{code.map((instruction, index) =>
      <li key={index} aria-current={line === index ? 'step' : undefined}><code>{instruction}</code></li>
    )}</ol>
    <button className="button" onClick={() => setLine(current => current === trace.length - 1 ? -1 : current + 1)}>{line === trace.length - 1 ? 'Reset line trace' : 'Execute next line'}</button>
    <dl className="debug-values"><div><dt>Clicked</dt><dd>{frame ? '#8' : '—'}</dd></div><div><dt>Selected</dt><dd>{frame?.state?.target ?? '—'}</dd></div><div><dt>Written</dt><dd>{frame?.state?.completed ?? '—'}</dd></div></dl>
    <p role="status">{line < 0 ? 'No lines executed yet.' : line === 2 ? (stable ? 'The clicked task was updated.' : 'Task 3 was updated because it occupied the first array position.') : frame?.message}</p>
  </section>
}
