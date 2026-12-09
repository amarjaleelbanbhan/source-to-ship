import Glossary from '@/course/glossary.mdx'
export const metadata = { title: 'Technical terms' }
export default function TermsPage() {
  return <article className="prose glossary"><h1>Technical terms</h1><Glossary /></article>
}
