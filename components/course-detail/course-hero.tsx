import type { Course } from '@/lib/course-data'
import { ArrowRight, BookOpenCheck, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { Container } from '@/components/ui/container'
import {
  siCss,
  siExpress,
  siFigma,
  siFlutter,
  siGit,
  siGoogleanalytics,
  siGooglesearchconsole,
  siHtml5,
  siJavascript,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siNumpy,
  siPandas,
  siPostman,
  siPython,
  siReact,
  siSocketdotio,
  siTailwindcss,
  siTypescript,
} from 'simple-icons'
import styles from './course-hero.module.css'

const brandIcons = {
  html5: siHtml5,
  css: siCss,
  javascript: siJavascript,
  typescript: siTypescript,
  react: siReact,
  nextjs: { ...siNextdotjs, hex: 'FFFFFF' },
  tailwindcss: siTailwindcss,
  git: siGit,
  nodejs: siNodedotjs,
  express: { ...siExpress, hex: 'FFFFFF' },
  mongodb: siMongodb,
  mysql: siMysql,
  postman: siPostman,
  socketio: { ...siSocketdotio, hex: 'FFFFFF' },
  flutter: siFlutter,
  figma: siFigma,
  'google-analytics': siGoogleanalytics,
  'google-search-console': siGooglesearchconsole,
  python: siPython,
  numpy: siNumpy,
  pandas: siPandas,
} as const

const localBrandIcons: Record<string, string> = {
  'adobe-xd': '/technology-icons/adobe-xd.svg',
  canva: '/technology-icons/canva.svg',
  'adobe-illustrator': '/technology-icons/adobe-illustrator.svg',
  matplotlib: '/technology-icons/matplotlib.svg',
}

type CourseHeroProps = {
  course: Course
}

export function CourseHero({ course }: CourseHeroProps) {
  const Icon = course.icon

  return (
    <section className="relative overflow-hidden bg-[#0B1120] px-4 pb-10 pt-8 text-white sm:px-6 sm:pb-12 sm:pt-10 lg:px-8">
      <div className="pointer-events-none absolute right-0 top-0 size-80 rounded-full bg-[#df7a0f]/6 blur-3xl" />
      <Container>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <li>
              <Link href="/#home" className="rounded-sm transition-colors hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]">
                Home
              </Link>
            </li>
            <li aria-hidden="true"><ChevronRight className="size-4" /></li>
            <li>
              <Link href="/courses" className="rounded-sm transition-colors hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]">
                Courses
              </Link>
            </li>
            <li aria-hidden="true"><ChevronRight className="size-4" /></li>
            <li aria-current="page" className="font-semibold text-slate-200">{course.title}</li>
          </ol>
        </nav>

        <div className="mt-7 grid gap-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:items-center lg:gap-10">
          <div className="min-w-0 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-[#df7a0f]/15 text-[#df7a0f] ring-1 ring-[#df7a0f]/25">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#df7a0f]">codit Course</p>
            </div>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-white text-balance sm:text-4xl lg:text-[2.75rem]">{course.title}</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">{course.shortDescription}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {course.technologies.slice(0, 5).map((technology) => (
                <span key={technology} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200">{technology}</span>
              ))}
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={`/contact?course=${course.slug}`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#df7a0f] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#c96b0b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]">
                Enquire Now <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="#curriculum" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-slate-200 transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]">
                <BookOpenCheck className="size-4 text-[#df7a0f]" aria-hidden="true" /> View Curriculum
              </Link>
            </div>
          </div>

          <aside className={`${styles.visualPanel} rounded-2xl border border-white/10 bg-[#111827]/90 shadow-2xl shadow-black/20`} aria-label={`${course.title} technology toolkit`}>
            <Image src={course.image} alt={`${course.title} course preview`} fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover opacity-20" />
            <div className={styles.grid} aria-hidden="true" />
            <div className={styles.glow} aria-hidden="true" />
            <p className={styles.eyebrow}>Course toolkit</p>
            <div className={styles.iconField}>
              {course.heroTechnologies.map(({ name, icon: TechnologyIcon, brand }, index) => {
                const brandIcon = brand ? brandIcons[brand as keyof typeof brandIcons] : undefined
                const localBrandIcon = brand ? localBrandIcons[brand] : undefined

                return (
                <div key={name} className={`${styles.iconItem} ${styles[`item${index + 1}`]}`} title={name}>
                  {brandIcon ? (
                    <svg className={styles.brandMark} role="img" aria-label={`${name} logo`} viewBox="0 0 24 24" fill={`#${brandIcon.hex}`}>
                      <path d={brandIcon.path} />
                    </svg>
                  ) : localBrandIcon ? (
                    <Image className={styles.brandMark} src={localBrandIcon} alt={`${name} logo`} width={24} height={24} />
                  ) : (
                    <TechnologyIcon aria-hidden="true" />
                  )}
                  <span>{name}</span>
                </div>
                )
              })}
            </div>
          </aside>
        </div>
      </Container>
    </section>
  )
}
