import Link from 'next/link'
import { notFound } from 'next/navigation'
import { lessonUrl, readCatalog } from '@/course/catalog'
import { isLiveLesson } from '@/course/live'

export function generateStaticParams() { return readCatalog().map(chapter => ({ chapter: chapter.slug })) }
type Props = { params: Promise<{ chapter: string }> }
export async function generateMetadata({ params }: Props) {
  const { chapter } = await params
  return { title: readCatalog().find(entry => entry.slug === chapter)?.title }
}
export default async function ChapterPage({ params }: Props) {
  const { chapter } = await params
  const current = readCatalog().find(entry => entry.slug === chapter)
  if (!current) notFound()
  return <>
    <header className="lesson-heading">
      <p className="mono eyebrow">CHAPTER {current.id}</p><h1>{current.title}</h1>
    </header>
    <ol className="lesson-index">{current.lessons.map(lesson => <li key={lesson.id}>
      <Link href={lessonUrl(current.slug, lesson.id)}>
        <span className="mono">{lesson.id}</span> {lesson.title}
        <span className="lesson-kind">{isLiveLesson(lesson.id) ? 'Workbench' : 'Reading'}</span>
      </Link>
      <p>{lesson.objective}</p>
    </li>)}</ol>
  </>
}
