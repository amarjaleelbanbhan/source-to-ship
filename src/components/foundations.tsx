'use client'
import type { ReactNode } from 'react'
import {
  assemblePrompt, cards, claimSamples, confirmClaim, initialChat, initialChatInput, initialClaim,
  initialContext, initialContextInput, initialPrompt, initialSnippet, inspectSnippet, packContext,
  promptFields, promptText, runSnippet, snippets, submitChat,
} from '@/sim/ai-literacy'
import {
  addValues, callFunction, checkCondition, collections, countPredicate, initialAsync, initialAsyncInput,
  initialCondition, initialConditionInput, initialFunction, initialFunctionInput, initialLoop, initialLoopInput,
  initialPredicate, initialTypesInput, loadTasks, loopTasks, noResult, runLoop,
} from '@/sim/programming'
import { TechnicalExercise, Selector, Switch } from './technical-exercise'

function stations(input: ReactNode, rule: ReactNode, output: ReactNode, labels = ['Input cartridge', 'Inspection', 'Receipt']) {
  return [
    { name: labels[0], body: <div className="paper-card">{input}</div> },
    { name: labels[1], body: <div className="gate">{rule}</div> },
    { name: labels[2], body: <div className="receipt">{output}</div> },
  ]
}
const sampleItems = [['A', 'Sample A'], ['B', 'Sample B']] as const

export function ClaimWorkbench() {
  return <TechnicalExercise id="02.01" initial={initialClaim} initialInput={{ sample: 'A', source: false }}
    results={['Supported', 'Contradicted', 'Unverified']} ticket="Claim"
    actions={[{ label: 'Confirm verdict', run: confirmClaim }]}
    controls={(input, set) => <>
      <Selector label="Sample answer" value={input.sample} items={[...sampleItems]} setValue={sample => set({ ...input, sample })} />
      <Switch label="DOM reference attached" value={input.source} setValue={source => set({ ...input, source })} />
    </>}
    stations={(state, input) => stations(claimSamples[input.sample],
      input.source ? <><code>Node.textContent</code><p>A property of the browser DOM.</p></> : 'No source attached', state.verdict)}
  />
}
export function ContextWorkbench() {
  return <TechnicalExercise id="02.02" initial={initialContext} initialInput={initialContextInput}
    results={['Boundary omitted', 'Boundary loaded', 'Context loaded', 'No context supplied']} ticket="Context card"
    actions={[{ label: 'Pack', run: packContext }]}
    controls={(input, set) => cards.map(card => <Switch key={card} label={card + ' card'} value={input[card]}
      setValue={value => set({ ...input, [card]: value })} />)}
    stations={(state, input) => stations(
      <ul>{cards.map(card => <li key={card}>{card}: {input[card] ? '3 units' : 'excluded'}</li>)}</ul>,
      <><progress aria-label="Context units used" value={state.used} max={8} /><p className="mono">Used {state.used}/8</p></>,
      <><p>Loaded: {state.loaded.join(', ') || 'None'}</p><p>Omitted: {state.omitted.join(', ') || 'None'}</p></>,
      ['Cartridges', 'Context rack', 'Manifest'])}
  />
}
export function PromptWorkbench() {
  return <TechnicalExercise id="02.03" initial={{ verdict: '—' }} initialInput={initialPrompt}
    results={['Ambiguous request', 'Awaiting review', 'Draft incomplete']} ticket="Prompt brief"
    actions={[{ label: 'Assemble', run: assemblePrompt }]}
    controls={(input, set) => promptFields.map(key => <Switch key={key} label={key} value={input[key]}
      setValue={value => set({ ...input, [key]: value })} />)}
    stations={(state, input) => stations(
      <ul>{promptFields.filter(key => input[key]).map(key => <li key={key}>{key}: {promptText[key]}</li>)}</ul>,
      promptFields.filter(key => input[key]).length + ' of 4 fields attached', state.verdict)}
  />
}
export function ChatWorkbench() {
  return <TechnicalExercise id="02.04" initial={initialChat} initialInput={initialChatInput}
    results={['Suggestion displayed', 'Write denied', 'Write allowed', 'Read allowed']} ticket="Proposed action"
    actions={[{ label: 'Submit proposal', run: submitChat }]}
    controls={(input, set) => <>
      <Selector label="Mode" value={input.mode} items={[['chat', 'Chat'], ['agent', 'Agent']]} setValue={mode => set({ ...input, mode })} />
      <Switch label="Allow title edit" value={input.permission} setValue={permission => set({ ...input, permission })} />
      <Selector label="Proposed action" value={input.action} items={[['edit', 'Edit title'], ['read', 'Read title']]} setValue={action => set({ ...input, action })} />
    </>}
    stations={(state, input) => stations(input.action === 'edit' ? 'Proposed title: Today' : 'Read current title',
      input.mode === 'chat' ? 'Chat suggestion' : input.permission ? 'Title edit allowed' : 'Read only', 'File title: ' + state.title,
      ['Proposal', 'Tool gate', 'Modeled file'])}
  />
}
export function SnippetWorkbench() {
  return <TechnicalExercise id="02.05" initial={initialSnippet} initialInput={{ sample: 'B', source: false }}
    results={['Unverified', 'Documented property', 'TypeError', 'Visible: Done']} ticket="API claim"
    actions={[{ label: 'Inspect', run: inspectSnippet }, { label: 'Run sample', run: runSnippet }]}
    controls={(input, set) => <>
      <Selector label="Snippet" value={input.sample} items={[...sampleItems]} setValue={sample => set({ ...input, sample })} />
      <Switch label="MDN property card attached" value={input.source} setValue={source => set({ ...input, source })} />
    </>}
    stations={(state, input) => [
      { name: 'Snippet and source', body: <>
        <p><code>{snippets[input.sample]}</code></p>
        {input.source ? <p><a href="https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent">MDN · Node.textContent</a>.
          {' '}Setting <code>textContent</code> replaces a node’s children with text. The assignment uses <code>{"node.textContent = 'text'"}</code>.</p>
          : <p>No source attached. Attach the MDN card to compare the documented name with the snippet.</p>}
      </> },
      { name: 'Documentation verdict', body: <p>{!input.source ? 'Unverified without a source.' :
        state.inspected?.sample !== input.sample || !state.inspected.source ? 'Source attached. Inspect the selected snippet to record a verdict.' :
        state.verdict === 'Unverified' ? 'Unverified. The reference card does not document the proposed method.' : state.verdict}</p> },
      { name: 'Observed page text', body: <><p>Visible: {state.visible}</p>
        <p>{state.ran ? 'Last modeled run, snippet ' + state.ran + '. ' + state.runResult : 'No modeled run yet.'}</p></> },
    ]}
  />
}

const typeItems = [['number', 'Number'], ['string', 'String']] as const
const listItems = [['mixed', 'Mixed [true, false]'], ['empty', 'Empty []'], ['done', 'All done [true, true]']] as const
const outputs = ['Result 0', 'Result 1', 'Result 2', 'No result']
export function TypesWorkbench() {
  return <TechnicalExercise id="03.01" initial={noResult} initialInput={initialTypesInput}
    results={['number 5', "string '23'"]} ticket="Expression" actions={[{ label: 'Evaluate x + y', run: addValues }]}
    controls={(input, set) => <>
      <Selector label="Type of x" value={input.x} items={[...typeItems]} setValue={x => set({ ...input, x })} />
      <Selector label="Type of y" value={input.y} items={[...typeItems]} setValue={y => set({ ...input, y })} />
    </>}
    stations={(state, input) => stations(<code>x = {input.x === 'number' ? '2' : "'2'"}</code>,
      <code>y = {input.y === 'number' ? '3' : "'3'"}</code>, <code>total = {state.result}</code>, ['Slot x', 'Slot y', 'Assignment'])}
  />
}
export function ConditionWorkbench() {
  return <TechnicalExercise id="03.02" initial={initialCondition} initialInput={initialConditionInput}
    results={['Done', 'Pending']} ticket="Branch" actions={[{ label: 'Evaluate condition', run: checkCondition }]}
    controls={(input, set) => <>
      <Switch label="Done" value={input.done} setValue={done => set({ ...input, done })} />
      <Selector label="Rule" value={input.rule} items={[['read', 'Read flag'], ['assign', 'Assign true']]} setValue={rule => set({ ...input, rule })} />
    </>}
    stations={(state, input) => stations(<><code>Input: done = {String(input.done)}</code>
      {state.flag !== null && <p>Last evaluated flag: {String(state.flag)}</p>}</>,
      <code>{input.rule === 'read' ? 'if (done)' : 'if (done = true)'}</code>, state.result, ['Flag', 'Condition', 'Task label'])}
  />
}
export function LoopWorkbench() {
  return <TechnicalExercise id="03.03" initial={initialLoop} initialInput={initialLoopInput}
    results={outputs} ticket="Read item" actions={[{ label: 'Start loop', run: runLoop }]}
    controls={(input, set) => <>
      <Selector label="Collection" value={input.collection} items={[...listItems]} setValue={collection => set({ ...input, collection })} />
      <Switch label="Use inclusive loop bound" value={input.inclusive} setValue={inclusive => set({ ...input, inclusive })} />
    </>}
    stations={(state, input) => stations(<code>{JSON.stringify(loopTasks(input.collection))}</code>,
      <><code>i = {state.index} · count = {state.count} · {input.inclusive ? '<=' : '<'} length</code>
        <p>Inside the loop, read <code>tasks[i].completed</code>.</p></>,
      state.result, ['Tasks', 'Index and accumulator', 'Result'])}
  />
}
export function FunctionWorkbench() {
  return <TechnicalExercise id="03.04" initial={initialFunction} initialInput={initialFunctionInput}
    results={['Return 0', 'Return 1', 'Import blocked']} ticket="Call frame" actions={[{ label: 'Call countDone', run: callFunction }]}
    controls={(input, set) => <>
      <Selector label="Collection" value={input.collection} items={[listItems[0], listItems[1]]} setValue={collection => set({ ...input, collection })} />
      <Switch label="countDone exported" value={input.exported} setValue={exported => set({ ...input, exported })} />
      <Switch label="Pop last item before counting" value={input.pop} setValue={pop => set({ ...input, pop })} />
    </>}
    stations={(state, input) => stations(<p>Caller length: {state.callerLength ?? collections[input.collection].length}</p>,
      <code>{state.stack}</code>, state.result, ['Caller', 'Call stack', 'Return'])}
  />
}
export function AsyncWorkbench() {
  return <TechnicalExercise id="03.05" initial={initialAsync} initialInput={initialAsyncInput}
    results={['Tasks: 2', 'Load failed', 'Unhandled rejection']} ticket="Promise"
    actions={[{ label: 'Load', run: loadTasks }]}
    controls={(input, set) => <>
      <Switch label="Promise fulfills" value={input.fulfills} setValue={fulfills => set({ ...input, fulfills })} />
      <Switch label="Handle rejection" value={input.catches} setValue={catches => set({ ...input, catches })} />
    </>}
    stations={(state, input) => stations(state.status, input.catches ? 'catch enabled' : 'No catch handler',
      <p className="mono">Tasks: {state.tasks ?? '—'}</p>, ['Promise', 'Handler', 'Tasks'])}
  />
}
export function PredicateWorkbench() {
  return <TechnicalExercise id="03.06" initial={initialLoop} initialInput={initialPredicate}
    results={outputs.slice(0, 3)} ticket="Filter item" actions={[{ label: 'Count matching tasks', run: countPredicate }]}
    controls={(input, set) => <>
      <Selector label="Collection" value={input.collection} items={[...listItems, ['pending', 'All pending [false, false]']]}
        setValue={collection => set({ ...input, collection })} />
      <Switch label="Count done" value={input.countDone} setValue={countDone => set({ ...input, countDone })} />
    </>}
    stations={(state, input) => stations(<code>{JSON.stringify(collections[input.collection])}</code>,
      <code>{input.countDone ? 'flag === true' : 'flag === false'} · count {state.count}</code>,
      state.result, ['Tasks', 'Predicate', 'Result'])}
  />
}

export const workbenches = {
  '02.01': ClaimWorkbench,
  '02.02': ContextWorkbench,
  '02.03': PromptWorkbench,
  '02.04': ChatWorkbench,
  '02.05': SnippetWorkbench,
  '03.01': TypesWorkbench,
  '03.02': ConditionWorkbench,
  '03.03': LoopWorkbench,
  '03.04': FunctionWorkbench,
  '03.05': AsyncWorkbench,
  '03.06': PredicateWorkbench,
}
