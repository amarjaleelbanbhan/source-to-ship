import { sequence } from './trace'
import { report, type Report } from './preparation'

export interface TriggerInput { event: 'pr' | 'push' | 'manual'; lock: boolean }
export function triggerJob(_: Report, input: TriggerInput) {
  if (input.event !== 'pr') return report('No runner assigned', 'not-triggered', 'No matching trigger')
  const steps = ['Workflow triggered', 'Runner assigned', 'Checkout', 'Runtime set']
  return input.lock ? report('Install succeeded', 'installed', ...steps)
    : report('Job failed', 'lock-missing', ...steps, 'Lockfile missing')
}
export const gateNames = ['Lint', 'Types', 'Test', 'Security', 'Build'] as const
export type Gate = (typeof gateNames)[number]
type Candidate = 'C1' | 'C2'
export interface GateInput { candidate: Candidate; fail: Gate | 'None'; enforcement: boolean }
export interface GateRecord { id: number; candidate: Candidate; passed: boolean; artifact: boolean }
export interface GateState { runs: GateRecord[] }
export const initialGates: GateState = { runs: [] }
export function runGates(state: GateState, input: GateInput) {
  let blocked = false
  const steps: [number, string, GateState?][] = gateNames.map((gate, index) => {
    const station = index < 2 ? 0 : index < 4 ? 1 : 2
    if (blocked) return [station, gate + ' skipped']
    blocked = input.fail === gate
    return [station, gate + (blocked ? ' fail' : ' pass')]
  })
  const result = blocked ? 'No artifact' : 'Artifact ' + input.candidate
  steps.push([2, result, { runs: [...state.runs, {
    id: state.runs.length + 1, candidate: input.candidate, passed: !blocked, artifact: !blocked,
  }] }])
  return sequence(steps, result, blocked ? 'failed' : 'passed', blocked ? gateNames.findIndex(gate => gate === input.fail) : 4)
}
export function checkMerge(state: GateState, input: GateInput) {
  if (!input.enforcement) return sequence<GateState>([[1, 'Gate advisory'], [2, 'Review required']], 'Review required', 'advisory', 0)
  const current = state.runs.findLast(run => run.candidate === input.candidate)
  return current?.passed
    ? sequence<GateState>([[1, 'Required check matches ' + input.candidate], [2, 'Merge eligible']], 'Merge eligible', 'eligible', 0)
    : sequence<GateState>([[1, 'Evidence missing or failing for ' + input.candidate], [2, 'Merge blocked']], 'Merge blocked', 'blocked', 0)
}

export interface WorkflowInput { job: 'verify' | 'deploy'; scope: 'read' | 'deploy'; reviewed: boolean; matches: boolean }
export function checkWorkflow(_: Report, input: WorkflowInput) {
  if (input.job === 'verify') return input.scope === 'read'
    ? report('Job eligible', 'verify', 'Verification lane', 'No deploy secret') : report('Hold', 'excess', 'Excess permission')
  if (!input.reviewed) return report('Hold', 'unreviewed', 'Review source before release')
  if (input.scope !== 'deploy') return report('Hold', 'missing-permission', 'Deployment scope required')
  return input.matches ? report('Release eligible', 'deploy', 'Artifact matched') : report('Hold', 'mismatch', 'Artifact identity mismatch')
}
