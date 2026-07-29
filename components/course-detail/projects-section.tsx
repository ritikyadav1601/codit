import { Braces } from 'lucide-react'

type ProjectsSectionProps = {
  projects: string[]
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section className="bg-[#0B1120] px-4 py-12 text-white sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#df7a0f]">
          Projects You&apos;ll Build
        </p>
        <h2 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-3xl">
          Portfolio-ready practice
        </h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-5"
            >
              <span className="flex size-10 items-center justify-center rounded-md bg-[#df7a0f]/15 text-[#df7a0f]">
                <Braces className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-heading text-base font-bold leading-6 text-white">
                {project}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
