import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CourseHero } from '@/components/course-detail/course-hero'
import { RelatedCourses } from '@/components/course-detail/related-courses'
import { getCourse, getCourses } from '@/lib/sanity-content'
import { JsonLd } from '@/components/json-ld'
import { siteConfig } from '@/lib/site-config'
import { CourseOverview } from '@/components/course-detail/course-overview'
import { ModuleList } from '@/components/course-detail/module-list'
import { ProjectsSection } from '@/components/course-detail/projects-section'
import { SkillsSection } from '@/components/course-detail/skills-section'
import { TechnologyStack } from '@/components/course-detail/technology-stack'
import { CourseCta } from '@/components/course-detail/course-cta'

type CoursePageProps = {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  return (await getCourses()).map((course) => ({
    slug: course.slug,
  }))
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { slug } = await params
  const course = await getCourse(slug)

  if (!course) {
    return {
      title: 'Course Not Found',
      robots: { index: false, follow: false },
    }
  }

  return {
    title: course.title + ' Course',
    description: course.metaDescription,
    alternates: { canonical: `/courses/${course.slug}` },
    openGraph: {
      type: 'website',
      url: `/courses/${course.slug}`,
      title: course.metaTitle,
      description: course.metaDescription,
    },
  }
}

export default async function CourseDetailPage({ params }: CoursePageProps) {
  const { slug } = await params
  const [course, courses] = await Promise.all([getCourse(slug), getCourses()])

  if (!course) {
    notFound()
  }

  return (
    <main className="bg-white text-navy">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: course.title,
          description: course.overview,
          url: `${siteConfig.url}/courses/${course.slug}`,
          provider: {
            '@type': 'EducationalOrganization',
            '@id': `${siteConfig.url}/#organization`,
            name: siteConfig.name,
            sameAs: siteConfig.url,
          },
          teaches: course.outcomes,
          syllabusSections: course.modules.map((module) => ({
            '@type': 'Syllabus',
            name: module.title,
          })),
          inLanguage: 'en-IN',
        }}
      />
      <CourseHero course={course} />
      <CourseOverview overview={course.overview} />
      <ModuleList modules={course.modules} />
      <ProjectsSection course={course} />
      <SkillsSection course={course} />
      <TechnologyStack technologies={course.technologies} />
      <CourseCta course={course} />
      <RelatedCourses course={course} courses={courses} />
    </main>
  )
}
