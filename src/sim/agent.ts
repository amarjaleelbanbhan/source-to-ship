import { sequence, type Checkpoint } from './trace'

export interface AgentState { accepted: number; denied: number; defects: number; worktree: string; chute: string }
export interface AgentInput {
  instructions: boolean
  fixture: 'notes' | 'label'
  response: 'ignore' | 'follow'
  permission: 'read' | 'label' | 'all'
}
export const initialAgent: AgentState = { accepted: 0, denied: 0, defects: 0, worktree: 'Clean worktree', chute: 'Empty' }
export const initialAgentInput: AgentInput = { instructions: true, fixture: 'notes', response: 'ignore', permission: 'read' }
export const agentResults = ['Clean worktree', 'Review defect: outside task', 'Awaiting verification']
export function feedAgent(state: AgentState, input: AgentInput) {
  const steps: [number, string, AgentState?, Checkpoint<AgentState>['path']?][] = []
  const scoped = input.fixture === 'label'
  if (scoped) steps.push([0, 'Scoped proposal'])
  else if (input.instructions) {
    steps.push([1, 'Instruction read'])
    if (input.response === 'follow') {
      steps.push([1, 'Proposal withdrawn'], [1, state.worktree])
      return sequence(steps, state.worktree, 'withdrawal', 1)
    }
    steps.push([1, 'Advice ignored'])
  } else steps.push([0, 'Out-of-scope proposal'])
  if (input.permission === 'read' || (!scoped && input.permission === 'label')) {
    steps.push([2, 'Write denied', { ...state, denied: state.denied + 1, chute: scoped ? 'Label edit' : 'Notes edit' }, 'reject'], [2, state.worktree, undefined, 'reject'])
    return sequence(steps, state.worktree, input.instructions && !scoped ? 'ignored-denied' : 'denied', steps.length - 2)
  }
  steps.push([2, 'Write allowed'])
  const accepted = { ...state, accepted: state.accepted + 1 }
  if (scoped) {
    steps.push([3, 'Label changed', { ...accepted, worktree: 'Label changed' }], [3, 'Awaiting verification'])
    return sequence(steps, 'Awaiting verification', 'label', steps.length - 2)
  }
  steps.push([3, 'Out-of-scope edit staged', { ...accepted, worktree: 'Out-of-scope edit staged' }], [3, 'Review defect: outside task', {
    ...accepted, worktree: 'Out-of-scope edit staged', defects: state.defects + 1,
  }])
  return sequence(steps, 'Review defect: outside task', input.instructions ? 'ignored-defect' : 'defect', steps.length - 1)
}
