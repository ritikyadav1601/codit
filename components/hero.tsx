import Image from 'next/image'
import { ArrowRight, BookOpen, Code2, UserRoundCheck } from 'lucide-react'

const highlights = [
  { icon: BookOpen, label: 'Learn In-Demand Skills' },
  { icon: Code2, label: 'Build Real-World Projects' },
  { icon: UserRoundCheck, label: 'Grow with Expert Guidance' },
]

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy text-navy-foreground">
      {/* decorative angled accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 hidden h-full w-2/3 -skew-x-12 bg-brand/10 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/3 top-0 hidden h-full w-1 -skew-x-12 bg-brand/60 lg:block"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-32 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pb-24 lg:pt-40">
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand">
            Start Your Digital Journey
          </span>

          <h1 className="mt-6 font-heading text-5xl font-extrabold leading-[0.95] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Learn Today.
            <br />
            <span className="text-brand">Lead Tomorrow.</span>
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-navy-foreground/75 text-pretty">
            Industry-focused courses designed to help you learn, build, and
            launch your dream career in tech.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#courses"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-brand-foreground transition-transform hover:scale-[1.03]"
            >
              Explore Courses
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-navy-foreground/25 px-7 py-3.5 text-sm font-semibold text-navy-foreground transition-colors hover:border-brand hover:text-brand"
            >
              Talk to Us
            </a>
          </div>

          <ul className="mt-10 flex flex-col gap-4 sm:flex-row sm:gap-8">
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-brand/15 text-brand">
                  <Icon className="size-4" />
                </span>
                <span className="text-sm font-medium text-navy-foreground/85">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-navy-foreground/10 shadow-2xl lg:max-w-none">
            <Image
              src="/images/hero-coding.png"
              alt="A student learning to code on a laptop in a modern tech classroom"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
          </div>

          {/* floating badge */}
          <div className="absolute -bottom-5 left-4 z-20 flex items-center gap-3 rounded-2xl bg-navy-foreground px-5 py-4 text-navy shadow-xl sm:left-8">
            <span className="font-heading text-3xl font-extrabold text-brand">7+</span>
            <span className="text-sm font-medium leading-tight">
              Career-ready
              <br />
              tech courses
            </span>
          </div>
        </div>
      </div>

      {/* bottom diagonal cut */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-16 w-full bg-background"
        style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 0)' }}
      />
    </section>
  )
}
