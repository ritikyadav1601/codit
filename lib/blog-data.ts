import 'server-only'

import { promises as fs } from 'node:fs'
import path from 'node:path'
import { defineQuery } from 'next-sanity'
import { isSanityConfigured, sanityClient } from '@/sanity/lib/client'

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  image: string
  imageAlt: string
  author: string
  publishedAt: string
  body?: Array<Record<string, unknown>>
  content?: string
  metaTitle?: string
  metaDescription?: string
}

const postsQuery = defineQuery(`*[_type == "blogPost" && defined(slug.current)] | order(publishedAt desc) {
  "slug": slug.current, title, excerpt, "image": mainImage.asset->url, "imageAlt": mainImage.alt,
  author, publishedAt, body, "metaTitle": coalesce(seoTitle, title), "metaDescription": coalesce(seoDescription, excerpt)
}`)
const postQuery = defineQuery(`*[_type == "blogPost" && slug.current == $slug][0] {
  "slug": slug.current, title, excerpt, "image": mainImage.asset->url, "imageAlt": mainImage.alt,
  author, publishedAt, body, "metaTitle": coalesce(seoTitle, title), "metaDescription": coalesce(seoDescription, excerpt)
}`)

async function fallbackPosts() {
  const directory = path.join(process.cwd(), 'content', 'blog')
  try {
    const files = (await fs.readdir(directory)).filter((file) => file.endsWith('.json'))
    const posts = await Promise.all(files.map(async (file) => JSON.parse(await fs.readFile(path.join(directory, file), 'utf8')) as BlogPost & { published?: boolean }))
    return posts.filter((post) => post.published !== false).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  } catch { return [] }
}

export async function getAllBlogPosts() {
  if (isSanityConfigured) {
    try {
      const posts = await sanityClient.fetch<BlogPost[]>(postsQuery, {}, { next: { revalidate: 60 } })
      if (posts.length) return posts
    } catch (error) { console.error('Sanity blog query failed:', error) }
  }
  return fallbackPosts()
}

export async function getBlogPost(slug: string) {
  if (!/^[a-z0-9-]+$/.test(slug)) return undefined
  if (isSanityConfigured) {
    try {
      const post = await sanityClient.fetch<BlogPost | null>(postQuery, { slug }, { next: { revalidate: 60 } })
      if (post) return post
    } catch (error) { console.error('Sanity blog query failed:', error) }
  }
  return (await fallbackPosts()).find((post) => post.slug === slug)
}
