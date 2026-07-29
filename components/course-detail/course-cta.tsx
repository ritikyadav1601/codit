import type { Course } from '@/lib/course-data'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

type CourseCtaProps = {
  course: Course
}

export function CourseCta({ course }: CourseCtaProps) {
  return (
    <section className="bg-[#111827] px-4 py-12 text-white sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto grid max-w-[1200px] gap-5 border-t border-white/10 pt-10 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#df7a0f]">
            Ready to Start?
          </p>
          <h2 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-3xl">
            Start your {course.title} journey with CodeIt.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
            Book a free demo and our team will help you choose the right batch,
            learning mode and next steps.
          </p>
        </div>

        <Link
          href={`/contact?course=${course.slug}`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#df7a0f] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] md:justify-self-end"
        >
          Enquire Now
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
