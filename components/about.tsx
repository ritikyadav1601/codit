import Image from 'next/image'
import { Eye, Target } from 'lucide-react'

export function About() {
  return (
    <section id="about" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] shadow-xl">
              <Image
                src="/images/about-team.png"
                alt="CodeIt students and mentors collaborating in a classroom"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute -left-4 -top-4 -z-10 hidden h-24 w-24 rounded-2xl bg-brand/20 lg:block"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 -z-10 hidden h-32 w-32 rounded-2xl border-4 border-navy/10 lg:block"
            />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
              About CodeIt
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-navy text-balance sm:text-4xl">
              We believe in the power of coding to transform lives
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
              At CodeIt, our mission is to provide high-quality, practical, and
              industry-relevant education that prepares you for successful tech
              careers. We turn ambitious learners into confident, job-ready
              professionals.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand text-brand-foreground">
                  <Eye className="size-5" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-navy">
                  Our Vision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  To be a leading tech education platform that empowers learners
                  to innovate, build, and excel in the digital world.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <span className="flex size-11 items-center justify-center rounded-xl bg-navy text-navy-foreground">
                  <Target className="size-5" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-navy">
                  Our Mission
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  To deliver practical knowledge and real-world experience
                  through quality training, mentorship, and continuous support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
