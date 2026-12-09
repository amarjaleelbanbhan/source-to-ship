import Link from 'next/link'
import { notFound } from 'next/navigation'
import { evaluate } from '@mdx-js/mdx'
import { isValidElement, type ComponentProps } from 'react'
import * as runtime from 'react/jsx-runtime'
import { lessonUrl, readCatalog } from '@/course/catalog'
import { isLiveLesson } from '@/course/live'
import { CopyText, Drawer } from '@/components/inspection'
import { Remember } from '@/components/remember'
import { LiveWorkbench } from '@/components/workbenches'
import { AIConversation, BranchGraph, BrowserExchange, NetworkReach, NotebookProgram, TestComparison, VariableMemory } from '@/components/concept-demos'
import { ContextWindow, DebugTrace, FocusPreview, GitSnapshots, IterateTasks, TaskFormExample } from '@/components/applied-concepts'
import { ArchitecturePaths, PreviewAndProduction, RecordAndDisplay, WeakAssertion } from '@/components/system-examples'
import { lessonOrientation } from '@/course/lesson-orientation'
import { BrowserLayers } from '@/components/web-examples'
import { JourneyExample } from '@/components/journey-example'
import { PerformanceLab, RefactorExample } from '@/components/verification-examples'

const demonstrations = {
  '01.01': NotebookProgram, '01.04': TaskFormExample, '02.01': AIConversation, '02.02': ContextWindow,
  '03.01': VariableMemory, '03.03': IterateTasks, '04.01': BrowserLayers, '04.02': BrowserExchange, '07.01': JourneyExample, '07.02': FocusPreview,
  '08.01': ArchitecturePaths, '10.01': GitSnapshots, '10.02': BranchGraph, '13.01': RecordAndDisplay, '14.02': DebugTrace,
  '14.03': RefactorExample, '15.02': WeakAssertion, '16.01': TestComparison, '17.02': PerformanceLab,
  '20.01': NetworkReach, '20.02': PreviewAndProduction,
}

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
  return <Content components={{ pre: CodeBlock }} />
}
function CodeBlock({ children, ...props }: ComponentProps<'pre'>) {
  const text = isValidElement<{ children?: unknown }>(children) ? children.props.children : undefined
  return <>
    <pre {...props}>{children}</pre>
    {typeof text === 'string' && <CopyText text={text} kind="code" />}
  </>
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
  const Demonstration = demonstrations[lesson.id as keyof typeof demonstrations]
  const orientation = isLiveLesson(lesson.id) ? lessonOrientation[lesson.id] : undefined
  return <>
    <Remember id={lesson.id} />
    <nav className="lesson-tabs" aria-label="Lessons in this chapter">
      {chapter.lessons.map(entry => <Link key={entry.id} prefetch={false} href={lessonUrl(chapter.slug, entry.id)}
        aria-current={entry.id === lesson.id ? 'page' : undefined}>{entry.id}<span className="lesson-tab-title"> {entry.title}</span></Link>)}
    </nav>
    <header className="lesson-heading">
      <p className="eyebrow mono"><Link href={'/chapters/' + chapter.slug + '/'}>{chapter.title}</Link></p>
      <h1>{lesson.id} · {lesson.title}</h1>
      {!orientation && !Demonstration && <p className="caption">{lesson.caption}</p>}
    </header>
    {Demonstration && <Demonstration />}
    {orientation && <section className="lesson-orientation">
      <h2>{orientation.heading}</h2>
      <p>{orientation.explain}</p>
      {orientation.sequence && <ol className="orientation-sequence">
        {orientation.sequence.map(stage => <li key={stage}>{stage}</li>)}
      </ol>}
      <p className="lesson-observe">{orientation.observe}</p>
    </section>}
    {isLiveLesson(lesson.id) && <LiveWorkbench id={lesson.id} />}
    <Drawer title="Inspect the rule and examples">
      <p><strong>Objective</strong> {lesson.objective}</p><Text source={lesson.inspection} />
      <h3>Defect and repair</h3><Text source={lesson.defect} />
    </Drawer>
    <Drawer title="AI collaboration prompt">
      <blockquote>{lesson.prompt}</blockquote>
      {lesson.promptContext && <Text source={lesson.promptContext} />}
      <CopyText text={lesson.prompt} kind="prompt" />
    </Drawer>
    <section className="lesson-practice prose" aria-labelledby="independent-practice">
      <h2 id="independent-practice">Independent practice</h2>
      <Text source={lesson.practice} /><Text source={lesson.completion} />
      {chapter.starter && lesson.id !== '01.04' && <Text source={chapter.starter} />}
      {chapter.example?.lesson === lesson.id && <>
        <h3>{chapter.example.title}</h3><Text source={chapter.example.body} />
      </>}
    </section>
    <Drawer title="References"><Text source={lesson.references} /></Drawer>
    <nav className="lesson-pagination" aria-label="Previous and next lesson">
      {previous && <Link href={previous.href}>Previous · {previous.id} {previous.title}</Link>}
      {next && <Link href={next.href}>Next · {next.id} {next.title}</Link>}
    </nav>
  </>
}
