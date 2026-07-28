import { technologies } from '@/lib/course-data'

export function TechnologyStrip() {
  return (
    <section className="overflow-hidden bg-[#0B1120] py-6 text-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 sm:px-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <h2 className="font-heading text-lg font-bold text-white">
              Technologies You&apos;ll Learn
            </h2>

            <div className="-mx-4 overflow-x-auto px-4 lg:mx-0 lg:flex-1 lg:px-0">
              <ul className="flex min-w-max gap-2 lg:flex-wrap">
                {technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-md border border-[#F97316]/25 bg-[#F97316]/10 px-3 py-2 text-sm font-semibold text-slate-100"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
