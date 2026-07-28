import Image from 'next/image'
import {
  ArrowRight,
  BookOpenCheck,
  Code2,
  MonitorCheck,
  UserRoundCheck,
} from 'lucide-react'
import Link from 'next/link'

const trustPoints = [
  { icon: BookOpenCheck, label: 'Project-Based Learning' },
  { icon: Code2, label: 'Industry-Relevant Skills' },
  { icon: UserRoundCheck, label: 'Mentor Guidance' },
]

export function Hero() {
  return (
    <section
      id="home"
      className="-mt-[65px] scroll-mt-24 overflow-hidden bg-[#0B1120] text-white"
    >
      <div className="mx-auto grid min-h-[calc(100vh-1px)] max-w-[1200px] items-center gap-10 px-4 pb-12 pt-28 sm:px-6 sm:pb-14 sm:pt-[7.5rem] lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:px-8 lg:pb-16 lg:pt-24">
        <div className="max-w-2xl">
          <p className="inline-flex rounded-md border border-[#F97316]/35 bg-[#F97316]/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FDBA74]">
            Practical IT Training
          </p>

          <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.08] text-white text-balance sm:text-5xl lg:text-[3.25rem]">
            Build Real Skills for a Career in Technology.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            Learn through practical classes, real projects and mentor guidance
            that prepare you for web, app, design, SEO, data and AI career
            paths.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#courses"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#F97316] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-950/25 transition-colors hover:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
            >
              Explore Courses
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/20 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-[#F97316] hover:bg-white/5 hover:text-[#FDBA74] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
            >
              Book Free Demo
            </Link>
          </div>

          <ul className="mt-7 grid gap-3 sm:grid-cols-3">
            {trustPoints.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex min-h-14 items-center gap-3 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2.5"
              >
                <Icon className="size-4 shrink-0 text-[#FDBA74]" />
                <span className="text-sm font-semibold leading-snug text-slate-200">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[500px] lg:mr-0">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-2xl border border-[#F97316]/25 bg-[#F97316]/10 blur-xl"
          />
          <div className="relative overflow-hidden rounded-xl border border-[#F97316]/25 bg-[#111827] shadow-2xl shadow-black/30">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/hero-coding.png"
                alt="A student learning to code on a laptop in a modern tech classroom"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 500px"
              />
            </div>
          </div>

          <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-white/10 bg-[#0B1120]/90 p-4 text-white shadow-xl backdrop-blur">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-[#F97316] text-white">
                <MonitorCheck className="size-5" />
              </span>
              <p className="text-sm font-bold leading-snug">
                Learn by building real projects
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
