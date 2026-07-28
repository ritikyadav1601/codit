import type { Metadata } from 'next'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { courseCatalog } from '@/lib/course-data'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Courses | CodeIt',
  description:
    'Explore CodeIt courses in frontend, backend, full stack, app development, UI/UX, SEO, data science and AI.',
}

export default function CoursesPage() {
  return (
      <main className="bg-[#0F172A] text-white">
        <section className="px-4 pb-10 pt-10 sm:px-6 sm:pb-12 sm:pt-12 lg:px-8">
          <div className="mx-auto max-w-[1200px]">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#FDBA74]">
              CodeIt Courses
            </p>
            <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <h1 className="font-heading text-3xl font-extrabold leading-tight text-white text-balance sm:text-4xl">
                  Build the skills for your next technology role.
                </h1>
                <p className="mt-4 text-base leading-7 text-slate-300">
                  Compare available programs, review the main stack and choose
                  the path that matches your goals.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
          <div className="mx-auto grid max-w-[1200px] gap-5 md:grid-cols-2 xl:grid-cols-3">
            {courseCatalog.map(
              ({
                icon: Icon,
                slug,
                title,
                description,
                technologies,
                keySkills,
              }) => (
                <article
                  id={slug}
                  key={slug}
                  className="scroll-mt-24 rounded-xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-[#F97316]/45 hover:bg-white/[0.06]"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-[#F97316]/15 text-[#FDBA74]">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h2 className="font-heading text-xl font-bold text-white">
                        {title}
                      </h2>
                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        {description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
                      Main technology stack
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md border border-white/10 bg-[#111827] px-2.5 py-1 text-xs font-semibold text-slate-200"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
                      Key skills
                    </p>
                    <ul className="mt-3 grid gap-2">
                      {keySkills.slice(0, 5).map((skill) => (
                        <li
                          key={skill}
                          className="flex items-start gap-2 text-sm font-medium text-slate-200"
                        >
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#FDBA74]" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <Link
                      href={`/courses#${slug}`}
                      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-white/15 px-4 py-2 text-sm font-bold text-white transition-colors hover:border-[#F97316] hover:text-[#FDBA74] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
                    >
                      View Details
                      <ArrowRight className="size-4" />
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex min-h-10 items-center justify-center rounded-md bg-[#F97316] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
                    >
                      Enquire Now
                    </Link>
                  </div>
                </article>
              ),
            )}
          </div>
        </section>
      </main>
  )
}
