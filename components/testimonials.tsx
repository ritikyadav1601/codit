'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { Container } from '@/components/ui/container'
import SectionTag from '@/components/ui/section-tag'

const testimonials = [
  {
    quote: 'Made our event registration incredibly smooth. QR check-ins were fast, badge printing was instant, and attendees had a seamless experience from start to finish.',
    name: 'Sarah Johnson',
    role: 'Event Manager',
    avatar: '/figma/testimonial-sarah.png',
  },
  {
    quote: 'The lead retrieval feature helped our team capture and follow up with the right people without slowing down the event.',
    name: 'Michael Chen',
    role: 'Exhibition Director',
    avatar: '/figma/testimonial-michael.png',
  },
  {
    quote: 'From registration to on-site support, the entire experience felt organized, reliable and easy for our attendees.',
    name: 'Emily Carter',
    role: 'Conference Organizer',
    avatar: '/figma/testimonial-emily.png',
  },
] as const

type Testimonial = (typeof testimonials)[number]

function TestimonialCard({ testimonial, active }: { testimonial: Testimonial; active: boolean }) {
  return (
    <article
      aria-current={active ? 'true' : undefined}
      className={`relative flex h-56 min-w-0 shrink-0 overflow-hidden rounded-3xl p-5 transition-[transform,opacity,background-color,box-shadow] duration-300 ${
        active
          ? 'w-full bg-white text-black opacity-100 shadow-[0_4px_40px_rgba(0,0,0,0.08)] lg:max-w-110.25'
          : 'max-w-[320px] w-full bg-[#e7e7ea] text-black/75 opacity-100 shadow-none lg:w-55'
      }`}
    >
      <Image
        src="/figma/testimonial-dots.svg"
        alt=""
        width={172}
        height={138}
        className={`pointer-events-none absolute bottom-0 right-6 h-26 w-32 ${active ? 'opacity-30' : 'opacity-20'}`}
      />
      <Image
        src="/figma/testimonial-quote.svg"
        alt=""
        width={143}
        height={143}
        className={`pointer-events-none absolute ${
          active
            ? '-bottom-4 -right-2 size-24 opacity-100'
            : 'right-4 top-4 size-12 grayscale opacity-25'
        }`}
      />
      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <blockquote
          className={`font-heading text-[11px] italic leading-[1.6] sm:text-xs ${
            active ? 'line-clamp-5 text-black' : 'line-clamp-4 pr-10 text-black/70'
          }`}
        >
          {testimonial.quote}
        </blockquote>

        <div className="mt-auto flex min-w-0 flex-col items-start gap-1.5">
          <Image
            src={testimonial.avatar}
            alt=""
            width={36}
            height={36}
            className="size-9 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0 font-heading">
            <p className="truncate text-xs font-medium text-black sm:text-[13px]">{testimonial.name}</p>
            <p className="mt-0.5 truncate text-[10px] text-black/55 sm:text-[11px]">{testimonial.role}</p>
          </div>
        </div>
      </div>
    </article>
  )
}

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  const visibleTestimonials = [
    testimonials[activeIndex],
    testimonials[(activeIndex + 1) % testimonials.length],
    testimonials[(activeIndex + 2) % testimonials.length],
  ]

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + testimonials.length) % testimonials.length)
  }

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % testimonials.length)
  }

  return (
    <section className="overflow-hidden bg-white py-8 sm:py-12 lg:py-16">
      <div className="overflow-hidden rounded-[28px] bg-[#f6f5f8] py-9 sm:rounded-[30px] sm:py-10 lg:rounded-4xl lg:py-13">
          <div className="mx-auto flex max-w-145 flex-col items-center px-5 text-center sm:px-8">
            <SectionTag title="Testimonials" />
            <h2 className="mt-3 bg-[linear-gradient(130deg,transparent_81%,#df7a0f_97%),linear-gradient(90deg,#0b1120,#0b1120)] bg-clip-text font-heading text-[clamp(1.7rem,3vw,2.35rem)] font-medium leading-[1.35] tracking-[-0.02em] text-transparent">
              What Our Clients Say
            </h2>
            <p className="mt-2 max-w-125 font-heading text-xs leading-5 text-black/65 sm:text-sm">
              Learn through practical classes, real projects and mentor guidance that prepare you for web, app, design, SEO, data and AI career paths.
            </p>
          </div>

          <Container>
          <div className="mx-auto mt-7 overflow-hidden sm:mt-8" aria-live="polite">
            <div
              key={activeIndex}
              className="testimonial-track flex items-center justify-center gap-4 lg:gap-5"
            >
              {visibleTestimonials.map((testimonial, position) => (
                <div
                  key={testimonial.name}
                  className={position === 1 ? 'hidden sm:block' : position === 2 ? 'hidden lg:block' : 'block w-full sm:w-auto'}
                >
                  <TestimonialCard testimonial={testimonial} active={position === 0} />
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-20 mt-4 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={showPrevious}
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-navy transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              aria-label="Previous testimonial"
            >
              <ArrowLeft className="pointer-events-none size-5" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={showNext}
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-navy transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              aria-label="Next testimonial"
            >
              <ArrowRight className="pointer-events-none size-5" strokeWidth={1.6} />
            </button>
          </div>
          </Container>
      </div>

      <style>{`
        .testimonial-track {
          animation: testimonial-enter 300ms ease-out both;
        }

        @keyframes testimonial-enter {
          from { opacity: 0.55; transform: translateX(10px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .testimonial-track { animation: none; }
        }
      `}</style>
    </section>
  )
}
