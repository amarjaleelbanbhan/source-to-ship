import Link from 'next/link'
import { site } from '@/course/site'

export default function NotFound() {
  return <section className="lesson-heading">
    <p className="eyebrow mono">404</p>
    <h1>Page not found</h1>
    <p className="caption">Check the address, open the chapter list, or search for a lesson by title.</p>
    <p className="about-links"><Link href="/">Return to the field manual</Link> <a href={site.issues}>Report a broken link</a></p>
  </section>
}
