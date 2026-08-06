import { createClient } from 'next-sanity'
import { isSanityConfigured, sanityApiVersion, sanityDataset, sanityProjectId } from '../env'

export const sanityClient = createClient({
  projectId: sanityProjectId || 'llezhqs1',
  dataset: sanityDataset || 'production',
  apiVersion: sanityApiVersion,
  useCdn: true,
  stega: { enabled: false, studioUrl: '/studio' },
})

export { isSanityConfigured }
