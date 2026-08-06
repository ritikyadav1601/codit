import { defineConfig } from 'sanity'
import { schemaTypes } from './sanity/schemaTypes'
import { sanityDataset, sanityProjectId } from './sanity/env'

export default defineConfig({
  name: 'codit',
  title: 'Codit CMS',
  projectId: sanityProjectId,
  dataset: sanityDataset,
  schema: { types: schemaTypes },
})
