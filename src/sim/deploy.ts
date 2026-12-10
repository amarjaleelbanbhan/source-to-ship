import { sequence } from './trace'

type Item<T> = [number, string, T?]
export interface NetworkInput {
  source: 'laptop' | 'phone' | 'outside'
  service: 'loopback' | 'lan' | 'blocked' | 'public'
  destination: 'local' | 'lan' | 'public'
}
export interface NetworkState { receipt: string }
export const initialNetwork = { receipt: '—' }
export const initialNetworkInput: NetworkInput = { source: 'laptop', service: 'loopback', destination: 'local' }
export const networkResults = ['HTTP 200 (model)', 'No HTTP response']
export function sendEnvelope(_: NetworkState, input: NetworkInput) {
  const steps: Item<NetworkState>[] = []
  let evidence: string
  let ok = false
  if (input.destination === 'local') {
    if (input.source === 'laptop') {
      steps.push([0, 'Loopback reaches laptop listener'])
      evidence = 'laptop'
      ok = true
    } else {
      if (input.source === 'phone') steps.push([0, 'Loopback reaches phone itself'])
      steps.push([0, 'No local listener'])
      evidence = 'local-failure'
    }
  } else if (input.destination === 'lan') {
    if (input.source === 'outside') {
      steps.push([1, 'No private-network route'])
      evidence = 'outside-lan'
    } else if (input.service === 'lan') {
      steps.push([1, 'LAN route available'], [1, 'Binding and firewall allow'])
      evidence = 'lan'
      ok = true
    } else {
      steps.push([1, input.service === 'blocked' && input.source === 'phone'
        ? 'Firewall blocks fixture request' : 'No reachable LAN listener'])
      evidence = 'lan-failure'
    }
  } else if (input.service === 'public') {
    steps.push([2, 'Public route available'], [2, 'HTTPS accepted'])
    evidence = 'public'
    ok = true
  } else {
    steps.push([2, 'Host has no active fixture deployment'])
    evidence = 'public-failure'
  }
  const receipt = networkResults[ok ? 0 : 1]
  const cause = steps.length - 1
  steps.push([steps[cause][0], receipt, { receipt }])
  return sequence(steps, receipt, evidence, cause)
}

export interface BuildInput { failure: 'none' | 'checks' | 'build' | 'preview'; configured?: boolean }
export interface BuildState {
  production: 'C1' | 'C2'
  preview: 'absent' | 'published' | 'passing' | 'failing'
}
export const initialBuild: BuildState = { production: 'C1', preview: 'absent' }
export const buildResults = ['Production C1', 'Production C2', 'Promotion blocked', 'Already serving C2']
export function startBuild(state: BuildState, input: BuildInput) {
  const staging: BuildState = { ...state, preview: 'absent' }
  const steps: Item<BuildState>[] = []
  const production = 'Production ' + state.production
  if (input.failure === 'checks') {
    steps.push([0, 'Checks failed', staging], [1, 'Build skipped'], [3, production])
    return sequence(steps, production, 'checks', 0)
  }
  steps.push([0, 'Checks passed', staging])
  if (input.failure === 'build' || input.configured === false) {
    if (input.configured === false) steps.push([1, 'Missing build configuration'])
    steps.push([1, 'Build failed'], [2, 'No preview'], [3, production])
    return sequence(steps, production, 'build', 1)
  }
  const published: BuildState = { ...staging, preview: 'published' }
  const passing = input.failure === 'none'
  steps.push([1, 'Artifact C2 built'], [2, 'Preview C2 published', published],
    [2, passing ? 'Preview smoke passed' : 'Preview smoke failed', { ...published, preview: passing ? 'passing' : 'failing' }],
    [3, production])
  return sequence(steps, production, passing ? 'preview-passed' : 'preview-failed', 3)
}
export function promote(state: BuildState) {
  if (state.preview !== 'passing') {
    return sequence<BuildState>([[2, 'Promotion blocked'], [3, 'Production ' + state.production]], 'Promotion blocked', 'blocked', 0)
  }
  if (state.production === 'C2') {
    return sequence<BuildState>([[3, 'Already serving C2']], 'Already serving C2', 'already-promoted', 0)
  }
  return sequence<BuildState>([[3, 'Production pointer moved to C2', { ...state, production: 'C2' }]], 'Production C2', 'promoted', 0)
}

export interface RollbackInput { compatibility: 'compatible' | 'changed' }
export interface RollbackState { production: 'C1' | 'C2'; smoke: string }
export const initialRollback: RollbackState = { production: 'C2', smoke: 'Pending' }
export const rollbackResults = ['Smoke failed', 'Smoke passed', 'Retest required', 'Hold and consult recovery plan', 'Already on C1', 'Schema compatible']
export function probe(state: RollbackState, input?: RollbackInput) {
  const incompatible = state.production === 'C1' && input?.compatibility === 'changed'
  const works = state.production === 'C1' && !incompatible
  const smoke = works ? 'Smoke passed' : 'Smoke failed'
  return sequence<RollbackState>([[2, 'Home HTTP 200'],
    [2, incompatible ? 'Add fails: C1 cannot use the changed schema' : works ? 'Add works' : 'Add fails'], [2, smoke, { ...state, smoke }]],
    smoke, works ? 'smoke-pass' : 'smoke-fail', 1)
}
export function rollBack(state: RollbackState, input: RollbackInput) {
  if (state.production === 'C1') return sequence<RollbackState>([[2, 'Already on C1']], 'Already on C1', 'already-previous', 0)
  if (input.compatibility === 'changed') return sequence<RollbackState>([
    [1, 'Schema compatibility unresolved'], [2, 'Hold and consult recovery plan'],
  ], 'Hold and consult recovery plan', 'hold', 0)
  return sequence<RollbackState>([[2, 'Pointer moved to C1', { production: 'C1', smoke: 'Retest required' }],
    [2, 'Retest required']], 'Retest required', 'rollback', 0)
}
export function checkSchema(_: RollbackState, input: RollbackInput) {
  return input.compatibility === 'compatible'
    ? sequence<RollbackState>([[1, 'Schema compatible']], 'Schema compatible', 'compatible', 0)
    : sequence<RollbackState>([[1, 'Schema compatibility unresolved'], [2, 'Hold and consult recovery plan']], 'Hold and consult recovery plan', 'hold', 0)
}
