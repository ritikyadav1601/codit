import {
  BarChart3,
  Blocks,
  Database,
  Layout,
  Search,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

export const COURSE_ENQUIRY_EVENT = 'codit:course-enquiry'

export type Course = {
  icon: LucideIcon
  slug: string
  title: string
  description: string
  duration: string
  difficulty: 'Beginner' | 'Intermediate'
  previewTechnologies: string[]
  technologies: string[]
  topics: string[]
  outcomes: string[]
  keySkills: string[]
}

export const technologies = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Next.js',
  'Node.js',
  'MongoDB',
  'Python',
  'Figma',
  'AI Tools',
]

export const courseCatalog: Course[] = [
  {
    icon: Layout,
    slug: 'frontend-development',
    title: 'Frontend Development',
    description:
      'Learn to build fast, responsive and accessible websites with modern frontend tools.',
    duration: '6 Months',
    difficulty: 'Beginner',
    previewTechnologies: ['HTML', 'JavaScript', 'React.js', 'Next.js'],
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'Bootstrap',
      'Tailwind CSS',
      'React.js',
      'Next.js',
      'TypeScript',
      'Git',
      'GitHub',
    ],
    topics: [
      'Semantic HTML and CSS layouts',
      'Modern JavaScript fundamentals',
      'React and Next.js components',
      'Responsive UI development',
    ],
    outcomes: [
      'Build responsive frontend projects',
      'Work with APIs and reusable components',
      'Deploy portfolio-ready websites',
    ],
    keySkills: [
      'Responsive layouts',
      'Component-based UI',
      'API integration',
      'Frontend performance',
      'Deployment workflow',
    ],
  },
  {
    icon: Database,
    slug: 'backend-development',
    title: 'Backend Development',
    description:
      'Master server-side development, databases, authentication and production-ready APIs.',
    duration: '6 Months',
    difficulty: 'Intermediate',
    previewTechnologies: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    technologies: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'MySQL',
      'REST APIs',
      'JWT Authentication',
      'Socket.IO',
      'Postman',
      'Deployment basics',
    ],
    topics: [
      'Node.js and Express servers',
      'Database design with MongoDB and MySQL',
      'REST API development',
      'Authentication and API testing',
    ],
    outcomes: [
      'Build secure backend APIs',
      'Connect applications to databases',
      'Prepare backend projects for deployment',
    ],
    keySkills: [
      'Server architecture',
      'Database design',
      'Authentication',
      'Real-time apps',
      'API testing',
    ],
  },
  {
    icon: Blocks,
    slug: 'full-stack-development',
    title: 'Full Stack Development',
    description:
      'Build complete web applications from interface to database with hands-on projects.',
    duration: '9 Months',
    difficulty: 'Intermediate',
    previewTechnologies: ['React.js', 'Next.js', 'Node.js', 'MongoDB'],
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'React.js',
      'Next.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'MySQL',
      'Git',
      'GitHub',
      'Deployment',
    ],
    topics: [
      'Frontend and backend fundamentals',
      'Full stack application architecture',
      'Database-backed features',
      'Deployment workflows',
    ],
    outcomes: [
      'Build complete web applications',
      'Connect UI, APIs and databases',
      'Create full stack portfolio projects',
    ],
    keySkills: [
      'End-to-end apps',
      'Frontend and backend integration',
      'Database workflows',
      'Auth systems',
      'Portfolio projects',
    ],
  },
  {
    icon: Smartphone,
    slug: 'app-development',
    title: 'App Development',
    description:
      'Create mobile apps with React Native and learn how real app workflows connect to APIs.',
    duration: '6 Months',
    difficulty: 'Intermediate',
    previewTechnologies: ['React Native', 'JavaScript', 'TypeScript', 'APIs'],
    technologies: [
      'React Native',
      'JavaScript',
      'TypeScript',
      'API integration',
      'Navigation',
      'Authentication',
      'App deployment basics',
    ],
    topics: [
      'React Native app structure',
      'Mobile navigation',
      'API integration',
      'Authentication flows',
    ],
    outcomes: [
      'Build mobile app interfaces',
      'Connect apps to APIs',
      'Understand app release basics',
    ],
    keySkills: [
      'Mobile UI',
      'Screen routing',
      'API-driven apps',
      'Login flows',
      'Publishing basics',
    ],
  },
  {
    icon: Sparkles,
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    description:
      'Design usable digital products with research, wireframes, prototypes and design systems.',
    duration: '4 Months',
    difficulty: 'Beginner',
    previewTechnologies: ['Figma', 'Wireframes', 'Prototypes', 'Design Systems'],
    technologies: [
      'Figma',
      'Wireframing',
      'Prototyping',
      'User research',
      'Design systems',
      'Responsive design',
      'Usability testing',
    ],
    topics: [
      'User research and flows',
      'Wireframing and prototyping',
      'Design systems',
      'Responsive product design',
    ],
    outcomes: [
      'Design usable digital interfaces',
      'Create Figma prototypes',
      'Prepare clean developer handoffs',
    ],
    keySkills: [
      'User flows',
      'Interface design',
      'Design handoff',
      'Responsive systems',
      'Usability reviews',
    ],
  },
  {
    icon: Search,
    slug: 'seo-and-growth',
    title: 'SEO and Growth',
    description:
      'Learn practical SEO and analytics skills to improve visibility, content and conversions.',
    duration: '4 Months',
    difficulty: 'Beginner',
    previewTechnologies: ['SEO Audits', 'Keywords', 'Analytics', 'Content'],
    technologies: [
      'On-page SEO',
      'Off-page SEO',
      'Technical SEO',
      'Keyword research',
      'Google Search Console',
      'Google Analytics',
      'Content strategy',
    ],
    topics: [
      'On-page and technical SEO',
      'Keyword research',
      'Analytics and reporting',
      'Content growth strategy',
    ],
    outcomes: [
      'Audit and optimize websites',
      'Plan SEO-focused content',
      'Track growth using analytics tools',
    ],
    keySkills: [
      'Site audits',
      'Keyword planning',
      'Content optimization',
      'Analytics reporting',
      'Growth campaigns',
    ],
  },
  {
    icon: BarChart3,
    slug: 'data-science-and-ai',
    title: 'Data Science and AI',
    description:
      'Build a strong foundation in Python, analytics, machine learning and applied AI tools.',
    duration: '6 Months',
    difficulty: 'Intermediate',
    previewTechnologies: ['Python', 'Pandas', 'SQL', 'AI Tools'],
    technologies: [
      'Python',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'SQL',
      'Data analysis',
      'ML fundamentals',
      'AI tools',
    ],
    topics: [
      'Python data workflows',
      'Data cleaning and visualization',
      'SQL analysis',
      'Machine learning fundamentals',
    ],
    outcomes: [
      'Analyze datasets with Python',
      'Create practical data visualizations',
      'Use AI tools in data workflows',
    ],
    keySkills: [
      'Data cleaning',
      'Visualization',
      'SQL analysis',
      'ML concepts',
      'AI-assisted workflows',
    ],
  },
]

export const courseNames = courseCatalog.map((course) => course.title)
