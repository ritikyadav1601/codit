import Image from 'next/image'
import { Container } from '@/components/ui/container'
import SectionTag from './ui/section-tag'

const points = [
  {
    icon: '/figma/about-learn.svg',
    title: 'Learn from fundamentals',
    description: 'Start with clear concepts before moving into tools, frameworks and practical workflows.',
  },
  {
    icon: '/figma/about-build.svg',
    title: 'Build real-world projects',
    description: 'Practice with assignments and portfolio-style projects that mirror real work.',
  },
  {
    icon: '/figma/about-mentor.svg',
    title: 'Expert Mentorship',
    description: 'Learn with mentor support that help to choose the right path and prepare confidently.',
  },
]

export function About() {
  return (
    <section id="about" className="overflow-hidden rounded-[28px] bg-[#f6f5f8] px-5 py-14 sm:rounded-[34px] sm:px-8 sm:py-16 lg:rounded-[40px] lg:py-22.5">
      <Container className="px-0 sm:px-0 lg:px-0">
        <div className="flex flex-col items-center gap-4 text-center">
         <SectionTag title="About Codit" />
          <h2 className="font-heading text-[clamp(2rem,4vw,3rem)] font-medium leading-normal tracking-[-0.02em] text-[#0b1120]">
            Learn. Build. Succeed<span className="text-[#df7a0f]">.</span>
          </h2>
        </div>

        <div className="mt-11 grid gap-8 md:grid-cols-3 md:gap-0 lg:mt-10.75">
          {points.map(({ icon, title, description }, index) => (
            <article key={title} className="relative px-0 md:px-9 xl:px-13.5 first:md:pl-0 last:md:pr-0">
              {index > 0 && <span aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-px bg-black/10 md:block" />}
              <span className="flex size-13.5 items-center justify-center rounded-[12px] bg-[#df7a0f]/15">
                <Image src={icon} alt="" width={25} height={25} className="size-6.25" />
              </span>
              <h3 className="mt-6.25 font-heading text-xl font-medium leading-[1.3] text-black lg:text-[22px]">
                {title}
              </h3>
              <p className="mt-2.5 max-w-77 font-heading text-sm leading-[1.6] text-[#544f4f]/80 sm:text-base">
                {description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
