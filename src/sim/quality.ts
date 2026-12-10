import { sequence } from './trace'
import { report, type Report } from './preparation'
import { normalizeTitle } from './title'

export interface AuditInput { code: 'live' | 'constant' | 'false-receipt'; storage: boolean }
export interface AuditState { stored: string | null; visible: string | null; receipt: string }
export const initialAudit: AuditState = { stored: null, visible: null, receipt: '—' }
export function auditWrite(_: AuditState, input: AuditInput) {
  const stored = input.storage ? 'Unique draft' : null
  const visible = input.code === 'constant' ? 'Example' : stored
  const receipt = input.storage || input.code === 'false-receipt' ? 'Saved' : 'Save failed'
  const verdict = !input.storage && receipt === 'Saved' ? 'Defect: false success'
    : visible !== stored ? 'Defect: display disconnected' : input.storage ? 'Receipt agrees' : 'Save failed'
  return sequence<AuditState>([
    [0, input.storage ? 'Write accepted' : 'Write denied', { stored, visible: null, receipt: '—' }],
    [1, 'Visible: ' + (visible ?? 'empty'), { stored, visible, receipt: '—' }],
    [2, verdict, { stored, visible, receipt }],
  ], verdict, input.code + (input.storage ? '-healthy' : '-blocked'), 2)
}

export interface WeakInput { code: 'live' | 'constant'; meaningful: boolean }
export function runAssertion(_: Report, input: WeakInput) {
  const visible = input.code === 'live' ? 'Unique draft' : 'Example'
  if (!input.meaningful) return visible === 'Example'
    ? report('Pass despite defect', 'header', 'Heading found')
    : report('Pass', 'header-on-live', 'Heading found')
  return report(visible === 'Example' ? 'Fail: Unique draft absent' : 'Pass',
    visible === 'Example' ? 'detect' : 'verified', 'Observed ' + visible)
}

export interface FindingInput { finding: 'keyboard' | 'duplicate' | 'license'; evidence: 'walkthrough' | 'diff' | 'license' }
export function weighFinding(_: Report, input: FindingInput) {
  if (input.finding === 'keyboard') {
    if (input.evidence === 'walkthrough') return report('Blocks core task', 'blocked', 'Add unreachable')
    if (input.evidence === 'diff') return report('Run keyboard walkthrough', 'missing', 'Evidence incomplete')
  }
  if (input.finding === 'duplicate' && input.evidence === 'diff') return report('Maintenance review', 'maintenance', 'Two helpers observed')
  if (input.finding === 'license' && input.evidence === 'license') return report('License review pending', 'license', 'Terms unresolved')
  return report('Evidence does not establish claim', 'mismatch')
}

export interface OracleInput { fixture: '0' | '1' | '80' | '81' | 'spaces'; inclusive: boolean }
export function runOracle(_: Report, input: OracleInput) {
  const title = input.fixture === 'spaces' ? '   ' : 'a'.repeat(Number(input.fixture))
  const length = title.trim().length
  const expected = input.fixture === '1' || input.fixture === '80'
  const actual = input.inclusive ? normalizeTitle(title) !== null : length > 0 && length < 80
  const label = (value: boolean) => value ? 'accept' : 'reject'
  return report(actual === expected ? 'PASS' : 'FAIL', (input.fixture === 'spaces' ? '0' : input.fixture) + (input.inclusive ? '-good' : '-mutant'),
    'Expected ' + label(expected), 'Actual ' + label(actual))
}
export interface LevelInput { defect: 'rule' | 'storage' | 'keyboard'; level: 'unit' | 'integration' | 'browser' }
export function runLevel(_: Report, input: LevelInput) {
  if (input.defect === 'rule') return report('FAIL', input.level === 'unit' ? 'rule' : 'rule-broader-check', 'Blank accepted unexpectedly')
  if (input.defect === 'storage') {
    if (input.level === 'unit') return report('Storage unexamined', 'storage-missed', 'Rule only', 'Fixture passes')
    return report('FAIL', input.level === 'integration' ? 'storage-caught' : 'storage-broader-check', 'Write', 'Reload', 'Expected record missing')
  }
  if (input.level === 'browser') return report('FAIL', 'keyboard-caught', 'Focus', 'Activate', 'Row missing')
  return report('Keyboard unexamined', 'keyboard-missed', input.level === 'unit' ? 'Rule only' : 'Adapter exercised', 'Fixture passes')
}
export interface IsolationInput { reset: boolean; seed: boolean }
export function testIsolation(_: Report, input: IsolationInput) {
  const rows = input.reset ? input.seed ? ['Ghost'] : [] : ['Setup']
  return report(!rows.length ? 'PASS' : rows[0] === 'Setup' ? 'FAIL: leaked setup' : 'FAIL: seeded unexpected row',
    !rows.length ? 'isolated' : rows[0] === 'Setup' ? 'leaked' : 'defect',
    'A: Setup written', input.reset ? 'Store reset' : 'Store retained', 'B: [' + rows.join(', ') + ']')
}

export interface TraceEvidenceInput { requirement: 'title' | 'keyboard' | 'problem'; evidence: 'boundary' | 'keyboard' | 'lint' }
export function traceEvidence(_: Report, input: TraceEvidenceInput) {
  if (input.requirement === 'title' && input.evidence === 'boundary') return report('Verified for tested boundary', 'verified')
  if (input.requirement === 'keyboard' && input.evidence === 'keyboard') return report('Release blocker', 'failed', 'Failed')
  if (input.requirement === 'problem') return report('Observe use', 'unexamined', 'Need unexamined')
  return report('Required evidence missing', 'missing', 'Unexamined')
}
export interface MeasureInput { dataset: 'fast' | 'slow'; budget: '120' | '150'; context: boolean }
export const timings = { fast: [80, 100, 120], slow: [80, 100, 250] }
export function measure(_: Report, input: MeasureInput) {
  if (!input.context) return report('No budget verdict', 'no-context', 'Record device, workload and procedure')
  const values = timings[input.dataset]
  const max = Math.max(...values)
  return report(max <= Number(input.budget) ? 'Meets lab budget' : 'Budget exceeded',
    max <= Number(input.budget) ? 'meets' : 'exceeds', 'Samples ' + values.join('/') + ' ms', 'Maximum ' + max + ' ms')
}
export interface ReleaseInput { fixture: 'keyboard' | 'persistence' | 'copy' | 'clean'; owner: boolean }
export function reviewCandidate(_: Report, input: ReleaseInput) {
  switch (input.fixture) {
    case 'keyboard': return report('Hold', 'keyboard', 'Core journey blocked')
    case 'persistence': return report('Hold', 'missing', 'Required evidence missing')
    case 'copy': return input.owner
      ? report('Candidate accepted', 'assigned', 'Required checks present', 'Issue assigned')
      : report('Hold', 'unassigned', 'Assign issue owner')
    case 'clean': return report('Candidate accepted', 'clean', 'Required checks available')
  }
}
