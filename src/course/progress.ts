import { isLiveLesson, type LiveLesson } from './live'

export const progressKey = 'source-to-ship:progress:v1'
export interface Evidence { cases: string[]; explained: string[]; attested: boolean }
export interface Progress { version: 1; lessons: Partial<Record<LiveLesson, Evidence>>; resume?: string }
export const emptyProgress: Progress = { version: 1, lessons: {} }
export const emptyEvidence: Evidence = { cases: [], explained: [], attested: false }

export const requirements: Record<LiveLesson, string[]> = {
  '19.01': ['installed', 'not-triggered', 'lock-missing'],
  '19.02': ['failed', 'passed', 'blocked', 'eligible', 'advisory'],
  '19.03': ['verify', 'excess', 'deploy', 'mismatch', 'unreviewed'],
  '21.01': ['unconfirmed', 'impact', 'correlated'],
  '21.02': ['verified', 'missing', 'schema', 'rollback'],
  '21.03': ['regression', 'update', 'export', 'retire', 'owner'],
  '22.01': ['clone', 'missing', 'ready'],
  '22.02': ['identity', 'audit', 'release', 'recovery', 'ready'],
  '22.03': ['incomplete', 'passing', 'veto', 'full'],
  '15.01': ['constant-healthy', 'live-healthy', 'false-receipt-blocked', 'live-blocked'],
  '15.02': ['header', 'detect', 'verified'],
  '15.03': ['missing', 'blocked', 'maintenance', 'license'],
  '16.01': ['80-mutant', '80-good', '0-good', '1-good', '81-good'],
  '16.02': ['storage-missed', 'storage-caught', 'keyboard-missed', 'keyboard-caught', 'rule'],
  '16.03': ['isolated', 'leaked', 'defect'],
  '17.01': ['missing', 'failed', 'verified', 'unexamined'],
  '17.02': ['meets', 'exceeds', 'no-context'],
  '17.03': ['missing', 'keyboard', 'assigned', 'unassigned', 'clean'],
  '18.01': ['allowed', 'forbidden', 'identity'],
  '18.02': ['bind', 'invalid', 'unsafe'],
  '18.03': ['secret', 'rotate', 'scope', 'dependency', 'reviewed'],
  '09.01': ['folder', 'path', 'ready'],
  '09.02': ['matched', 'drift', 'missing', 'unreviewed'],
  '09.03': ['listening', 'configuration', 'occupied', 'stopped'],
  '10.01': ['staged-only', 'empty', 'committed'],
  '10.02': ['conflict', 'merged-update', 'push-required', 'merged'],
  '10.03': ['revert', 'repeat', 'untracked', 'tracked'],
  '12.01': ['ready', 'failed', 'scope'],
  '12.02': ['valid', 'repair', 'scope'],
  '12.03': ['committed', 'incomplete', 'repeat'],
  '13.01': ['live', 'invalid', 'constant', 'repeat'],
  '13.02': ['reverse', 'edit', 'invalid', 'delete', 'missing'],
  '13.03': ['loaded', 'saved', 'corrupt', 'corrupt-save', 'blocked'],
  '14.01': ['reverse', 'forward'],
  '14.02': ['index-Resolve', 'stable-Resolve', 'index-Write'],
  '14.03': ['fix', 'preserved', 'changed'],
  '01.01': ['increased', 'limited'],
  '01.02': ['connected', 'disconnected', 'limit'],
  '01.03': ['blocked', 'exact'],
  '01.04': ['add', 'blank', 'done', 'repeat'],
  '02.01': ['supported', 'unverified'],
  '02.02': ['omit', 'load'],
  '02.03': ['ambiguous', 'ready'],
  '02.04': ['denied', 'allowed'],
  '02.05': ['property', 'method', 'assigned'],
  '03.01': ['numbers', 'strings', 'mixed'],
  '03.02': ['false', 'true'],
  '03.03': ['mixed', 'empty', 'bounds-error'],
  '03.04': ['mixed', 'mutates'],
  '03.05': ['fulfill', 'caught'],
  '03.06': ['done-done', 'pending-done', 'pending-pending', 'pending-empty', 'pending-mixed'],
  '04.01': ['with-script', 'no-script', 'no-css'],
  '04.02': ['200', 'dns', 'https', '404'],
  '04.03': ['get', 'post', '404', '405'],
  '04.04': ['201', '401', '403', '400', '500', '201-boundary', '201-repeat'],
  '04.05': ['memory', 'browser', 'server', 'origin'],
  '05.01': ['solution', 'observed'],
  '05.02': ['sample', 'population', 'manual', 'assertion'],
  '05.03': ['feasible', 'over', 'pending', 'reviewed'],
  '05.04': ['incomplete', 'simplify', 'abandon'],
  '06.01': ['function', 'quality', 'revise'],
  '06.02': ['ordered', 'budget', 'dependency'],
  '06.03': ['blank-match', '80-match', '81-match'],
  '07.01': ['new', 'blocked', 'returning'],
  '07.02': ['bad', '320', '768'],
  '07.03': ['success', 'failure', 'recovery', 'invalid'],
  '08.01': ['same', 'gap', 'shared', 'extra'],
  '08.02': ['good', 'duplicate', 'string', 'blank'],
  '08.03': ['terms', 'boundary', 'managed', 'static'],
  '11.01': ['incomplete', 'mismatch', 'ready', 'manual'],
  '11.02': ['ignored-denied', 'ignored-defect', 'label'],
  '11.03': ['untrusted-declined', 'blocked', 'scoped-read', 'trusted-declined'],
  '20.01': ['laptop', 'local-failure', 'lan', 'outside-lan', 'public'],
  '20.02': ['preview-passed', 'preview-failed', 'promoted'],
  '20.03': ['hold', 'rollback', 'smoke-pass'],
}
export function stageComplete(id: LiveLesson, evidence: Evidence): boolean {
  const required = requirements[id]
  return required.every(item => evidence.cases.includes(item))
    && evidence.explained.filter(item => required.includes(item) && evidence.cases.includes(item)).length >= 2
}
export function complete(id: string, progress: Progress): boolean {
  if (!isLiveLesson(id)) return false
  const evidence = progress.lessons[id]
  return Boolean(evidence?.attested && stageComplete(id, evidence))
}
function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
export function decodeProgress(text: string | null) {
  if (text === null) return { progress: emptyProgress, readOnly: false }
  let input: unknown
  try { input = JSON.parse(text) } catch { return { progress: emptyProgress, readOnly: true } }
  if (!record(input) || input.version !== 1 || !record(input.lessons)) {
    return { progress: emptyProgress, readOnly: true }
  }
  const lessons: Progress['lessons'] = {}
  for (const [id, value] of Object.entries(input.lessons)) {
    if (!isLiveLesson(id) || !record(value)) continue
    const allowed = requirements[id]
    function flags(data: unknown): string[] {
      return Array.isArray(data) ? [...new Set(data.filter((flag): flag is string =>
        typeof flag === 'string' && allowed.includes(flag)))] : []
    }
    const cases = flags(value.cases)
    lessons[id] = { cases, explained: flags(value.explained).filter(flag => cases.includes(flag)), attested: value.attested === true }
  }
  const resume = typeof input.resume === 'string' && /^\d{2}\.\d{2}$/.test(input.resume) ? input.resume : undefined
  return { progress: { version: 1, lessons, resume } satisfies Progress, readOnly: false }
}
