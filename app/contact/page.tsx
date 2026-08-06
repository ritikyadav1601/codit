import type { Metadata } from 'next'
import { Contact } from '@/components/contact'
import { getCourses } from '@/lib/sanity-content'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Codit to book a free demo, ask about courses, and choose the right learning mode.',
  alternates: { canonical: '/contact' },
  openGraph: {
    url: '/contact',
    title: 'Contact Codit | Book a Free Course Demo',
    description: 'Contact Codit in Hisar for course guidance, batch details and a free demo.',
  },
}

type ContactPageProps = {
  searchParams?: Promise<{
    course?: string | string[]
  }>
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams
  const course =
    typeof params?.course === 'string' ? params.course : params?.course?.[0]
  const courseOptions = (await getCourses()).map(({ slug, title }) => ({ slug, title }))

  return (
    <main className="bg-white">
      <Contact initialCourseSlug={course} courseOptions={courseOptions} />
    </main>
  )
}
