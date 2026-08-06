import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'

import { getAllBlogPosts, getBlogPost } from '@/lib/blog-data'
import { Container } from '@/components/ui/container'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getAllBlogPosts()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getBlogPost((await params).slug)
  if (!post) return {}
  return { title: post.title, description: post.excerpt, alternates: { canonical: `/blog/${post.slug}` } }
}

export default async function BlogDetailPage({ params }: Props) {
  const post = await getBlogPost((await params).slug)
  if (!post) notFound()
  const paragraphs = post.content?.split(/\n\s*\n/).filter(Boolean) || []
  return <main className="relative overflow-hidden bg-white py-14 text-[#0b0f05] sm:py-20 lg:py-24">
    <div className="pointer-events-none absolute -right-40 top-0 size-96 rounded-full bg-brand/10 blur-[110px]" />
    <Container className="relative max-w-[836px]">
      <article>
        <header>
          <h1 className="font-heading text-[clamp(2.25rem,5vw,3rem)] font-extrabold leading-[1.35] text-[#0b1120]">{post.title}</h1>
          <p className="mt-5 text-lg leading-7 text-black/70">{post.excerpt}</p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-[#585858]"><span>By {post.author}</span><time dateTime={post.publishedAt}>{new Intl.DateTimeFormat('en-IN', { dateStyle: 'long' }).format(new Date(post.publishedAt))}</time></div>
          <div className="relative mt-7 aspect-[788/381] overflow-hidden rounded-[12px]"><Image src={post.image} alt={post.imageAlt} fill priority className="object-cover" sizes="(max-width: 836px) calc(100vw - 48px), 788px" /></div>
        </header>
        <div className="mt-12 space-y-6 text-base leading-8 text-black/75 [&_h2]:pt-5 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:pt-3 [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-semibold [&_ul]:list-disc [&_ul]:pl-6">
          {post.body?.length ? <PortableText value={post.body as never} /> : paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
      </article>
    </Container>
  </main>
}
