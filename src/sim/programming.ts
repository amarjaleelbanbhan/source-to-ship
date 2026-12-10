import { sequence } from './trace'

export interface Output { result: string }
export const noResult = { result: '—' }
export interface TypesInput { x: 'number' | 'string'; y: 'number' | 'string' }
export const initialTypesInput: TypesInput = { x: 'number', y: 'number' }
export function addValues(_: Output, input: TypesInput) {
  const numeric = input.x === 'number' && input.y === 'number'
  const result = numeric ? 'number 5' : "string '23'"
  const describe = (name: string, type: string, value: number) => name + ': ' + type + ' ' + (type === 'number' ? value : "'" + value + "'")
  return sequence<Output>([[0, describe('x', input.x, 2)], [1, describe('y', input.y, 3)], [2, 'Assign total: ' + result, { result }]],
    result, numeric ? 'numbers' : input.x === input.y ? 'strings' : 'mixed', 2)
}

export interface ConditionInput { done: boolean; rule: 'read' | 'assign' }
export interface ConditionState { flag: boolean | null; result: string }
export const initialCondition: ConditionState = { flag: null, result: '—' }
export const initialConditionInput: ConditionInput = { done: false, rule: 'read' }
export function checkCondition(_: ConditionState, input: ConditionInput) {
  const flag = input.done || input.rule === 'assign'
  const result = flag ? 'Done' : 'Pending'
  const steps: [number, string, ConditionState?][] = [[0, 'done=' + input.done, { flag: input.done, result: '—' }]]
  if (input.rule === 'assign') steps.push([1, 'Assigned true', { flag, result: '—' }])
  steps.push([1, flag ? 'True branch' : 'False branch'], [2, result, { flag, result }])
  return sequence(steps, result, input.rule === 'assign' ? 'assign' : flag ? 'true' : 'false', 1)
}

export const collections = { mixed: [true, false], empty: [], done: [true, true], pending: [false, false] }
type Collection = keyof typeof collections
export interface LoopInput { collection: Exclude<Collection, 'pending'>; inclusive: boolean }
export function loopTasks(collection: LoopInput['collection']) {
  return collections[collection].map(completed => ({ completed }))
}
export interface LoopState { index: number; count: number; result: string }
export const initialLoop: LoopState = { index: 0, count: 0, result: '—' }
export const initialLoopInput: LoopInput = { collection: 'mixed', inclusive: false }
export function runLoop(_: LoopState, input: LoopInput) {
  const list = loopTasks(input.collection)
  let count = 0
  const steps: [number, string, LoopState?][] = []
  for (const [index, { completed: flag }] of list.entries()) {
    count += Number(flag)
    steps.push([1, 'Read #' + index + ': ' + flag + ', count=' + count, { index: index + 1, count, result: '—' }])
  }
  const index = list.length
  if (input.inclusive) {
    steps.push([1, 'tasks[' + index + '] is undefined'], [2, 'TypeError: cannot read completed from undefined'],
      [2, 'No result', { index, count, result: 'No result' }])
    return sequence(steps, 'No result', 'bounds-error', steps.length - 3)
  }
  const result = 'Result ' + count
  steps.push([1, 'Stop: i=' + index, { index, count, result: '—' }], [2, result, { index, count, result }])
  return sequence(steps, result, input.collection, steps.length - 2)
}

export interface FunctionInput { collection: 'mixed' | 'empty'; exported: boolean; pop: boolean }
export interface FunctionState { stack: string; callerLength: number | null; result: string }
export const initialFunction: FunctionState = { stack: 'Empty', callerLength: null, result: '—' }
export const initialFunctionInput: FunctionInput = { collection: 'mixed', exported: true, pop: false }
export function callFunction(_: FunctionState, input: FunctionInput) {
  const list = [...collections[input.collection]]
  const callerLength = list.length
  if (!input.exported) return sequence<FunctionState>([[0, 'Import blocked: countDone unavailable'],
    [1, 'Stack empty'], [2, 'Caller unchanged', { stack: 'Empty', callerLength, result: 'Import blocked' }]], 'Import blocked', 'missing', 0)
  const resultState: FunctionState = { stack: 'countDone(tasks)', callerLength, result: '—' }
  const steps: [number, string, FunctionState?][] = [[0, 'Resolve countDone'], [1, input.pop ? 'Push frame' : 'Push countDone(tasks)', { ...resultState }]]
  const mutates = input.pop && list.length > 0
  if (mutates) {
    list.pop()
    steps.push([1, 'Pop last task', { ...resultState, callerLength: list.length }])
  } else if (input.pop) steps.push([1, 'No item to remove'])
  const result = 'Return ' + list.filter(Boolean).length
  steps.push([1, result, { ...resultState, result, callerLength: list.length }],
    [1, 'Pop frame', { result, stack: 'Empty', callerLength: list.length }], [2, 'Caller length: ' + list.length])
  return sequence(steps, result, mutates ? 'mutates' : input.collection, mutates ? 2 : steps.length - 3)
}

export interface AsyncInput { fulfills: boolean; catches: boolean }
export interface AsyncState { status: string; tasks: number | null }
export const initialAsync = { status: 'Idle', tasks: null } satisfies AsyncState
export const initialAsyncInput: AsyncInput = { fulfills: true, catches: true }
export function loadTasks(_: AsyncState, input: AsyncInput) {
  const steps: [number, string, AsyncState?][] = [[0, 'Pending', { status: 'Pending', tasks: null }]]
  if (input.fulfills) {
    steps.push([1, 'Promise fulfilled'], [2, 'Tasks: 2', { status: 'Fulfilled', tasks: 2 }])
    return sequence(steps, 'Tasks: 2', 'fulfill', 1)
  }
  const status = input.catches ? 'Load failed' : 'Unhandled rejection'
  steps.push([1, 'Promise rejected'], [2, status, { status, tasks: null }], [2, 'No tasks loaded'])
  return sequence(steps, status, input.catches ? 'caught' : 'uncaught', 2)
}

export interface PredicateInput { collection: Collection; countDone: boolean }
export const initialPredicate: PredicateInput = { collection: 'done', countDone: true }
export function countPredicate(_: LoopState, input: PredicateInput) {
  const list = collections[input.collection]
  let count = 0
  const steps: [number, string, LoopState?][] = []
  for (const [index, flag] of list.entries()) {
    const match = flag === input.countDone
    count += Number(match)
    steps.push([1, 'Visit #' + index + ': ' + (match ? 'add' : 'skip'), { index: index + 1, count, result: '—' }])
  }
  if (!list.length) steps.push([1, 'Stop: i=0'])
  const result = 'Result ' + count
  steps.push([2, result, { index: list.length, count, result }])
  return sequence(steps, result, (input.countDone ? 'done-' : 'pending-') + input.collection, 0)
}
