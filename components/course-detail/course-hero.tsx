import type { Course } from '@/lib/course-data'
import {
  ArrowRight,
  BookOpenCheck,
  ChevronRight,
  FolderKanban,
  GraduationCap,
  MonitorPlay,
  UserRoundCheck,
} from 'lucide-react'
import Link from 'next/link'

type CourseHeroProps = {
  course: Course
}

export function CourseHero({ course }: CourseHeroProps) {
  const Icon = course.icon
  const summaryItems = [
    {
      icon: GraduationCap,
      label: 'Course level',
      value: 'Fundamentals to practical workflows',
    },
    {
      icon: MonitorPlay,
      label: 'Learning mode',
      value: 'Choose with our admissions team',
    },
    {
      icon: FolderKanban,
      label: 'Project-based learning',
      value: `${course.projects.length} practical projects`,
    },
    {
      icon: UserRoundCheck,
      label: 'Mentor guidance',
      value: 'Guidance through each module',
    },
  ]

  return (
    <section className="relative overflow-hidden bg-[#0B1120] px-4 pb-10 pt-8 text-white sm:px-6 sm:pb-12 sm:pt-10 lg:px-8">
      <div className="pointer-events-none absolute right-0 top-0 size-80 rounded-full bg-[#df7a0f]/[0.06] blur-3xl" />
      <div className="mx-auto max-w-[1200px]">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <li>
              <Link
                href="/#home"
                className="rounded-sm transition-colors hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-4" />
            </li>
            <li>
              <Link
                href="/courses"
                className="rounded-sm transition-colors hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
              >
                Courses
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-4" />
            </li>
            <li aria-current="page" className="font-semibold text-slate-200">
              {course.title}
            </li>
          </ol>
        </nav>

        <div className="mt-7 grid gap-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:items-center lg:gap-10">
          <div className="min-w-0 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-[#df7a0f]/15 text-[#df7a0f] ring-1 ring-[#df7a0f]/25">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#df7a0f]">
                CodeIt Course
              </p>
            </div>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-white text-balance sm:text-4xl lg:text-[2.75rem]">
              {course.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              {course.shortDescription}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {course.technologies.slice(0, 5).map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200"
                >
                  {technology}
                </span>
              ))}
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={`/contact?course=${course.slug}`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#df7a0f] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#c96b0b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
              >
                Enquire Now
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="#curriculum"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-slate-200 transition hover:bg-white/[0.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]"
              >
                <BookOpenCheck className="size-4 text-[#df7a0f]" aria-hidden="true" />
                View Curriculum
              </Link>
            </div>
          </div>

          <aside className="rounded-2xl border border-white/10 bg-[#111827]/90 p-5 shadow-2xl shadow-black/20 sm:p-6">
            <p className="font-heading text-lg font-bold text-white">Course summary</p>
            <dl className="mt-4 grid gap-1">
              {summaryItems.map(({ icon: SummaryIcon, label, value }) => (
                <div key={label} className="flex gap-3 border-b border-white/[0.07] py-3 last:border-0">
                  <SummaryIcon className="mt-0.5 size-5 shrink-0 text-[#df7a0f]" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">{label}</dt>
                    <dd className="mt-1 text-sm font-semibold leading-5 text-slate-200">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">Main tools covered</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{course.technologies.slice(0, 5).join(' · ')}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
