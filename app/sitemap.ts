import type { MetadataRoute } from 'next'
import { getCourses } from '@/lib/sanity-content'
import { siteConfig } from '@/lib/site-config'
import { getAllBlogPosts } from '@/lib/blog-data'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogPosts = await getAllBlogPosts()
  const courses = await getCourses()
  const routes: MetadataRoute.Sitemap = [
    { url: siteConfig.url, changeFrequency: 'weekly', priority: 1 },
    { url: `${siteConfig.url}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteConfig.url}/blog`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${siteConfig.url}/courses`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteConfig.url}/contact`, changeFrequency: 'monthly', priority: 0.6 },
  ]

  return [
    ...routes,
    ...courses.map((course) => ({
      url: `${siteConfig.url}/courses/${course.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...blogPosts.map((post) => ({
      url: `${siteConfig.url}/blog/${post.slug}`,
      lastModified: post.publishedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
