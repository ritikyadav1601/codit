import { NextResponse } from 'next/server'
import { isAdmin } from '@/lib/admin-auth'
import { adminSanity, isAdminConfigured } from '@/lib/admin-sanity'

const allowed = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  if (!isAdminConfigured()) return NextResponse.json({ error: 'The Sanity write token is not configured.' }, { status: 503 })
  const file = (await request.formData()).get('image')
  if (!(file instanceof File) || !allowed.has(file.type) || file.size > 5 * 1024 * 1024) return NextResponse.json({ error: 'Choose a JPG, PNG, WebP or AVIF image smaller than 5 MB.' }, { status: 400 })
  const asset = await adminSanity.assets.upload('image', Buffer.from(await file.arrayBuffer()), { filename: file.name, contentType: file.type })
  return NextResponse.json({ imageRef: asset._id, image: asset.url })
}
