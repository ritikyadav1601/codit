'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Autoplay, A11y, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'

import { courseCatalog } from '@/lib/course-data'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { TechnologyPill } from '@/components/ui/technology-pill'
import { buttonVariants } from '@/components/ui/button'
import SectionTag from './ui/section-tag'

export function Courses() {
  return (
    <Section id="courses" className="scroll-mt-24 overflow-hidden bg-white pt-8 text-navy sm:pt-12">
      <Container>
        <div className="mx-auto flex max-w-180 flex-col items-center gap-4 text-center">
          <SectionTag title="Courses" />
          <h2 className="mt-2 font-heading text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.18] tracking-tight text-navy">Choose Your Career Path</h2>
          <p className="max-w-160 text-sm leading-6 text-black/65 sm:text-base">Explore focused programs designed around practical tools, projects and career-ready skills.</p>
        </div>

        <div className="relative mt-12 sm:mt-16 lg:mt-20">
          <Swiper
            modules={[Autoplay, Navigation, Pagination, A11y]}
            slidesPerView={1}
            speed={700}
            loop
            autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            navigation={{ prevEl: '.courses-prev', nextEl: '.courses-next' }}
            pagination={{ el: '.courses-pagination', clickable: true }}
            className="courses-swiper"
            aria-label="Available courses"
          >
            {courseCatalog.map((course, index) => {
              const Icon = course.icon
              return (
                <SwiperSlide key={course.slug}>
                  <article className="grid items-center gap-8 lg:grid-cols-[500px_minmax(0,1fr)] lg:gap-[74px]">
                    <div className="relative mx-auto flex aspect-square w-full max-w-[500px] items-center justify-center overflow-hidden rounded-[30px] bg-[#f6f5f8] sm:rounded-[40px]">
                      {index === 0 ? (
                        <Image src="/figma/course-frontend.png" alt="Frontend development workspace illustration" fill priority sizes="(max-width: 1024px) 90vw, 500px" className="object-cover" />
                      ) : (
                        <>
                          <span className="flex size-32 items-center justify-center rounded-[28px] bg-white text-brand shadow-[0_18px_45px_rgba(11,17,32,0.09)] sm:size-40"><Icon className="size-16 sm:size-20" strokeWidth={1.4} /></span>
                          <div className="absolute inset-x-6 bottom-8 flex flex-wrap justify-center gap-2">{course.technologies.slice(0, 4).map((item) => <TechnologyPill key={item} label={item} className="bg-white" />)}</div>
                        </>
                      )}
                    </div>
                    <div className="flex max-w-[566px] flex-col items-start justify-center">
                      <h3 className="font-heading text-[clamp(1.75rem,3vw,2rem)] font-bold leading-[1.35] text-navy">{course.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-black/65 sm:text-base">{course.shortDescription}</p>
                      <div className="mt-4 flex flex-wrap gap-2.5">{course.technologies.slice(0, 4).map((item) => <TechnologyPill key={item} label={item} />)}</div>
                      <Link href={`/courses/${course.slug}`} className={buttonVariants({ variant: 'outline', size: 'lg', className: 'mt-10 border-brand bg-white px-9 text-brand hover:bg-brand hover:text-white' })}>Learn More</Link>
                    </div>
                  </article>
                </SwiperSlide>
              )
            })}
          </Swiper>

          <div className="mt-8 flex items-center justify-center gap-5">
            <button type="button" className="courses-prev flex size-11 items-center justify-center rounded-full border border-brand bg-white text-brand transition-all duration-250 hover:-translate-y-0.5 hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand" aria-label="Previous course"><ArrowLeft className="size-5" /></button>
            <div className="courses-pagination !static !flex !w-auto items-center gap-2" />
            <button type="button" className="courses-next flex size-11 items-center justify-center rounded-full border border-brand bg-white text-brand transition-all duration-250 hover:-translate-y-0.5 hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand" aria-label="Next course"><ArrowRight className="size-5" /></button>
          </div>
        </div>
      </Container>
    </Section>
  )
}
