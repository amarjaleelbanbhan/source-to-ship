import type { Metadata } from 'next'
import '@fontsource/ibm-plex-sans/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-500.css'
import '@fontsource/ibm-plex-sans/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import '@fontsource/ibm-plex-mono/latin-600.css'
import './globals.css'
import { Navigation } from '@/components/navigation'
import { lessonUrl, readCatalog } from '@/course/catalog'

export const metadata: Metadata = {
  title: { default: 'Source to Ship', template: '%s · Source to Ship' },
  description: 'An interactive software engineering field manual, from idea to production.',
}
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const chapters = readCatalog().map(chapter => ({
    id: chapter.id, title: chapter.title, url: '/chapters/' + chapter.slug + '/',
    lessons: chapter.lessons.map(lesson => ({
      id: lesson.id, title: lesson.title, url: lessonUrl(chapter.slug, lesson.id),
    })),
  }))
  return <html lang="en"><body>
    <div className="shell">
      <a href="#main" className="skip">Skip to lesson</a>
      <Navigation chapters={chapters} />
      <main id="main" className="manual">{children}</main>
    </div>
  </body></html>
}
