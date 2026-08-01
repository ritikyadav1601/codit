import type { Metadata } from 'next'
import { courseCatalog } from '@/lib/course-data'
import { JsonLd } from '@/components/json-ld'
import { siteConfig } from '@/lib/site-config'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'
import { CourseCard } from '@/components/course-card'

export const metadata: Metadata = { title: 'Technology Courses', description: 'Explore Codit courses in frontend, backend, full stack, app development, UI/UX, SEO, data science and AI.', alternates: { canonical: '/courses' }, openGraph: { url: '/courses', title: 'Technology Courses | Codit', description: 'Explore practical, project-based technology courses at Codit in Hisar.' } }

export default function CoursesPage() {
  return <main className="bg-white text-navy">
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Codit Technology Courses', itemListElement: courseCatalog.map((course, index) => ({ '@type': 'ListItem', position: index + 1, name: course.title, url: `${siteConfig.url}/courses/${course.slug}` })) }} />
    <Section className="bg-[#f6f5f8] py-14 sm:py-20"><Container><SectionHeader eyebrow="Codit Courses" title="Build the skills for your next technology role." description="Compare available programs, review the main stack and choose the path that matches your goals." /></Container></Section>
    <Section><Container className="grid gap-8 lg:gap-12">{courseCatalog.map((course, index) => <CourseCard key={course.slug} course={course} priority={index === 0} />)}</Container></Section>
  </main>
}
