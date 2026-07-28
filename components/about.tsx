import { BookOpenCheck, BriefcaseBusiness, UserRoundCheck } from 'lucide-react'

const points = [
  {
    icon: BookOpenCheck,
    title: 'Learn from fundamentals',
    description:
      'Start with clear concepts before moving into tools, frameworks and practical workflows.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Build real-world projects',
    description:
      'Practice with assignments and portfolio-style projects that mirror real work.',
  },
  {
    icon: UserRoundCheck,
    title: 'Get career and mentor guidance',
    description:
      'Learn with mentor support that helps you choose the right path and prepare confidently.',
  },
]

export function About() {
  return (
    <section
      id="about"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#0F172A] py-14 text-white sm:py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-10 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[#F97316]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[size:48px_48px] opacity-35"
      />

      <div className="mx-auto grid max-w-300 gap-8 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12 lg:px-8">
        <div className="lg:pr-4">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#FDBA74]">
            About CodeIt
          </p>
          <h2 className="mt-3 max-w-xl font-heading text-3xl font-extrabold leading-tight text-white text-balance sm:text-4xl">
            Practical learning that prepares you for real work.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
            CodeIt focuses on hands-on training, mentor guidance and real
            project development so students can build practical confidence for
            modern technology careers.
          </p>
        </div>

        <div className="grid gap-3.5 lg:pl-2">
          {points.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.055] p-4 shadow-lg shadow-black/5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-[#F97316]/15 text-[#FDBA74]">
                <Icon className="size-5" />
              </span>
              <div>
                <h3 className="font-heading text-base font-bold text-white">
                  {title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-300">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
