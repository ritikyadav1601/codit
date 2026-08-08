import Image from 'next/image'
import Link from 'next/link'
import SectionTag from './ui/section-tag'
import { Container } from './ui/container'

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
    <li className={`technology-pill flex h-10 shrink-0 items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 font-heading text-xs text-black sm:h-11 sm:px-4 sm:text-sm lg:h-12 lg:px-5 lg:text-base xl:text-lg xl:h-16 xl:px-6.5 2xl:text-[26px] ${rotate}`}>
      <Image src={icon} alt="" width={43} height={43} className="size-5 object-contain sm:size-6 lg:size-7 xl:size-10.5" />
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
    <section id="home" className="relative isolate overflow-x-clip bg-white text-[#0b1120]">
      <div
        aria-hidden="true"
        className="hero-glow hero-glow-right pointer-events-none absolute -right-96 -top-80 -z-10 size-[928px] rounded-full bg-[radial-gradient(circle,rgba(223,122,15,0.17)_0%,rgba(223,122,15,0.08)_32%,rgba(223,122,15,0.025)_52%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="hero-glow hero-glow-left pointer-events-none absolute -bottom-108 -left-120 -z-10 h-[960px] w-[1120px] rounded-full bg-[radial-gradient(ellipse,rgba(223,122,15,0.12)_0%,rgba(223,122,15,0.05)_38%,rgba(223,122,15,0.015)_58%,transparent_74%)] blur-2xl"
      />

      <div className="hero-mockup-enter hero-mockup-enter-left hero-enter pointer-events-none absolute left-[clamp(1.5rem,6.5vw,6.75rem)] top-7 hidden h-[304px] w-[342px] items-center justify-center xl:flex">
        <div className="hero-mockup-left relative h-53 w-70.75 rotate-[-22deg] overflow-hidden rounded-[20px] opacity-75">
          <Image
            src="/figma/hero-left.png"
            alt=""
            fill
            priority
            className="object-cover saturate-[0.9]"
          />
          <span className="absolute inset-0 bg-linear-to-b from-transparent from-39% to-white" />
        </div>
      </div>

      <div className="hero-mockup-enter hero-mockup-enter-right hero-enter pointer-events-none absolute right-[clamp(-1.5rem,1.5vw,1.5rem)] top-[250px] hidden h-[353px] w-[378px] items-center justify-center xl:flex">
        <div className="hero-mockup-right relative h-57 w-76 rotate-20 overflow-hidden rounded-[20px] opacity-90">
          <Image
            src="/figma/hero-right.png"
            alt=""
            fill
            priority
            className="object-cover"
          />
          <span className="absolute inset-0 bg-linear-to-l from-transparent from-64% to-white" />
        </div>
      </div>

      <Image
        src="/figma/star.svg"
        alt=""
        width={70}
        height={70}
        className="hero-star hero-star-one pointer-events-none absolute right-[21%] top-24 hidden size-16 rotate-30 opacity-70 xl:block"
      />
      <Image
        src="/figma/star.svg"
        alt=""
        width={70}
        height={70}
        className="hero-star hero-star-two pointer-events-none absolute left-[12%] top-111.25 hidden size-16 rotate-30 opacity-65 xl:block"
      />

      <Container className="flex max-w-230 flex-col items-center pb-20 pt-16 text-center sm:pt-24 lg:pb-12 lg:pt-32">
        <div className="flex w-full min-w-0 flex-col items-center">
          <div className="hero-enter hero-enter-badge">
            <SectionTag title="Practical IT Training" />
          </div>

          <h1 className="hero-enter hero-enter-heading mt-7 w-full min-w-0 max-w-212.5 bg-[linear-gradient(113deg,transparent_84%,#df7a0f_99%),linear-gradient(90deg,#0b1120,#0b1120)] bg-clip-text font-heading text-[clamp(2rem,10vw,4rem)] font-extrabold leading-[1.09] tracking-tight text-transparent text-balance sm:text-[clamp(2.35rem,5vw,4rem)]">
            Build Real Skills for a Career in Technology
          </h1>

          <p className="hero-enter hero-enter-copy mt-6 w-full min-w-0 max-w-180 font-heading text-sm leading-6 text-black/70 sm:text-base">
            Learn through practical classes, real projects and mentor guidance that prepare you for web, app, design, SEO, data and AI career paths.
          </p>
        </div>

        <Link
          href="/contact"
          className="hero-cta hero-enter hero-enter-cta mt-9 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#df7a0f] px-9 py-3 font-heading text-base font-semibold text-white shadow-[0_0_32px_rgba(223,122,15,0.4)] transition-all hover:bg-[#c96d0d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2"
        >
          Book Free Demo
        </Link>
      </Container>

      <div className="technology-marquee hero-enter hero-enter-technology inset-x-0 overflow-hidden lg:hidden" aria-label="Technology stack">
        <div className="technology-track technology-track-forward mb-3 flex w-max gap-2.5 sm:gap-3 lg:gap-4">
          <TechnologyGroup items={firstTechnologyRow} />
          <TechnologyGroup items={firstTechnologyRow} duplicate />
        </div>
        <div className="technology-track technology-track-reverse flex w-max gap-2.5 sm:gap-3 lg:gap-4">
          <TechnologyGroup items={secondTechnologyRow} />
          <TechnologyGroup items={secondTechnologyRow} duplicate />
        </div>
      </div>

      <div className="hero-enter hero-enter-technology mx-auto hidden h-47.5 w-full max-w-328 shrink-0 flex-col justify-center px-5 lg:flex" aria-label="Technologies taught at Codit">
        <ul className="flex w-full items-center justify-center gap-1">
          {firstTechnologyRow.slice(0, 5).map((technology) => <TechnologyPill key={technology.name} {...technology} />)}
        </ul>
        <ul className="mt-0 flex w-full items-center justify-center gap-1">
          {[firstTechnologyRow[5], ...secondTechnologyRow].map((technology) => <TechnologyPill key={technology.name} {...technology} />)}
        </ul>
      </div>

      <style>{`
        .hero-glow { will-change: transform, opacity; }
        .hero-glow-right { animation: hero-glow-right 12s ease-in-out infinite alternate; }
        .hero-glow-left { animation: hero-glow-left 15s ease-in-out -4s infinite alternate; }
        .hero-mockup-left { animation: hero-float-left 6.2s ease-in-out .8s infinite alternate; will-change: transform; }
        .hero-mockup-right { animation: hero-float-right 7.4s ease-in-out -2.2s infinite alternate; will-change: transform; }
        .hero-star { will-change: transform, opacity; }
        .hero-star-one { animation: hero-star-one 5.8s ease-in-out -1.4s infinite alternate; }
        .hero-star-two { animation: hero-star-two 7.2s ease-in-out -3.8s infinite alternate; }

        .hero-enter {
          opacity: 0;
          animation: hero-enter 900ms cubic-bezier(.22, 1, .36, 1) forwards;
        }
        .hero-enter-badge { animation-name: hero-enter-badge; animation-delay: 100ms; }
        .hero-enter-heading { animation-name: hero-enter-heading; animation-delay: 240ms; }
        .hero-enter-copy { animation-name: hero-enter-copy; animation-delay: 380ms; }
        .hero-enter-cta { animation-name: hero-enter-cta; animation-delay: 520ms; }
        .hero-mockup-enter { animation-delay: 660ms; }
        .hero-mockup-enter-left { animation-name: hero-mockup-enter-left; }
        .hero-mockup-enter-right { animation-name: hero-mockup-enter-right; }
        .hero-enter-technology { animation-delay: 800ms; }

        .hero-cta { transition: transform 250ms ease, box-shadow 250ms ease, background-color 250ms ease; }
        .hero-cta:hover { transform: translateY(-4px) scale(1.03); box-shadow: 0 14px 36px rgba(223, 122, 15, 0.46); }
        .hero-cta svg { transition: transform 250ms ease; }
        .hero-cta:hover svg { transform: translateX(6px); }
        .hero-cta:active { transform: translateY(0); }

        @keyframes hero-glow-right { from { transform: translate3d(18px, -12px, 0) scale(1); opacity: .88; } to { transform: translate3d(-58px, 54px, 0) scale(1.1); opacity: 1; } }
        @keyframes hero-glow-left { from { transform: translate3d(-16px, 14px, 0) scale(1); opacity: .86; } to { transform: translate3d(62px, -48px, 0) scale(1.12); opacity: 1; } }
        @keyframes hero-float-left { from { transform: translate3d(-6px, 16px, 0) rotate(-24deg); } to { transform: translate3d(8px, -14px, 0) rotate(-20deg); } }
        @keyframes hero-float-right { from { transform: translate3d(-10px, 14px, 0) rotate(28.5deg); } to { transform: translate3d(10px, -18px, 0) rotate(33.5deg); } }
        @keyframes hero-star-one { from { transform: rotate(24deg) scale(.85); opacity: .52; } to { transform: rotate(42deg) scale(1.18); opacity: .74; } }
        @keyframes hero-star-two { from { transform: rotate(38deg) scale(.85); opacity: .48; } to { transform: rotate(22deg) scale(1.18); opacity: .7; } }
        @keyframes hero-enter { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes hero-enter-badge { from { opacity: 0; transform: translateY(-18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes hero-enter-heading { from { opacity: 0; transform: translateY(45px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes hero-enter-copy { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes hero-enter-cta { from { opacity: 0; transform: translateY(25px) scale(.94); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes hero-mockup-enter-left { from { opacity: 0; transform: translate3d(-72px, 12px, 0) scale(.92); } to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); } }
        @keyframes hero-mockup-enter-right { from { opacity: 0; transform: translate3d(72px, 12px, 0) scale(.92); } to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); } }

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
          transform: translateY(-6px) scale(1.06) rotate(1.5deg);
          border-color: rgba(223, 122, 15, 0.62);
          box-shadow: 0 10px 24px rgba(223, 122, 15, 0.2);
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

        @media (max-width: 767px) {
          .hero-enter { animation-duration: 720ms; }
          .hero-enter-badge { animation-delay: 60ms; }
          .hero-enter-heading { animation-delay: 170ms; }
          .hero-enter-copy { animation-delay: 280ms; }
          .hero-enter-cta { animation-delay: 390ms; }
          .hero-enter-technology { animation-delay: 500ms; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-glow, .hero-mockup-left, .hero-mockup-right, .hero-star, .hero-enter {
            animation: none;
            opacity: 1;
            transform: none;
          }

          .hero-mockup-left { transform: rotate(-22deg); opacity: .75; }
          .hero-mockup-right { transform: rotate(31deg); opacity: .9; }
          .hero-star { transform: rotate(30deg); }

          .hero-cta:hover, .hero-cta:active, .hero-cta:hover svg, .technology-pill:hover {
            transform: none;
            box-shadow: none;
          }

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
