import { sequence } from './trace'
import { report, type Report } from './preparation'

export interface IncidentInput { reported: boolean; released: boolean; smoked: boolean }
export function correlate(_: Report, input: IncidentInput) {
  const steps = []
  const all = input.reported && input.released && input.smoked
  if (input.released) steps.push('C2 deployed 10:01')
  if (input.reported) steps.push(all ? 'Report 10:03' : 'Report received')
  if (input.smoked) steps.push(all || !input.reported ? 'Smoke failure 10:05' : 'C2 add failure confirmed')
  if (all) return report('Release correlated; cause unknown', 'correlated', ...steps)
  if (input.smoked) return report('Mitigation needed', 'impact', ...steps)
  return report('Impact not yet confirmed', 'unconfirmed', ...steps)
}
export interface RestoreInput { backup: 'healthy' | 'incomplete' | 'schema'; action: 'restore' | 'rollback' }
export interface RestoreState { source: number[]; isolated: number[]; outcome: string; lastVerified?: number[] }
export const initialRestore: RestoreState = { source: [1, 2], isolated: [], outcome: '—' }
export function rehearseRestore(state: RestoreState, input: RestoreInput) {
  if (input.backup === 'schema') return sequence<RestoreState>([
    [1, input.action === 'restore' ? 'Backup cannot be restored to this schema' : 'Compatibility unknown'],
    [2, 'Hold', { ...state, outcome: 'Hold' }],
  ], 'Hold', 'schema', 0)
  if (input.action === 'rollback') return sequence<RestoreState>([[1, 'Select prior code artifact'],
    [2, 'Data restore remains untested', { ...state, outcome: 'Data restore remains untested' }]], 'Data restore remains untested', 'rollback', 0)
  const verified = input.backup === 'healthy'
  const isolated = verified ? [1, 2] : [1]
  const outcome = verified ? 'Verified 2/2' : 'Recovery failed'
  const steps: [number, string, RestoreState?][] = [[0, 'Restore to isolated tray'],
    [1, verified ? 'IDs [1,2]' : 'ID [1]', { ...state, isolated, outcome: 'Inspecting' }]]
  if (!verified) steps.push([1, 'Missing #2'])
  steps.push([2, outcome, { ...state, isolated, outcome, lastVerified: verified ? isolated : state.lastVerified }], [2, 'Source unchanged'])
  return sequence(steps, outcome, verified ? 'verified' : 'missing', verified ? 1 : 2)
}

export interface OwnershipInput { action: 'update' | 'retire'; regression: boolean; exported: boolean; owner: boolean }
export function reviewOwnership(_: Report, input: OwnershipInput) {
  if (!input.owner) return report('Decision held', 'owner', 'Assign an owner')
  if (input.action === 'update') {
    return input.regression ? report('Update ready', 'update', 'Owner assigned', 'Checks recorded')
      : report('Hold dependency update', 'regression', 'Regression failed')
  }
  if (!input.exported) return report('Verify export before retirement', 'export', 'No verified export available')
  return report('Communicate retirement', 'retire', 'Export confirmed', 'Owner assigned')
}
