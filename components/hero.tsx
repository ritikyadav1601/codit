import Image from 'next/image'
import Link from 'next/link'
import SectionTag from './ui/section-tag'

const technologies = [
  { name: 'JavaScript', icon: '/figma/javascript.svg', rotate: 'rotate-1' },
  { name: 'TypeScript', icon: '/figma/typescript.svg', rotate: 'rotate-[4deg]' },
  { name: 'Next.js', icon: '/figma/nextjs.svg', rotate: '-rotate-[4deg]' },
  { name: 'MongoDB', icon: '/figma/mongodb.svg', rotate: 'rotate-2' },
  { name: 'Git', icon: '/figma/git.svg', rotate: 'rotate-0' },
  { name: 'Figma', icon: '/figma/figma.svg', rotate: '-rotate-[6deg]' },
  { name: 'HTML', icon: '/figma/html.svg', rotate: 'rotate-[7deg]' },
  { name: 'CSS3', icon: '/figma/css3.svg', rotate: '-rotate-[5deg]' },
  { name: 'React', icon: '/figma/react.svg', rotate: 'rotate-0' },
  { name: 'Node.js', icon: '/figma/nodejs.svg', rotate: 'rotate-[7deg]' },
  { name: 'Python', icon: '/figma/python.svg', rotate: '-rotate-[6deg]' },
  { name: 'GitHub', icon: '/figma/github.svg', rotate: 'rotate-1' },
]

const firstTechnologyRow = technologies.slice(0, 6)
const secondTechnologyRow = technologies.slice(6)

type TechnologyPillProps = (typeof technologies)[number]

function TechnologyPill({ name, icon, rotate }: TechnologyPillProps) {
  return (
    <li className={`technology-pill flex h-10 shrink-0 items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 font-heading text-xs text-black sm:h-11 sm:px-4 sm:text-sm lg:h-12 lg:px-5 lg:text-base min-[1100px]:text-xl ${rotate}`}>
      <Image src={icon} alt="" width={32} height={32} className="size-5 object-contain sm:size-6 lg:size-7" />
      <span>{name}</span>
    </li>
  )
}

function TechnologyGroup({ items, duplicate = false }: { items: typeof technologies; duplicate?: boolean }) {
  return (
    <ul className="technology-group flex shrink-0 items-center gap-2.5 sm:gap-3 lg:gap-4" aria-label={duplicate ? undefined : 'Technologies taught at Codit'} aria-hidden={duplicate || undefined}>
      {items.map((technology) => <TechnologyPill key={technology.name} {...technology} />)}
    </ul>
  )
}

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-white text-[#0b1120]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-96 -top-80 -z-10 size-232 rounded-full bg-[radial-gradient(circle,rgba(223,122,15,0.17)_0%,rgba(223,122,15,0.08)_32%,rgba(223,122,15,0.025)_52%,transparent_72%)] blur-2xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-108 -left-120 -z-10 h-240 w-280 rounded-full bg-[radial-gradient(ellipse,rgba(223,122,15,0.12)_0%,rgba(223,122,15,0.05)_38%,rgba(223,122,15,0.015)_58%,transparent_74%)] blur-2xl" />

      <div className="pointer-events-none absolute left-[clamp(1.5rem,6.5vw,6.75rem)] top-14.5 hidden h-68.75 w-77.5 items-center justify-center xl:flex">
        <div className="relative h-47.5 w-63.5 rotate-[-22deg] overflow-hidden rounded-[20px] opacity-75">
          <Image src="/figma/hero-left.png" alt="" fill priority className="object-cover saturate-[0.9]" />
          <span className="absolute inset-0 bg-linear-to-b from-transparent from-39% to-white" />
        </div>
      </div>
      <div className="pointer-events-none absolute right-[clamp(-1.5rem,1.5vw,1.5rem)] top-62.5 hidden h-88.25 w-94.5 items-center justify-center xl:flex">
        <div className="relative h-57 w-76 rotate-31 overflow-hidden rounded-[20px] opacity-90">
          <Image src="/figma/hero-right.png" alt="" fill priority className="object-cover" />
          <span className="absolute inset-0 bg-linear-to-l from-transparent from-64% to-white" />
        </div>
      </div>
      <Image src="/figma/star.svg" alt="" width={70} height={70} className="pointer-events-none absolute right-[21%] top-24 hidden size-16 rotate-30 opacity-70 xl:block" />
      <Image src="/figma/star.svg" alt="" width={70} height={70} className="pointer-events-none absolute left-[12%] top-111.25 hidden size-16 rotate-30 opacity-65 xl:block" />

      <div className="mx-auto flex w-full max-w-230 flex-col items-center px-5 pb-20 pt-19 text-center sm:px-8 sm:pt-24">
        <div className="flex w-full flex-col items-center">
          <SectionTag title="Practical IT Training" />
          <h1 className="mt-7 max-w-212.5 bg-[linear-gradient(113deg,transparent_84%,#df7a0f_99%),linear-gradient(90deg,#0b1120,#0b1120)] bg-clip-text font-heading text-[clamp(2.35rem,5vw,4rem)] font-extrabold leading-[1.09] tracking-tight text-transparent text-balance">
            <span className="xl:block">Build Real Skills for a</span>{' '}
            <span className="xl:block">Career in Technology</span>
          </h1>
          <p className="mt-6 max-w-180 font-heading text-sm leading-6 text-black/70 sm:text-base">
            Learn through practical classes, real projects and mentor guidance that prepare you for web, app, design, SEO, data and AI career paths.
          </p>
        </div>
        <Link href="/contact" className="mt-9 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#df7a0f] px-9.25 py-3 font-heading text-base font-semibold text-white shadow-[0_0_32px_rgba(223,122,15,0.4)] transition-colors hover:bg-[#c96d0d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2">
          Book Free Demo
        </Link>
      </div>

      <div className="technology-marquee inset-x-0 overflow-hidden lg:hidden" aria-label="Technology stack">
        <div className="technology-track technology-track-forward mb-3 flex w-max gap-2.5 sm:gap-3 lg:gap-4">
          <TechnologyGroup items={firstTechnologyRow} />
          <TechnologyGroup items={firstTechnologyRow} duplicate />
        </div>
        <div className="technology-track technology-track-reverse flex w-max gap-2.5 sm:gap-3 lg:gap-4">
          <TechnologyGroup items={secondTechnologyRow} />
          <TechnologyGroup items={secondTechnologyRow} duplicate />
        </div>
      </div>

      <div className="mx-auto hidden h-42.5 w-full max-w-275 flex-col justify-center px-5 lg:flex" aria-label="Technologies taught at Codit">
        <ul className="flex items-center gap-1 pl-[8%]">
          {firstTechnologyRow.slice(0, 5).map((technology) => <TechnologyPill key={technology.name} {...technology} />)}
        </ul>
        <ul className="mt-0 flex items-center gap-1">
          {[firstTechnologyRow[5], ...secondTechnologyRow].map((technology) => <TechnologyPill key={technology.name} {...technology} />)}
        </ul>
      </div>

      <style>{`
        .technology-marquee {
          -webkit-mask-image: linear-gradient(to right, transparent, black 7%, black 93%, transparent);
          mask-image: linear-gradient(to right, transparent, black 7%, black 93%, transparent);
        }

        .technology-track {
          will-change: transform;
        }

        .technology-track-forward {
          animation: technology-marquee-forward 28s linear infinite;
          transform: translateX(calc(-50% - 0.3125rem));
        }

        .technology-track-reverse {
          animation: technology-marquee-reverse 30s linear infinite;
        }

        .technology-marquee:hover .technology-track {
          animation-play-state: paused;
        }

        .technology-pill {
          transition: transform 250ms ease, border-color 250ms ease, box-shadow 250ms ease;
        }

        .technology-pill:hover {
          transform: translateY(-4px) scale(1.03);
          border-color: rgba(223, 122, 15, 0.45);
          box-shadow: 0 8px 20px rgba(223, 122, 15, 0.14);
        }

        @keyframes technology-marquee-forward {
          from { transform: translateX(calc(-50% - 0.3125rem)); }
          to { transform: translateX(0); }
        }

        @keyframes technology-marquee-reverse {
          from { transform: translateX(0); }
          to { transform: translateX(calc(-50% - 0.3125rem)); }
        }

        @media (min-width: 640px) {
          .technology-track-forward { transform: translateX(calc(-50% - 0.375rem)); }
          @keyframes technology-marquee-forward {
            from { transform: translateX(calc(-50% - 0.375rem)); }
            to { transform: translateX(0); }
          }
          @keyframes technology-marquee-reverse {
            from { transform: translateX(0); }
            to { transform: translateX(calc(-50% - 0.375rem)); }
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .technology-marquee {
            -webkit-mask-image: none;
            mask-image: none;
            padding-inline: 1rem;
          }

          .technology-track {
            animation: none;
            transform: none;
            width: 100%;
            justify-content: center;
          }

          .technology-group {
            width: 100%;
            flex-shrink: 1;
            flex-wrap: wrap;
            justify-content: center;
          }

          .technology-group[aria-hidden='true'] {
            display: none;
          }
        }
      `}</style>
    </section>
  )
}
