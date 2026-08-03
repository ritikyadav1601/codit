import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { courseCatalog } from '@/lib/course-data'
import { Container } from '@/components/ui/container'
import SectionTag from './ui/section-tag'

export function Courses() {
  return <section id="courses" className="relative overflow-hidden bg-white py-16 text-[#0b1120] sm:py-20 lg:py-28">
    <div aria-hidden="true" className="pointer-events-none absolute -right-80 top-10 size-150 rounded-full bg-[radial-gradient(circle,rgba(223,122,15,.12),transparent_68%)] blur-2xl" />
    <Container className="relative">
      <div className="mx-auto flex max-w-180 flex-col items-center text-center"><SectionTag title="Courses" /><h2 className="mt-4 font-heading text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.5] tracking-[-.02em]">Choose Your Career Path</h2><p className="mt-2 max-w-160 font-heading text-sm leading-6 text-black/70 sm:text-base">Explore focused programs designed around practical tools, projects and career-ready skills.</p></div>
      <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-7.5">
        {courseCatalog.map((course, index) => <article key={course.slug} className="group flex min-w-0 flex-col overflow-hidden rounded-[20px] border border-black/10 bg-white transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-[#df7a0f]/35 hover:shadow-[0_20px_48px_rgba(11,17,32,.1)]">
          <div className="relative h-56 overflow-hidden bg-[#fff7f3] sm:h-63.75"><Image src={course.image} alt={`${course.title} course illustration`} fill sizes="(max-width:768px) 92vw,(max-width:1024px) 46vw,360px" className="object-cover transition-transform duration-500 group-hover:scale-[1.025]" priority={index < 3} /></div>
          <div className="flex flex-1 flex-col p-4.5">
            <h3 className="font-heading text-xl font-bold leading-[1.5] sm:text-2xl">{course.title}</h3>
            <p className="mt-2.5 font-heading text-sm leading-6 text-black/70 sm:text-base">{course.shortDescription}</p>
            <div className="mt-4 flex flex-wrap gap-2.5">{course.technologies.slice(0,4).map((technology) => <span key={technology} className="inline-flex min-h-9 items-center rounded-full bg-[#f6f5f8] px-4 text-xs font-semibold text-black/70 sm:text-sm">{technology}</span>)}</div>
            <Link href={`/courses/${course.slug}`} className="mt-auto inline-flex w-fit items-center gap-2 pt-7 font-heading text-sm font-semibold text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] sm:text-base">Learn More <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></Link>
          </div>
        </article>)}
      </div>
    </Container>
  </section>
}
