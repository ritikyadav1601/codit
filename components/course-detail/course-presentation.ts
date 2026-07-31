import type { Course } from '@/lib/course-data'

export type TechnologyGroup = {
  name: 'Core' | 'Frameworks' | 'Styling' | 'Tools' | 'Deployment'
  technologies: string[]
}

const technologyMatchers: Array<{
  name: TechnologyGroup['name']
  terms: string[]
}> = [
  {
    name: 'Deployment',
    terms: ['deployment', 'release'],
  },
  {
    name: 'Styling',
    terms: [
      'css',
      'bootstrap',
      'tailwind',
      'responsive design',
      'wireframing',
      'prototyping',
      'design systems',
    ],
  },
  {
    name: 'Frameworks',
    terms: [
      'react',
      'next',
      'express',
      'node',
      'numpy',
      'pandas',
      'matplotlib',
      'socket',
    ],
  },
  {
    name: 'Tools',
    terms: [
      'git',
      'postman',
      'figma',
      'adobe xd',
      'canva',
      'illustrator',
      'search console',
      'analytics',
      'ai tools',
    ],
  },
]

export function groupTechnologies(technologies: string[]) {
  const groups = new Map<TechnologyGroup['name'], string[]>([
    ['Core', []],
    ['Frameworks', []],
    ['Styling', []],
    ['Tools', []],
    ['Deployment', []],
  ])

  for (const technology of technologies) {
    const normalized = technology.toLowerCase()
    const match = technologyMatchers.find(({ terms }) =>
      terms.some((term) => normalized.includes(term)),
    )

    groups.get(match?.name ?? 'Core')?.push(technology)
  }

  return Array.from(groups, ([name, groupedTechnologies]) => ({
    name,
    technologies: groupedTechnologies,
  })).filter((group) => group.technologies.length > 0) as TechnologyGroup[]
}

export function getModuleTopics(module: string) {
  const topics = module
    .split(/,|\band\b/i)
    .map((topic) => topic.trim())
    .filter(Boolean)

  return topics.length > 1 ? topics : [module]
}

export function getProjectTechnologies(course: Course, projectIndex: number) {
  const count = Math.min(3, course.technologies.length)

  return Array.from({ length: count }, (_, offset) =>
    course.technologies[(projectIndex + offset) % course.technologies.length],
  )
}
