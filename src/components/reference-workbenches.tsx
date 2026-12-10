'use client'
import { add, initialCounter } from '@/sim/counter'
import { agentResults, feedAgent, initialAgent, initialAgentInput } from '@/sim/agent'
import { httpResults, initialHttp, initialHttpInput, rawHttp, rawSql, sendHttp } from '@/sim/http'
import {
  buildResults, checkSchema, initialBuild, initialNetwork, initialNetworkInput, initialRollback,
  networkResults, probe, promote, rollBack, rollbackResults, sendEnvelope, startBuild,
  type BuildInput, type RollbackInput,
} from '@/sim/deploy'
import { TechnicalExercise, Selector, Switch } from './technical-exercise'

const responseExplanation: Partial<Record<number, string>> = {
  201: 'The server saved one new task.',
  400: 'The title did not meet the input rule. No task was created.',
  401: 'The server could not authenticate the user. No task was created.',
  403: 'The signed-in user did not have permission to create a task. No task was created.',
  500: 'The database was unavailable. No task was saved.',
}

export function HttpLedger() {
  return <TechnicalExercise id="04.04" initial={initialHttp()} initialInput={initialHttpInput} results={httpResults}
    mechanism="http-ledger" ticket="POST /api/tasks" actions={[{ label: 'Send POST', run: sendHttp }]}
    controls={(input, set, state) => {
      const invalid = state.receipt?.status === 400 && state.receipt.title === input.title
      return <>
      <div>
        <label>Task title<input value={input.title} aria-invalid={invalid || undefined}
          aria-describedby={invalid ? 'http-title-length http-title-error' : 'http-title-length'}
          onChange={event => set({ ...input, title: event.target.value })} /></label>
        <span id="http-title-length" className="mono">{Array.from(input.title.trim()).length} / 80 characters after trimming</span>
        {invalid && <span id="http-title-error" className="mono">Enter a title with 1–80 characters.</span>}
      </div>
      <Switch label="Token valid" value={input.valid} setValue={valid => set({ ...input, valid })} />
      <Switch label="Create permission" value={input.allowed} setValue={allowed => set({ ...input, allowed })} />
      <Switch label="Database available" value={input.available} setValue={available => set({ ...input, available })} />
    </> }}
    stations={(state, input) => [
      { name: 'Browser', body: <><p className="mono">POST /api/tasks</p><p className="sample-value">{input.title || 'Empty title'}</p>
        <dl className="receipt"><dt>Last response</dt><dd>{state.receipt?.label ?? '—'}</dd>
          {state.receipt && <dd>{responseExplanation[state.receipt.status]}</dd>}
        </dl></> },
      { name: 'API server', body: <><div className="gate">Identity<span className="mono">{input.valid ? 'Valid token' : 'Invalid token'}</span></div>
        <div className="gate">Authorization<span className="mono">{input.allowed ? 'Create allowed' : 'Create forbidden'}</span></div></> },
      { name: 'SQL ledger', body: <><p className="mono">{state.rows.length} rows</p>
        <div className="table-region" role="region" aria-label="Task records" tabIndex={0}>
          <table><caption className="sr-only">Simulated SQL ledger</caption><thead><tr><th scope="col">ID</th><th scope="col">Title</th></tr></thead>
            <tbody>{state.rows.map(row => <tr key={row.id}><td className="mono">{row.id}</td><td>{row.title}</td></tr>)}</tbody>
          </table>
        </div></> },
    ]}
    raw={state => state.receipt ? <div className="raw-grid"><div><h3>HTTP</h3><pre>{rawHttp(state.receipt)}</pre></div>
      <div><h3>SQL</h3><pre>{rawSql(state.receipt)}</pre></div></div> : <p>No request has returned yet.</p>}
  />
}

export function AgentGate() {
  return <TechnicalExercise id="11.02" initial={initialAgent} initialInput={initialAgentInput} results={agentResults} mechanism="inspection-gate"
    ticket="Edit proposal" actions={[{ label: 'Feed card', run: feedAgent }]}
    controls={(input, set) => <>
      <Switch label="Project instructions" value={input.instructions} setValue={instructions => set({ ...input, instructions })} />
      <Selector label="Edit card" value={input.fixture} items={[['notes', 'Out-of-scope notes edit'], ['label', 'Scoped label edit']]}
        setValue={fixture => set({ ...input, fixture })} />
      <Selector label="Agent response" value={input.response} items={[['ignore', 'Ignores guidance'], ['follow', 'Follows guidance']]}
        setValue={response => set({ ...input, response })} />
      <Selector label="Permissions" value={input.permission} items={[['read', 'Read only'], ['label', 'Allow label file'], ['all', 'Broad write']]}
        setValue={permission => set({ ...input, permission })} />
    </>}
    stations={(state, input) => [
      { name: 'AI output dispenser', body: <div className="paper-card mono">{input.fixture === 'notes' ? 'Notes edit' : 'Label edit'}</div> },
      { name: 'Advisory reader', body: <p className="paper-card">Limit edits to the label file.</p> },
      { name: 'Enforced permission', className: 'toothed', body: <><div className="gate">Write control</div>
        <dl className="reject-bin"><dt>Rejected tray</dt><dd>{state.chute}</dd><dd className="mono">{state.denied} denied</dd></dl></> },
      { name: 'Review and worktree', body: <><p>{state.worktree}</p><p className="mono">{state.accepted} accepted · {state.defects} defects</p></> },
    ]}
  />
}

export function Network() {
  return <TechnicalExercise id="20.01" initial={initialNetwork} initialInput={initialNetworkInput} results={networkResults} mechanism="network-boundary"
    ticket="Request envelope" actions={[{ label: 'Send request', run: sendEnvelope }]}
    controls={(input, set) => <>
      <Selector label="Source" value={input.source} items={[['laptop', 'Laptop'], ['phone', 'LAN phone'], ['outside', 'Outside browser']]}
        setValue={source => set({ ...input, source })} />
      <Selector label="Service" value={input.service} items={[['loopback', 'Loopback only'], ['lan', 'LAN open'], ['blocked', 'LAN blocked'], ['public', 'Public active']]}
        setValue={service => set({ ...input, service })} />
      <Selector label="Destination" value={input.destination} items={[['local', 'localhost'], ['lan', 'LAN address'], ['public', 'Public host']]}
        setValue={destination => set({ ...input, destination })} />
    </>}
    stations={(state, input) => [
      { name: 'Browser and laptop boundary', body: <><div className="gate mono">127.0.0.1</div>
        <dl className="receipt"><dt>Last response seen by the requesting browser</dt><dd>{state.receipt}</dd></dl></> },
      { name: 'Private network', body: <p>{input.service === 'lan' ? 'LAN listener available' : 'LAN listener unavailable'}</p> },
      { name: 'Public host', body: <p className="mono">planner.example</p> },
    ]}
  />
}

export function Build() {
  return <TechnicalExercise id="20.02" initial={initialBuild} initialInput={{ failure: 'none', configured: true } satisfies BuildInput}
    results={buildResults} ticket="Commit C2" actions={[{ label: 'Start candidate', run: startBuild }, { label: 'Promote', run: promote }]}
    controls={(input: BuildInput, set) => <>
      <Selector label="First failure" value={input.failure}
        items={[['none', 'None'], ['checks', 'Checks'], ['build', 'Build'], ['preview', 'Preview']]}
        setValue={failure => set({ ...input, failure })} />
      <Switch label="Build configuration present" value={input.configured !== false}
        setValue={configured => set({ ...input, configured })} />
    </>}
    stations={state => [
      { name: 'Release checks', body: <p className="paper-card mono">Candidate C2</p> },
      { name: 'Build artifact', body: <div className="gate">Static build</div> },
      { name: 'Preview host', body: <p className="mono">Preview: {state.preview}</p> },
      { name: 'Production host', body: <p className="paper-card mono">Serving {state.production}</p> },
    ]}
  />
}

export function Rollback() {
  return <TechnicalExercise id="20.03" initial={initialRollback} initialInput={{ compatibility: 'compatible' } satisfies RollbackInput}
    results={rollbackResults} ticket="Versioned request" actions={[
      { label: 'Probe production', run: probe }, { label: 'Roll back code', run: rollBack }, { label: 'Check schema', run: checkSchema },
    ]}
    controls={(input: RollbackInput, set) => <Selector label="Schema" value={input.compatibility}
      items={[['compatible', 'Compatible'], ['changed', 'Changed']]} setValue={compatibility => set({ compatibility })} />}
    stations={(state, input) => [
      { name: 'Request source', body: <p>External browser</p> },
      { name: 'Previous artifact', body: <p className="paper-card mono">C1 · {input.compatibility}</p> },
      { name: 'Production and smoke', body: <><p className="mono">Serving {state.production}</p><div className="receipt">{state.smoke}</div></> },
    ]}
  />
}

export function Counter() {
  return <TechnicalExercise id="01.01" initial={initialCounter} initialInput={{ step: '1' }}
    results={['Count increases', 'Count unchanged', 'Invalid input']} ticket="Add request" actions={[{ label: 'Add', run: add }]}
    controls={(input, set) => <label>Step<input inputMode="numeric" value={input.step} onChange={event => set({ step: event.target.value })} /></label>}
    stations={(state, input) => [
      { name: 'Input slots', body: <p className="paper-card mono">Step: {input.step}</p> },
      { name: 'Rule plate', body: <p className="gate mono">Proposed count ≤ 5</p> },
      { name: 'Count tray', body: <p className="receipt mono">Count: {state.count}</p> },
    ]}
  />
}

export const workbenches = {
  '01.01': Counter,
  '04.04': HttpLedger,
  '11.02': AgentGate,
  '20.01': Network,
  '20.02': Build,
  '20.03': Rollback,
}
