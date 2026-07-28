import {
  BookOpenCheck,
  Braces,
  Briefcase,
  Clock,
  TrendingUp,
  UserStar,
} from 'lucide-react'

const features = [
  {
    icon: BookOpenCheck,
    title: 'Industry-Oriented Curriculum',
    desc: 'Learn in-demand skills with industry-relevant content.',
  },
  {
    icon: Braces,
    title: 'Hands-On Projects',
    desc: 'Build real-world projects and strengthen your portfolio.',
  },
  {
    icon: Briefcase,
    title: 'Placement Support',
    desc: 'Get resume help, mock interviews & placement assistance.',
  },
  {
    icon: UserStar,
    title: 'Expert Mentors',
    desc: 'Learn from experienced professionals and get personalized guidance.',
  },
  {
    icon: Clock,
    title: 'Flexible Learning Options',
    desc: 'Choose from online, offline, and hybrid learning modes that fit your schedule.',
  },
  {
    icon: TrendingUp,
    title: 'Career Growth Guidance',
    desc: 'Get continuous support for career growth and skill advancement.',
  },
]

export function WhyChooseUs() {
  return (
    <section id="why" className="scroll-mt-24 bg-[#0B1120] py-14 text-white sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#F97316]">
            Why Choose Us?
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-white text-balance sm:text-4xl">
            Everything you need to launch a tech career
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-xl border border-[#2A3242] bg-[#111827] p-5 shadow-lg shadow-black/15 transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/45 hover:shadow-orange-950/20"
            >
              <span className="flex size-12 items-center justify-center rounded-md bg-[#F97316]/12 text-[#F97316] ring-1 ring-[#F97316]/20 transition-colors group-hover:bg-[#F97316]/16 group-hover:text-[#FDBA74]">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-semibold text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
