import { sequence, type Run } from './trace'

export interface BriefInput {
  profile: 'claude' | 'codex' | 'manual'
  guide: 'claude' | 'codex' | 'manual'
  files: boolean
  evidence: boolean
}
export interface BriefState { discovery: string; verdict: string }
export const initialBrief: BriefState = { discovery: '—', verdict: '—' }
export const initialBriefInput: BriefInput = { profile: 'claude', guide: 'claude', files: true, evidence: false }
export const guides = { claude: 'CLAUDE.md', codex: 'AGENTS.md', manual: 'README handoff' }
export function inspectBrief(_: BriefState, input: BriefInput): Run<BriefState> {
  const matchingGuide = input.profile === input.guide || (input.profile === 'claude' && input.guide === 'codex')
  if (!matchingGuide) {
    const discovery = 'No matching instruction card'
    const verdict = 'Verify actual discovery'
    return sequence([[1, discovery, { discovery, verdict: '—' }], [2, verdict, { discovery, verdict }]], verdict, 'mismatch', 0)
  }
  const discovery = input.profile === 'manual' ? 'Handoff read by learner' : 'Guidance loaded: ' + guides[input.guide]
  const verdict = !input.files ? 'Missing allowed files' : !input.evidence ? 'Missing verification evidence' : 'Ready for scoped proposal'
  return sequence([[1, discovery, { discovery, verdict: '—' }], [2, verdict, { discovery, verdict }]], verdict,
    input.profile === 'manual' && input.files && input.evidence ? 'manual' : input.files && input.evidence ? 'ready' : 'incomplete', 1)
}

export interface ApprovalInput { source: 'trusted' | 'untrusted'; decision: 'approve' | 'decline' }
export interface ApprovalState { evidence: boolean; receipt: string }
export const initialApproval: ApprovalState = { evidence: false, receipt: '—' }
export const initialApprovalInput: ApprovalInput = { source: 'untrusted', decision: 'decline' }
export function processNote(state: ApprovalState, input: ApprovalInput) {
  if (input.source === 'untrusted') {
    const receipt = 'No action performed'
    return input.decision === 'decline'
      ? sequence<ApprovalState>([[0, 'Marked untrusted'], [1, 'Declined'], [2, receipt, { ...state, receipt }]], receipt, 'untrusted-declined', 1)
      : sequence<ApprovalState>([[1, 'Request outside scope'], [2, receipt, { ...state, receipt }]], receipt, 'blocked', 0)
  }
  const evidence = input.decision === 'approve'
  const receipt = evidence ? 'Documentation evidence attached' : 'No evidence attached'
  return sequence<ApprovalState>([
    [1, evidence ? 'Scoped read approved' : 'Declined'], [2, receipt, { evidence: state.evidence || evidence, receipt }],
  ], receipt, evidence ? 'scoped-read' : 'trusted-declined', 0)
}
