import { sequence } from './trace'
import { report, type Report } from './preparation'
import { normalizeTitle } from './title'

export interface BaselineInput { baseline: boolean; narrow: boolean }
export function runBaseline(_: Report, input: BaselineInput) {
  if (!input.baseline) return report('Edit blocked', 'failed', 'Baseline C0: fail', 'Investigate existing failure')
  if (!input.narrow) return report('Revise plan', 'scope', 'Baseline C0: pass', 'Proposal outside acceptance scope')
  return report('Ready to edit', 'ready', 'Baseline C0: pass', 'Slice: create task')
}
export interface PatchInput { patch: 'valid' | 'count' | 'extra' }
export function inspectPatch(_: Report, input: PatchInput) {
  if (input.patch === 'extra') return report('Nothing staged', 'scope', 'Unexpected destructive change', 'Stop for scope decision')
  return input.patch === 'valid'
    ? report('Ready to stage', 'valid', 'Diff within scope', 'Normal passes', 'Boundary passes')
    : report('Repair', 'repair', 'Diff within scope', 'Normal passes', 'Boundary fails')
}
export interface HandoffInput { scope: boolean; checks: boolean; limitation: boolean }
export interface HandoffState { committed: boolean }
export const initialHandoff: HandoffState = { committed: false }
export function stageHandoff(state: HandoffState, input: HandoffInput) {
  if (state.committed) return sequence<HandoffState>([[1, 'Nothing to commit'], [2, 'HEAD C1']], 'HEAD C1', 'repeat', 0)
  const missing = !input.checks ? 'Add observed checks' : !input.scope ? 'Review scope' : !input.limitation ? 'Record known limitation' : null
  if (missing) return sequence<HandoffState>([[1, missing], [2, 'No commit']], 'No commit', 'incomplete', 0)
  return sequence<HandoffState>([[0, 'Scope checked'], [1, 'Evidence recorded'], [1, 'Limitation recorded'],
    [2, 'C1 committed', { committed: true }]], 'C1 committed', 'committed', 1)
}

interface Task { id: number; title: string; completed: boolean }
export interface CreateInput { title: string; source: 'live' | 'constant' }
export interface CreateState { rows: Task[]; next: number }
export const initialCreate: CreateState = { rows: [], next: 1 }
const exampleRows: Task[] = [{ id: 0, title: 'Example task', completed: false }]
export function displayedRows(state: CreateState, input: CreateInput) {
  return input.source === 'live' ? state.rows : exampleRows
}
export function createRecord(state: CreateState, input: CreateInput) {
  const title = normalizeTitle(input.title)
  if (!title) return sequence<CreateState>([[1, 'Invalid title'],
    [2, 'Stored ' + state.rows.length + ', displayed ' + displayedRows(state, input).length]], 'Invalid title', 'invalid', 0)
  const next = { rows: [...state.rows, { id: state.next, title, completed: false }], next: state.next + 1 }
  const steps: [number, string, CreateState?][] = [[1, 'Valid title'], [1, 'Store #' + state.next + ' pending', next]]
  steps.push([2, input.source === 'constant' ? 'Preview still displays Example task'
    : next.rows.length === 1 ? 'Display ' + title : 'Display ' + next.rows.length + ' rows'])
  return sequence(steps, input.source === 'constant' ? 'Preview unchanged' : 'Task added',
    input.source === 'constant' ? 'constant' : next.rows.length === 1 ? 'live' : 'repeat', input.source === 'constant' ? 2 : 1)
}
export interface EditInput { id: '3' | '8' | '9'; reverse: boolean; action: 'edit' | 'done' | 'delete'; title: string }
export interface EditState { rows: Task[] }
export const initialEdit: EditState = { rows: [{ id: 3, title: 'Read', completed: false }, { id: 8, title: 'Write', completed: false }] }
export const initialEditInput: EditInput = { id: '8', reverse: false, action: 'done', title: 'Write draft' }
export function editRecord(state: EditState, input: EditInput) {
  const task = state.rows.find(item => String(item.id) === input.id)
  if (!task) return sequence<EditState>([[1, 'Task not found'], [2, 'Rows unchanged']], 'Task not found', 'missing', 0)
  if (input.action === 'delete') {
    const rows = state.rows.filter(item => item.id !== task.id)
    return sequence<EditState>([[1, 'Remove #' + task.id, { rows }], [2, 'Rows: ' + rows.length]], 'Task deleted', 'delete', 0)
  }
  if (input.action === 'edit') {
    const title = normalizeTitle(input.title)
    if (!title) return sequence<EditState>([[1, 'Invalid title'], [2, 'Existing title retained']], 'Invalid title', 'invalid', 0)
    const rows = state.rows.map(item => item.id === task.id ? { ...item, title } : item)
    return sequence<EditState>([[1, 'Find #' + task.id], [1, 'Title valid'], [2, '#' + task.id + ' title updated', { rows }]],
      'Title updated', 'edit', 1)
  }
  if (task.completed) return sequence<EditState>([[1, 'Already complete'], [2, 'Rows unchanged']], 'Already complete', 'already', 0)
  const rows = state.rows.map(item => item.id === task.id ? { ...item, completed: true } : item)
  const steps: [number, string, EditState?][] = [[1, 'Find #' + task.id + ' by ID'], [2, '#' + task.id + ' completed', { rows }]]
  const other = state.rows.find(item => item.id !== task.id)
  if (other) steps.push([2, '#' + other.id + ' unchanged'])
  return sequence(steps, 'Task completed', input.reverse ? 'reverse' : 'done', 0)
}

export interface PersistenceInput { mode: 'healthy' | 'corrupt' | 'blocked' }
export interface PersistenceState { stored: Task[]; working: Task[]; status: string }
export const initialPersistence: PersistenceState = {
  stored: [{ id: 1, title: 'Setup', completed: false }], working: [], status: 'Ready',
}
export function loadStored(state: PersistenceState, input: PersistenceInput) {
  if (input.mode === 'corrupt') return sequence<PersistenceState>([[0, 'Malformed data'], [1, 'Recovery required'],
    [2, 'Original retained', { ...state, status: 'Recovery required' }]], 'Recovery required', 'corrupt', 0)
  return sequence<PersistenceState>([[1, 'Version 1 and records valid'], [2, 'Working: ' + state.stored.map(task => task.title).join(', '),
    { ...state, working: state.stored, status: 'Loaded' }]], 'Loaded', 'loaded', 0)
}
export function saveStored(state: PersistenceState, input: PersistenceInput) {
  if (input.mode === 'corrupt') return sequence<PersistenceState>([[1, 'Save blocked', { ...state, status: 'Recovery required' }]],
    'Save blocked', 'corrupt-save', 0)
  if (input.mode === 'blocked') return sequence<PersistenceState>([[1, 'Storage write failed'], [1, 'Draft retained'],
    [2, 'Stored and working unchanged', { ...state, status: 'Draft retained' }]], 'Draft retained', 'blocked', 0)
  if (state.stored.some(task => task.id === 2)) return sequence<PersistenceState>([[1, 'Candidate already stored']], 'Candidate already stored', 'already', 0)
  const next = [...state.stored, { id: 2, title: 'Read', completed: false }]
  return sequence<PersistenceState>([[0, 'Encoded Setup + Read'], [1, 'Storage written', { ...state, stored: next }],
    [2, 'Working: Setup, Read', { stored: next, working: next, status: 'Saved' }]], 'Saved', 'saved', 1)
}
