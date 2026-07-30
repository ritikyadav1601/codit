import type { Course } from '@/lib/course-data'
import { ArrowRight, MessagesSquare } from 'lucide-react'
import Link from 'next/link'

type CourseCtaProps = {
  course: Course
}

export function CourseCta({ course }: CourseCtaProps) {
  return (
    <section className="bg-[#0B1120] px-4 py-10 text-white sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto grid max-w-[1200px] gap-6 rounded-2xl border border-[#df7a0f]/20 bg-[#111827] p-6 shadow-xl shadow-black/15 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#df7a0f]">
            Ready to Start?
          </p>
          <h2 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-3xl">
            Ready to Start {course.title}?
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
            Talk to our admissions team and choose the right learning mode.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row md:justify-self-end">
          <Link
            href={`/contact?course=${course.slug}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#df7a0f] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#c96b0b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827]"
          >
            Enquire About This Course
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-bold text-slate-200 transition-colors hover:border-[#df7a0f]/50 hover:bg-[#df7a0f]/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]"
          >
            <MessagesSquare className="size-4 text-[#df7a0f]" aria-hidden="true" />
            Contact Admissions
          </Link>
        </div>
      </div>
    </section>
  )
}
