import { sequence } from './trace'

export interface HandlerState { count: number; rendered: number }
export interface HandlerInput { connected: boolean }
export const initialHandler: HandlerState = { count: 4, rendered: 4 }
export function clickProgram(state: HandlerState, input: HandlerInput) {
  const shown = 'Rendered count: ' + state.rendered
  if (!input.connected) return sequence<HandlerState>([[0, 'Click'], [1, 'No handler registered'], [2, shown]], shown, 'disconnected', 1)
  if (state.count >= 5) return sequence<HandlerState>([[0, 'Click'], [1, 'Handler called'], [1, 'Limit reached'], [2, shown]], shown, 'limit', 2)
  const count = state.count + 1
  const rendered = 'Rendered count: ' + count
  return sequence<HandlerState>([[0, 'Click'], [1, 'Handler called'], [1, 'Proposed: ' + count],
    [1, 'Count assigned: ' + count, { ...state, count }], [2, rendered, { count, rendered: count }]], rendered, 'connected', 3)
}

export interface BoundaryState { count: number; limit: number }
export interface BoundaryInput { step: string; proposedLimit: string }
export const initialBoundary: BoundaryState = { count: 0, limit: 3 }
export function setLimit(state: BoundaryState, input: BoundaryInput) {
  if (state.count !== 0) return sequence<BoundaryState>([[1, 'Reset before editing the limit'], [2, 'Limit: ' + state.limit]],
    'Limit unchanged', 'held', 0)
  if (!/^[1-5]$/.test(input.proposedLimit.trim())) return sequence<BoundaryState>([[1, 'Enter a whole number from 1 to 5']],
    'Invalid input', 'invalid', 0)
  const limit = Number(input.proposedLimit)
  return sequence<BoundaryState>([[1, 'Limit set to ' + limit, { ...state, limit }]], 'Limit changed', 'changed', 0)
}
export function addBoundary(state: BoundaryState, input: BoundaryInput) {
  if (!/^[1-5]$/.test(input.step.trim())) return sequence<BoundaryState>([[0, 'Enter a whole number from 1 to 5']],
    'Invalid input', 'invalid', 0)
  const count = state.count + Number(input.step)
  if (count > state.limit) return sequence<BoundaryState>([[1, 'Proposed: ' + count], [1, 'Limit reached'], [2, 'Count: ' + state.count]],
    'Count unchanged', 'blocked', 1)
  return sequence<BoundaryState>([[1, 'Proposed: ' + count], [2, 'Count: ' + count, { ...state, count }]],
    'Count increases', count === state.limit ? 'exact' : 'increase', 1)
}

export interface ProgramTask { id: number; title: string; done: boolean }
export interface TaskTray { nextId: number; tasks: ProgramTask[] }
export interface TaskTrayInput { title: string; selectedId: string }
export const emptyTray: TaskTray = { nextId: 1, tasks: [] }
export const tally = (state: TaskTray) => 'Done: ' + state.tasks.filter(task => task.done).length + '/' + state.tasks.length

export function addTask(state: TaskTray, input: TaskTrayInput) {
  const title = input.title.trim()
  if (!title || Array.from(title).length > 80) return sequence<TaskTray>([
    [1, 'Enter a title with 1–80 characters'], [2, tally(state)],
  ], 'Title rejected', 'blank', 0)
  const result = { nextId: state.nextId + 1, tasks: [...state.tasks, { id: state.nextId, title, done: false }] }
  return sequence<TaskTray>([[1, 'Title accepted'], [2, 'Added #' + state.nextId, result], [2, tally(result)]],
    'Task added', 'add', 1)
}
export function markTask(state: TaskTray, input: TaskTrayInput) {
  const task = state.tasks.find(row => String(row.id) === input.selectedId.trim())
  if (!task) return sequence<TaskTray>([[1, 'Task not found'], [2, tally(state)]], 'Task not found', 'missing', 0)
  if (task.done) return sequence<TaskTray>([[1, 'Already complete'], [2, tally(state)]], 'Already complete', 'repeat', 0)
  const result = { ...state, tasks: state.tasks.map(row => row === task ? { ...row, done: true } : row) }
  return sequence<TaskTray>([[1, 'Completed #' + task.id, result], [2, tally(result)]], 'Task completed', 'done', 0)
}
