import type { Metadata } from 'next'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { courseCatalog } from '@/lib/course-data'
import Link from 'next/link'
import { JsonLd } from '@/components/json-ld'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Technology Courses',
  description:
    'Explore Codit courses in frontend, backend, full stack, app development, UI/UX, SEO, data science and AI.',
  alternates: { canonical: '/courses' },
  openGraph: {
    url: '/courses',
    title: 'Technology Courses | Codit',
    description: 'Explore practical, project-based technology courses at Codit in Hisar.',
  },
}

export default function CoursesPage() {
  return (
    <main className="bg-[#0F172A] text-white">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Codit Technology Courses',
          itemListElement: courseCatalog.map((course, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: course.title,
            url: `${siteConfig.url}/courses/${course.slug}`,
          })),
        }}
      />
      <section className="px-4 pb-10 pt-10 sm:px-6 sm:pb-12 sm:pt-12 lg:px-8">
        <div className="mx-auto max-w-300">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#df7a0f]">
            Codit Courses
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
        <div className="mx-auto grid max-w-300 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {courseCatalog.map(
            ({
              icon: Icon,
              slug,
              title,
              shortDescription,
              technologies,
              outcomes,
            }) => (
              <article
                id={slug}
                key={slug}
                className="scroll-mt-24 rounded-xl border border-white/10 bg-white/4 p-5 transition-colors hover:border-[#df7a0f]/45 hover:bg-white/6"
              >
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-[#df7a0f]/15 text-[#df7a0f]">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h2 className="font-heading text-xl font-bold text-white">
                      {title}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {shortDescription}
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
                    {outcomes.slice(0, 5).map((skill) => (
                      <li
                        key={skill}
                        className="flex items-start gap-2 text-sm font-medium text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#df7a0f]" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <Link
                    href={`/courses/${slug}`}
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-white/15 px-4 py-2 text-sm font-bold text-white transition-colors hover:border-[#df7a0f] hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
                  >
                    View Details
                    <ArrowRight className="size-4" />
                  </Link>
                  <Link
                    href={`/contact?course=${slug}`}
                    className="inline-flex min-h-10 items-center justify-center rounded-md bg-[#df7a0f] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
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
