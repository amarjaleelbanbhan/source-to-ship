import { expect, it } from 'vitest'
import {
  assemblePrompt, confirmClaim, initialChat, initialChatInput, initialClaim, initialContext,
  initialSnippet, inspectSnippet, packContext, runSnippet, submitChat,
} from '../../src/sim/ai-literacy'
import {
  addValues, callFunction, checkCondition, countPredicate, initialAsync, initialAsyncInput,
  initialCondition, initialFunction, initialFunctionInput, initialLoop, loadTasks, noResult, runLoop,
} from '../../src/sim/programming'

it.each([['A', true, 'Supported'], ['B', true, 'Contradicted'], ['B', false, 'Unverified']] as const)(
  '02.01 checks claim %s against evidence %s',
  (sample, source, result) => expect(confirmClaim(initialClaim, { sample, source }).result).toBe(result),
)
it('02.02 packs only whole cartridges and clears the loaded list on an empty submission', () => {
  const full = packContext(initialContext, { Goal: true, Code: true, Boundary: true })
  expect(full.steps.at(-2)?.state).toEqual({ loaded: ['Goal', 'Code'], omitted: ['Boundary'], used: 6 })
  const boundary = packContext(initialContext, { Goal: true, Code: false, Boundary: true })
  expect(boundary.steps.at(-1)?.state).toEqual({ loaded: ['Goal', 'Boundary'], omitted: [], used: 6 })
  const empty = packContext(initialContext, { Goal: false, Code: false, Boundary: false })
  expect(empty.steps[0].state).toEqual(initialContext)
})
it('02.03 identifies distinct missing inputs and does not mark assembled prompts verified', () => {
  const incomplete = { Goal: true, Context: false, Constraint: false, Verification: false }
  expect(assemblePrompt(initialClaim, incomplete).steps.map(step => step.message)).toEqual([
    'Goal attached', 'Missing current behavior', 'Missing scope', 'Missing expected result', 'Ambiguous request',
  ])
  expect(assemblePrompt(initialClaim, { Goal: true, Context: true, Constraint: true, Verification: true }).result).toBe('Awaiting review')
  expect(assemblePrompt(initialClaim, { ...incomplete, Goal: false }).result).toBe('Draft incomplete')
})
it('02.04 treats text, denied edits, allowed reads and permitted edits separately', () => {
  expect(submitChat(initialChat, initialChatInput).steps.every(item => item.state === undefined)).toBe(true)
  const agent = { ...initialChatInput, mode: 'agent' } as const
  expect(submitChat(initialChat, agent).result).toBe('Write denied')
  expect(submitChat(initialChat, { ...agent, action: 'read' }).result).toBe('Read allowed')
  expect(submitChat(initialChat, { ...agent, permission: true }).steps.at(-1)?.state).toEqual({ title: 'Today' })
})
it('02.05 distinguishes evidence of a documented property from running either sample', () => {
  expect(inspectSnippet(initialSnippet, { sample: 'B', source: false }).result).toBe('Unverified')
  expect(inspectSnippet(initialSnippet, { sample: 'B', source: true }).steps[0].message).toBe('No matching method on reference card')
  expect(runSnippet(initialSnippet, { sample: 'B', source: true }).steps.at(-1)?.message).toBe('Visible: Waiting')
  expect(inspectSnippet(initialSnippet, { sample: 'A', source: true }).result).toBe('Documented property')
  expect(runSnippet(initialSnippet, { sample: 'A', source: false }).steps.at(-1)?.message).toBe('Visible: Done')
})

it.each([
  ['number', 'number', 'number 5'], ['string', 'string', "string '23'"], ['number', 'string', "string '23'"],
] as const)('03.01 models %s + %s', (x, y, result) => expect(addValues(noResult, { x, y }).result).toBe(result))
it.each([
  [false, 'read', 'Pending', false], [true, 'read', 'Done', true], [false, 'assign', 'Done', true],
] as const)('03.02 traces flag %s and rule %s', (done, rule, result, flag) => {
  expect(checkCondition(initialCondition, { done, rule }).steps.at(-1)?.state).toEqual({ flag, result })
})
it.each([
  ['mixed', false, 'Result 1'], ['empty', false, 'Result 0'], ['empty', true, 'No result'], ['done', false, 'Result 2'],
] as const)('03.03 traces bounds for %s, inclusive %s', (collection, inclusive, result) => {
  expect(runLoop(initialLoop, { collection, inclusive }).result).toBe(result)
})
it('03.04 distinguishes mutation, return and export resolution', () => {
  const pure = callFunction(initialFunction, initialFunctionInput)
  const impure = callFunction(initialFunction, { ...initialFunctionInput, pop: true })
  expect(pure.result).toBe('Return 1')
  expect(impure.result).toBe('Return 1')
  expect(pure.steps.at(-1)?.message).toBe('Caller length: 2')
  expect(impure.steps.at(-1)?.message).toBe('Caller length: 1')
  expect(callFunction(initialFunction, { ...initialFunctionInput, exported: false }).result).toBe('Import blocked')
  expect(callFunction(initialFunction, { ...initialFunctionInput, collection: 'empty' }).result).toBe('Return 0')
})
it.each([
  [true, true, 'Tasks: 2'], [false, true, 'Load failed'], [false, false, 'Unhandled rejection'],
] as const)('03.05 clears old tasks first and handles fulfillment %s with catch %s', (fulfills, catches, result) => {
  const run = loadTasks({ ...initialAsync, tasks: 2 }, { ...initialAsyncInput, fulfills, catches })
  expect(run.steps[0].state).toEqual({ status: 'Pending', tasks: null })
  expect(run.result).toBe(result)
  if (!fulfills) expect(run.steps.every(step => step.state?.tasks !== 2)).toBe(true)
})
it.each([
  ['done', true, 'Result 2'], ['done', false, 'Result 0'], ['pending', false, 'Result 2'], ['empty', false, 'Result 0'], ['mixed', false, 'Result 1'],
] as const)('03.06 counts matching flags for %s with done %s', (collection, countDone, result) => {
  expect(countPredicate(initialLoop, { collection, countDone }).result).toBe(result)
})
