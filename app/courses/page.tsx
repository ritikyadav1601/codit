import type { Metadata } from 'next'
import { courseCatalog } from '@/lib/course-data'
import { JsonLd } from '@/components/json-ld'
import { siteConfig } from '@/lib/site-config'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'
import { CourseCard } from '@/components/course-card'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = { title: 'Technology Courses', description: 'Explore Codit courses in frontend, backend, full stack, app development, UI/UX, SEO, data science and AI.', alternates: { canonical: '/courses' }, openGraph: { url: '/courses', title: 'Technology Courses | Codit', description: 'Explore practical, project-based technology courses at Codit in Hisar.' } }

export default function CoursesPage() {
  return <main className="bg-white text-navy">
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Codit Technology Courses', itemListElement: courseCatalog.map((course, index) => ({ '@type': 'ListItem', position: index + 1, name: course.title, url: `${siteConfig.url}/courses/${course.slug}` })) }} />
    <Section className="relative min-h-125 overflow-hidden py-18 sm:py-24">
      <div aria-hidden="true" className="absolute -left-52 -bottom-47.5 size-115 rounded-full bg-[radial-gradient(circle,rgba(223,122,15,.14),transparent_67%)] blur-2xl" />
      <div aria-hidden="true" className="absolute -right-44 top-[-170px] size-[440px] rounded-full bg-[radial-gradient(circle,rgba(223,122,15,.16),transparent_67%)] blur-2xl" />
      <Container className="relative flex flex-col items-center text-center">
        <SectionHeader eyebrow="Our Courses" title="Explore Our Professional Courses" description="At Codit, we believe that great careers are built through practical learning, expert mentorship, and real-world experience." />
        <Button href="/contact" className="mt-8 min-w-[154px] shadow-brand">Request a call</Button>
        <span aria-hidden="true" className="absolute left-[110px] top-46.25 hidden size-11 bg-[#f1eeea] lg:block" style={{ clipPath: 'polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)' }} />
        <span aria-hidden="true" className="absolute right-[120px] top-3.75 hidden size-12 bg-[#f1eeea] lg:block" style={{ clipPath: 'polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)' }} />
      </Container>
    </Section>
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
