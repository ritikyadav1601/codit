import type { Course } from '@/lib/course-data'
import { Braces, CheckCircle2 } from 'lucide-react'
import { getProjectTechnologies } from './course-presentation'
import { Container } from '@/components/ui/container'

type ProjectsSectionProps = {
  course: Course
}

export function ProjectsSection({ course }: ProjectsSectionProps) {
  return (
    <section className="bg-[#0B1120] px-4 py-10 text-white sm:px-6 sm:py-12 lg:px-8">
      <Container>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#df7a0f]">
          Projects You&apos;ll Build
        </p>
        <h2 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-3xl">
          Portfolio-ready practice
        </h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {course.projects.map((project, index) => (
            <article
              key={project}
              className="flex min-w-0 flex-col rounded-xl border border-white/[0.09] bg-[#111827] p-5 transition-colors hover:border-[#df7a0f]/30"
            >
              <span className="flex size-10 items-center justify-center rounded-md bg-[#df7a0f]/15 text-[#df7a0f]">
                <Braces className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-heading text-base font-bold leading-6 text-white">
                {project}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Apply the course concepts in a focused, practical build.
              </p>
              <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-slate-500">Technologies used</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {getProjectTechnologies(course, index).map((technology) => (
                    <span key={technology} className="rounded-md bg-[#0B1120] px-2.5 py-1.5 text-xs font-semibold text-slate-300">{technology}</span>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex items-start gap-2 border-t border-white/[0.07] pt-4 text-sm leading-5 text-slate-300">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#df7a0f]" aria-hidden="true" />
                <span>{course.outcomes[index % course.outcomes.length]}</span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
