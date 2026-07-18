import {
  BarChart3,
  Blocks,
  Database,
  Layout,
  Search,
  Smartphone,
  Sparkles,
} from 'lucide-react'

const courses = [
  {
    icon: Layout,
    title: 'Frontend Development & AI',
    desc: 'Build responsive user interfaces with modern frameworks and integrate AI to create smarter, more interactive web experiences.',
  },
  {
    icon: Database,
    title: 'Backend Development & AI',
    desc: 'Master server-side programming, databases, APIs, and use AI to automate logic, enhance security, and improve performance.',
  },
  {
    icon: Blocks,
    title: 'Full Stack Development & AI',
    desc: 'Become a versatile developer by building end-to-end applications and leveraging AI tools to streamline development.',
  },
  {
    icon: Smartphone,
    title: 'App Development',
    desc: 'Build powerful mobile applications for Android and iOS platforms using modern tools.',
  },
  {
    icon: Sparkles,
    title: 'UI & UX Designing',
    desc: 'Design stunning, user-friendly interfaces and use AI to personalize experiences and design smarter products.',
  },
  {
    icon: Search,
    title: 'SEO & Growth',
    desc: 'Learn SEO strategies, analytics, and growth hacking techniques with AI tools to rank higher and grow faster.',
  },
  {
    icon: BarChart3,
    title: 'Data Science & AI',
    desc: 'Explore data analytics, machine learning, and AI to extract insights, build predictive models, and solve real-world problems.',
  },
]

export function Courses() {
  return (
    <section id="courses" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Courses Offered
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy text-balance sm:text-4xl">
            Build in-demand skills
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Explore industry-relevant courses designed to build your skills and
            boost your career.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {courses.map(({ icon: Icon, title, desc }) => (
            <article
              key={title}
              className="group flex gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-navy text-brand">
                <Icon className="size-6" />
              </span>
              <div>
                <h3 className="font-heading text-base font-semibold text-navy">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
