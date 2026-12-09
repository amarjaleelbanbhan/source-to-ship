import Link from 'next/link'
import { notFound } from 'next/navigation'
import { evaluate } from '@mdx-js/mdx'
import * as runtime from 'react/jsx-runtime'
import { lessonUrl, readCatalog } from '@/course/catalog'
import { isLiveLesson } from '@/course/live'
import { CopyPrompt, Drawer } from '@/components/inspection'
import { Remember } from '@/components/remember'
import { LiveWorkbench } from '@/components/workbenches'

type Props = { params: Promise<{ chapter: string; lesson: string }> }
export function generateStaticParams() {
  return readCatalog().flatMap(chapter => chapter.lessons.map(lesson => ({ chapter: chapter.slug, lesson: lesson.id })))
}
export async function generateMetadata({ params }: Props) {
  const { chapter, lesson } = await params
  return { title: readCatalog().find(entry => entry.slug === chapter)?.lessons.find(entry => entry.id === lesson)?.title }
}
async function Text({ source }: { source: string }) {
  // Reviewed repository Markdown is compiled at build time with JSX and ESM disabled.
  const { default: Content } = await evaluate(source, { ...runtime, format: 'md' })
  return <Content />
}
export default async function LessonPage({ params }: Props) {
  const { chapter: slug, lesson: lessonId } = await params
  const chapters = readCatalog()
  const chapter = chapters.find(entry => entry.slug === slug)
  const lesson = chapter?.lessons.find(entry => entry.id === lessonId)
  if (!chapter || !lesson) notFound()
  const paths = chapters.flatMap(entry => entry.lessons.map(item => ({ id: item.id, title: item.title, href: lessonUrl(entry.slug, item.id) })))
  const index = paths.findIndex(entry => entry.id === lessonId)
  const previous = paths[index - 1]
  const next = paths[index + 1]
  return <>
    <Remember id={lesson.id} />
    <nav className="lesson-tabs" aria-label="Lessons in this chapter">
      {chapter.lessons.map(entry => <Link key={entry.id} prefetch={false} href={lessonUrl(chapter.slug, entry.id)}
        aria-current={entry.id === lesson.id ? 'page' : undefined}>{entry.id}<span className="lesson-tab-title"> {entry.title}</span></Link>)}
    </nav>
    <header className="lesson-heading">
      <p className="eyebrow mono"><Link href={'/chapters/' + chapter.slug + '/'}>{chapter.title}</Link></p>
      <h1>{lesson.id} · {lesson.title}</h1>
      <p className="caption">{lesson.caption}</p>
    </header>
    {isLiveLesson(lesson.id) ? <LiveWorkbench id={lesson.id} /> : <p className="reading-status">Reading available · Interactive workbench pending</p>}
    <Drawer title="Inspect the rule and examples">
      <p><strong>Objective</strong> {lesson.objective}</p><Text source={lesson.inspection} />
      <h3>Defect and repair</h3><Text source={lesson.defect} />
    </Drawer>
    <Drawer title="AI collaboration prompt">
      <blockquote>{lesson.prompt}</blockquote>
      {lesson.promptContext && <Text source={lesson.promptContext} />}
      <CopyPrompt prompt={lesson.prompt} />
    </Drawer>
    <Drawer title="Independent practice">
      <Text source={lesson.practice} /><Text source={lesson.completion} />
      {chapter.starter && lesson.id !== '01.04' && <Text source={chapter.starter} />}
    </Drawer>
    <Drawer title="References"><Text source={lesson.references} /></Drawer>
    <nav className="lesson-pagination" aria-label="Previous and next lesson">
      {previous && <Link href={previous.href}>Previous · {previous.id} {previous.title}</Link>}
      {next && <Link href={next.href}>Next · {next.id} {next.title}</Link>}
    </nav>
  </>
}
