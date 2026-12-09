import { isLiveLesson, type LiveLesson } from './live'

export const progressKey = 'source-to-ship:progress:v1'
export interface Evidence { cases: string[]; explained: string[]; attested: boolean }
export interface Progress { version: 1; lessons: Partial<Record<LiveLesson, Evidence>>; resume?: string }
export const emptyProgress: Progress = { version: 1, lessons: {} }
export const emptyEvidence: Evidence = { cases: [], explained: [], attested: false }

export const requirements: Record<LiveLesson, string[]> = {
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
  '04.04': ['201', '401', '403', '400', '500', '201-boundary'],
  '04.05': ['memory', 'browser', 'server', 'origin'],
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
