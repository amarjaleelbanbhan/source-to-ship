'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLayoutEffect, useRef, useState } from 'react'
import { useProgress, clearProgress } from '@/course/progress-store'
import { complete } from '@/course/progress'
import { useInteractive } from './use-interactive'
import { BrandMark } from './brand'

export interface NavigationChapter {
  id: string
  title: string
  url: string
  lessons: { id: string; title: string; url: string; searchText: string }[]
}

export function Navigation({ chapters }: { chapters: NavigationChapter[] }) {
  const { progress, problem } = useProgress()
  const pathname = usePathname()
  const search = useRef<HTMLDialogElement>(null)
  const reset = useRef<HTMLDialogElement>(null)
  const mobile = useRef<HTMLDetailsElement>(null)
  const searchInput = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const interactive = useInteractive()
  const entries = chapters.flatMap(chapter => [
    { id: chapter.id, title: chapter.title, url: chapter.url, searchText: '' },
    ...chapter.lessons,
  ])
  const term = query.trim().toLowerCase()
  const results = entries.filter(entry =>
    (entry.id + ' ' + entry.title + ' ' + entry.searchText).toLowerCase().includes(term))
  const current = entries.find(entry => entry.id.includes('.') && entry.url.replace(/\/$/, '') === pathname.replace(/\/$/, ''))
  const resume = entries.find(entry => entry.id === progress.resume) ?? current

  function showSearch() {
    if (!search.current?.open && !reset.current?.open) search.current?.showModal()
    if (search.current?.open) searchInput.current?.focus()
  }
  useLayoutEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && !event.repeat) {
        event.preventDefault()
        showSearch()
      }
    }
    document.addEventListener('keydown', shortcut)
    return () => document.removeEventListener('keydown', shortcut)
  }, [])
  const list = () => <ul className="chapter-list">
    {chapters.map(chapter => <li key={chapter.id}>
      <Link href={chapter.url} prefetch={false} aria-current={pathname === chapter.url ? 'page' : undefined}
        onClick={() => { if (mobile.current) mobile.current.open = false }}
        className={pathname.startsWith(chapter.url) ? 'selected' : undefined}>
        <span className="mono">{chapter.id}</span><span>{chapter.title}</span>
        <span className="mono tally">{chapter.lessons.filter(lesson => complete(lesson.id, progress)).length}/{chapter.lessons.length}</span>
      </Link>
    </li>)}
  </ul>
  return <>
    <header className="masthead">
      <Link href="/" className="brand-nav"><BrandMark size={24} /> <span>Source to Ship</span></Link>
      <button className="button" onClick={showSearch} disabled={!interactive}>Search <kbd>Ctrl / ⌘ K</kbd></button>
    </header>
    <aside className="chapter-sidebar">
      <nav aria-label="Chapters" className="chapter-desktop">{list()}</nav>
      <details className="chapter-mobile" ref={mobile}><summary>Chapters</summary><nav aria-label="Chapters">{list()}</nav></details>
      <div className="progress-tools">
        <Link href="/terms/" aria-current={pathname.replace(/\/$/, '') === '/terms' ? 'page' : undefined}>Technical terms</Link>
        <Link href="/about/" aria-current={pathname.replace(/\/$/, '') === '/about' ? 'page' : undefined}>About</Link>
        {resume && <Link href={resume.url}>Resume {resume.id}</Link>}
        <button className="text-button" onClick={() => reset.current?.showModal()} disabled={!interactive}>Clear saved progress</button>
        {problem && <p role="status">{problem === 'unreadable'
          ? 'This browser’s saved progress cannot be read. The original data is preserved. To start fresh, select Clear saved progress.'
          : 'Progress can’t be saved in this browser.'}</p>}
      </div>
    </aside>
    <dialog ref={search} aria-labelledby="search-title" onClose={() => setQuery('')}>
      <div className="dialog-header"><h2 id="search-title">Search the field manual</h2>
        <button className="button" onClick={() => search.current?.close()}>Close</button></div>
      <label htmlFor="course-search">Chapter, lesson or technical term</label>
      <input id="course-search" type="search" ref={searchInput} value={query} onChange={event => setQuery(event.target.value)} />
      <p role="status">{results.length === 0 ? 'No matching chapters or lessons.'
        : results.length + (results.length === 1 ? ' result' : ' results')}</p>
      {results.length > 0 && <ul className="search-results">{results.map(result =>
        <li key={result.id}><Link href={result.url} onClick={() => search.current?.close()}>
          <span className="mono">{result.id}</span> {result.title}
        </Link></li>)}</ul>}
    </dialog>
    <dialog ref={reset} aria-labelledby="clear-title">
      <h2 id="clear-title">Clear saved progress?</h2>
      <p>This removes your learning evidence and resume location from this browser.</p>
      <div className="controls">
        <button className="button" onClick={() => reset.current?.close()}>Cancel</button>
        <button className="button primary" onClick={() => { clearProgress(); reset.current?.close() }}>Clear progress</button>
      </div>
    </dialog>
  </>
}
