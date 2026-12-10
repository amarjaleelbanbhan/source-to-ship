import { sequence } from './trace'

export type FileValue = 'Base' | 'A' | 'B'
export interface GitInput { value: FileValue }
interface Commit { id: string; value: FileValue }
export interface GitState { working: FileValue; index: FileValue; history: Commit[] }
export const initialGit: GitState = { working: 'Base', index: 'Base', history: [{ id: 'C0', value: 'Base' }] }
export const head = (state: GitState) => state.history[state.history.length - 1]
export function editFile(state: GitState, input: GitInput) {
  return sequence<GitState>([[0, 'Working ' + input.value, { ...state, working: input.value }]], 'Working tree updated', 'edit', 0)
}
export function stageFile(state: GitState) {
  return sequence<GitState>([[1, 'Index ' + state.working, { ...state, index: state.working }]], 'Index updated', 'stage', 0)
}
export function commitFile(state: GitState) {
  if (state.index === head(state).value) return sequence<GitState>([[1, 'No staged changes'], [2, 'HEAD ' + head(state).id]], 'No staged changes', 'empty', 0)
  const item = { id: 'C' + state.history.length, value: state.index }
  const steps: [number, string, GitState?][] = [[2, item.id + ' contains ' + item.value, { ...state, history: [...state.history, item] }]]
  if (state.working !== state.index) steps.push([0, 'Unstaged ' + state.working + ' remains'])
  return sequence(steps, 'Commit saved', state.working !== state.index ? 'staged-only' : 'committed', 0)
}

export type Resolution = 'Study' | 'Today'
export interface BranchInput { title: Resolution }
export interface BranchState {
  resolved: Resolution | null
  remoteFeature: 'none' | 'F' | 'resolved'
  remoteResolution?: Resolution
  fetched: boolean
  fetchedMain?: string
  pr: 'none' | 'open' | 'merged'
  conflict: boolean
  approved: boolean
  remoteMain: Resolution
}
export const initialBranch: BranchState = {
  resolved: null, remoteFeature: 'none', fetched: false, pr: 'none', conflict: false, approved: false, remoteMain: 'Today',
}
function transition(result: string, key: string, index: number, state?: BranchState) {
  return sequence<BranchState>([[index, result, state]], result, key, 0)
}
export function pushFeature(state: BranchState) {
  if (state.pr === 'merged') return transition('Already merged', 'merged', 2)
  return transition(state.resolved ? 'Resolved feature pushed' : 'Remote feature F', 'push', 1, {
    ...state, remoteFeature: state.resolved ? 'resolved' : 'F', remoteResolution: state.resolved ?? undefined, approved: false,
  })
}
export function fetchMain(state: BranchState) {
  return transition('origin/main ' + (state.pr === 'merged' ? state.remoteMain : 'M'), 'fetch', 0,
    { ...state, fetched: true, fetchedMain: state.pr === 'merged' ? state.remoteMain : 'M · Today' })
}
export function openPr(state: BranchState) {
  if (state.pr !== 'none') return transition(state.pr === 'open' ? 'PR open' : 'Already merged', 'exists', 2)
  if (state.remoteFeature === 'none') return transition('Push feature first', 'push-required', 1)
  return transition('PR open', 'open', 2, { ...state, pr: 'open' })
}
export function mergePr(state: BranchState) {
  if (state.pr === 'merged') return transition('Already merged', 'merged', 2)
  if (state.pr !== 'open') return transition('Open a pull request first', 'open-required', 2)
  if (!state.fetched) return transition('Fetch main first', 'fetch-required', 1)
  if (state.resolved && state.remoteResolution !== state.resolved) return transition('Push the resolution first', 'push-resolution', 1)
  if (!state.resolved) return transition('Conflict: title', 'conflict', 2, { ...state, conflict: true })
  if (!state.approved) return transition('Current approval required', 'approval-required', 2)
  return transition('Remote main updated: ' + state.resolved, 'merged-update', 2,
    { ...state, remoteMain: state.resolved, pr: 'merged' })
}
export function resolveTitle(state: BranchState, input: BranchInput) {
  if (state.pr !== 'open' || (!state.conflict && !state.resolved)) return transition('No conflict to resolve', 'no-conflict', 0)
  return transition('Resolution: ' + input.title, 'resolution', 0, { ...state, resolved: input.title, conflict: false })
}
export function approvePr(state: BranchState) {
  if (state.pr === 'merged') return transition('Already merged', 'merged', 2)
  if (state.pr !== 'open') return transition('Open a pull request first', 'open-required', 2)
  if (!state.resolved || state.remoteResolution !== state.resolved) return transition('Push the resolution before approval', 'push-resolution', 2)
  return transition('Approved', 'approved', 2, { ...state, approved: true })
}

export interface HygieneInput { tracked: boolean }
export interface HygieneState { commits: string[]; ignored: boolean }
export const initialHygiene: HygieneState = { commits: ['C0 Working', 'C1 Broken'], ignored: false }
export function revertChange(state: HygieneState) {
  return state.commits.length > 2
    ? sequence<HygieneState>([[1, 'Already reverted in fixture'], [2, 'C2 unchanged']], 'C2 unchanged', 'repeat', 0)
    : sequence<HygieneState>([[0, 'Read C1 diff'], [1, 'Apply inverse'], [2, 'C2 restores Working', {
      ...state, commits: [...state.commits, 'C2 Working'],
    }]], 'C2 restores Working', 'revert', 1)
}
export function ignoreFile(state: HygieneState, input: HygieneInput) {
  const next = { ...state, ignored: true }
  return input.tracked
    ? sequence<HygieneState>([[1, '.env remains tracked', next], [2, 'Review exposure']], 'Review exposure', 'tracked', 0)
    : sequence<HygieneState>([[2, '.env omitted from new staging', next]], '.env omitted from new staging', 'untracked', 0)
}
