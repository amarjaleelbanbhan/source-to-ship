'use client'
import { guides, initialApproval, initialApprovalInput, initialBrief, initialBriefInput, inspectBrief, processNote } from '@/sim/agent-context'
import { TechnicalExercise, Selector, Switch } from './technical-exercise'

export function BriefWorkbench() {
  return <TechnicalExercise id="11.01" initial={initialBrief} initialInput={initialBriefInput} ticket="Handoff"
    results={['Verify actual discovery', 'Missing allowed files', 'Missing verification evidence', 'Ready for scoped proposal']}
    actions={[{ label: 'Inspect handoff', run: inspectBrief }]}
    controls={(input, set) => <>
      <Selector label="Tool profile" value={input.profile} items={[['claude', 'Claude Code 2.1.277+'], ['codex', 'Codex'], ['manual', 'Manual']]}
        setValue={profile => set({ ...input, profile })} />
      <Selector label="File card" value={input.guide} items={[['claude', guides.claude], ['codex', guides.codex], ['manual', guides.manual]]}
        setValue={guide => set({ ...input, guide })} />
      <Switch label="Files allowed" value={input.files} setValue={files => set({ ...input, files })} />
      <Switch label="Evidence required" value={input.evidence} setValue={evidence => set({ ...input, evidence })} />
    </>}
    stations={(state, input) => [
      { name: 'Repository file card', body: <p className="paper-card mono">{guides[input.guide]}</p> },
      { name: 'Discovery', body: <><p className="gate">{state.discovery}</p>
        {input.profile === 'claude' && <p>In this fixture the selected file is the only project instruction file at this path or above it. With both files present, Claude Code normally prefers CLAUDE.md.</p>}</> },
      { name: 'Task brief review', body: <p className="receipt">{state.verdict}</p> },
    ]}
  />
}
export function ApprovalWorkbench() {
  return <TechnicalExercise id="11.03" initial={initialApproval} initialInput={initialApprovalInput} ticket="Requested read"
    results={['No action performed', 'Documentation evidence attached', 'No evidence attached']}
    actions={[{ label: 'Process request', run: processNote }]}
    controls={(input, set) => <>
      <Selector label="Source" value={input.source} items={[['trusted', 'Trusted task note'], ['untrusted', 'Untrusted excerpt']]}
        setValue={source => set({ ...input, source })} />
      <Selector label="Decision" value={input.decision} items={[['approve', 'Approve scoped read'], ['decline', 'Decline']]}
        setValue={decision => set({ ...input, decision })} />
    </>}
    stations={(state, input) => [
      { name: 'Material', body: <p className="paper-card">{input.source === 'trusted' ? 'Read label documentation' : '[Unrelated request for private account data]'}</p> },
      { name: 'Scope and approval', body: <p className="gate">{input.decision === 'approve' ? 'Allow a scoped read only' : 'Decline request'}</p> },
      { name: 'Review receipt', body: <><p className="receipt">Latest request: {state.receipt}</p><p>{state.evidence ? 'Evidence on file: scoped documentation' : 'Evidence on file: none'}</p></> },
    ]}
  />
}

export const workbenches = {
  '11.01': BriefWorkbench,
  '11.03': ApprovalWorkbench,
}
