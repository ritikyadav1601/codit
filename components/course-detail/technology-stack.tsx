import { Braces, CloudUpload, Code2, Paintbrush, Wrench } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'
import { groupTechnologies, type TechnologyGroup } from './course-presentation'

export function TechnologyStack({ technologies }: { technologies: string[] }) {
  const icons: Record<TechnologyGroup['name'], typeof Code2> = { Core: Code2, Frameworks: Braces, Styling: Paintbrush, Tools: Wrench, Deployment: CloudUpload }
  return <Section><Container><SectionHeader eyebrow="Technology Stack" title="Tools and technologies covered" />
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{groupTechnologies(technologies).map((group) => { const Icon = icons[group.name]; return <article key={group.name} className="rounded-2xl border border-black/8 bg-white p-5 shadow-[0_7px_22px_rgba(11,17,32,.035)]"><div className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-lg bg-brand/10 text-brand"><Icon className="size-4" /></span><h3 className="font-heading font-semibold">{group.name}</h3></div><ul className="mt-4 flex flex-wrap gap-2">{group.technologies.map((item) => <li key={item} className="rounded-full bg-[#f5f5f6] px-3 py-1.5 text-xs font-medium text-black/65">{item}</li>)}</ul></article>})}</div>
  </Container></Section>
}
