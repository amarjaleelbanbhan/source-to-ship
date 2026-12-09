import assert from 'node:assert/strict'
import { readCatalog } from '../src/course/catalog.ts'
const chapters = readCatalog()
const lessons = chapters.flatMap(chapter => chapter.lessons)
assert.equal(chapters.length, 22)
assert.equal(lessons.length, 75)
assert.equal(new Set(lessons.map(lesson => lesson.id)).size, 75)
assert.equal(lessons.reduce((count, lesson) => count + lesson.cases.length, 0), 285)
console.log('Curriculum: 22 chapters, 75 unique lessons, 285 specification rows.')
