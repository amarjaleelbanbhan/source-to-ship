import { sequence } from './trace'

export interface ClaimInput { sample: 'A' | 'B'; source: boolean }
export interface ClaimState { verdict: string }
export const initialClaim: ClaimState = { verdict: 'Unverified' }
export const claimSamples: Record<ClaimInput['sample'], string> = {
  A: 'textContent can write text to an element.',
  B: 'textContent is a browser library you must install.',
}
export function confirmClaim(_: ClaimState, input: ClaimInput) {
  const supported = input.sample === 'A'
  const verdict = !input.source ? 'Unverified' : supported ? 'Supported' : 'Contradicted'
  return sequence<ClaimState>(input.source
    ? [[1, 'Open DOM card'], [1, supported ? 'Match Node property' : 'Browser API requires no added library'], [2, verdict, { verdict }]]
    : [[1, 'No source attached'], [2, verdict, { verdict }]], verdict, verdict.toLowerCase(), input.source ? 1 : 0)
}

export const cards = ['Goal', 'Code', 'Boundary'] as const
type ContextCard = (typeof cards)[number]
export type ContextInput = Record<ContextCard, boolean>
export interface ContextState { loaded: ContextCard[]; omitted: ContextCard[]; used: number }
export const initialContextInput: ContextInput = { Goal: true, Code: true, Boundary: false }
export const initialContext: ContextState = { loaded: [], omitted: [], used: 0 }
export function packContext(_: ContextState, input: ContextInput) {
  let loaded: ContextCard[] = []
  let omitted: ContextCard[] = []
  let used = 0
  const steps: [number, string, ContextState?][] = []
  for (const card of cards) {
    if (!input[card]) continue
    if (used + 3 <= 8) {
      loaded = [...loaded, card]
      used += 3
      steps.push([1, card + ' loaded: ' + used + '/8', { loaded, omitted, used }])
    } else {
      omitted = [...omitted, card]
      steps.push([2, card + ' omitted: requires 3', { loaded, omitted, used }])
    }
  }
  if (!steps.length) steps.push([0, 'No context supplied', initialContext])
  if (!used || omitted.length) steps.push([2, 'Used ' + used + '/8'])
  const result = omitted.length ? 'Boundary omitted' : loaded.includes('Boundary') ? 'Boundary loaded' : used ? 'Context loaded' : 'No context supplied'
  return sequence(steps, result, omitted.length ? 'omit' : loaded.includes('Boundary') ? 'load' : used ? 'fits' : 'empty', Math.max(0, steps.findIndex(step => step[1].includes(result))))
}

export const promptFields = ['Goal', 'Context', 'Constraint', 'Verification'] as const
type PromptField = (typeof promptFields)[number]
export type PromptInput = Record<PromptField, boolean>
export const promptText: Record<PromptField, string> = {
  Goal: 'Adjust count limit', Context: 'Starter count begins at zero',
  Constraint: 'Do not add dependencies', Verification: '4 + 2 must stay 4 at limit 5',
}
export const initialPrompt: PromptInput = { Goal: true, Context: false, Constraint: false, Verification: false }
export function assemblePrompt(_: ClaimState, input: PromptInput) {
  if (!input.Goal) return sequence<ClaimState>([[0, 'Add a goal'], [2, 'Draft incomplete', { verdict: 'Draft incomplete' }]], 'Draft incomplete', 'no-goal', 0)
  const missing: [number, string][] = []
  if (!input.Context) missing.push([1, 'Missing current behavior'])
  if (!input.Constraint) missing.push([1, 'Missing scope'])
  if (!input.Verification) missing.push([1, 'Missing expected result'])
  const verdict = missing.length ? 'Ambiguous request' : 'Awaiting review'
  return sequence<ClaimState>(missing.length ? [[0, 'Goal attached'], ...missing, [2, verdict, { verdict }]]
    : [[1, 'Four fields attached'], [2, verdict, { verdict }]], verdict, missing.length ? 'ambiguous' : 'ready', missing.length ? 1 : 0)
}

export interface ChatInput { mode: 'chat' | 'agent'; permission: boolean; action: 'edit' | 'read' }
export interface ChatState { title: string }
export const initialChatInput: ChatInput = { mode: 'chat', permission: false, action: 'edit' }
export const initialChat: ChatState = { title: 'Tasks' }
export function submitChat(state: ChatState, input: ChatInput) {
  if (input.mode === 'chat') return sequence<ChatState>([[0, 'Suggestion displayed'], [2, 'File title: ' + state.title]], 'Suggestion displayed', 'chat', 0)
  if (input.action === 'read') return sequence<ChatState>([[1, 'Read allowed'], [2, 'Current title displayed']], 'Read allowed', 'read', 0)
  if (!input.permission) return sequence<ChatState>([[1, 'Write denied'], [2, 'File title: ' + state.title]], 'Write denied', 'denied', 0)
  return sequence<ChatState>([[1, 'Write allowed'], [2, 'File title: Today', { title: 'Today' }]], 'Write allowed', 'allowed', 0)
}

export interface SnippetState { verdict: string; visible: string; inspected?: ClaimInput; ran?: ClaimInput['sample']; runResult?: string }
export const initialSnippet: SnippetState = { verdict: 'Unverified', visible: 'Waiting' }
export const snippets = { A: "result.textContent = 'Done'", B: "result.setVisibleText('Done')" }
export function inspectSnippet(state: SnippetState, input: ClaimInput) {
  const verdict = input.source && input.sample === 'A' ? 'Documented property' : 'Unverified'
  const reviewed = { ...state, verdict, inspected: input }
  return sequence<SnippetState>(input.source && input.sample === 'B'
    ? [[1, 'No matching method on reference card'], [2, verdict, reviewed]]
    : [[1, verdict, reviewed]], verdict, verdict === 'Documented property' ? 'property' : 'unverified', 0)
}
export function runSnippet(state: SnippetState, input: ClaimInput) {
  if (input.sample === 'B') return sequence<SnippetState>([[1, 'TypeError: method unavailable'], [2, 'Visible: ' + state.visible,
    { ...state, ran: input.sample, runResult: 'TypeError. The attempted method call left the page text unchanged.' }]],
    'TypeError', 'method', 0)
  return sequence<SnippetState>([[1, 'Text assigned', { ...state, visible: 'Done', ran: input.sample,
    runResult: 'The assignment set the page text to Done.' }], [2, 'Visible: Done']], 'Visible: Done', 'assigned', 0)
}
