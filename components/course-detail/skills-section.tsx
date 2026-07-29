import { CheckCircle2 } from 'lucide-react'

type SkillsSectionProps = {
  outcomes: string[]
}

export function SkillsSection({ outcomes }: SkillsSectionProps) {
  return (
    <section className="bg-[#0F172A] px-4 py-12 text-white sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#df7a0f]">
          Skills You&apos;ll Gain
        </p>
        <h2 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-3xl">
          Outcomes after completing the course
        </h2>
        <ul className="mt-7 grid gap-3 md:grid-cols-2">
          {outcomes.map((outcome) => (
            <li
              key={outcome}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm font-medium leading-6 text-slate-200"
            >
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#df7a0f]" aria-hidden="true" />
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
