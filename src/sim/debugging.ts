import { report, type Report } from './preparation'
import { sequence, type Checkpoint, type Run } from './trace'

export interface ReproduceInput { reverse: boolean }
export interface ReproduceState { completed: number | null; outcome: string }
export const initialReproduce: ReproduceState = { completed: null, outcome: '—' }
export function reproduce(_: ReproduceState, input: ReproduceInput) {
  const expected = input.reverse ? 8 : 3
  const outcome = expected === 3 ? 'Symptom absent' : 'Mismatch'
  return sequence<ReproduceState>([[0, 'Expected #' + expected, initialReproduce], [1, 'Handler receives index 0'],
    [2, 'Changed #3', { completed: 3, outcome: '—' }], [2, outcome, { completed: 3, outcome }]],
    outcome, input.reverse ? 'reverse' : 'forward', 1)
}

export interface BreakpointInput { breakAt: 'Click' | 'Resolve' | 'Write' | 'None'; stable: boolean }
export interface DebugState { target: number | null; completed: number | null; stack: string }
export const initialDebug: DebugState = { target: null, completed: null, stack: 'Empty' }
export function debugClick(_: DebugState, input: BreakpointInput): Run<DebugState> {
  const target = input.stable ? 8 : 3
  const stack = 'render > toggle > update'
  const steps: Checkpoint<DebugState>[] = []
  const add = (phase: BreakpointInput['breakAt'], station: number, message: string, state: DebugState) => {
    if (phase === input.breakAt) {
      steps.push({ station, message: 'Paused before ' + phase + (phase === 'Write' ? ', rows unchanged' : ''), pause: true })
    }
    steps.push({ message, station, state })
  }
  add('Click', 0, 'Click #8', { ...initialDebug, stack })
  add('Resolve', 1, 'Resolved #' + target, { ...initialDebug, target, stack })
  add('Write', 2, 'Wrote #' + target, { target, completed: target, stack: 'Empty' })
  return { steps, result: 'Wrote #' + target, evidence: (input.stable ? 'stable-' : 'index-') + input.breakAt,
    cause: steps.findIndex(step => step.message.startsWith('Resolved #')) }
}
export interface RefactorInput { patch: 'mapped' | 'helper' | 'blank' }
export function compareRefactor(_: Report, input: RefactorInput) {
  const review = 'Reversed update: #8 matches'
  switch (input.patch) {
    case 'mapped': return report('Behavior fix verified in fixture', 'fix', review, 'Blank rejected')
    case 'helper': return report('Behavior preserved in fixture', 'preserved', review, 'Blank rejected')
    case 'blank': return report('Changed behavior', 'changed', review, 'Blank unexpectedly saved')
  }
}
