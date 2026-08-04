import { ChevronDown } from 'lucide-react'
import type { CourseModule } from '@/lib/course-data'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'
import { getModuleTopics } from './course-presentation'

export function ModuleList({ modules }: { modules: CourseModule[] }) {
  return <Section id="curriculum" className="scroll-mt-24 bg-[#f7f7f8]"><Container>
    <SectionHeader eyebrow="Learning Modules" title="What you will learn" />
    <div className="mx-auto mt-10 grid max-w-4xl gap-3">{modules.map((module, index) => <details key={module.title} className="group rounded-xl border border-black/8 bg-white open:border-brand/30 open:shadow-[0_8px_24px_rgba(11,17,32,.04)]">
      <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 rounded-xl px-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand [&::-webkit-details-marker]:hidden"><span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-sm font-bold tabular-nums text-brand">{String(index + 1).padStart(2, '0')}</span><span className="min-w-0 flex-1"><span className="block font-heading text-sm font-semibold sm:text-base">{module.title}</span><span className="mt-1 block text-xs text-black/45">{module.description}</span></span><ChevronDown className="size-5 text-black/40 transition-transform group-open:rotate-180" /></summary>
      <div className="border-t border-black/6 px-4 pb-4 pt-3 sm:pl-17"><ul className="flex flex-wrap gap-2">{getModuleTopics(module.title).map((topic) => <li key={topic} className="rounded-full bg-[#f5f5f6] px-3 py-1.5 text-xs text-black/65">{topic}</li>)}</ul></div>
    </details>)}</div>
  </Container></Section>
}
