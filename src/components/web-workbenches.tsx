'use client'
import {
  clearBrowser, clickPage, initialApi, initialApiInput, initialFiles, initialFilesInput, initialStorage,
  initialStorageInput, initialVisit, initialVisitInput, loadPage, localSlot, reloadPage, requestApi,
  saveTitle, switchOrigin, visit,
} from '@/sim/web'
import { TechnicalExercise, Selector, Switch } from './technical-exercise'

export function FilesWorkbench() {
  return <TechnicalExercise id="04.01" initial={initialFiles} initialInput={initialFilesInput} ticket="Document"
    results={['Handler registered', 'No handler', 'Count increases', 'Count unchanged', 'Document not loaded']}
    actions={[{ label: 'Load', run: loadPage }, { label: 'Press Add', run: clickPage }]}
    controls={(input, set) => <>
      <Switch label="CSS present" value={input.css} setValue={css => set({ ...input, css })} />
      <Switch label="JavaScript present" value={input.script} setValue={script => set({ ...input, script })} />
    </>}
    stations={(state, input) => [
      { name: 'Files for the next load', body: <ul className="paper-card mono">
        <li>index.html</li>
        {input.css && <li>style.css</li>}
        {input.script && <li>app.js</li>}
      </ul> },
      { name: 'Runtime', body: <p className="gate">{state.loaded ? state.loaded.script ? 'Handler registered' : 'No handler' : 'Waiting for Load'}</p> },
      { name: 'Document output', body: state.loaded ? <><p>Button in the loaded page</p><span className="sample-page-add" data-styled={state.loaded.css}>Add</span>
        <p className="mono">Count: {state.count}</p></> : <p>Document not loaded</p> },
    ]}
  />
}

export function VisitWorkbench() {
  return <TechnicalExercise id="04.02" initial={initialVisit} initialInput={initialVisitInput} ticket="GET page"
    results={['HTTP 200', 'HTTP 404', 'No HTTP response']} actions={[{ label: 'Send GET', run: visit }]}
    controls={(input, set) => <>
      <Switch label="DNS resolved" value={input.dns} setValue={dns => set({ ...input, dns })} />
      <Switch label="HTTPS ready" value={input.https} setValue={https => set({ ...input, https })} />
      <Selector label="Resource path" value={input.path} items={[['/', '/'], ['/missing', '/missing']]} setValue={path => set({ ...input, path })} />
    </>}
    stations={(state, input) => [
      { name: 'Name lookup', body: <p className="paper-card mono">planner.example</p> },
      { name: 'Secure transport', body: <p className="gate mono">HTTPS</p> },
      { name: 'Resource', body: <p className="mono">{input.path}</p> },
      { name: 'Browser receipt', body: <>
        <p className="mono">{state.receipt}</p>
        <section className="browser-page-result" aria-label="Browser page result">
          {state.receipt === 'HTTP 200' ? <>
            <h3>Your tasks</h3><ul><li>Read notes</li><li>Submit exercise</li></ul>
          </> : state.receipt === 'HTTP 404' ? <>
            <h3>Page not found</h3><p>The browser displayed an error page from the server.</p>
          </> : state.failure ? <>
            <h3>Connection failed</h3>
            <p>{state.failure === 'dns' ? 'DNS could not find the server’s address.' : 'The browser could not establish a secure connection.'} No page came back from the server.</p>
          </> : <p>Send a request to see what the browser displays.</p>}
        </section>
      </> },
    ]}
  />
}

export function ApiWorkbench() {
  return <TechnicalExercise id="04.03" initial={initialApi} initialInput={initialApiInput} ticket="API request"
    results={['HTTP 200', 'HTTP 201', 'HTTP 400', 'HTTP 404', 'HTTP 405']} actions={[{ label: 'Send request', run: requestApi }]}
    controls={(input, set) => <>
      <Selector label="Method" value={input.method} items={[['GET', 'GET'], ['POST', 'POST'], ['PUT', 'PUT']]}
        setValue={method => set({ ...input, method })} />
      <Selector label="Route" value={input.path} items={[['/api/tasks', '/api/tasks'], ['/api/other', '/api/other']]}
        setValue={path => set({ ...input, path })} />
      {input.method === 'POST' && <label>Task title<input value={input.title} onChange={event => set({ ...input, title: event.target.value })} /></label>}
    </>}
    stations={(state, input) => [
      { name: 'Browser', body: <p className="paper-card mono">{input.method} {input.path}</p> },
      { name: 'API server', body: <pre className="receipt response-pre">{state.response}</pre> },
      { name: 'SQL ledger', body: <><p className="mono">{state.http.rows.length} rows</p><ul>
        {state.http.rows.map(row => <li key={row.id}>#{row.id} {row.title}</li>)}
      </ul></> },
    ]}
  />
}

export function PersistenceWorkbench() {
  return <TechnicalExercise id="04.05" initial={initialStorage} initialInput={initialStorageInput} ticket="Storage operation"
    results={['Memory saved', 'Origin A saved', 'Origin B saved', 'Server saved', 'Memory empty', 'No record',
      'Record restored', 'Server record survives', 'Browser record removed', 'Local record available', 'No local record', 'Enter a task title']}
    actions={[{ label: 'Save synthetic title', run: saveTitle }, { label: 'Reload', run: reloadPage },
      { label: 'Clear browser storage', run: clearBrowser }, { label: 'Switch origin', run: switchOrigin }]}
    controls={(input, set) => <>
      <Selector label="Storage target" value={input.store} items={[['memory', 'Memory'], ['browser', 'Browser storage'], ['server', 'Server ledger']]}
        setValue={store => set({ ...input, store })} />
      <p className="caption">Save writes to the selected store. Reload clears memory and reports the selected store. Compare all three readouts to see what survived.</p>
      <label>Task title<input value={input.title} onChange={event => set({ ...input, title: event.target.value })} /></label>
    </>}
    stations={state => [
      { name: 'Memory', body: <p className="paper-card">{state.memory ?? 'Empty'}</p> },
      { name: 'Browser storage', body: <><p className="mono">Origin {state.origin}</p><p className="receipt">{localSlot(state) ?? 'Empty'}</p></> },
      { name: 'Server ledger', body: <p className="receipt">{state.server ?? 'Empty'}</p> },
    ]}
  />
}

export const workbenches = {
  '04.01': FilesWorkbench,
  '04.02': VisitWorkbench,
  '04.03': ApiWorkbench,
  '04.05': PersistenceWorkbench,
}
