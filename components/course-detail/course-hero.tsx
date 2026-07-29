import type { Course } from '@/lib/course-data'
import { ArrowRight, ChevronRight } from 'lucide-react'
import Link from 'next/link'

type CourseHeroProps = {
  course: Course
}

export function CourseHero({ course }: CourseHeroProps) {
  const Icon = course.icon

  return (
    <section className="bg-[#0B1120] px-4 pb-10 pt-10 text-white sm:px-6 sm:pb-12 sm:pt-12 lg:px-8">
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

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <span className="flex size-12 items-center justify-center rounded-md bg-[#df7a0f]/15 text-[#df7a0f] ring-1 ring-[#df7a0f]/25">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <p className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-[#df7a0f]">
              CodeIt Course
            </p>
            <h1 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-white text-balance sm:text-4xl lg:text-5xl">
              {course.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              {course.shortDescription}
            </p>
          </div>

          <Link
            href={`/contact?course=${course.slug}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#df7a0f] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120] lg:justify-self-end"
          >
            Enquire Now
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
