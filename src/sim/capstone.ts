import { report, type Report } from './preparation'

export interface BriefInput { project: 'clone' | 'quiz'; problem: boolean; acceptance: boolean; architecture: boolean; risk: boolean }
export function reviewBrief(_: Report, input: BriefInput) {
  if (input.project === 'clone') return report('Choose independent problem', 'clone', 'Guided project reused')
  const fields = [
    [input.problem, 'Evidence linked', 'Problem evidence missing'],
    [input.acceptance, 'Requirements linked', 'Acceptance rule missing'],
    [input.architecture, 'Architecture linked', 'Architecture missing'],
    [input.risk, 'Risk linked', 'Risk missing'],
  ] as const
  const checked: string[] = []
  for (const [attached, pass, fail] of fields) {
    if (!attached) return report(fail, 'missing', ...checked, 'Required material absent: ' + pass.replace(' linked', '').toLowerCase())
    checked.push(pass)
  }
  return report('Ready for brief review', 'ready', 'Project distinct', 'Four cards linked')
}
export interface DossierInput { test: 'C1' | 'C2'; audit: boolean; release: boolean; runbook: boolean }
export function verifyDossier(_: Report, input: DossierInput) {
  if (input.test !== 'C2') return report('Hold', 'identity', 'Test identity mismatch')
  if (!input.audit) return report('Hold', 'audit', 'Test matched', 'Critical finding open')
  if (!input.release) return report('Hold', 'release', 'Test matched', 'Audit clear', 'Release evidence missing')
  if (!input.runbook) return report('Hold', 'recovery', 'Recovery evidence missing')
  return report('Evidence packet ready for human review', 'ready')
}

export const rubricCategories = [
  'Functionality and requirements', 'Understanding and independent reasoning', 'Testing and quality',
  'Security and privacy', 'Reproducibility, release and maintenance',
] as const
export const rubric = {
  full: { scores: [25, 25, 20, 15, 15], veto: false },
  incomplete: { scores: [19, 18, 15, 11, 11], veto: false },
  passing: { scores: [19, 19, 15, 11, 11], veto: false },
  critical: { scores: [25, 23, 19, 9, 15], veto: true },
}
export interface RubricInput { fixture: keyof typeof rubric }
export function assessRubric(_: Report, input: RubricInput) {
  const evaluated = rubric[input.fixture]
  if (evaluated.veto) return report('Completion held', 'veto', 'Critical blocker recorded')
  const total = evaluated.scores.reduce((sum, points) => sum + points, 0)
  return report(total >= 75 ? 'Score threshold met; verify independent exercise' : 'Revision required',
    input.fixture, 'Categories recorded', 'Total ' + total + '/100')
}
