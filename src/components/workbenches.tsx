'use client'
import type { LiveLesson } from '@/course/live'
import { add, initialCounter } from '@/sim/counter'
import { agentResults, feedAgent, initialAgent, initialAgentInput } from '@/sim/agent'
import { httpResults, initialHttp, initialHttpInput, rawHttp, rawSql, sendHttp } from '@/sim/http'
import {
  buildResults, checkSchema, initialBuild, initialNetwork, initialNetworkInput, initialRollback,
  networkResults, probe, promote, rollBack, rollbackResults, sendEnvelope, startBuild,
  type BuildInput, type RollbackInput,
} from '@/sim/deploy'
import { Machine, Selector, Switch } from './machine'
import { BoundaryWorkbench, HandlerWorkbench, TaskWorkbench } from './first-program'
import { ApprovalWorkbench, BriefWorkbench } from './agent-context'
import { ApiWorkbench, FilesWorkbench, PersistenceWorkbench, VisitWorkbench } from './web-workbenches'

import {
  AsyncWorkbench, ChatWorkbench, ClaimWorkbench, ConditionWorkbench, ContextWorkbench, FunctionWorkbench,
  LoopWorkbench, PredicateWorkbench, PromptWorkbench, SnippetWorkbench, TypesWorkbench,
} from './foundations'

import {
  AcceptanceWorkbench, ArchitectureWorkbench, BoundaryDesignWorkbench, ClassificationWorkbench, DecisionWorkbench,
  EvidenceWorkbench, FeasibilityWorkbench, InvariantWorkbench, JourneyWorkbench, LayoutWorkbench, ProblemsWorkbench,
  SaveWorkbench, ScopeWorkbench,
} from './planning-workbenches'

import { EnvironmentWorkbench, InstallWorkbench, PortWorkbench, GitIndexWorkbench, GitBranchWorkbench, HygieneWorkbench, BaselineWorkbench, PatchWorkbench, HandoffWorkbench, CreateWorkbench, EditWorkbench, SchemaWorkbench, ReproduceWorkbench, BreakpointWorkbench, RefactorWorkbench } from './engineering-workbenches'

import { AuditWorkbench, AssertionWorkbench, FindingWorkbench, OracleWorkbench, LevelWorkbench, IsolationWorkbench, TraceEvidenceWorkbench, MeasureWorkbench, CandidateWorkbench, OwnerWorkbench, BindingWorkbench, ResidualWorkbench } from './quality-workbenches'

import { TriggerWorkbench, GateWorkbench, WorkflowWorkbench, IncidentWorkbench, RestoreWorkbench, OwnershipWorkbench, CapstoneBriefWorkbench, DossierWorkbench, RubricWorkbench } from './release-workbenches'

function HttpLedger() {
  return <Machine id="04.04" initial={initialHttp()} initialInput={initialHttpInput} results={httpResults}
    ticket="POST /api/tasks" actions={[{ label: 'Send POST', run: sendHttp }]}
    controls={(input, set) => <>
      <label>Task title<input value={input.title} onChange={event => set({ ...input, title: event.target.value })} /></label>
      <Switch label="Token valid" value={input.valid} setValue={valid => set({ ...input, valid })} />
      <Switch label="Create permission" value={input.allowed} setValue={allowed => set({ ...input, allowed })} />
      <Switch label="Database available" value={input.available} setValue={available => set({ ...input, available })} />
    </>}
    stations={(state, input) => [
      { name: 'Browser', body: <><p className="mono">POST /api/tasks</p><p className="sample-value">{input.title || 'Empty title'}</p>
        <dl className="receipt"><dt>Last response</dt><dd>{state.receipt?.label ?? '—'}</dd></dl></> },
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

function AgentGate() {
  return <Machine id="11.02" initial={initialAgent} initialInput={initialAgentInput} results={agentResults}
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

function Network() {
  return <Machine id="20.01" initial={initialNetwork} initialInput={initialNetworkInput} results={networkResults}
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
      { name: 'Laptop boundary', body: <div className="gate mono">127.0.0.1</div> },
      { name: 'Private network', body: <p>{input.service === 'lan' ? 'LAN listener available' : 'LAN listener unavailable'}</p> },
      { name: 'Public host', body: <><p className="mono">planner.example</p><dl className="receipt"><dt>Response</dt><dd>{state.receipt}</dd></dl></> },
    ]}
  />
}

function Build() {
  return <Machine id="20.02" initial={initialBuild} initialInput={{ failure: 'none' } satisfies BuildInput}
    results={buildResults} ticket="Commit C2" actions={[{ label: 'Start candidate', run: startBuild }, { label: 'Promote', run: promote }]}
    controls={(input: BuildInput, set) => <Selector label="First failure" value={input.failure}
      items={[['none', 'None'], ['checks', 'Checks'], ['build', 'Build'], ['preview', 'Preview']]}
      setValue={failure => set({ failure })} />}
    stations={state => [
      { name: 'Release checks', body: <p className="paper-card mono">Candidate C2</p> },
      { name: 'Build artifact', body: <div className="gate">Static build</div> },
      { name: 'Preview host', body: <p className="mono">Preview: {state.preview}</p> },
      { name: 'Production host', body: <p className="paper-card mono">Serving {state.production}</p> },
    ]}
  />
}

function Rollback() {
  return <Machine id="20.03" initial={initialRollback} initialInput={{ compatibility: 'compatible' } satisfies RollbackInput}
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

function Counter() {
  return <Machine id="01.01" initial={initialCounter} initialInput={{ step: '1' }}
    results={['Count increases', 'Count unchanged', 'Invalid input']} ticket="Add request" actions={[{ label: 'Add', run: add }]}
    controls={(input, set) => <label>Step<input inputMode="numeric" value={input.step} onChange={event => set({ step: event.target.value })} /></label>}
    stations={(state, input) => [
      { name: 'Input slots', body: <p className="paper-card mono">Step: {input.step}</p> },
      { name: 'Rule plate', body: <p className="gate mono">Proposed count ≤ 5</p> },
      { name: 'Count tray', body: <p className="receipt mono">Count: {state.count}</p> },
    ]}
  />
}
export function LiveWorkbench({ id }: { id: LiveLesson }) {
  switch (id) {
    case '19.01': return <TriggerWorkbench />
    case '19.02': return <GateWorkbench />
    case '19.03': return <WorkflowWorkbench />
    case '21.01': return <IncidentWorkbench />
    case '21.02': return <RestoreWorkbench />
    case '21.03': return <OwnershipWorkbench />
    case '22.01': return <CapstoneBriefWorkbench />
    case '22.02': return <DossierWorkbench />
    case '22.03': return <RubricWorkbench />
    case '15.01': return <AuditWorkbench />
    case '15.02': return <AssertionWorkbench />
    case '15.03': return <FindingWorkbench />
    case '16.01': return <OracleWorkbench />
    case '16.02': return <LevelWorkbench />
    case '16.03': return <IsolationWorkbench />
    case '17.01': return <TraceEvidenceWorkbench />
    case '17.02': return <MeasureWorkbench />
    case '17.03': return <CandidateWorkbench />
    case '18.01': return <OwnerWorkbench />
    case '18.02': return <BindingWorkbench />
    case '18.03': return <ResidualWorkbench />
    case '09.01': return <EnvironmentWorkbench />
    case '09.02': return <InstallWorkbench />
    case '09.03': return <PortWorkbench />
    case '10.01': return <GitIndexWorkbench />
    case '10.02': return <GitBranchWorkbench />
    case '10.03': return <HygieneWorkbench />
    case '12.01': return <BaselineWorkbench />
    case '12.02': return <PatchWorkbench />
    case '12.03': return <HandoffWorkbench />
    case '13.01': return <CreateWorkbench />
    case '13.02': return <EditWorkbench />
    case '13.03': return <SchemaWorkbench />
    case '14.01': return <ReproduceWorkbench />
    case '14.02': return <BreakpointWorkbench />
    case '14.03': return <RefactorWorkbench />
    case '01.01': return <Counter />
    case '01.02': return <HandlerWorkbench />
    case '01.03': return <BoundaryWorkbench />
    case '01.04': return <TaskWorkbench />
    case '02.01': return <ClaimWorkbench />
    case '02.02': return <ContextWorkbench />
    case '02.03': return <PromptWorkbench />
    case '02.04': return <ChatWorkbench />
    case '02.05': return <SnippetWorkbench />
    case '03.01': return <TypesWorkbench />
    case '03.02': return <ConditionWorkbench />
    case '03.03': return <LoopWorkbench />
    case '03.04': return <FunctionWorkbench />
    case '03.05': return <AsyncWorkbench />
    case '03.06': return <PredicateWorkbench />
    case '04.01': return <FilesWorkbench />
    case '04.02': return <VisitWorkbench />
    case '04.03': return <ApiWorkbench />
    case '04.04': return <HttpLedger />
    case '04.05': return <PersistenceWorkbench />
    case '05.01': return <ProblemsWorkbench />
    case '05.02': return <EvidenceWorkbench />
    case '05.03': return <FeasibilityWorkbench />
    case '05.04': return <DecisionWorkbench />
    case '06.01': return <ClassificationWorkbench />
    case '06.02': return <ScopeWorkbench />
    case '06.03': return <AcceptanceWorkbench />
    case '07.01': return <JourneyWorkbench />
    case '07.02': return <LayoutWorkbench />
    case '07.03': return <SaveWorkbench />
    case '08.01': return <BoundaryDesignWorkbench />
    case '08.02': return <InvariantWorkbench />
    case '08.03': return <ArchitectureWorkbench />
    case '11.01': return <BriefWorkbench />
    case '11.02': return <AgentGate />
    case '11.03': return <ApprovalWorkbench />
    case '20.01': return <Network />
    case '20.02': return <Build />
    case '20.03': return <Rollback />
  }
}
