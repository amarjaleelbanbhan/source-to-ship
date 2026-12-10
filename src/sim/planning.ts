import { sequence } from './trace'

export interface Decision { verdict: string }
export const unreviewed: Decision = { verdict: '—' }

/** A decision receipt exposes its preceding checks, without mutating the inputs. */
function issue(verdict: string, evidence: string, checks: string[], cause = Math.max(0, checks.length - 1)) {
  return sequence<Decision>([...checks.map((message): [number, string] => [1, message]),
    [2, verdict, { verdict }]], verdict, evidence, cause)
}

export const problems = {
  solution: 'Build an AI planner',
  observed: 'Students using paper lists miss deadlines when dates change.',
  broad: 'Everyone forgets',
}
export type ProblemInput = { statement: keyof typeof problems }
export function inspectProblem(_: Decision, input: ProblemInput) {
  switch (input.statement) {
    case 'solution': return issue('Missing audience and observed obstacle', 'solution', ['Inspect statement'])
    case 'observed': return issue('Can investigate', 'observed', ['Identify audience', 'Identify situation', 'Identify obstacle'])
    case 'broad': return issue('Missing specific situation', 'broad', ['Overbroad audience'])
  }
}
export const claims = { paper: 'Uses a manual list', sync: 'Everyone needs sync', calendar: 'Calendar supports reminders' }
export const attachments = {
  notes: 'Three synthetic interview notes mention paper lists.',
  manual: 'Product manual: calendar reminders are supported.',
  opinion: 'Generated opinion: everyone will want sync.',
}
export type EvidenceInput = { claim: keyof typeof claims; source: keyof typeof attachments }
export function assessEvidence(_: Decision, input: EvidenceInput) {
  if (input.claim === 'paper' && input.source === 'notes') return issue('Supported for three synthetic participants', 'sample', ['Compare sample'])
  if (input.claim === 'calendar' && input.source === 'manual') return issue('Supported in fixture', 'manual', ['Compare documented feature'])
  if (input.claim === 'sync' && input.source === 'notes') return issue('Unsupported population claim', 'population', ['Compare scope'])
  if (input.claim === 'sync' && input.source === 'opinion') return issue('Unsupported', 'assertion', ['Generated assertion only'])
  return issue('Source out of scope', 'scope', ['The attached source addresses a different claim'])
}
export const costs = { offline: 2, sync: 12, calendar: 3 }
export type FeasibilityInput = { feature: keyof typeof costs; budget: string; permission: boolean }
export function evaluateCost(_: Decision, input: FeasibilityInput) {
  const text = input.budget.trim()
  const budget = Number(text)
  if (!/^\d+$/.test(text) || !Number.isInteger(budget) || budget > 15) {
    return issue('Enter a whole budget from 0 to 15', 'invalid', [])
  }
  const cost = costs[input.feature]
  const remaining = budget - cost
  const compare = ['Cost ' + cost, remaining < 0 ? 'Short by ' + -remaining : 'Remaining ' + remaining]
  if (remaining < 0) return issue('Over budget', 'over', compare)
  if (input.feature === 'calendar' && !input.permission) return issue('Permission unknown', 'pending', [...compare, 'Calendar access has not been verified'])
  return issue('Feasible in fixture', input.feature === 'calendar' ? 'reviewed' : 'feasible', compare)
}

export const briefFields = ['Problem', 'Evidence', 'Metric', 'Unknown'] as const
export const briefText = {
  Problem: 'Dates change', Evidence: 'Three sample notes',
  Metric: 'Enter a task within 30 seconds', Unknown: 'Do learners reopen the list?',
}
export type DecisionInput = {
  choice: 'build' | 'reuse' | 'simplify' | 'abandon'
  cards: Record<(typeof briefFields)[number], boolean>
}
export function inspectDecision(_: Decision, input: DecisionInput) {
  if (briefFields.every(field => input.cards[field])) return issue('Ready to discuss: ' + input.choice, input.choice, ['Four fields present'])
  const checks = [
    input.cards.Problem ? 'Problem attached' : 'Missing problem',
    input.cards.Evidence ? 'Limited evidence attached' : 'Missing evidence',
    input.cards.Metric ? 'Measurable outcome attached' : 'Missing measurable outcome',
    input.cards.Unknown ? 'Open question attached' : 'Missing open question',
  ]
  return issue('Incomplete brief', 'incomplete', checks, briefFields.findIndex(field => !input.cards[field]))
}

export const requirementCards = {
  function: 'Add a titled task and show it in the list',
  quality: 'Add task using only keyboard at 320 CSS px',
  revise: 'Make it intuitive',
}
export type Requirement = keyof typeof requirementCards
export interface ClassificationInput { card: Requirement; prediction: Requirement }
export function classify(_: Decision, input: ClassificationInput) {
  const labels = { function: 'Function', quality: 'Quality', revise: 'Needs revision' }
  const checks = { function: 'Observable action and outcome', quality: 'Interaction constraint identified', revise: 'No observable criterion' }
  return issue(labels[input.card], input.card === input.prediction ? input.card : 'retry-classification', [
    ...(input.card === input.prediction ? [] : ['Classification differs: ' + labels[input.prediction]]), checks[input.card],
  ])
}

export const scopeCosts = { Create: 2, 'Mark done': 2, Persist: 3, Sync: 6 }
export const scopeItems = ['Create', 'Mark done', 'Persist', 'Sync'] as const
export type ScopeInput = Record<(typeof scopeItems)[number], boolean>
export const scopeCost = (input: ScopeInput) => scopeItems.filter(item => input[item]).reduce((total, item) => total + scopeCosts[item], 0)
export function inspectScope(_: Decision, input: ScopeInput) {
  if (input.Persist && !input.Create) return issue('Missing prerequisite: Create', 'dependency', [])
  if (input.Sync && !input.Persist) return issue('Missing prerequisite: Persist', 'dependency', [])
  const messages = ['Dependencies satisfied']
  if (!input.Create || !input['Mark done']) return issue('Missing required flow: ' + (!input.Create ? 'Create' : 'Mark done'), 'flow', messages)
  const cost = scopeCost(input)
  messages.push('Required flow complete', 'Cost ' + cost + '/7')
  if (cost > 7) return issue('Over budget', 'budget', messages)
  return issue('Sequence ' + scopeItems.filter(item => input[item]).join(', '), cost === 7 ? 'ordered' : 'within-budget', messages)
}

export interface AcceptanceInput { title: 'blank' | '80' | '81'; proposesAdd: boolean }
export function reviewAcceptance(_: Decision, input: AcceptanceInput) {
  const length = input.title === 'blank' ? 0 : Number(input.title)
  const accepted = length > 0 && length <= 80
  const passed = accepted === input.proposesAdd
  return issue(passed ? 'Matches' : 'Revise expectation', input.title + (passed ? '-match' : '-revise'),
    [length ? 'Length ' + length : 'Trim result: 0', 'Delta: ' + Number(accepted)])
}

export interface BoundaryInput { need: 'same' | 'cross'; stack: 'browser' | 'api' }
export function reviewBoundary(_: Decision, input: BoundaryInput) {
  if (input.stack === 'browser') return input.need === 'same'
    ? issue('Same-device need met', 'same', ['Browser storage attached'])
    : issue('Requirement gap', 'gap', ['No shared store'])
  return input.need === 'same'
    ? issue('Additional operations', 'extra', ['Need met'])
    : issue('Requires identity and operating plan', 'shared', ['Shared store attached'])
}
export interface InvariantTask { id: number; title: string; completed: boolean }
export interface InvariantState { rows: InvariantTask[]; verdict: string }
export const initialInvariants: InvariantState = {
  rows: [{ id: 1, title: 'Plan', completed: false }, { id: 2, title: 'Write', completed: true }], verdict: '—',
}
export const candidates = {
  good: { id: 3, title: 'Read', completed: false },
  duplicate: { id: 2, title: 'Read', completed: false },
  string: { id: 4, title: 'Read', completed: 'false' },
  blank: { id: 5, title: '', completed: false },
}
export type InvariantInput = { record: keyof typeof candidates }
export function applyInvariant(state: InvariantState, input: InvariantInput) {
  const candidate = candidates[input.record]
  const steps: [number, string, InvariantState?][] = []
  const finish = (result: string, evidence: string, rows: InvariantTask[] = state.rows) => {
    const cause = steps.length - 1
    steps.push([2, evidence === 'good' ? result : rows.length === 3 ? 'Rows: 3' : 'Rows unchanged', { rows, verdict: result }])
    return sequence(steps, result, evidence, Math.max(0, cause))
  }
  if (state.rows.some(row => row.id === candidate.id)) {
    steps.push([1, 'ID already exists'])
    return finish('ID already exists', 'duplicate')
  }
  const title = candidate.title.trim()
  if (!title || Array.from(title).length > 80) {
    steps.push([1, 'Invalid title'])
    return finish('Invalid title', 'blank')
  }
  if (typeof candidate.completed !== 'boolean') {
    steps.push([1, 'Expected boolean'])
    return finish('Expected boolean', 'string')
  }
  steps.push([1, 'Unique ID'], [1, 'Title valid'], [1, 'Boolean valid'])
  return finish('Row accepted: ' + candidate.id, 'good', [...state.rows, { id: candidate.id, title, completed: candidate.completed }])
}

export interface ArchitectureInput {
  stack: 'static' | 'managed'; need: 'same' | 'cross'; boundary: 'store' | 'api'; exit: boolean; terms: boolean
}
export function inspectArchitecture(_: Decision, input: ArchitectureInput) {
  if (input.stack === 'managed' && input.boundary !== 'api') return issue('Review blocked', 'boundary', ['Mark server trust boundary'])
  if (input.stack === 'static' && (input.need !== 'same' || input.boundary !== 'store')) {
    return issue('Review blocked', 'need', ['Review requirement and origin boundary'])
  }
  const steps = ['Requirement linked', input.stack === 'static' ? 'Origin boundary marked' : 'Validation boundary marked']
  steps.push(input.exit ? 'Export documented' : 'Portability unknown')
  if (!input.terms) return issue('Terms unknown', 'terms', steps)
  if (input.stack === 'managed' && !input.exit) return issue('Portability unknown', 'exit', steps.slice(0, -1))
  return issue('Ready for decision review', input.stack, steps)
}
