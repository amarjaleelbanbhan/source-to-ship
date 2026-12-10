import type { Metadata } from 'next'
import Link from 'next/link'
import '@fontsource/ibm-plex-sans/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-500.css'
import '@fontsource/ibm-plex-sans/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import '@fontsource/ibm-plex-mono/latin-600.css'
import './globals.css'
import { Navigation } from '@/components/navigation'
import { lessonUrl, readCatalog } from '@/course/catalog'
import { site, socialImage } from '@/course/site'

const lessonSearchTerms: Record<string, string> = {
  '02.01': 'DOM document object model',
  '02.05': 'DOM textContent browser element',
  '04.01': 'DOM HTML CSS JavaScript',
  '09.02': 'lockfile package-lock npm ci',
  '18.02': 'XSS cross-site scripting HTML SQL injection parameter binding',
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  authors: [{ name: site.author.name, url: site.author.portfolio }],
  creator: site.author.name,
  openGraph: {
    type: 'website', siteName: site.name, title: site.name, description: site.description,
    images: [socialImage],
  },
  twitter: { card: 'summary_large_image', title: site.name, description: site.description, images: [socialImage] },
}
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const chapters = readCatalog().map(chapter => ({
    id: chapter.id, title: chapter.title, url: '/chapters/' + chapter.slug + '/',
    lessons: chapter.lessons.map(lesson => ({
      id: lesson.id, title: lesson.title, url: lessonUrl(chapter.slug, lesson.id),
      searchText: [lesson.objective, lessonSearchTerms[lesson.id]].filter(Boolean).join(' '),
    })),
  }))
  return <html lang="en"><body>
    <div className="shell">
      <a href="#main" className="skip">Skip to main content</a>
      <Navigation chapters={chapters} />
      <main id="main" className="manual" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <p>{site.name} · Created by <Link href="/about/">{site.author.name}</Link></p>
        <nav aria-label="Project and author">
          <a href={site.author.github}>Amar on GitHub</a>
          <a href={site.author.portfolio}>Portfolio</a>
          <a href={site.repository}>Project repository</a>
          <a href={site.issues}>Report an issue</a>
        </nav>
      </footer>
    </div>
  </body></html>
}
