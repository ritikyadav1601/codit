import type { Course } from '@/lib/course-data'
import { CheckCircle2 } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'

export function SkillsSection({ course }: { course: Course }) {
  return <Section className="bg-[#f7f7f8]"><Container><SectionHeader eyebrow="Course Outcomes" title="Skills students will gain" />
    <ul className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">{course.outcomes.map((outcome) => <li key={outcome} className="flex min-h-14 items-start gap-3 rounded-xl border border-black/7 bg-white p-4 text-sm font-medium leading-6"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" /><span>{outcome}</span></li>)}</ul>
  </Container></Section>
}
