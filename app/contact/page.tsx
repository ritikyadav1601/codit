import type { Metadata } from 'next'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'

export const metadata: Metadata = {
  title: 'Contact Us | CodeIt',
  description:
    'Contact CodeIt to book a free demo, ask about courses, and choose the right learning mode.',
}

export default function ContactPage() {
  return (
      <main className="bg-[#0B1120]">
        <Contact />
      </main>
  )
}
