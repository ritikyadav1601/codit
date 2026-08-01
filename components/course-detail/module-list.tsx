type ModuleListProps = {
  modules: string[]
}
import { Container } from '@/components/ui/container'

export function ModuleList({ modules }: ModuleListProps) {
  return (
    <section id="curriculum" className="scroll-mt-24 bg-[#0F172A] px-4 py-10 text-white sm:px-6 sm:py-12 lg:px-8">
      <Container>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#df7a0f]">
          Learning Modules
        </p>
        <h2 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-3xl">
          What you will learn
        </h2>
        <div className="mt-7 grid gap-3">
          {modules.map((module, index) => (
            <details
              key={module}
              className="group rounded-xl border border-white/[0.09] bg-[#111827] open:border-[#df7a0f]/30"
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 rounded-xl px-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] [&::-webkit-details-marker]:hidden">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#df7a0f]/15 text-sm font-bold tabular-nums text-[#df7a0f]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-heading text-sm font-bold leading-5 text-white sm:text-base">{module}</span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500">Focused learning with practical application.</span>
                </span>
                <ChevronDown className="size-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="border-t border-white/[0.07] px-4 pb-4 pt-3 sm:pl-17">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Main topics</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {getModuleTopics(module).map((topic) => (
                    <li key={topic} className="rounded-md bg-[#0B1120] px-2.5 py-1.5 text-xs font-medium text-slate-300">{topic}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  )
}
import { ChevronDown } from 'lucide-react'
import { getModuleTopics } from './course-presentation'
