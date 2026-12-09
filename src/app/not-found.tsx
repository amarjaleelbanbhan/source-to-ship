import Link from 'next/link'
export default function NotFound() {
  return <section className="lesson-heading"><h1>Lesson or chapter not found</h1>
    <p>Open the chapter list or search for a lesson by title.</p><Link href="/">Return to the field manual</Link></section>
}
