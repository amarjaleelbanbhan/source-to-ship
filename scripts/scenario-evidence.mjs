import { readFileSync } from 'node:fs'
import { basename } from 'node:path'
import { readCatalog } from '../src/course/catalog.ts'

const reportFile = process.argv[2]
if (!reportFile) throw new Error('Pass the Vitest JSON report path')
const report = JSON.parse(readFileSync(reportFile, 'utf8'))
const observed = new Map()
for (const testFile of report.testResults) {
  for (const test of testFile.assertionResults) {
    const id = test.title.match(/^(\d\d\.\d\d\.\d+) · /)?.[1]
    if (!id) continue
    if (observed.has(id)) throw new Error('Duplicate scenario assertion ' + id)
    observed.set(id, { file: basename(testFile.name), status: test.status })
  }
}
const modules = ['first-program', 'ai-literacy', 'programming', 'web', 'planning', 'planning',
  'ux', 'planning', 'preparation', 'git', 'agent-context', 'implementation', 'implementation',
  'debugging', 'quality', 'quality', 'quality', 'defense', 'release', 'deploy', 'maintenance', 'capstone']
const overrides = { '01.01': 'counter', '04.04': 'http', '11.02': 'agent' }
const counts = { passed: 0, failed: 0, unverified: 0 }
const lines = []
const cell = value => value.replaceAll('|', '\\|')
for (const chapter of readCatalog()) {
  lines.push('', '## ' + chapter.id + ' ' + chapter.title, '',
    '| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |',
    '| --- | --- | --- | --- | --- |')
  for (const lesson of chapter.lessons) {
    const model = overrides[lesson.id] ?? modules[Number(chapter.id) - 1]
    lesson.cases.forEach((scenario, index) => {
      const id = lesson.id + '.' + (index + 1)
      const test = observed.get(id)
      const status = test?.status === 'passed' || test?.status === 'failed' ? test.status : 'unverified'
      counts[status] += 1
      observed.delete(id)
      const evidence = test ? '[' + test.file + '](../../tests/unit/' + test.file + ')' : 'No result'
      lines.push('| ' + id + ' | ' + cell(scenario.input + ' · ' + scenario.checkpoints.join(' → ')) +
        ' | [' + model + '.ts](../../src/sim/' + model + '.ts) | ' + evidence + ' | ' + status + ' |')
    })
  }
}
if (observed.size) throw new Error('Unknown scenario test IDs ' + [...observed.keys()].join(', '))
const executed = counts.passed + counts.failed
process.stdout.write([
  '# Scenario verification', '',
  'The lesson and one-based row number form the scenario ID. Each named test supplies authored fixture inputs, drives the production model and trace reducer, and compares the emitted sequence with the chapter specification.',
  'Rendering and user interaction checks are recorded separately in [verification evidence](verification.md).', '',
  'Executed **' + executed + '** · Passed **' + counts.passed + '** · Failed **' + counts.failed + '** · Unverified **' + counts.unverified + '**.',
  '', 'To reproduce, run `npx vitest run scenarios- --reporter=json --outputFile=scenario-results.json` and `node scripts/scenario-evidence.mjs scenario-results.json`.',
  ...lines, '',
].join('\n'))
if (counts.failed || counts.unverified) process.exitCode = 1
