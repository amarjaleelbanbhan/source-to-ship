import { sequence } from './trace'
export interface CounterState { count: number }
export interface CounterInput { step: string }
export const initialCounter: CounterState = { count: 0 }
export function add(state: CounterState, input: CounterInput) {
  const text = input.step.trim()
  if (!/^[1-5]$/.test(text)) {
    return sequence<CounterState>([[0, 'Enter a whole number from 1 to 5'], [2, 'Count unchanged']],
      'Invalid input', 'invalid', 0)
  }
  const proposed = state.count + Number(text)
  const allowed = proposed <= 5
  const count = allowed ? proposed : state.count
  return sequence<CounterState>([
    [0, 'Input: ' + text], [1, 'Proposed: ' + proposed], [1, allowed ? 'Within limit' : 'Limit reached'],
    [2, 'Count: ' + count, { count }],
  ], allowed ? 'Count increases' : 'Count unchanged', allowed ? 'increased' : 'limited', 2)
}
