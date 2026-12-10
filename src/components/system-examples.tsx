'use client'

import { useState } from 'react'
import { initialBuild, startBuild, promote } from '@/sim/deploy'
import { createRecord, displayedRows, initialCreate } from '@/sim/implementation'
import { initialReport } from '@/sim/preparation'
import { runAssertion } from '@/sim/quality'
import { useInteractive } from './use-interactive'

export function ArchitecturePaths() {
  const [shared, setShared] = useState(false)
  const [serviceUp, setServiceUp] = useState(true)
  return <section className="concept">
    <h2>Where does a second device get its tasks?</h2>
    <p>A page can save to its own browser for one-device use. Turn on sharing to see what has to connect two devices, then take that service offline.</p>
    <label className="check-line"><input type="checkbox" checked={shared} onChange={event => { setShared(event.target.checked); setServiceUp(true) }} /> Share tasks between devices</label>
    {shared && <label className="check-line"><input type="checkbox" checked={serviceUp} onChange={event => setServiceUp(event.target.checked)} /> Shared service available</label>}
    <figure className="architecture-path">
      <span>Laptop browser</span><span aria-hidden="true">{shared && !serviceUp ? '×' : '→'}</span><strong>{shared ? 'Shared service' : 'Laptop browser storage'}</strong>
      {shared && <><span>Phone browser</span><span aria-hidden="true">{serviceUp ? '→' : '×'}</span><strong>{serviceUp ? 'Same service and task store' : 'Cannot reach shared tasks'}</strong></>}
    </figure>
    <p role="status">{shared ? serviceUp ? 'Both browsers use a shared service that reads and writes the same task records.' : 'Both browsers lose access to the shared records when the service is unavailable.' : 'The task belongs to laptop browser storage. Opening the page on a phone does not copy that record.'}</p>
  </section>
}

export function RecordAndDisplay() {
  const [title, setTitle] = useState('')
  const [source, setSource] = useState<'live' | 'constant'>('live')
  const [store, setStore] = useState(initialCreate)
  const [message, setMessage] = useState('')
  const visible = displayedRows(store, { title, source })
  return <section className="concept">
    <h2>What if the screen ignores the stored tasks?</h2>
    <p>Add a title and compare what the program saved with what its screen displays. Then make the screen show a fixed example to reproduce a display disconnected from the data.</p>
    <form className="controls" onSubmit={event => {
      event.preventDefault()
      const run = createRecord(store, { title, source })
      const updated = run.steps.findLast(step => step.state)?.state
      if (updated) { setStore(updated); setTitle('') }
      setMessage(updated ? 'The task was saved to the in-memory record list.' : 'A blank or too-long title was rejected. The stored records stayed the same.')
    }}>
      <label>Title to store<input value={title} onChange={event => setTitle(event.target.value)} /></label>
      <button className="button primary">Store task</button>
    </form>
    <label className="check-line"><input type="checkbox" checked={source === 'constant'} onChange={event => setSource(event.target.checked ? 'constant' : 'live')} /> Display a fixed example</label>
    <div className="record-comparison">
      <table><caption>Stored records</caption><thead><tr><th scope="col">ID</th><th scope="col">Title</th></tr></thead>
        <tbody>{store.rows.map(row => <tr key={row.id}><td>{row.id}</td><td>{row.title}</td></tr>)}</tbody>
      </table>
      <div><h3>On the task screen</h3>{visible.length ? <ul>{visible.map(row => <li key={row.id}>{row.title}</li>)}</ul> : <p>No tasks yet.</p>}</div>
    </div>
    <p role="status">{message} {source === 'constant' && 'The screen is rendering the example instead of reading the stored records.'}</p>
  </section>
}

export function WeakAssertion() {
  const [fixed, setFixed] = useState(false)
  const code = fixed ? 'live' : 'constant'
  const headingCheck = runAssertion(initialReport, { code, meaningful: false }).result
  const behaviorCheck = runAssertion(initialReport, { code, meaningful: true }).result
  return <section className="concept">
    <h2>A green test can miss a broken list</h2>
    <p>A learner adds “Unique draft”. The broken version always displays “Example”. Both versions still have a “Tasks” heading.</p>
    <label className="check-line"><input type="checkbox" checked={fixed} onChange={event => setFixed(event.target.checked)} /> Read the saved title instead of displaying fixed text</label>
    <div className="record-comparison">
      <div><h3>Tasks</h3><p>{fixed ? 'Unique draft' : 'Example'}</p></div>
      <dl><div><dt>Test: there is a Tasks heading</dt><dd>{headingCheck}</dd></div>
        <div><dt>Test: Unique draft appears</dt><dd>{behaviorCheck}</dd></div>
      </dl>
    </div>
    <p role="status">{fixed ? 'Both checks pass. The visible item now matches what the learner added.' : 'The heading check passes even though the learner cannot find their task. Checking the added title exposes the defect.'}</p>
  </section>
}

export function PreviewAndProduction() {
  const interactive = useInteractive()
  const [build, setBuild] = useState(initialBuild)
  const [failure, setFailure] = useState(true)
  const [message, setMessage] = useState('')
  return <section className="concept">
    <h2>The preview and the public site can serve different versions</h2>
    <p>People are using C1. Build C2 and test its preview. A failed preview keeps C1 in production. Run again with a passing preview to find out when C2 becomes public.</p>
    <label className="check-line"><input type="checkbox" checked={failure} disabled={!interactive} onChange={event => setFailure(event.target.checked)} /> Make the preview check fail</label>
    <div className="controls">
      <button className="button" disabled={!interactive} onClick={() => {
        const run = startBuild(build, { failure: failure ? 'preview' : 'none' })
        const next = run.steps.findLast(step => step.state)?.state
        if (next) setBuild(next)
        setMessage(failure ? 'C2 built successfully, but its preview check failed.' : 'C2 built successfully and passed its preview check.')
      }}>Build and check C2</button>
      <button className="button" disabled={!interactive} onClick={() => {
        const run = promote(build)
        const next = run.steps.findLast(step => step.state)?.state
        if (next) setBuild(next)
        const messages = {
          'Promotion blocked': 'Promotion blocked. A passing preview is required.',
          'Already serving C2': 'The public site already serves C2.',
          'Production C2': 'The public site now serves C2.',
        }
        setMessage(messages[run.result as keyof typeof messages] ?? run.result)
      }}>Make C2 public</button>
    </div>
    <dl className="debug-values">
      <div><dt>Preview</dt><dd>{build.preview === 'absent' ? '—' : 'C2 · ' + build.preview}</dd></div>
      <div><dt>Public version</dt><dd>{build.production}</dd></div>
    </dl>
    <p role="status">{message}</p>
    <p className="caption">This models one release policy. No files are built or deployed.</p>
  </section>
}
