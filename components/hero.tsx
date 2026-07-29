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
      className="relative isolate -mt-16.25 scroll-mt-24 overflow-hidden bg-[#0B1120] text-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="codit-hero-grid absolute -inset-20 opacity-[0.035]" />
        <div className="codit-hero-glow codit-hero-glow-primary absolute -left-48 top-20 h-96 w-96 rounded-full blur-3xl" />
        <div className="codit-hero-glow codit-hero-glow-secondary absolute -bottom-48 -right-40 h-112 w-md rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-1px)] max-w-300 items-center gap-10 px-4 pb-12 pt-28 sm:px-6 sm:pb-14 sm:pt-30 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:px-8 lg:pb-16 lg:pt-24">
        <div className="max-w-2xl">
          <p className="inline-flex rounded-md border border-[#df7a0f]/35 bg-[#df7a0f]/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#df7a0f]">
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
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#df7a0f] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#df7a0f]/25 transition-colors hover:bg-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
            >
              Explore Courses
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/20 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-[#df7a0f] hover:bg-white/5 hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
            >
              Book Free Demo
            </Link>
          </div>

          <ul className="mt-7 grid gap-3 sm:grid-cols-3">
            {trustPoints.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex min-h-14 items-center gap-3 rounded-md border border-white/10 bg-white/4 px-3 py-2.5"
              >
                <Icon className="size-4 shrink-0 text-[#df7a0f]" />
                <span className="text-sm font-semibold leading-snug text-slate-200">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-125 lg:mr-0">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-2xl border border-[#df7a0f]/25 bg-[#df7a0f]/10 blur-xl"
          />
          <div className="relative overflow-hidden rounded-xl border border-[#df7a0f]/25 bg-[#111827] shadow-2xl shadow-black/30">
            <div className="relative aspect-4/3 w-full">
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
              <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-[#df7a0f] text-white">
                <MonitorCheck className="size-5" />
              </span>
              <p className="text-sm font-bold leading-snug">
                Learn by building real projects
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .codit-hero-grid {
          background-image:
            linear-gradient(rgba(255, 255, 255, 0.7) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.7) 1px, transparent 1px);
          background-size: 56px 56px;
          transform: translate3d(0, 0, 0);
          animation: codit-hero-grid-drift 34s linear infinite;
          will-change: transform;
        }

        .codit-hero-glow {
          background: radial-gradient(
            circle,
            rgba(223, 122, 15, 0.16) 0%,
            rgba(223, 122, 15, 0.06) 36%,
            transparent 70%
          );
          opacity: 0.68;
          transform: translate3d(0, 0, 0);
          will-change: transform;
        }

        .codit-hero-glow-primary {
          animation: codit-hero-glow-primary 32s ease-in-out infinite;
        }

        .codit-hero-glow-secondary {
          animation: codit-hero-glow-secondary 38s ease-in-out infinite;
        }

        @keyframes codit-hero-grid-drift {
          from {
            transform: translate3d(0, 0, 0);
          }

          to {
            transform: translate3d(56px, 56px, 0);
          }
        }

        @keyframes codit-hero-glow-primary {
          0%,
          100% {
            transform: translate3d(0, 0, 0) scale(1);
          }

          50% {
            transform: translate3d(5rem, 2rem, 0) scale(1.08);
          }
        }

        @keyframes codit-hero-glow-secondary {
          0%,
          100% {
            transform: translate3d(0, 0, 0) scale(1);
          }

          50% {
            transform: translate3d(-4rem, -2.5rem, 0) scale(1.06);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .codit-hero-grid,
          .codit-hero-glow-primary,
          .codit-hero-glow-secondary {
            animation: none;
          }

          .codit-hero-grid,
          .codit-hero-glow {
            will-change: auto;
          }
        }
      `}</style>
    </section>
  )
}
