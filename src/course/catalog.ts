import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

export interface Scenario { input: string; checkpoints: string[] }
export interface Lesson {
  id: string
  title: string
  caption: string
  objective: string
  inspection: string
  defect: string
  prompt: string
  promptContext: string
  practice: string
  completion: string
  references: string
  cases: Scenario[]
}
export interface Chapter {
  id: string
  slug: string
  title: string
  lessons: Lesson[]
  starter?: string
  example?: { lesson: string; title: string; body: string }
}
const directory = join(process.cwd(), 'docs', 'chapters')
const workedExamples: Partial<Record<string, { lesson: string; title: string }>> = {
  '16': { lesson: '16.01', title: 'Worked title-rule test' },
  '19': { lesson: '19.01', title: 'Learner workflow example' },
  '22': { lesson: '22.03', title: 'Rubric and review' },
}

function chapterSection(source: string, heading: string) {
  const section = source.split('\n## ' + heading + '\n')[1]?.split('\n## ')[0]?.trim()
  if (!section) throw new Error('Missing chapter section ' + heading)
  return section
}

function parseLesson(id: string, title: string, text: string): Lesson {
  const fields = new Map<string, string>()
  const sections = [...text.matchAll(/^\*\*([^\n]+)\.\*\*\s*/gm)]
  for (const [index, section] of sections.entries()) {
    fields.set(section[1], text.slice(section.index + section[0].length, sections[index + 1]?.index).trim())
  }
  function field(label: string) {
    const value = fields.get(label)
    if (!value) throw new Error(id + ' missing ' + label)
    return value
  }
  const table = field('Trace and acceptance fixtures').split('\n').filter(line => line.startsWith('| '))
  const cases = table.slice(2).map(line => {
    const parts = line.slice(1, -1).split(/(?<!\\)\|/).map(cell => cell.trim().replaceAll('\\|', '|'))
    if (parts.length !== 2 || parts.some(part => !part)) throw new Error(id + ' malformed scenario: ' + line)
    return { input: parts[0], checkpoints: parts[1].split(/\s+→\s+/) }
  })
  if (!cases.length) throw new Error(id + ' missing scenarios')
  const references = field('References').split(/^## /m)[0].trim()
  const prompt = field('AI drawer')
  const firstParagraph = prompt.match(/^(?:>[^\n]*(?:\n|$))+/)?.[0] ?? prompt
  return {
    id, title, cases, references,
    caption: field('Stage caption').replace(/^“|”$/g, ''),
    objective: field('Objective'),
    inspection: field('Inspection drawer'),
    defect: field('Defect and repair'),
    prompt: firstParagraph.replace(/^>\s?/gm, '').trim(),
    promptContext: prompt.slice(firstParagraph.length).trim(),
    practice: field('Independent practice'),
    completion: field('Completion evidence'),
  }
}

export function readCatalog(): Chapter[] {
  const chapters = readdirSync(directory).filter(name => /^\d{2}-.+\.md$/.test(name)).sort().map(file => {
    const slug = file.slice(0, -3)
    const id = slug.slice(0, 2)
    const source = readFileSync(join(directory, file), 'utf8').replace(/^\uFEFF/, '').replaceAll('\r\n', '\n')
    const title = source.match(/^# \d{2}\. (.+)$/m)?.[1]
    if (!title) throw new Error('Missing title in ' + file)
    const headers = [...source.matchAll(/^### (\d{2}\.\d{2}) — (.+)$/gm)]
    const lessons = headers.map((header, index) => {
      const expected = id + '.' + String(index + 1).padStart(2, '0')
      if (header[1] !== expected) throw new Error('Expected lesson ' + expected)
      return parseLesson(header[1], header[2], source.slice(header.index + header[0].length, headers[index + 1]?.index))
    })
    const starter = id === '01' ? chapterSection(source, 'Local starter for 01.01–01.03') : undefined
    const worked = workedExamples[id]
    const example = worked ? { ...worked, body: chapterSection(source, worked.title) } : undefined
    return { id, slug, title, lessons, starter, example }
  })
  return chapters
}

export const lessonUrl = (slug: string, id: string) => '/chapters/' + slug + '/' + id + '/'
