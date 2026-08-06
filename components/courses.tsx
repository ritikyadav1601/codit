import { Container } from '@/components/ui/container'
import { getCourses } from '@/lib/sanity-content'
import SectionTag from './ui/section-tag'
import { CourseCard } from './course-card'

export async function Courses() {
  const courses = await getCourses()
  return (
    <section id="courses" className="relative overflow-hidden bg-white py-16 text-[#0b1120] sm:py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-80 top-10 size-150 rounded-full bg-[radial-gradient(circle,rgba(223,122,15,.12),transparent_68%)] blur-2xl"
      />
      <Container className="relative">
        <div className="mx-auto flex max-w-[720px] flex-col items-center text-center">
          <SectionTag title="Courses" />
          <h2 className="mt-4 font-heading text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.2] tracking-[-.02em]">
            Choose Your Career Path
          </h2>
          <p className="mt-2 max-w-[640px] font-heading text-sm leading-6 text-black/70 sm:text-base">
            Explore focused programs designed around practical tools, projects and career-ready skills.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-7">
          {courses.map((course, index) => <CourseCard key={course.slug} course={course} priority={index < 3} variant="compact" />)}
        </div>
      </Container>
    </section>
  )
}
