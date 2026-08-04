import { BookOpen, Hammer, Workflow } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'

export function CourseOverview({ overview }: { overview: string }) {
  const points = [
    { icon: BookOpen, title: 'Learn the fundamentals', text: 'Build a clear foundation before moving into advanced workflows.' },
    { icon: Hammer, title: 'Build practical projects', text: 'Apply each stage of learning through focused project work.' },
    { icon: Workflow, title: 'Practice real workflows', text: 'Use the tools and processes required to complete real work.' },
  ]
  return <Section className="bg-[#f7f7f8]"><Container>
    <SectionHeader eyebrow="Course Overview" title="Learn by building real skills step by step." description={overview} />
    <div className="mt-10 grid gap-4 md:grid-cols-3">{points.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-black/8 bg-white p-5 shadow-[0_8px_24px_rgba(11,17,32,.035)]"><span className="flex size-10 items-center justify-center rounded-lg bg-brand/10 text-brand"><Icon className="size-5" /></span><h3 className="mt-4 font-heading text-base font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-black/55">{text}</p></article>)}</div>
  </Container></Section>
}
