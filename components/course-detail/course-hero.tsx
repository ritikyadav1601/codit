import type { Course } from '@/lib/course-data'
import Image from 'next/image'
import { Container } from '@/components/ui/container'
import { InnerPageHero } from '@/components/inner-page-hero'
import {
  siAngular, siBootstrap, siDart, siExpress, siFigma, siFlutter, siGit,
  siGoogleanalytics, siGooglesearchconsole, siMaterialdesignicons, siMongodb,
  siMui, siMysql, siNextdotjs, siNodedotjs, siNumpy, siPandas, siPostman,
  siPython, siReact, siSocketdotio, siTailwindcss, siTypescript, siVuedotjs,
  type SimpleIcon,
} from 'simple-icons'
import styles from './course-hero.module.css'

const localMarks: Record<string, string> = {
  JavaScript: '/figma/javascript.svg',
  HTML: '/figma/html.svg',
  CSS3: '/figma/css3.svg',
  'React.js': '/figma/react.svg',
  'Adobe XD': '/technology-icons/adobe-xd.svg',
  Canva: '/technology-icons/canva.svg',
  'Adobe Illustrator': '/technology-icons/adobe-illustrator.svg',
  Matplotlib: '/technology-icons/matplotlib.svg',
}

const brandMarks: Record<string, SimpleIcon> = {
  Bootstrap: siBootstrap,
  'Angular.js': siAngular,
  'Vue.js': siVuedotjs,
  Materialize: { ...siMaterialdesignicons, hex: 'EF6F8E' },
  'Tailwind CSS': siTailwindcss,
  'Material UI': siMui,
  TypeScript: siTypescript,
  'React Native': siReact,
  Flutter: siFlutter,
  Dart: siDart,
  'Next.js': siNextdotjs,
  Git: siGit,
  'Node.js': siNodedotjs,
  'Express.js': siExpress,
  MongoDB: siMongodb,
  MySQL: siMysql,
  'Socket.IO': siSocketdotio,
  Postman: siPostman,
  Figma: siFigma,
  Python: siPython,
  NumPy: siNumpy,
  Pandas: siPandas,
  'Google Analytics': siGoogleanalytics,
  'Google Search Console': siGooglesearchconsole,
  react: siReact,
  flutter: siFlutter,
  nextjs: siNextdotjs,
  git: siGit,
  nodejs: siNodedotjs,
  express: siExpress,
  mongodb: siMongodb,
  mysql: siMysql,
  socketio: siSocketdotio,
  postman: siPostman,
  figma: siFigma,
  python: siPython,
  numpy: siNumpy,
  pandas: siPandas,
  'google-analytics': siGoogleanalytics,
  'google-search-console': siGooglesearchconsole,
}

function TechnologyMark({ name, brand, fallback: Fallback }: { name: string; brand?: string; fallback: Course['icon'] }) {
  const local = localMarks[name]
  const brandIcon = brandMarks[name] ?? (brand ? brandMarks[brand] : undefined)
  if (local) return <Image src={local} alt="" width={35} height={35} className="size-5.5 sm:size-8.75 object-contain" />
  if (brandIcon) return <svg viewBox="0 0 24 24" className="size-5.5 sm:size-8.75" fill={`#${brandIcon.hex}`} aria-hidden="true"><path d={brandIcon.path} /></svg>
  return <Fallback className="size-5 text-brand" aria-hidden="true" />
}

export function CourseHero({ course }: { course: Course }) {
  const midpoint = Math.ceil(course.technologies.length / 2)
  const toolRows = [course.technologies.slice(0, midpoint), course.technologies.slice(midpoint)]

  const renderTools = (names: string[], duplicate = false) => (
    <ul
      className={styles.toolGroup}
      aria-label={duplicate ? undefined : `${course.title} tools`}
      aria-hidden={duplicate || undefined}
    >
      {names.map((name) => {
        const technology = course.heroTechnologies.find((item) => item.name.toLowerCase() === name.toLowerCase())
        return (
          <li key={name} className={styles.marqueeToolItem}>
            <TechnologyMark name={name} brand={technology?.brand} fallback={technology?.icon ?? course.icon} />
            <span>{name}</span>
          </li>
        )
      })}
    </ul>
  )

  return (
    <section className="relative overflow-hidden bg-white text-[#0b1120]">
      <InnerPageHero badge="Our Courses" title={course.title} description={course.shortDescription} ctaLabel="Request a call" accentMode="course" course={course.title} />
      <Container>
        <div className="pb-20 pt-4 text-center sm:pb-24">
          <p className="font-heading text-xs font-semibold uppercase tracking-[.08em] text-black/65">Tools we use to build</p>
          <div className={`${styles.toolMarquee} mt-7 lg:hidden`} aria-label="Course technology stack">
            {toolRows.map((row, index) => (
              <div key={row.join('-')} className={`${styles.toolTrack} ${index === 0 ? styles.toolTrackForward : styles.toolTrackReverse}`}>
                {renderTools(row)}
                {renderTools(row, true)}
              </div>
            ))}
          </div>

          <ul className="mx-auto mt-7 hidden flex-wrap items-center justify-center gap-5 lg:flex">
            {course.technologies.map((name, index) => {
              const technology = course.heroTechnologies.find((item) => item.name.toLowerCase() === name.toLowerCase())
              return (
                <li key={name} style={{ animationDelay: `${index * 45}ms` }} className={`${styles.toolItem} sm:text-2xl lg:text-[26px] flex min-h-12 w-full max-w-65.5 items-center justify-center gap-3 rounded-full border border-black/10 bg-white px-4 text-sm font-normal`}>
                  <TechnologyMark name={name} brand={technology?.brand} fallback={technology?.icon ?? course.icon} />
                  <span className="truncate">{name}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </Container>
    </section>
  )
}
