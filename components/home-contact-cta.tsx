import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export function HomeContactCta() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0B1120] px-4 pb-12 pt-14 sm:px-6 sm:pb-14 sm:pt-16 lg:px-8">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#df7a0f]/8 blur-3xl"
      />

      <div className="mx-auto grid max-w-275 gap-6 rounded-[20px] border border-[#2A3242] bg-[#111827] px-5 py-8 shadow-lg shadow-black/15 sm:px-7 lg:grid-cols-[1fr_auto] lg:items-center lg:px-9 lg:py-9">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#df7a0f]">
            Ready to Start?
          </p>
          <h2 className="mt-3 font-heading text-2xl font-extrabold leading-tight text-white text-balance sm:text-3xl">
            Let&apos;s Build Your Tech Career Together
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
            Book a free counselling session and we&apos;ll help you choose the
            right learning path based on your goals.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#df7a0f] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] sm:w-auto"
          >
            Book Free Demo
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#2A3242] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-[#df7a0f] hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] sm:w-auto"
          >
            Contact Us
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
