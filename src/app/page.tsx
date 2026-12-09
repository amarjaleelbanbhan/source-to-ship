import Link from 'next/link'
import { BrandMark } from '@/components/brand'
import { lessonUrl, readCatalog } from '@/course/catalog'

const journey = [
  { start: 1, label: 'Make something work', detail: 'Write a browser program, make it respond to a click, and learn what a browser asks a server to do.' },
  { start: 5, label: 'Find a problem worth building for', detail: 'Choose who the planner helps, decide what it must do, and sketch the first screen.' },
  { start: 9, label: 'Build the Student Task Planner', detail: 'Keep a history of your changes, build task editing and completion, and review suggestions from AI.' },
  { start: 15, label: 'Find defects before release', detail: 'Check how the planner behaves with real inputs, test mistakes you can reproduce, and check access and data handling.' },
  { start: 19, label: 'Release and maintain software', detail: 'Watch automated checks block a faulty build, deploy a verified version, and practice recovering when a release breaks.' },
  { start: 22, label: 'Build a project of your own', detail: 'Choose a problem, explain the trade-offs you made, and show evidence that your software works.' },
]

export default function Home() {
  const chapters = readCatalog()
  const first = chapters[0]
  return <article className="course-entry">
    <header className="entry-heading">
      <BrandMark size={54} />
      <h1>Source to Ship</h1>
      <p className="entry-lead">Learn how to build, test, and release software with AI.</p>
      <p>You’ll build a <strong>Student Task Planner</strong> from a small program that runs in your browser. AI can suggest code or spot a bad assumption. You’ll learn to read those suggestions, decide which to use, and check what the software actually does.</p>
      <p>New to programming? You only need a web browser and basic computer skills to start. The course is free and needs no account or paid AI tool.</p>
      <Link className="start-learning" href={lessonUrl(first.slug, first.lessons[0].id)}>Start learning <span aria-hidden="true">→</span></Link>
    </header>
    <section className="course-journey" aria-labelledby="course-journey-heading">
      <h2 id="course-journey-heading">Your path from idea to production</h2>
      <ol>
        {journey.map(({ start, label, detail }) => <li key={start}>
          <h3><Link href={`/chapters/${chapters[start - 1].slug}/`}>{label}</Link></h3>
          <p>{detail}</p>
        </li>)}
      </ol>
    </section>
  </article>
}
