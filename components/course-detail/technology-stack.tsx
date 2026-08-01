type TechnologyStackProps = {
  technologies: string[]
}
import { Container } from '@/components/ui/container'

export function TechnologyStack({ technologies }: TechnologyStackProps) {
  const icons: Record<TechnologyGroup['name'], typeof Code2> = {
    Core: Code2,
    Frameworks: Braces,
    Styling: Paintbrush,
    Tools: Wrench,
    Deployment: CloudUpload,
  }
  const groups = groupTechnologies(technologies)

  return (
    <section className="bg-[#0B1120] px-4 py-10 text-white sm:px-6 sm:py-12 lg:px-8">
      <Container>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#df7a0f]">
          Technology Stack
        </p>
        <h2 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-3xl">
          Tools and technologies covered
        </h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => {
            const GroupIcon = icons[group.name]
            return (
              <article key={group.name} className="rounded-xl border border-white/[0.09] bg-[#111827] p-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-[#df7a0f]/12 text-[#df7a0f]">
                    <GroupIcon className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-base font-bold text-white">{group.name}</h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.technologies.map((technology) => (
                    <li key={technology} className="rounded-md border border-white/[0.08] bg-[#0B1120] px-2.5 py-1.5 text-xs font-semibold text-slate-300">
                      {technology}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
import { Braces, CloudUpload, Code2, Paintbrush, Wrench } from 'lucide-react'
import { groupTechnologies, type TechnologyGroup } from './course-presentation'
