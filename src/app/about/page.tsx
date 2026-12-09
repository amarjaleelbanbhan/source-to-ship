import type { Metadata } from 'next'
import Link from 'next/link'
import { lessonUrl, readCatalog } from '@/course/catalog'
import { liveLessons } from '@/course/live'
import { site, socialImage } from '@/course/site'
import { BrandMark } from '@/components/brand'

const description = 'Meet Amar Jaleel, the creator of Source to Ship, and learn how to use and contribute to the free engineering field manual.'
const socialTitle = `About · ${site.name}`

export const metadata: Metadata = {
  title: 'About',
  description,
  alternates: { canonical: '/about/' },
  openGraph: { type: 'website', siteName: site.name, url: '/about/', title: socialTitle, description, images: [socialImage] },
  twitter: { card: 'summary_large_image', title: socialTitle, description, images: [socialImage] },
}

export default function About() {
  const chapters = readCatalog()
  const lessonCount = chapters.reduce((count, chapter) => count + chapter.lessons.length, 0)
  const firstChapter = chapters[0]
  const firstLesson = lessonUrl(firstChapter.slug, firstChapter.lessons[0].id)

  return <article className="about-manual">
    <header className="lesson-heading">
      <BrandMark />
      <h1>About Source to Ship</h1>
      <p className="caption">A free field manual for building software with AI, from the first idea to a tested and deployed application.</p>
    </header>

    <dl className="about-inventory mono" aria-label="Course inventory">
      <div><dt>Chapters</dt><dd>{chapters.length}</dd></div>
      <div><dt>Lessons</dt><dd>{lessonCount}</dd></div>
      <div><dt>Simulation modes</dt><dd>{liveLessons.length}</dd></div>
      <div><dt>Engineering workbenches</dt><dd>22</dd></div>
    </dl>

    <section className="prose">
      <h2>About the author</h2>
      <p>I’m <strong>{site.author.name}</strong>, a computer science student and software developer from Pakistan. I created Source to Ship to help students understand how software is actually built with AI.</p>
      <p>AI can speed up development. Developers still need to make engineering decisions, read the code, identify mistakes, and verify what works. I maintain this course to help students practice those skills.</p>
    </section>

    <section className="prose">
      <h2>How the course teaches</h2>
      <p>Visual explanations carry most of the lesson. You might follow a message, read alongside running code, or compare what happened with what you expected. The 80% visual and 20% text balance is a design guideline. The explanation you need appears on the page, with extra technical detail available as you go.</p>
      <p>The workbenches run in your browser and model tasks such as sending a request or running a deployment pipeline. They simulate the responses and outcomes of external services. Use the practical exercises to try the real tools and compare the results.</p>
    </section>

    <section className="prose">
      <h2>How to use the manual</h2>
      <p>Start with the first lesson if you’re new to programming. Work through the example and explain what changed. Then try changing an input or applying the same idea to the independent exercise.</p>
      <p>Build the guided Student Task Planner as you go, then choose your own capstone. Test expected and failure cases, review security and accessibility, and verify any AI-generated changes yourself. The course is free, requires no account, and uses principles that carry across tools.</p>
      <p><Link href={firstLesson}>Start lesson {firstChapter.lessons[0].id}</Link></p>
    </section>

    <section className="prose">
      <h2>Report an error or contribute</h2>
      <p>Include the lesson ID or page URL, what you expected, and what happened. For a technical correction, include a source or reproducible example. You can also propose a focused change through a pull request.</p>
      <ul className="about-links">
        <li><a href={site.issues}>Report an issue</a></li>
        <li><a href={site.repository}>Project repository</a></li>
        <li><a href={site.author.github}>Amar Jaleel on GitHub</a></li>
        <li><a href={site.author.portfolio}>Amar Jaleel’s portfolio</a></li>
      </ul>
    </section>
  </article>
}
