import type { Metadata } from 'next'
import { courseCatalog } from '@/lib/course-data'
import { JsonLd } from '@/components/json-ld'
import { siteConfig } from '@/lib/site-config'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'
import { CourseCard } from '@/components/course-card'
import { Button } from '@/components/ui/button'
import { InnerPageHero } from '@/components/inner-page-hero'

export const metadata: Metadata = { title: 'Technology Courses', description: 'Explore Codit courses in frontend, backend, full stack, app development, UI/UX, SEO, data science and AI.', alternates: { canonical: '/courses' }, openGraph: { url: '/courses', title: 'Technology Courses | Codit', description: 'Explore practical, project-based technology courses at Codit in Hisar.' } }

export default function CoursesPage() {
  return <main className="bg-white overflow-hidden">
    <InnerPageHero badge="About Us" title={<>Explore Our <br />Professional Courses</>} description="At Codit, we believe that great careers are built through practical learning, expert mentorship, and real-world experience." ctaLabel="Request a call" accentMode="about" />
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Codit Technology Courses', itemListElement: courseCatalog.map((course, index) => ({ '@type': 'ListItem', position: index + 1, name: course.title, url: `${siteConfig.url}/courses/${course.slug}` })) }} />
    <Section className="relative pb-32 pt-8 sm:pt-12 lg:pb-40 overflow-hidden">
      <div aria-hidden="true" className="absolute -right-64 top-80 size-[520px] rounded-full bg-[radial-gradient(circle,rgba(223,122,15,.1),transparent_68%)] blur-2xl" />
      <Container className="relative">
        <SectionHeader eyebrow="Courses" title="What We Offer" description="Explore focused programs designed around practical tools, projects and career-ready skills." />
        <div className="mt-12 grid min-w-0 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {courseCatalog.map((course, index) => <CourseCard key={course.slug} course={course} priority={index < 3} variant="compact" />)}
        </div>
      </Container>
    </Section>
  </main>
}
