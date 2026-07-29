type ModuleListProps = {
  modules: string[]
}

export function ModuleList({ modules }: ModuleListProps) {
  return (
    <section className="bg-[#111827] px-4 py-12 text-white sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#df7a0f]">
          Learning Modules
        </p>
        <h2 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-3xl">
          What you will learn
        </h2>
        <ol className="mt-7 grid gap-3 md:grid-cols-2">
          {modules.map((module, index) => (
            <li
              key={module}
              className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[#df7a0f]/15 text-sm font-bold text-[#df7a0f]">
                {index + 1}
              </span>
              <span className="pt-1 text-sm font-medium leading-6 text-slate-200">
                {module}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
