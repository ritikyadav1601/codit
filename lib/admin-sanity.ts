import 'server-only'

import { createClient } from 'next-sanity'
import { sanityApiVersion, sanityDataset, sanityProjectId } from '@/sanity/env'

export const adminSanity = createClient({
  projectId: sanityProjectId,
  dataset: sanityDataset,
  apiVersion: sanityApiVersion,
  useCdn: false,
  token: process.env.SANITY_API_WRITE_TOKEN,
})

export function isAdminConfigured() {
  return Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD && process.env.ADMIN_SESSION_SECRET && process.env.SANITY_API_WRITE_TOKEN)
}

export function isAdminLoginConfigured() {
  return Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD && process.env.ADMIN_SESSION_SECRET)
}
