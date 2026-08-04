import {
  BarChart3,
  Atom,
  Bot,
  Braces,
  Blocks,
  CloudUpload,
  Code2,
  Component,
  Database,
  FileCode2,
  FileSearch,
  Frame,
  GitBranch,
  KeyRound,
  Layers,
  Layout,
  LineChart,
  MousePointer2,
  Navigation,
  Network,
  Palette,
  PenTool,
  Plug,
  Radio,
  Search,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Table2,
  type LucideIcon,
} from 'lucide-react'

export const COURSE_ENQUIRY_EVENT = 'codit:course-enquiry'
export const OPEN_ENQUIRY_EVENT = 'codit:open-enquiry'

export type CourseModule = {
  title: string
  description: string
}

export type CourseProject = {
  title: string
  description: string
  technologies: string[]
}

export type Course = {
  id: string
  slug: string
  title: string
  shortDescription: string
  overview: string
  technologies: string[]
  heroTechnologies: Array<{ name: string; icon: LucideIcon; brand?: string }>
  modules: CourseModule[]
  projects: CourseProject[]
  outcomes: string[]
  icon: LucideIcon
  metaTitle: string
  metaDescription: string
  image: string
  imageAlt: string
  floatingIcons?: string[]
}

type CourseSource = Omit<Course, 'modules' | 'projects' | 'imageAlt'> & {
  modules: string[]
  projects: string[]
  imageAlt?: string
}

const courseSources: CourseSource[] = [
  {
    id: 'course-frontend-development',
    image: '/images/frontend.png',
    slug: 'frontend-development',
    title: 'Frontend Development',
    shortDescription:
      'Learn to build fast, responsive and accessible websites with modern frontend tools.',
    overview:
      'Build a practical frontend foundation with semantic HTML, modern CSS, JavaScript, React and Next.js. You will learn how professional interfaces are structured, styled, connected to APIs and prepared for deployment.',
    technologies: [
      'JavaScript',
      'Bootstrap',
      'HTML',
      'CSS3',
      'Angular.js',
      'Vue.js',
      'React.js',
      'Materialize',
      'Tailwind CSS',
      'Material UI',
      'TypeScript',
    ],
    heroTechnologies: [
      { name: 'HTML', icon: FileCode2, brand: 'html5' },
      { name: 'CSS', icon: Palette, brand: 'css' },
      { name: 'JavaScript', icon: Code2, brand: 'javascript' },
      { name: 'TypeScript', icon: Braces, brand: 'typescript' },
      { name: 'React.js', icon: Atom, brand: 'react' },
      { name: 'Next.js', icon: Component, brand: 'nextjs' },
      { name: 'Tailwind CSS', icon: Sparkles, brand: 'tailwindcss' },
      { name: 'Git', icon: GitBranch, brand: 'git' },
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
    metaTitle: 'Frontend Development Course | codit',
    metaDescription:
      'Learn Frontend Development with HTML, CSS, JavaScript, React, Next.js and real-world projects at codit.',
  },
  {
    id: 'course-backend-development',
    image: '/images/backend.png',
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
    heroTechnologies: [
      { name: 'Node.js', icon: Server, brand: 'nodejs' },
      { name: 'Express.js', icon: Network, brand: 'express' },
      { name: 'MongoDB', icon: Database, brand: 'mongodb' },
      { name: 'MySQL', icon: Table2, brand: 'mysql' },
      { name: 'REST APIs', icon: Plug },
      { name: 'Socket.IO', icon: Radio, brand: 'socketio' },
      { name: 'Postman', icon: Send, brand: 'postman' },
      { name: 'JWT Authentication', icon: KeyRound },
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
    metaTitle: 'Backend Development Course | codit',
    metaDescription:
      'Learn Backend Development with Node.js, Express.js, MongoDB, MySQL, authentication and API projects at codit.',
  },
  {
    id: 'course-full-stack-development',
    image: '/images/fullstack.png',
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
    heroTechnologies: [
      { name: 'HTML', icon: FileCode2, brand: 'html5' },
      { name: 'CSS', icon: Palette, brand: 'css' },
      { name: 'JavaScript', icon: Code2, brand: 'javascript' },
      { name: 'React.js', icon: Atom, brand: 'react' },
      { name: 'Next.js', icon: Component, brand: 'nextjs' },
      { name: 'Node.js', icon: Server, brand: 'nodejs' },
      { name: 'Express.js', icon: Network, brand: 'express' },
      { name: 'MongoDB', icon: Database, brand: 'mongodb' },
      { name: 'Git', icon: GitBranch, brand: 'git' },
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
    metaTitle: 'Full Stack Development Course | codit',
    metaDescription:
      'Learn Full Stack Development with React, Next.js, Node.js, Express, MongoDB and real-world projects at codit.',
  },
  {
    id: 'course-app-development',
    image: '/images/app-devlopment.png',
    slug: 'app-development',
    title: 'App Development',
    shortDescription:
      'Create mobile apps with React Native and Flutter, and learn how real app workflows connect to APIs.',
    overview:
      'Learn the practical foundations of mobile app development with React Native and Flutter. You will build screens, navigation flows, API-connected features and understand how app projects are prepared for release.',
    technologies: [
      'React Native',
      'Flutter',
      'Dart',
      'JavaScript',
      'TypeScript',
      'API integration',
      'Navigation',
      'Authentication',
      'App deployment basics',
    ],
    heroTechnologies: [
      { name: 'React Native', icon: Atom, brand: 'react' },
      { name: 'Flutter', icon: Layers, brand: 'flutter' },
      { name: 'JavaScript', icon: Code2, brand: 'javascript' },
      { name: 'TypeScript', icon: Braces, brand: 'typescript' },
      { name: 'API integration', icon: Plug },
      { name: 'Navigation', icon: Navigation },
      { name: 'Authentication', icon: ShieldCheck },
      { name: 'App deployment basics', icon: CloudUpload },
    ],
    modules: [
      'React Native and Flutter app structure and core components',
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
    metaTitle: 'App Development Course | codit',
    metaDescription:
      'Learn App Development with React Native, Flutter, JavaScript, TypeScript, APIs and mobile app projects at codit.',
  },
  {
    id: 'course-ui-ux-design',
    image: '/images/ui-ux.png',
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDescription:
      'Design usable digital products with research, wireframes, prototypes and design systems.',
    overview:
      'Learn how to design digital products with user-centered thinking. This course covers research, user flows, wireframes, visual interfaces, prototypes and clean design handoff practices.',
    technologies: [
      'Figma',
      'Adobe XD',
      'Canva',
      'Adobe Illustrator',
      'Wireframing',
      'Prototyping',
      'User research',
      'Design systems',
      'Responsive design',
      'Usability testing',
    ],
    heroTechnologies: [
      { name: 'Figma', icon: Frame, brand: 'figma' },
      { name: 'Adobe XD', icon: MousePointer2, brand: 'adobe-xd' },
      { name: 'Canva', icon: Palette, brand: 'canva' },
      { name: 'Adobe Illustrator', icon: PenTool, brand: 'adobe-illustrator' },
      { name: 'Wireframing', icon: Layout },
      { name: 'Prototyping', icon: Component },
      { name: 'Design systems', icon: Blocks },
      { name: 'Usability testing', icon: Search },
    ],
    modules: [
      'UX fundamentals, user research and problem framing',
      'User flows, information architecture and wireframes',
      'Visual design, spacing, typography and color systems',
      'Interactive prototypes and usability review',
      'Design systems and developer handoff using Figma and Adobe XD',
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
    metaTitle: 'UI/UX Design Course | codit',
    metaDescription:
      'Learn UI/UX Design with Figma, Adobe XD, Canva, Adobe Illustrator, wireframes, prototypes and practical portfolio projects at codit.',
  },
  {
    id: 'course-seo-and-growth',
    image: '/images/digital-marketing.png',
    slug: 'seo-and-growth',
    title: 'Digital Marketing',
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
    heroTechnologies: [
      { name: 'On-page SEO', icon: FileSearch },
      { name: 'Off-page SEO', icon: Network },
      { name: 'Technical SEO', icon: Code2 },
      { name: 'Keyword research', icon: Search },
      { name: 'Google Search Console', icon: LineChart, brand: 'google-search-console' },
      { name: 'Google Analytics', icon: BarChart3, brand: 'google-analytics' },
      { name: 'Content strategy', icon: FileCode2 },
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
    metaTitle: 'Digital Marketing Course | codit',
    metaDescription:
      'Learn Digital Marketing with keyword research, technical SEO, analytics, content strategy and practical projects at codit.',
  },
  {
    id: 'course-data-science-and-ai',
    image: '/images/data-science-and-ai.png',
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
    heroTechnologies: [
      { name: 'Python', icon: Code2, brand: 'python' },
      { name: 'NumPy', icon: Braces, brand: 'numpy' },
      { name: 'Pandas', icon: Table2, brand: 'pandas' },
      { name: 'Matplotlib', icon: LineChart, brand: 'matplotlib' },
      { name: 'SQL', icon: Database },
      { name: 'Data analysis', icon: BarChart3 },
      { name: 'ML fundamentals', icon: Network },
      { name: 'AI tools', icon: Bot },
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
    metaTitle: 'Data Science and AI Course | codit',
    metaDescription:
      'Learn Data Science and AI with Python, Pandas, SQL, visualization, machine learning basics and real projects at codit.',
  },
]

export const courseCatalog: Course[] = courseSources.map((course) => ({
  ...course,
  imageAlt: course.imageAlt ?? `${course.title} course illustration`,
  modules: course.modules.map((title) => ({
    title,
    description: 'Focused learning with practical application.',
  })),
  projects: course.projects.map((title, index) => ({
    title,
    description: 'Apply the course concepts in a focused, practical build.',
    technologies: course.technologies.slice(index, index + 3),
  })),
}))

export function getCourseBySlug(slug: string) {
  return courseCatalog.find((course) => course.slug === slug)
}

export const courseNames = courseCatalog.map((course) => course.title)

export const courseSelectOptions = courseCatalog.map(({ slug, title }) => ({
  slug,
  title,
}))
