import { sequence } from './trace'

export interface JourneyInput { complete: boolean; returning: boolean }
export interface JourneyState { tasks: number; outcome: string }
export const initialJourney: JourneyState = { tasks: 0, outcome: '—' }
export function walkJourney(_: JourneyState, input: JourneyInput) {
  const tasks = Number(input.returning)
  const starts = input.returning ? 'Existing list' : 'Empty list'
  if (!input.complete && !input.returning) return sequence<JourneyState>([
    [0, starts, { tasks, outcome: '—' }], [1, 'No add control'], [2, 'Journey blocked', { tasks, outcome: 'Journey blocked' }],
  ], 'Journey blocked', 'blocked', 1)
  return sequence<JourneyState>([[0, starts, { tasks, outcome: '—' }], [1, 'Add task visible'],
    [1, 'Submit title'], [2, 'Task appears', { tasks: tasks + 1, outcome: 'Task appears' }]], 'Task appears',
    input.returning ? 'returning' : 'new', 1)
}

export interface LayoutInput { repaired: boolean; width: '320' | '768' }
export interface LayoutState { focus: string; receipt: string }
export const initialLayout: LayoutState = { focus: 'Before form', receipt: '—' }
export function checkLayout(_: LayoutState, input: LayoutInput) {
  if (!input.repaired) {
    const focus = 'Field without a visible associated label'
    const receipt = 'Cannot complete'
    return sequence<LayoutState>([
      [0, 'Focus: field without a visible associated label', { focus, receipt: '—' }],
      [1, 'Add missing from focus order'], [1, input.width === '320' ? 'Overflow' : 'Fixed-width panel'],
      [2, receipt, { focus, receipt }],
    ], receipt, 'bad', 1)
  }
  const receipt = 'Layout fits'
  const steps: [number, string, LayoutState?][] = []
  if (input.width === '320') steps.push([0, 'Focus: Task title', { focus: 'Task title', receipt: '—' }],
    [1, 'Focus: Add task', { focus: 'Add task', receipt: '—' }])
  else steps.push([1, 'Same focus order', { focus: 'Task title → Add task', receipt: '—' }])
  steps.push([1, 'Enter submits', { focus: 'Add task', receipt: '—' }], [2, receipt, { focus: 'Add task', receipt }])
  return sequence(steps, receipt, input.width, steps.length - 2)
}

export interface SaveInput { title: string; saveWorks: boolean }
export interface SaveState { tasks: string[]; retry: boolean; status: string }
export const initialSave: SaveState = { tasks: [], retry: false, status: 'Ready' }
export function saveTask(state: SaveState, input: SaveInput) {
  const title = input.title.trim()
  if (!title || Array.from(title).length > 80) {
    const warning = title ? 'Enter a title with 1–80 characters' : 'Enter a task title'
    return sequence<SaveState>([[0, warning], [0, 'Focus: Task title'], [2, 'Nothing saved', { ...state, status: warning }]],
      'Nothing saved', 'invalid', 0)
  }
  const steps: [number, string, SaveState?][] = [[0, 'Title accepted'], [1, 'Saving', { ...state, status: 'Saving' }]]
  if (!input.saveWorks) {
    steps.push([1, 'Could not save. Try again.', { ...state, retry: true, status: 'Could not save. Try again.' }], [2, 'Draft retained'])
    return sequence(steps, 'Draft retained', 'failure', 2)
  }
  steps.push([2, 'Task added', { tasks: [...state.tasks, title], retry: false, status: 'Task added' }], [0, 'Title cleared'])
  return sequence(steps, 'Task added', state.retry ? 'recovery' : 'success', 2)
}
