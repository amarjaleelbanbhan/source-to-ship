import assert from 'node:assert/strict'
import { readCatalog } from '../src/course/catalog.ts'
import { liveLessons } from '../src/course/live.ts'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
const chapters = readCatalog()
const lessons = chapters.flatMap(chapter => chapter.lessons)
assert.equal(chapters.length, 22)
assert.equal(lessons.length, 75)
assert.equal(new Set(lessons.map(lesson => lesson.id)).size, 75)
assert.equal(lessons.reduce((count, lesson) => count + lesson.cases.length, 0), 285)
assert.deepEqual([...liveLessons].sort(), lessons.map(lesson => lesson.id).sort())
const references = {
  'frontend_design_architecture_specification.md': '48088e5d562b8c670e8d69cd09b67e0e35f898dbc02b24947153ee9c9f613926',
  'backend_mechanics_interactive_field_manual.html': '1199ce267c5fb998d3a9f69d58f74c8ae674e8c2c18fe727f589361ff203bbf4',
}
for (const [name, expected] of Object.entries(references)) {
  assert.equal(createHash('sha256').update(readFileSync('docs/design/reference/' + name)).digest('hex'), expected)
}
console.log('Curriculum: 22 chapters, 75 unique lessons, 75 modeled modes, 285 specification rows; reference hashes match.')
