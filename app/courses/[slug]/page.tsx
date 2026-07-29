import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CourseCta } from '@/components/course-detail/course-cta'
import { CourseHero } from '@/components/course-detail/course-hero'
import { CourseOverview } from '@/components/course-detail/course-overview'
import { ModuleList } from '@/components/course-detail/module-list'
import { ProjectsSection } from '@/components/course-detail/projects-section'
import { SkillsSection } from '@/components/course-detail/skills-section'
import { TechnologyStack } from '@/components/course-detail/technology-stack'
import { courseCatalog, getCourseBySlug } from '@/lib/course-data'

type CoursePageProps = {
  params: Promise<{
    slug: string
  }>
}

export function generateStaticParams() {
  return courseCatalog.map((course) => ({
    slug: course.slug,
  }))
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { slug } = await params
  const course = getCourseBySlug(slug)

  if (!course) {
    return {
      title: 'Course Not Found | CodeIt',
    }
  }

  return {
    title: course.metaTitle,
    description: course.metaDescription,
  }
}

export default async function CourseDetailPage({ params }: CoursePageProps) {
  const { slug } = await params
  const course = getCourseBySlug(slug)

  if (!course) {
    notFound()
  }

  return (
    <main className="bg-[#0B1120] text-white">
      <CourseHero course={course} />
      <CourseOverview overview={course.overview} />
      <TechnologyStack technologies={course.technologies} />
      <ModuleList modules={course.modules} />
      <ProjectsSection projects={course.projects} />
      <SkillsSection outcomes={course.outcomes} />
      <CourseCta course={course} />
    </main>
  )
}
