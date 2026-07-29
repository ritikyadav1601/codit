import type { Metadata } from 'next'
import { Contact } from '@/components/contact'

export const metadata: Metadata = {
  title: 'Contact Us | Codit',
  description:
    'Contact Codit to book a free demo, ask about courses, and choose the right learning mode.',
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

  return (
    <main className="bg-[#0B1120]">
      <Contact initialCourseSlug={course} />
    </main>
  )
}
