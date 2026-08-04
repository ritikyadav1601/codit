import type { Course } from '@/lib/course-data'
import { Braces, CheckCircle2 } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'

export function ProjectsSection({ course }: { course: Course }) {
  return <Section><Container><SectionHeader eyebrow="Projects You'll Build" title="Portfolio-ready practice" />
    <div className="mt-10 grid gap-5 md:grid-cols-3">{course.projects.map((project, index) => <article key={project.title} className="flex min-w-0 flex-col rounded-2xl border border-black/8 bg-white p-5 shadow-[0_8px_25px_rgba(11,17,32,.04)]"><span className="flex size-10 items-center justify-center rounded-lg bg-brand/10 text-brand"><Braces className="size-5" /></span><h3 className="mt-4 font-heading text-base font-semibold leading-6">{project.title}</h3><p className="mt-2 text-sm leading-6 text-black/55">{project.description}</p><div className="mt-4 flex flex-wrap gap-2">{project.technologies.map((item) => <span key={item} className="rounded-full bg-[#f5f5f6] px-2.5 py-1 text-xs text-black/60">{item}</span>)}</div><div className="mt-5 flex items-start gap-2 border-t border-black/6 pt-4 text-sm leading-5 text-black/65"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" /><span>{course.outcomes[index % course.outcomes.length]}</span></div></article>)}</div>
  </Container></Section>
}
