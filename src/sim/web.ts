import { sequence, type Checkpoint, type Run } from './trace'
import { initialHttp, initialHttpInput, sendHttp, type HttpState } from './http'

export interface FilesInput { css: boolean; script: boolean }
export interface FilesState { loaded: FilesInput | null; count: number }
export const initialFiles: FilesState = { loaded: null, count: 0 }
export const initialFilesInput: FilesInput = { css: true, script: true }
export function loadPage(_: FilesState, input: FilesInput) {
  const result = input.script ? 'Handler registered' : 'No handler'
  return sequence<FilesState>([[0, 'Document built'], [1, input.css ? 'CSS applied' : 'Default styles'],
    [2, result, { loaded: { ...input }, count: 0 }]], result, 'loaded', 2)
}
export function clickPage(state: FilesState) {
  if (!state.loaded) return sequence<FilesState>([[0, 'Load the document first']], 'Document not loaded', 'unloaded', 0)
  const count = state.count + Number(state.loaded.script)
  const result = state.loaded.script ? 'Count increases' : 'Count unchanged'
  return sequence<FilesState>([[2, 'Click'], [2, 'Count: ' + count, { ...state, count }]], result,
    !state.loaded.script ? 'no-script' : state.loaded.css ? 'with-script' : 'no-css', 1)
}

export interface VisitInput { dns: boolean; https: boolean; path: '/' | '/missing' }
export interface WebReceipt { receipt: string; failure?: 'dns' | 'https' }
export const initialVisit: WebReceipt = { receipt: '—' }
export const initialVisitInput: VisitInput = { dns: true, https: true, path: '/' }
export function visit(_: WebReceipt, input: VisitInput) {
  const steps: [number, string, WebReceipt?][] = []
  if (!input.dns) {
    const receipt = 'No HTTP response'
    return sequence<WebReceipt>([[0, 'Name lookup failed'], [0, receipt, { receipt, failure: 'dns' }]], receipt, 'dns', 0)
  }
  steps.push([0, 'Name resolved'])
  if (!input.https) {
    const receipt = 'No HTTP response'
    steps.push([1, 'HTTPS connection failed'], [1, receipt, { receipt, failure: 'https' }])
    return sequence(steps, receipt, 'https', 1)
  }
  const missing = input.path === '/missing'
  const receipt = missing ? 'HTTP 404' : 'HTTP 200'
  steps.push([1, 'HTTPS connected'], [2, 'GET ' + input.path], [2, receipt, { receipt }],
    [3, missing ? 'Missing page' : 'Page rendered'])
  return sequence(steps, receipt, missing ? '404' : '200', 3)
}

export interface ApiInput { method: 'GET' | 'POST' | 'PUT'; path: '/api/tasks' | '/api/other'; title: string }
export interface ApiState { http: HttpState; response: string }
export const initialApi: ApiState = { http: initialHttp(), response: '—' }
export const initialApiInput: ApiInput = { method: 'GET', path: '/api/tasks', title: 'Write tests' }
export function requestApi(state: ApiState, input: ApiInput): Run<ApiState> {
  if (input.path !== '/api/tasks') {
    return sequence([[1, 'Route missing'], [0, 'HTTP 404', { ...state, response: 'HTTP 404' }], [2, 'Rows unchanged']], 'HTTP 404', '404', 0)
  }
  if (input.method === 'PUT') {
    const response = 'HTTP 405\nAllow: GET, POST'
    return sequence([[1, 'Method unsupported'], [0, 'HTTP 405, Allow: GET, POST', { ...state, response }], [2, 'Rows unchanged']],
      'HTTP 405', '405', 0)
  }
  if (input.method === 'GET') {
    const response = 'HTTP 200\n\n' + JSON.stringify(state.http.rows, null, 2)
    return sequence([[1, 'Route found'], [2, 'Read ledger'], [0, 'HTTP 200', { ...state, response }],
      [2, 'Rows: ' + state.http.rows.length]], 'HTTP 200', 'get', 1)
  }
  const write = sendHttp(state.http, { ...initialHttpInput, title: input.title })
  const steps: Checkpoint<ApiState>[] = write.steps.map(step => ({
    message: step.message, station: step.station, path: step.path,
    state: step.state ? {
      http: step.state, response: step.state.receipt && step.station === 0
        ? 'HTTP ' + step.state.receipt.label + '\n\n' + JSON.stringify(step.state.receipt.body, null, 2) : state.response,
    } : undefined,
  }))
  const created = write.result.startsWith('201')
  return { steps, result: created ? 'HTTP 201' : 'HTTP 400', evidence: created ? 'post' : 'invalid', cause: write.cause }
}

export type Store = 'memory' | 'browser' | 'server'
export interface StorageInput { store: Store; title: string }
export interface StorageState { origin: 'A' | 'B'; memory: string | null; A: string | null; B: string | null; server: string | null }
export const initialStorage: StorageState = { origin: 'A', memory: null, A: null, B: null, server: null }
export const initialStorageInput: StorageInput = { store: 'memory', title: 'Read notes' }
export const localSlot = (state: StorageState) => state[state.origin]
export function saveTitle(state: StorageState, input: StorageInput) {
  const title = input.title.trim()
  if (!title) return sequence<StorageState>([[0, 'Enter a task title']], 'Enter a task title', 'invalid-title', 0)
  const slot = input.store === 'browser' ? state.origin : input.store
  const message = slot === 'memory' ? 'Memory saved' : slot === 'server' ? 'Server saved' : 'Origin ' + slot + ' saved'
  return sequence<StorageState>([[input.store === 'server' ? 2 : 0, message, { ...state, [slot]: title }]], message, 'save', 0)
}
export function reloadPage(state: StorageState, input: StorageInput) {
  const result = { ...state, memory: null }
  const value = input.store === 'server' ? state.server : localSlot(state)
  const message = input.store === 'memory' ? 'Memory empty' : value === null ? 'No record' : value + ' restored'
  const evidence = input.store === 'memory' && state.memory !== null ? 'memory' : input.store === 'browser' && value !== null ? 'browser' : 'reload'
  return sequence<StorageState>([[0, 'Reload', result], [input.store === 'server' ? 2 : 0, message]],
    input.store === 'memory' ? 'Memory empty' : value === null ? 'No record' : 'Record restored', evidence, 0)
}
export function clearBrowser(state: StorageState) {
  const result = { ...state, [state.origin]: null }
  const present = state.server !== null
  return sequence<StorageState>([[1, 'Browser slot cleared', result], [2, present ? 'Server still has ' + state.server : 'Server slot empty']],
    present ? 'Server record survives' : 'Browser record removed', present ? 'server' : 'clear', 0)
}
export function switchOrigin(state: StorageState) {
  const origin = state.origin === 'A' ? 'B' : 'A'
  const result: StorageState = { ...state, origin, memory: null }
  const present = localSlot(result) !== null
  return sequence<StorageState>([[1, 'Origin ' + origin, result], [1, present ? 'Local record: ' + localSlot(result) : 'No local record']],
    present ? 'Local record available' : 'No local record', !present && localSlot(state) !== null ? 'origin' : 'switch', 0)
}
