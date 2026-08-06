import { NextResponse } from 'next/server'
import { randomUUID } from 'node:crypto'
import { isAdmin } from '@/lib/admin-auth'
import { adminSanity, isAdminConfigured } from '@/lib/admin-sanity'
import { sanityClient } from '@/sanity/lib/client'

const queries = {
  blogPost: `*[_type == "blogPost"] | order(publishedAt desc){_id,_type,title,"slug":slug.current,excerpt,"image":mainImage.asset->url,"imageRef":mainImage.asset._ref,"imageAlt":mainImage.alt,author,publishedAt,"content":pt::text(body),seoTitle,seoDescription}`,
  course: `*[_type == "course"] | order(order asc,title asc){_id,_type,title,"slug":slug.current,order,shortDescription,overview,"image":image.asset->url,"imageRef":image.asset._ref,"imageAlt":image.alt,technologies,modules,projects,outcomes,metaTitle,metaDescription}`,
  testimonial: `*[_type == "testimonial"] | order(order asc,name asc){_id,_type,name,role,quote,"image":avatar.asset->url,"imageRef":avatar.asset._ref,"imageAlt":avatar.alt,order,featured}`,
} as const
type ContentType = keyof typeof queries

function isType(value: string | null): value is ContentType { return Boolean(value && value in queries) }
function blocks(content = '') { return content.split(/\n\s*\n/).filter(Boolean).map((text, index) => ({ _type: 'block', _key: `p-${index}-${randomUUID().slice(0, 6)}`, style: 'normal', markDefs: [], children: [{ _type: 'span', _key: randomUUID().slice(0, 8), text, marks: [] }] })) }
function image(ref?: string, alt?: string) { return ref ? { _type: 'image', asset: { _type: 'reference', _ref: ref }, alt: alt || '' } : undefined }
function text(value: unknown) { return typeof value === 'string' ? value : '' }

function toDocument(type: ContentType, value: Record<string, unknown>) {
  const _id = String(value._id || `${type}-${randomUUID()}`).replace(/^drafts\./, '')
  if (type === 'blogPost') return { _id, _type: type, title: value.title, slug: { _type: 'slug', current: value.slug }, excerpt: value.excerpt, mainImage: image(text(value.imageRef), text(value.imageAlt)), author: value.author, publishedAt: new Date(text(value.publishedAt)).toISOString(), body: blocks(text(value.content)), seoTitle: value.seoTitle, seoDescription: value.seoDescription }
  if (type === 'course') {
    const modules = Array.isArray(value.modules) ? value.modules as Array<Record<string, unknown>> : []
    const projects = Array.isArray(value.projects) ? value.projects as Array<Record<string, unknown>> : []
    return { _id, _type: type, title: value.title, slug: { _type: 'slug', current: value.slug }, order: Number(value.order || 0), shortDescription: value.shortDescription, overview: value.overview, image: image(String(value.imageRef || ''), String(value.imageAlt || '')), technologies: value.technologies || [], modules: modules.map((item) => ({ ...item, _type: 'courseModule', _key: item._key || randomUUID() })), projects: projects.map((item) => ({ ...item, _type: 'courseProject', _key: item._key || randomUUID() })), outcomes: value.outcomes || [], metaTitle: value.metaTitle, metaDescription: value.metaDescription }
  }
  return { _id, _type: type, name: value.name, role: value.role, quote: value.quote, avatar: image(text(value.imageRef), text(value.imageAlt)), order: Number(value.order || 0), featured: value.featured !== false }
}

export async function GET(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const type = new URL(request.url).searchParams.get('type')
  if (!isType(type)) return NextResponse.json({ error: 'Invalid content type.' }, { status: 400 })
  try {
    const readClient = isAdminConfigured()
      ? adminSanity
      : sanityClient.withConfig({ useCdn: false })
    return NextResponse.json(await readClient.fetch(queries[type], {}, { cache: 'no-store' }))
  } catch (error) {
    console.error('Admin content fetch failed:', error)
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Could not load Sanity content.' }, { status: 502 })
  }
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  if (!isAdminConfigured()) return NextResponse.json({ error: 'Admin environment variables are incomplete.' }, { status: 503 })
  const { type, document } = await request.json()
  if (!isType(type)) return NextResponse.json({ error: 'Invalid content type.' }, { status: 400 })
  try { return NextResponse.json(await adminSanity.createOrReplace(toDocument(type, document) as never)) }
  catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : 'Could not save content.' }, { status: 502 }) }
}

export async function DELETE(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  if (!isAdminConfigured()) return NextResponse.json({ error: 'The Sanity write token is not configured.' }, { status: 503 })
  const id = new URL(request.url).searchParams.get('id')
  if (!id || !/^[a-zA-Z0-9_.-]+$/.test(id)) return NextResponse.json({ error: 'Invalid document.' }, { status: 400 })
  await adminSanity.delete(id)
  return NextResponse.json({ deleted: true })
}
