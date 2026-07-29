type TechnologyStackProps = {
  technologies: string[]
}

export function TechnologyStack({ technologies }: TechnologyStackProps) {
  return (
    <section className="bg-[#0B1120] px-4 py-12 text-white sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#df7a0f]">
          Technology Stack
        </p>
        <h2 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-3xl">
          Tools and technologies covered
        </h2>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md border border-white/10 bg-[#111827] px-3 py-2 text-sm font-semibold text-slate-200"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
