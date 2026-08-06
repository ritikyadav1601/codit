import { defineCliConfig } from 'sanity/cli'
import { sanityDataset, sanityProjectId } from './sanity/env'

export default defineCliConfig({
  api: {
    projectId: sanityProjectId,
    dataset: sanityDataset,
  },
    deployment: {
    appId: 'rk7wa4s9zffbb302g5919uo9',
  },
})
