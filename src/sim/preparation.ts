import { sequence } from './trace'

export interface Report { outcome: string }
export const initialReport: Report = { outcome: '—' }
export function report(result: string, key: string, ...checks: string[]) {
  const steps: [number, string, Report?][] = checks.map(message => [1, message])
  steps.push([2, result, { outcome: result }])
  return sequence(steps, result, key, Math.max(0, checks.length - 1))
}
export interface EnvironmentInput { folder: 'planner' | 'downloads'; node: boolean }
export function checkEnvironment(_: Report, input: EnvironmentInput) {
  if (input.folder !== 'planner') return report('Wrong folder', 'folder', 'package.json not found')
  if (!input.node) return report('node not found on PATH', 'path', 'package.json found', 'The terminal could not find the node command')
  return report('Runtime identified', 'ready', 'package.json found', 'Node v24.0.0 (fixture)')
}

export interface InstallInput { lock: 'match' | 'drift' | 'missing'; approved: boolean }
export interface InstallState { installed: boolean; outcome: string }
export const initialInstall: InstallState = { installed: false, outcome: '—' }
export function installTree(state: InstallState, input: InstallInput) {
  const message = (result: string, key: string, installed: boolean, checks: string[]) => sequence<InstallState>([
    ...checks.map((check): [number, string] => [1, check]), [2, result, { installed, outcome: result }],
  ], result, key, Math.max(0, checks.length - 1))
  if (!input.approved) return message('No install modeled', 'unreviewed', state.installed, ['Review manifest and scripts first'])
  if (input.lock !== 'match') return message('Install blocked', input.lock, state.installed,
    ['Manifest reviewed', input.lock === 'missing' ? 'Lockfile required' : 'Lock differs'])
  return message('Install succeeded (fixture)', 'matched', true, ['Manifest reviewed', 'Lock agrees'])
}
export interface PortInput { configuration: boolean; free: boolean }
export interface PortState { listening: boolean; outcome: string }
export const initialPort: PortState = { listening: false, outcome: 'Stopped' }
export function startPort(state: PortState, input: PortInput) {
  if (state.listening) return sequence<PortState>([[2, 'Already running']], 'Already running', 'already', 0)
  if (!input.configuration) return sequence<PortState>([[1, 'Missing or invalid setting'], [2, 'Not listening', { listening: false, outcome: 'Not listening' }]],
    'Not listening', 'configuration', 0)
  const outcome = input.free ? 'Listening on 127.0.0.1:4173' : 'Not listening'
  const checks: [number, string, PortState?][] = [[1, 'Config accepted']]
  if (!input.free) checks.push([1, 'Address in use'])
  checks.push([2, outcome, { listening: input.free, outcome }])
  return sequence(checks, outcome, input.free ? 'start' : 'occupied', checks.length - 2)
}
export function stopPort() {
  return sequence<PortState>([[2, 'Stopped', initialPort]], 'Stopped', 'stop', 0)
}
export function probePort(state: PortState) {
  return state.listening
    ? sequence<PortState>([[2, 'HTTP 200', { ...state, outcome: 'HTTP 200' }]], 'HTTP 200', 'listening', 0)
    : sequence<PortState>([[1, 'No listener'], [2, 'No HTTP response', { ...state, outcome: 'No HTTP response' }]], 'No HTTP response', 'stopped', 0)
}
