type CourseOverviewProps = {
  overview: string
}

export function CourseOverview({ overview }: CourseOverviewProps) {
  return (
    <section className="bg-[#0F172A] px-4 py-12 text-white sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#df7a0f]">
            Course Overview
          </p>
          <h2 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-3xl">
            Learn by building real skills step by step.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300">
            {overview}
          </p>
        </div>
      </div>
    </section>
  )
}
