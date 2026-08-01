type CourseOverviewProps = {
  overview: string
}
import { Container } from '@/components/ui/container'

export function CourseOverview({ overview }: CourseOverviewProps) {
  const learningPoints = [
    { icon: BookOpen, title: 'Learn the fundamentals', text: 'Build a clear foundation before moving into advanced workflows.' },
    { icon: Hammer, title: 'Build practical projects', text: 'Apply each stage of learning through focused project work.' },
    { icon: Workflow, title: 'Prepare for real development workflows', text: 'Practice the tools and processes used to complete real work.' },
  ]

  return (
    <section className="bg-[#0F172A] px-4 py-10 text-white sm:px-6 sm:py-12 lg:px-8">
      <Container className="grid gap-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-10">
        <div className="max-w-xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#df7a0f]">
            Course Overview
          </p>
          <h2 className="mt-3 font-heading text-2xl font-extrabold leading-tight text-white sm:text-3xl">
            Learn by building real skills step by step.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300">
            {overview}
          </p>
        </div>
        <div className="grid gap-3">
          {learningPoints.map(({ icon: PointIcon, title, text }) => (
            <article key={title} className="flex gap-4 rounded-xl border border-white/[0.08] bg-[#111827] p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#df7a0f]/12 text-[#df7a0f]">
                <PointIcon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-heading text-sm font-bold text-white">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-400">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
import { BookOpen, Hammer, Workflow } from 'lucide-react'
