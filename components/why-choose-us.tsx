import Image from 'next/image'
import { Container } from '@/components/ui/container'
import SectionTag from './ui/section-tag'

const features = [
  { icon: '/figma/why-curriculum.svg', title: 'Industry-Oriented Curriculum', rotate: 'rotate-3' },
  { icon: '/figma/why-projects.svg', title: 'Hands-On Projects', rotate: '-rotate-3' },
  { icon: '/figma/why-placement.svg', title: 'Placement Support', rotate: 'rotate-3' },
  { icon: '/figma/why-flexible.svg', title: 'Flexible Learning Options', rotate: '-rotate-3' },
  { icon: '/figma/why-career.svg', title: 'Career Growth Guidance', rotate: 'rotate-3' },
]

export function WhyChooseUs() {
  return (
    <section id="why" className="overflow-hidden bg-white py-16 sm:py-20 lg:py-28">
      <Container className="grid gap-12 md:grid-cols-2 md:gap-10 lg:items-center lg:gap-16">
        <div className="max-w-[566px]">
          <SectionTag title="Why Choose Us?" />
          <h2 className="mt-4 bg-[linear-gradient(113deg,transparent_81%,#df7a0f_97%),linear-gradient(90deg,#0b1120,#0b1120)] bg-clip-text font-heading text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.25] tracking-[-0.02em] text-transparent">
            Everything you need to launch a tech career
          </h2>
          <p className="mt-4 max-w-[510px] font-heading text-base leading-6 text-black/70">
            Learn through practical classes, real projects and mentor guidance that prepare you for web, app, design, SEO, data and AI career paths.
          </p>
        </div>

        <div className="flex w-full max-w-[444px] flex-col items-start justify-center justify-self-center md:justify-self-end">
          {features.map(({ icon, title, rotate }, index) => (
            <article
              key={title}
              className={`relative flex min-h-[68px] w-full items-center gap-3 rounded-[10px] border border-dashed border-black/20 bg-white px-5 py-3 shadow-[0_0_8.5px_rgba(0,0,0,0.1)] transition-all duration-250 hover:z-10 hover:-translate-y-1 hover:scale-[1.02] hover:border-[#df7a0f]/50 hover:shadow-lg ${rotate} ${index ? '-mt-[5px]' : ''}`}
            >
              <span className="flex size-[34px] shrink-0 items-center justify-center rounded-[7px] bg-[#df7a0f]/12 ring-1 ring-[#df7a0f]/20">
                <Image src={icon} alt="" width={17} height={17} className="size-[17px]" />
              </span>
              <h3 className="font-heading text-base font-normal text-black sm:text-lg lg:text-xl">
                {title}
              </h3>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
