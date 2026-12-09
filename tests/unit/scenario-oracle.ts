import { expect, it } from 'vitest'
import { readCatalog } from '../../src/course/catalog'
import { active, initialTrace, traceReducer, type Run } from '../../src/sim/trace'

const lessons = new Map(readCatalog().flatMap(chapter => chapter.lessons).map(lesson => [lesson.id, lesson]))

// Run the same checkpoint reducer as the UI, preserving state between scripted actions.
export function observe<T>(initial: T) {
  let trace = initialTrace(initial)
  const log: string[] = []
  return {
    do(action: (state: T) => Run<T>) {
      trace = traceReducer(trace, { type: 'start', run: action(trace.domain), expectedGeneration: trace.generation })
      log.push(trace.run!.steps[trace.cursor].message)
      while (active(trace)) {
        trace = traceReducer(trace, { type: 'advance', generation: trace.generation })
        log.push(trace.run!.steps[trace.cursor].message)
      }
      return this
    },
    get state() { return trace.domain },
    get log() { return log },
  }
}

type Fixture = () => { log: readonly string[] }
export function inputs<State, Input>(initial: State, transition: (state: State, input: Input) => Run<State>,
  ...fixtures: NoInfer<Input>[]): Fixture[] {
  return fixtures.map(input => () => observe(initial).do(state => transition(state, input)))
}
export function scenarioRows(id: string, fixtures: readonly Fixture[]) {
  const lesson = lessons.get(id)
  if (!lesson || lesson.cases.length !== fixtures.length) throw new Error('Scenario fixture mismatch for ' + id)
  lesson.cases.forEach((scenario, index) => {
    it(id + '.' + (index + 1) + ' · ' + scenario.input, () => {
      const expected = scenario.checkpoints.flatMap(text => text.split(/; (?:then |next run )/))
      expect(fixtures[index]().log).toEqual(expected)
    })
  })
}
