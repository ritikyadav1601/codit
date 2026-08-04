import type { Course } from '@/lib/course-data'
import { courseCatalog } from '@/lib/course-data'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { CourseCard } from '@/components/course-card'

export function RelatedCourses({ course }: { course: Course }) {
  const related = courseCatalog.filter((item) => item.slug !== course.slug).slice(0, 3)
  return <Section><Container><h2 className="font-heading text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.5] text-navy">Other Courses</h2><p className="mt-2 max-w-xl text-sm leading-6 text-black/65 sm:text-base">Explore focused programs designed around practical tools, projects and career-ready skills.</p><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map((item) => <CourseCard key={item.slug} course={item} variant="compact" />)}</div></Container></Section>
}
