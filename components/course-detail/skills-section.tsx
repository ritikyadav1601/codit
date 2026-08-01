import type { Course } from '@/lib/course-data'
import { CheckCircle2 } from 'lucide-react'
import { Container } from '@/components/ui/container'

type SkillsSectionProps = {
  course: Course
}

export function SkillsSection({ course }: SkillsSectionProps) {
  return (
    <section className="bg-[#0F172A] px-4 py-10 text-white sm:px-6 sm:py-12 lg:px-8">
      <Container>
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-2xl border border-white/[0.09] bg-[#111827] p-5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#df7a0f]">Skills and outcomes</p>
            <h2 className="mt-3 font-heading text-xl font-extrabold text-white sm:text-2xl">Skills students will gain</h2>
            <ul className="mt-5 grid gap-3">
              {course.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-3 text-sm font-medium leading-6 text-slate-300">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#df7a0f]" aria-hidden="true" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-2xl border border-white/[0.09] bg-[#0B1120] p-5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#df7a0f]">By the end</p>
            <h2 className="mt-3 font-heading text-xl font-extrabold text-white sm:text-2xl">What students should be able to build</h2>
            <ul className="mt-5 grid gap-3">
              {course.projects.map((project) => (
                <li key={project} className="flex items-start gap-3 text-sm font-medium leading-6 text-slate-300">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#df7a0f]" aria-hidden="true" />
                  <span>{project}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  )
}
