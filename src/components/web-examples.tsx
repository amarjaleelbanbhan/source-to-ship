'use client'

import { useState } from 'react'
import { clickPage, initialFilesInput } from '@/sim/web'
import { useInteractive } from './use-interactive'

export function BrowserLayers() {
  const interactive = useInteractive()
  const [files, setFiles] = useState(initialFilesInput)
  const [count, setCount] = useState(0)
  const [feedback, setFeedback] = useState('')
  return <section className="concept" aria-labelledby="layers-heading">
    <h2 id="layers-heading">Same button, different layers</h2>
    <p>HTML gives the planner a button and a count. Switch off CSS and press Add. Then switch off JavaScript and press the same button again.</p>
    <fieldset className="controls" disabled={!interactive}>
      <legend>Files included in the sample page</legend>
      <label className="check-line"><input type="checkbox" checked={files.css} onChange={event => {
        setFiles({ ...files, css: event.target.checked })
        setFeedback('')
      }} /> Include CSS</label>
      <label className="check-line"><input type="checkbox" checked={files.script} onChange={event => {
        setFiles({ ...files, script: event.target.checked })
        setFeedback('')
      }} /> Include JavaScript</label>
    </fieldset>
    <div className="file-layer-preview" data-styled={files.css}>
      <h3>Task counter</h3>
      <button className="sample-page-add" data-styled={files.css} disabled={!interactive} onClick={() => {
        const run = clickPage({ loaded: files, count })
        const next = run.steps.findLast(step => step.state)?.state
        if (!next) return
        setCount(next.count)
        setFeedback(next.count === count ? 'The button is still on the page. Without its JavaScript handler, the press leaves the count unchanged.'
          : 'The handler added one. Its behavior does not depend on the button’s appearance.')
      }}>Add</button>
      <p><strong>Finished tasks:</strong> {count}</p>
    </div>
    <p role="status">{feedback}</p>
    <p className="caption">These controls model removing files from the sample page. They leave this lesson running.</p>
  </section>
}
