import { sequence } from './trace'
import { report, type Report } from './preparation'
import { normalizeTitle } from './title'

export interface OwnerInput { identity: 'A' | 'B' | 'none' }
export interface OwnerState { title: string; receipt: string }
export const initialOwner: OwnerState = { title: 'Read', receipt: '—' }
export function checkOwner(state: OwnerState, input: OwnerInput) {
  if (input.identity === 'none') return sequence<OwnerState>([[0, 'No identity'],
    [1, '401 Unauthorized', { ...state, receipt: '401 Unauthorized' }], [2, 'Title unchanged']], '401 Unauthorized', 'identity', 0)
  if (input.identity === 'B') return sequence<OwnerState>([[0, 'Identity B'], [1, 'Owner does not match'],
    [1, '403 Forbidden', { ...state, receipt: '403 Forbidden' }], [2, 'Title unchanged']], '403 Forbidden', 'forbidden', 1)
  return sequence<OwnerState>([[0, 'Identity A'], [1, 'Owner matches'], [2, 'Saved: Reviewed', {
    title: 'Reviewed', receipt: 'Saved: Reviewed',
  }]], 'Saved: Reviewed', 'allowed', 1)
}
export interface BoundaryInput { sample: 'title' | 'spaces'; safe: boolean }
export interface BoundaryState { value: string | null; outcome: string }
export const initialBoundary: BoundaryState = { value: null, outcome: '—' }
export function inspectBinding(_: BoundaryState, input: BoundaryInput) {
  const title = normalizeTitle(input.sample === 'title' ? "Read Sam's notes" : '   ')
  if (!title) return sequence<BoundaryState>([[1, 'Invalid title'], [2, 'No record prepared', { value: null, outcome: 'No record prepared' }]],
    'No record prepared', 'invalid', 0)
  if (!input.safe) return sequence<BoundaryState>([[1, 'Unsafe design: SQL/data boundary missing'],
    [2, 'Operation blocked', { value: null, outcome: 'Operation blocked' }]], 'Operation blocked', 'unsafe', 0)
  return sequence<BoundaryState>([[1, 'Title accepted'], [1, 'Preview: ' + title], [2, 'SQL parameter $1 attached', { value: title, outcome: 'Parameter attached' }]],
    'SQL parameter $1 attached', 'bind', 2)
}

export interface ResidualInput { scenario: 'marker' | 'token' | 'dependency' | 'reviewed'; recovery: 'none' | 'rotate' | 'scope' | 'review'; residual?: string; reviewer?: string }
export interface ResidualState extends Report { residual: string; reviewer: string }
export const initialResidual: ResidualState = { outcome: '—', residual: '', reviewer: '' }
function reviewControls(input: ResidualInput) {
  switch (input.scenario) {
    case 'marker': return input.recovery === 'rotate'
      ? report('Ready for review', 'rotate', 'Synthetic rotation recorded', 'Cleanup and scope reviewed')
      : report('Release hold', 'secret', 'Exposure possible')
    case 'token': return input.recovery === 'scope'
      ? report('Ready for review', 'scope', 'Scope narrowed')
      : report('Hold', 'privilege', 'Deployment scope too broad')
    case 'dependency': return input.recovery === 'review'
      ? report('Ready for review', 'dependency-reviewed', 'Lockfile and source reviewed')
      : report('Hold', 'dependency', 'Dependency evidence missing')
    case 'reviewed': return report('Ready for review', 'reviewed', 'Residual risks visible')
  }
}

export function inspectResidual(_: ResidualState, input: ResidualInput) {
  const run = reviewControls(input)
  const residual = input.residual?.trim() ?? ''
  const reviewer = input.reviewer?.trim() ?? ''
  return {
    ...run,
    steps: run.steps.map(step => ({
      ...step, state: step.state && { ...step.state, residual, reviewer },
    })),
  }
}
