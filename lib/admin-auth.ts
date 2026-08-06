import 'server-only'

import { createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

export const adminCookie = 'codit_admin_session'

function sign(value: string) {
  const secret = process.env.ADMIN_SESSION_SECRET
  if (!secret) return ''
  return createHmac('sha256', secret).update(value).digest('hex')
}

export function createSession() {
  const expires = String(Date.now() + 8 * 60 * 60 * 1000)
  return `${expires}.${sign(expires)}`
}

export async function isAdmin() {
  const value = (await cookies()).get(adminCookie)?.value
  const [expires, signature] = value?.split('.') || []
  if (!expires || !signature || Number(expires) < Date.now()) return false
  const expected = sign(expires)
  return Boolean(expected) && signature.length === expected.length && timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
}

export function validCredentials(username: string, password: string) {
  return Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD) && username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD
}
