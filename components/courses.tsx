import { ArrowRight } from 'lucide-react'
import { courseCatalog } from '@/lib/course-data'
import Link from 'next/link'

export function Courses() {
  return (
    <section id="courses" className="scroll-mt-24 bg-[#111827] py-14 text-white sm:py-16 lg:py-20">
      <div className="mx-auto max-w-300 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#FDBA74]">
              Courses
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-white text-balance sm:text-4xl">
              Choose Your Career Path
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Explore focused programs designed around practical tools,
              projects and career-ready skills.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {courseCatalog.map(
            ({ icon: Icon, slug, title, description, previewTechnologies }) => (
              <article
                key={title}
                className="group flex h-full flex-col rounded-xl border border-white/10 bg-white/[0.04] p-5 transition-all hover:-translate-y-1 hover:border-[#F97316]/45 hover:bg-white/[0.06]"
              >
                <span className="flex size-11 items-center justify-center rounded-md bg-[#F97316]/15 text-[#FDBA74]">
                  <Icon className="size-5" />
                </span>

                <h3 className="mt-4 font-heading text-lg font-bold text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {previewTechnologies.slice(0, 4).map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-white/10 bg-[#111827] px-2.5 py-1 text-xs font-semibold text-slate-200"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/courses#${slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#FDBA74] transition-colors hover:text-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
                >
                  View Course
                  <ArrowRight className="size-4" />
                </Link>
              </article>
            ),
          )}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/courses"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#F97316] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
          >
            View All Courses
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
