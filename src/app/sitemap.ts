import type { MetadataRoute } from 'next'
import { lessonUrl, readCatalog } from '@/course/catalog'
import { site } from '@/course/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const urls = ['/', '/about/', '/terms/', ...readCatalog().flatMap(chapter => [
    `/chapters/${chapter.slug}/`,
    ...chapter.lessons.map(lesson => lessonUrl(chapter.slug, lesson.id)),
  ])]
  return urls.map(path => ({ url: new URL(path, site.url).href }))
}
