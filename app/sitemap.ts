import type { MetadataRoute } from 'next'
import { courseCatalog } from '@/lib/course-data'
import { siteConfig } from '@/lib/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [
    { url: siteConfig.url, changeFrequency: 'weekly', priority: 1 },
    { url: `${siteConfig.url}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteConfig.url}/blog`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${siteConfig.url}/courses`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteConfig.url}/contact`, changeFrequency: 'monthly', priority: 0.6 },
  ]

  return [
    ...routes,
    ...courseCatalog.map((course) => ({
      url: `${siteConfig.url}/courses/${course.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
