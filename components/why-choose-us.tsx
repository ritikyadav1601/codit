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
    <section id="why" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Why Choose Us?
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy text-balance sm:text-4xl">
            Everything you need to launch a tech career
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl bg-navy text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-semibold text-navy">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
