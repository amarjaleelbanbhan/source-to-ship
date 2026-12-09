import Link from 'next/link'
import Overview from '@/course/overview.mdx'
import { lessonUrl, readCatalog } from '@/course/catalog'
import { isLiveLesson } from '@/course/live'

export default function Home() {
  const chapters = readCatalog()
  const workbenches = chapters.flatMap(chapter => chapter.lessons.filter(lesson => isLiveLesson(lesson.id))
    .map(lesson => ({ ...lesson, url: lessonUrl(chapter.slug, lesson.id) })))
  return <>
    <header className="lesson-heading">
      <h1>Source to Ship</h1>
      <p className="caption">Interactive lessons in software engineering, from idea to production.</p>
    </header>
    <section className="index-section">
      <h2>Open a workbench</h2>
      <ul className="lesson-index">{workbenches.map(lesson => <li key={lesson.id}>
        <Link href={lesson.url}><span className="mono">{lesson.id}</span> {lesson.title}</Link>
      </li>)}</ul>
    </section>
    <section className="prose"><h2>Using the field manual</h2><Overview /></section>
  </>
}
