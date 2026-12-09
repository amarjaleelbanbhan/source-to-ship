export interface Checkpoint<T> { message: string; station: number; state?: T; path?: 'return' | 'reject'; pause?: boolean }
export interface Run<T> { steps: Checkpoint<T>[]; result: string; evidence: string; cause: number }
export interface Trace<T> {
  generation: number
  domain: T
  run: Run<T> | null
  cursor: number
  frontier: number
  playing: boolean
}
export const initialTrace = <T>(domain: T, generation = 0): Trace<T> => ({
  generation, domain, run: null, cursor: -1, frontier: -1, playing: false,
})
export type TraceAction<T> =
  | { type: 'start'; run: Run<T>; expectedGeneration?: number }
  | { type: 'advance'; generation: number; automatic?: true }
  | { type: 'back' }
  | { type: 'play'; value: boolean }
  | { type: 'reset'; domain: T }

export const active = <T>(trace: Trace<T>) =>
  trace.run !== null && trace.frontier < trace.run.steps.length - 1

export function traceReducer<T>(trace: Trace<T>, action: TraceAction<T>): Trace<T> {
  switch (action.type) {
    case 'reset':
      return initialTrace(action.domain, trace.generation + 1)
    case 'start': {
      if ((action.expectedGeneration !== undefined && action.expectedGeneration !== trace.generation) ||
          active(trace) || trace.cursor !== trace.frontier || !action.run.steps.length) return trace
      const first = action.run.steps[0]
      return {
        generation: trace.generation + 1, domain: first.state ?? trace.domain,
        run: action.run, cursor: 0, frontier: 0, playing: false,
      }
    }
    case 'back':
      if (trace.cursor <= 0) return trace
      return { ...trace, cursor: Math.max(0, trace.cursor - 1), playing: false }
    case 'play':
      return { ...trace, playing: action.value && (active(trace) || trace.cursor < trace.frontier) }
    case 'advance': {
      if (action.generation !== trace.generation || !trace.run || (action.automatic && !trace.playing)) return trace
      const cursor = trace.cursor + 1
      if (cursor >= trace.run.steps.length) return trace
      if (cursor <= trace.frontier) return { ...trace, cursor, playing: trace.playing && (active(trace) || cursor < trace.frontier) }
      return {
        ...trace, cursor, frontier: cursor,
        domain: trace.run.steps[cursor].state ?? trace.domain,
        playing: trace.playing && !trace.run.steps[cursor].pause && cursor < trace.run.steps.length - 1,
      }
    }
  }
}
export function sequence<T>(items: [number, string, T?, Checkpoint<T>['path']?][], result: string, evidence: string, cause: number): Run<T> {
  return { steps: items.map(([station, message, state, path]) => ({ station, message, state, path })), result, evidence, cause }
}
