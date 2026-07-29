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
  id: string
  slug: string
  title: string
  shortDescription: string
  overview: string
  technologies: string[]
  modules: string[]
  projects: string[]
  outcomes: string[]
  icon: LucideIcon
  metaTitle: string
  metaDescription: string
}

export const courseCatalog: Course[] = [
  {
    id: 'course-frontend-development',
    slug: 'frontend-development',
    title: 'Frontend Development',
    shortDescription:
      'Learn to build fast, responsive and accessible websites with modern frontend tools.',
    overview:
      'Build a practical frontend foundation with semantic HTML, modern CSS, JavaScript, React and Next.js. You will learn how professional interfaces are structured, styled, connected to APIs and prepared for deployment.',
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
    modules: [
      'Semantic HTML and accessible page structure',
      'CSS layouts, responsive design and UI polish',
      'Modern JavaScript fundamentals and DOM workflows',
      'React components, props, state and reusable patterns',
      'Next.js routing, rendering basics and deployment flow',
    ],
    projects: [
      'Responsive business landing page',
      'Interactive React dashboard interface',
      'API-connected portfolio or product website',
    ],
    outcomes: [
      'Build responsive frontend projects',
      'Work with APIs and reusable components',
      'Deploy portfolio-ready websites',
      'Improve frontend performance and accessibility',
    ],
    icon: Layout,
    metaTitle: 'Frontend Development Course | CodeIt',
    metaDescription:
      'Learn Frontend Development with HTML, CSS, JavaScript, React, Next.js and real-world projects at CodeIt.',
  },
  {
    id: 'course-backend-development',
    slug: 'backend-development',
    title: 'Backend Development',
    shortDescription:
      'Master server-side development, databases, authentication and production-ready APIs.',
    overview:
      'Learn how modern backend systems work from the ground up. This course covers Node.js servers, API design, databases, authentication and testing so you can build secure application backends.',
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
    modules: [
      'Node.js runtime and backend architecture',
      'Express routing, middleware and error handling',
      'MongoDB and MySQL database design',
      'REST API development and Postman testing',
      'Authentication, authorization and deployment basics',
    ],
    projects: [
      'Authentication-ready REST API',
      'Database-backed student or inventory system',
      'Real-time notification or chat API',
    ],
    outcomes: [
      'Build secure backend APIs',
      'Connect applications to databases',
      'Test and document server endpoints',
      'Prepare backend projects for deployment',
    ],
    icon: Database,
    metaTitle: 'Backend Development Course | CodeIt',
    metaDescription:
      'Learn Backend Development with Node.js, Express.js, MongoDB, MySQL, authentication and API projects at CodeIt.',
  },
  {
    id: 'course-full-stack-development',
    slug: 'full-stack-development',
    title: 'Full Stack Development',
    shortDescription:
      'Build complete web applications from interface to database with hands-on projects.',
    overview:
      'Become confident across the full web application flow. You will design frontend interfaces, build backend APIs, connect databases and understand how complete products move from idea to deployment.',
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
    modules: [
      'Frontend fundamentals and component-based UI',
      'React and Next.js application structure',
      'Node.js, Express and REST API development',
      'Database modeling with MongoDB and MySQL',
      'Authentication, integration and deployment workflows',
    ],
    projects: [
      'Full stack CRUD application',
      'Authenticated dashboard with database storage',
      'Portfolio-ready product or booking platform',
    ],
    outcomes: [
      'Build complete web applications',
      'Connect UI, APIs and databases',
      'Create full stack portfolio projects',
      'Understand production-ready app workflows',
    ],
    icon: Blocks,
    metaTitle: 'Full Stack Development Course | CodeIt',
    metaDescription:
      'Learn Full Stack Development with React, Next.js, Node.js, Express, MongoDB and real-world projects at CodeIt.',
  },
  {
    id: 'course-app-development',
    slug: 'app-development',
    title: 'App Development',
    shortDescription:
      'Create mobile apps with React Native and learn how real app workflows connect to APIs.',
    overview:
      'Learn the practical foundations of mobile app development with React Native. You will build screens, navigation flows, API-connected features and understand how app projects are prepared for release.',
    technologies: [
      'React Native',
      'JavaScript',
      'TypeScript',
      'API integration',
      'Navigation',
      'Authentication',
      'App deployment basics',
    ],
    modules: [
      'React Native app structure and core components',
      'Screen layouts, styling and responsive mobile UI',
      'Navigation patterns and multi-screen flows',
      'API integration and authentication flows',
      'App build, testing and release basics',
    ],
    projects: [
      'Multi-screen mobile app prototype',
      'API-connected task or service app',
      'Login-enabled mobile application flow',
    ],
    outcomes: [
      'Build mobile app interfaces',
      'Connect apps to APIs',
      'Create practical navigation and login flows',
      'Understand app release basics',
    ],
    icon: Smartphone,
    metaTitle: 'App Development Course | CodeIt',
    metaDescription:
      'Learn App Development with React Native, JavaScript, TypeScript, APIs and mobile app projects at CodeIt.',
  },
  {
    id: 'course-ui-ux-design',
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDescription:
      'Design usable digital products with research, wireframes, prototypes and design systems.',
    overview:
      'Learn how to design digital products with user-centered thinking. This course covers research, user flows, wireframes, visual interfaces, prototypes and clean design handoff practices.',
    technologies: [
      'Figma',
      'Wireframing',
      'Prototyping',
      'User research',
      'Design systems',
      'Responsive design',
      'Usability testing',
    ],
    modules: [
      'UX fundamentals, user research and problem framing',
      'User flows, information architecture and wireframes',
      'Visual design, spacing, typography and color systems',
      'Interactive prototypes and usability review',
      'Design systems and developer handoff in Figma',
    ],
    projects: [
      'Mobile app wireframe and clickable prototype',
      'Responsive website UI design',
      'Mini design system with component states',
    ],
    outcomes: [
      'Design usable digital interfaces',
      'Create Figma prototypes',
      'Prepare clean developer handoffs',
      'Review usability and improve user flows',
    ],
    icon: Sparkles,
    metaTitle: 'UI/UX Design Course | CodeIt',
    metaDescription:
      'Learn UI/UX Design with Figma, wireframes, prototypes, design systems and practical portfolio projects at CodeIt.',
  },
  {
    id: 'course-seo-and-growth',
    slug: 'seo-and-growth',
    title: 'SEO and Growth',
    shortDescription:
      'Learn practical SEO and analytics skills to improve visibility, content and conversions.',
    overview:
      'Understand how websites grow through search, content and measurement. This course teaches SEO audits, keyword research, technical SEO, analytics and growth-focused content planning.',
    technologies: [
      'On-page SEO',
      'Off-page SEO',
      'Technical SEO',
      'Keyword research',
      'Google Search Console',
      'Google Analytics',
      'Content strategy',
    ],
    modules: [
      'SEO fundamentals and search intent',
      'Keyword research and content planning',
      'On-page SEO and technical site audits',
      'Google Search Console and analytics reporting',
      'Growth experiments and conversion basics',
    ],
    projects: [
      'SEO audit for a live or sample website',
      'Keyword and content strategy plan',
      'Analytics report with growth recommendations',
    ],
    outcomes: [
      'Audit and optimize websites',
      'Plan SEO-focused content',
      'Track growth using analytics tools',
      'Improve visibility and conversion decisions',
    ],
    icon: Search,
    metaTitle: 'SEO and Growth Course | CodeIt',
    metaDescription:
      'Learn SEO and Growth with keyword research, technical SEO, analytics, content strategy and practical projects at CodeIt.',
  },
  {
    id: 'course-data-science-and-ai',
    slug: 'data-science-and-ai',
    title: 'Data Science and AI',
    shortDescription:
      'Build a strong foundation in Python, analytics, machine learning and applied AI tools.',
    overview:
      'Learn practical data workflows with Python, analysis libraries, visualization, SQL and machine learning fundamentals. You will also explore how AI tools support modern data work.',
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
    modules: [
      'Python fundamentals for data work',
      'Data cleaning and analysis with NumPy and Pandas',
      'Visualization with Matplotlib and reporting basics',
      'SQL for querying and analyzing structured data',
      'Machine learning fundamentals and AI-assisted workflows',
    ],
    projects: [
      'Exploratory data analysis notebook',
      'Data visualization report',
      'Machine learning mini-project with practical insights',
    ],
    outcomes: [
      'Analyze datasets with Python',
      'Create practical data visualizations',
      'Use SQL for data analysis',
      'Apply AI tools in data workflows',
    ],
    icon: BarChart3,
    metaTitle: 'Data Science and AI Course | CodeIt',
    metaDescription:
      'Learn Data Science and AI with Python, Pandas, SQL, visualization, machine learning basics and real projects at CodeIt.',
  },
]

export function getCourseBySlug(slug: string) {
  return courseCatalog.find((course) => course.slug === slug)
}

export const courseNames = courseCatalog.map((course) => course.title)

export const courseSelectOptions = courseCatalog.map(({ slug, title }) => ({
  slug,
  title,
}))
