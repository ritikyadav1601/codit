import type { Metadata } from 'next'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { BlogCard } from '@/components/blog-card'
import { getAllBlogPosts } from '@/lib/blog-data'
import { InnerPageHero } from '@/components/inner-page-hero'

export const metadata: Metadata = { title: 'Blog', description: 'Read Codit articles about digital learning, online education and emerging technology.', alternates: { canonical: '/blog' } }

export default async function BlogPage() {
  const blogPosts = await getAllBlogPosts()
  return <main className="overflow-hidden bg-white text-navy">
    <InnerPageHero badge="Blog" title="Our Latest Blog" description="At Codit, we believe that great careers are built through practical learning, expert mentorship, and real-world experience." ctaLabel="Request a call" accentMode="blog" />
    <Section className="relative pb-28 pt-0 lg:pb-36">
      <Container>
        <h2 className="font-heading text-[clamp(2rem,4vw,3rem)] font-medium leading-normal">Recent Blog</h2>
        <div className="mt-10 grid min-w-0 grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{blogPosts.map((post, index) => <BlogCard key={post.slug} post={post} priority={index < 3} />)}</div></Container></Section>
  </main>
}
