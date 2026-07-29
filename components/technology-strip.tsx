import type { SVGProps } from 'react'

const technologies = [
  { name: 'HTML5', icon: Html5Logo },
  { name: 'CSS3', icon: Css3Logo },
  { name: 'JavaScript', icon: JavascriptLogo },
  { name: 'TypeScript', icon: TypescriptLogo },
  { name: 'React', icon: ReactLogo },
  { name: 'Next.js', icon: NextLogo },
  { name: 'Node.js', icon: NodeLogo },
  { name: 'MongoDB', icon: MongodbLogo },
  { name: 'Python', icon: PythonLogo },
  { name: 'Figma', icon: FigmaLogo },
  { name: 'Git', icon: GitLogo },
  { name: 'GitHub', icon: GithubLogo },
]

function Html5Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...props}>
      <path fill="#E44D26" d="M8 4h32l-2.9 32.8L24 44l-13.1-7.2L8 4Z" />
      <path fill="#F16529" d="M24 7.3h12.5L34 34.7 24 40.2V7.3Z" />
      <path
        fill="#EBEBEB"
        d="M24 19.2h-6.3l-.4-4.1H24v-4H12.9l1.1 12.1h10v-4Zm0 10.4-.1.1-5.3-1.4-.3-3.8h-4.8l.7 7.1 9.7 2.7.1-.1v-4.6Z"
      />
      <path
        fill="#FFFFFF"
        d="M24 19.2v4h5.8l-.6 5.1-5.2 1.4v4.6l9.7-2.7.1-.8 1-11.6H24Zm0-8.1v4h11.1l.4-4H24Z"
      />
    </svg>
  )
}

function Css3Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...props}>
      <path fill="#1572B6" d="M8 4h32l-2.9 32.8L24 44l-13.1-7.2L8 4Z" />
      <path fill="#33A9DC" d="M24 7.3h12.5L34 34.7 24 40.2V7.3Z" />
      <path
        fill="#FFFFFF"
        d="M24 19.3h5.9l.4-4.2H24v-4h11.1l-.1 1.1-1.1 11.1H24v-4Zm0 10.3 5.1-1.4.3-3.8h4.6l-.6 7.2-9.4 2.6v-4.6Z"
      />
      <path
        fill="#EBEBEB"
        d="M24 23.3h-5.1l-.3-4h5.4v-4H14l.1 1.1 1 10.9H24v-4Zm0 6.3v4.6l-9.4-2.6-.6-6.8h4.6l.3 3.4 5.1 1.4Z"
      />
    </svg>
  )
}

function JavascriptLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...props}>
      <rect width="40" height="40" x="4" y="4" rx="4" fill="#F7DF1E" />
      <path
        fill="#111827"
        d="M18.2 33.7c.8 1.3 1.8 2.3 3.7 2.3 1.6 0 2.6-.8 2.6-1.9 0-1.3-1-1.8-2.8-2.6l-1-.4c-2.8-1.2-4.7-2.7-4.7-5.9 0-2.9 2.2-5.2 5.7-5.2 2.5 0 4.3.9 5.5 3.1l-3 1.9c-.7-1.2-1.4-1.7-2.5-1.7s-1.9.7-1.9 1.7c0 1.2.7 1.7 2.5 2.4l1 .4c3.3 1.4 5.1 2.8 5.1 6 0 3.4-2.7 5.3-6.4 5.3-3.6 0-5.9-1.7-7-4l3.2-1.4Zm-13.5.3c.6 1.1 1.2 2 2.6 2 1.3 0 2.1-.5 2.1-2.5V20.3h3.9v13.3c0 4-2.3 5.8-5.8 5.8-3.1 0-4.9-1.6-5.8-3.5l3-1.9Z"
      />
    </svg>
  )
}

function TypescriptLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...props}>
      <rect width="40" height="40" x="4" y="4" rx="4" fill="#3178C6" />
      <path
        fill="#FFFFFF"
        d="M24.1 21.9h-5.2v15.2h-3.8V21.9H9.9v-3.2h14.2v3.2Zm1.4 12.9 2.1-2.5c1.1 1.3 2.7 2 4.5 2 1.7 0 2.6-.7 2.6-1.8 0-1.2-1-1.6-3.1-2.5-3-1.2-5.2-2.6-5.2-5.8 0-3.4 2.7-5.7 6.5-5.7 2.8 0 4.8.8 6.3 2.4L37.1 23c-1-1-2.2-1.5-3.8-1.5s-2.4.7-2.4 1.7c0 1.1.8 1.5 3.4 2.6 3.2 1.3 4.9 2.8 4.9 5.8 0 3.5-2.7 5.8-7.1 5.8-3.1 0-5.3-1-6.6-2.6Z"
      />
    </svg>
  )
}

function ReactLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <circle cx="24" cy="24" r="4.2" fill="#61DAFB" />
      <ellipse cx="24" cy="24" rx="18" ry="7" stroke="#61DAFB" strokeWidth="2.3" />
      <ellipse
        cx="24"
        cy="24"
        rx="18"
        ry="7"
        stroke="#61DAFB"
        strokeWidth="2.3"
        transform="rotate(60 24 24)"
      />
      <ellipse
        cx="24"
        cy="24"
        rx="18"
        ry="7"
        stroke="#61DAFB"
        strokeWidth="2.3"
        transform="rotate(120 24 24)"
      />
    </svg>
  )
}

function NextLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...props}>
      <circle cx="24" cy="24" r="20" fill="#FFFFFF" />
      <path fill="#111827" d="M15 15h4.4l14 21.4h-4.3L15 15Z" />
      <path fill="#111827" d="M30 15h4v18h-4V15ZM15 15h4v18h-4V15Z" />
    </svg>
  )
}

function NodeLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...props}>
      <path
        fill="#339933"
        d="m24 4 17.3 10v20L24 44 6.7 34V14L24 4Z"
      />
      <path
        fill="#FFFFFF"
        d="M16.2 31.8V19.5h3.1v1.4c.8-1.1 2-1.7 3.7-1.7 2.7 0 4.7 1.8 4.7 5.3v7.3h-3.3v-6.9c0-1.8-.9-2.8-2.4-2.8-1.6 0-2.6 1.1-2.6 3.1v6.6h-3.2Zm15.8.3c-1.6 0-3.2-.4-4.4-1.3l1.2-2.4c1 .7 2.1 1 3.2 1 1.2 0 1.8-.4 1.8-1.1 0-2-5.8-.4-5.8-5.1 0-2.4 2-4 5.3-4 1.4 0 2.8.3 3.9.9l-1.1 2.4c-1-.5-1.9-.7-2.8-.7-1.2 0-1.8.4-1.8 1.1 0 2.1 5.8.5 5.8 5.2 0 2.3-2.1 4-5.3 4Z"
      />
    </svg>
  )
}

function MongodbLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...props}>
      <path
        fill="#47A248"
        d="M25.4 4.8c-2.2 2.8-9.5 12.4-9.5 21.2 0 7.7 4.7 12.2 7.4 13.6.4.2.8.2 1.2 0 2.8-1.4 7.6-5.9 7.6-13.7 0-8.8-4.7-17.2-6.7-21.1Z"
      />
      <path
        fill="#A6CE39"
        d="M24 39.8c.2-.2.5-.5.5-.9.4-5 .3-24.6-.1-32.7-.7 2.6-3.8 12.6-3.8 23.2 0 5.1 1.3 8.5 3.4 10.4Z"
      />
      <path stroke="#2E6F34" strokeLinecap="round" strokeWidth="1.8" d="M24 40V27" />
    </svg>
  )
}

function PythonLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...props}>
      <path
        fill="#3776AB"
        d="M23.6 5c-8.3 0-7.8 3.6-7.8 3.6v3.7h8.1v1.1H12.6S7 12.8 7 21.6s4.9 8.4 4.9 8.4h2.9v-4.1s-.2-4.9 4.8-4.9h8c4.5 0 4.2-4.3 4.2-4.3V9.5S32.5 5 23.6 5Z"
      />
      <path
        fill="#FFD43B"
        d="M24.4 43c8.3 0 7.8-3.6 7.8-3.6v-3.7h-8.1v-1.1h11.3s5.6.6 5.6-8.2-4.9-8.4-4.9-8.4h-2.9v4.1s.2 4.9-4.8 4.9h-8c-4.5 0-4.2 4.3-4.2 4.3v7.2s-.7 4.5 8.2 4.5Z"
      />
      <circle cx="20.2" cy="10" r="1.6" fill="#FFFFFF" />
      <circle cx="27.8" cy="38" r="1.6" fill="#111827" />
    </svg>
  )
}

function FigmaLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...props}>
      <circle cx="19" cy="12" r="7" fill="#F24E1E" />
      <circle cx="29" cy="12" r="7" fill="#FF7262" />
      <circle cx="19" cy="24" r="7" fill="#A259FF" />
      <circle cx="29" cy="24" r="7" fill="#1ABCFE" />
      <circle cx="19" cy="36" r="7" fill="#0ACF83" />
    </svg>
  )
}

function GitLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...props}>
      <rect
        width="31"
        height="31"
        x="8.5"
        y="8.5"
        rx="4"
        fill="#F05032"
        transform="rotate(45 24 24)"
      />
      <path
        stroke="#FFFFFF"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
        d="M18 18 30 30M24 24V13M30 30v5"
      />
      <circle cx="18" cy="18" r="3" fill="#FFFFFF" />
      <circle cx="24" cy="24" r="3" fill="#FFFFFF" />
      <circle cx="30" cy="30" r="3" fill="#FFFFFF" />
    </svg>
  )
}

function GithubLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...props}>
      <path
        fill="#FFFFFF"
        d="M24 5.2c-10.6 0-19.2 8.6-19.2 19.2 0 8.5 5.5 15.7 13.2 18.2 1 .2 1.3-.4 1.3-.9v-3.6c-5.4 1.2-6.5-2.3-6.5-2.3-.9-2.3-2.2-2.9-2.2-2.9-1.8-1.2.1-1.2.1-1.2 2 .1 3 2 3 2 1.8 3 4.6 2.1 5.7 1.6.2-1.3.7-2.1 1.2-2.6-4.3-.5-8.8-2.1-8.8-9.5 0-2.1.8-3.8 2-5.2-.2-.5-.9-2.6.2-5.1 0 0 1.6-.5 5.3 2 1.5-.4 3.1-.6 4.7-.6s3.2.2 4.7.6c3.7-2.5 5.3-2 5.3-2 1 2.5.4 4.6.2 5.1 1.3 1.4 2 3.1 2 5.2 0 7.4-4.5 9-8.8 9.5.7.6 1.3 1.8 1.3 3.6v5.4c0 .5.3 1.1 1.3.9 7.7-2.6 13.2-9.8 13.2-18.2C43.2 13.8 34.6 5.2 24 5.2Z"
      />
    </svg>
  )
}

function TechnologyGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      className="tech-marquee-group flex shrink-0 items-center gap-6 pr-6"
      aria-hidden={duplicate}
      data-duplicate={duplicate}
    >
      {technologies.map(({ name, icon: Icon }) => (
        <li
          key={name}
          aria-label={name}
          className="flex min-w-21 flex-col items-center gap-2 text-center"
        >
          <span className="flex size-11 items-center justify-center">
            <Icon className="size-10" aria-hidden="true" />
          </span>
          <span className="text-[11px] font-semibold leading-none text-slate-300">
            {name}
          </span>
        </li>
      ))}
    </ul>
  )
}

export function TechnologyStrip() {
  return (
    <section className="overflow-hidden bg-[#0B1120] py-5 text-white">
      <div className="mx-auto max-w-300 px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-lg border border-white/10 bg-[#111827]/80 py-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="px-4 sm:px-5 lg:w-64 lg:shrink-0">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#df7a0f]">
                Technologies You&apos;ll Learn
              </p>
            </div>

            <div
              className="codit-tech-marquee tech-marquee-mask min-w-0 flex-1 overflow-hidden"
              role="region"
              aria-label="Technology logos"
            >
              <div className="codit-tech-marquee-track flex w-max items-center">
                <TechnologyGroup />
                <TechnologyGroup duplicate />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes codit-tech-marquee {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        .codit-tech-marquee-track {
          animation: codit-tech-marquee 20s linear infinite;
        }

        .codit-tech-marquee:hover .codit-tech-marquee-track {
          animation-play-state: paused;
        }

        .tech-marquee-mask {
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            #000 8%,
            #000 92%,
            transparent
          );
          mask-image: linear-gradient(
            to right,
            transparent,
            #000 8%,
            #000 92%,
            transparent
          );
        }

        @media (prefers-reduced-motion: reduce) {
          .codit-tech-marquee-track {
            animation: none;
            width: 100%;
          }

          .codit-tech-marquee [data-duplicate='true'] {
            display: none;
          }

          .tech-marquee-group {
            flex-wrap: wrap;
            justify-content: center;
            padding-right: 0;
            width: 100%;
          }

          .tech-marquee-mask {
            -webkit-mask-image: none;
            mask-image: none;
          }
        }
      `}</style>
    </section>
  )
}
