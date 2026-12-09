import { sequence, type Checkpoint, type Run } from './trace'

export const sql = 'INSERT INTO tasks (title)\nVALUES ($1)\nRETURNING id, title;'
export interface Task { id: number; title: string }
export interface HttpState { rows: Task[]; nextId: number; receipt?: HttpReceipt }
export interface HttpReceipt { status: number; label: string; body: Task | { error: string }; title: string; valid: boolean; parameter?: string; dbDown?: boolean }
export interface HttpInput { title: string; valid: boolean; allowed: boolean; available: boolean }

export function initialHttp(): HttpState {
  return { rows: [{ id: 1, title: 'Setup repo' }, { id: 2, title: 'Read docs' }], nextId: 3 }
}
export const initialHttpInput: HttpInput = { title: 'Write tests', valid: true, allowed: true, available: true }
export const httpResults = ['201 Created', '401 Unauthorized', '403 Forbidden', '400 Bad Request', '500 Internal Server Error']

export function sendHttp(state: HttpState, input: HttpInput): Run<HttpState> {
  const steps: [number, string, HttpState?, Checkpoint<HttpState>['path']?][] = [[0, 'POST /api/tasks']]
  function finish(
    index: number, error: string, evidence: string, outcome: HttpState = state,
    row?: Task, parameter?: string,
  ) {
    const label = httpResults[index]
    const receipt = {
      label, status: Number(label.slice(0, 3)), body: row ?? { error },
      title: input.title, valid: input.valid, parameter, dbDown: index === 4,
    }
    const cause = steps.length - 1
    steps.push([0, 'HTTP ' + label, { ...outcome, receipt }, 'return'], [0, 'Rows: ' + outcome.rows.length, undefined, 'return'])
    return sequence(steps, label, evidence, cause)
  }
  if (!input.valid) {
    steps.push([1, 'Authentication failed'])
    return finish(1, 'Authentication required', '401')
  }
  steps.push([1, 'Identity verified'])
  if (!input.allowed) {
    steps.push([1, 'Create denied'])
    return finish(2, 'Create forbidden', '403')
  }
  steps.push([1, 'Create allowed'])
  const title = input.title.trim()
  const length = Array.from(title).length
  if (length < 1 || length > 80) {
    steps.push([1, 'Invalid title'])
    return finish(3, 'Enter a title with 1–80 characters', '400')
  }
  steps.push([1, 'Title accepted'])
  if (!input.available) {
    steps.push([2, 'Database unavailable; no commit'])
    return finish(4, 'Could not save task', '500', state, undefined, title)
  }
  const row = { id: state.nextId, title }
  const outcome = { ...state, rows: [...state.rows, row], nextId: row.id + 1 }
  steps.push([2, 'Committed #' + row.id, outcome])
  const repeated = state.rows.some(existing => existing.id >= 3 && existing.title === title)
  return finish(0, '', repeated ? '201-repeat' : length === 80 ? '201-boundary' : '201', outcome, row, title)
}

export function rawHttp(receipt: HttpReceipt) {
  const challenge = receipt.status === 401 ? '\nWWW-Authenticate: Bearer' : ''
  return 'POST /api/tasks\nAuthorization: Bearer ' + (receipt.valid ? 'SIM_VALID' : 'SIM_INVALID')
    + '\n\n' + JSON.stringify({ title: receipt.title }, null, 2)
    + '\n\nHTTP ' + receipt.label + challenge + '\n\n' + JSON.stringify(receipt.body, null, 2)
}

export function rawSql(receipt: HttpReceipt) {
  if (receipt.parameter === undefined) return 'No SQL attempted'
  return sql + '\n\n$1 = ' + JSON.stringify(receipt.parameter)
    + (receipt.dbDown ? '\nNot executed · database unavailable' : '')
}
