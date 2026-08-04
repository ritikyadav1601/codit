import { Hero } from '@/components/hero'
import { AboutSection } from '@/components/about'
import { WhyChooseUs } from '@/components/why-choose-us'
import { Courses } from '@/components/courses'
import { Testimonials } from '@/components/testimonials'

export default function Page() {
  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <Hero />
      <AboutSection />
      <WhyChooseUs />
      <Courses />
      <Testimonials />
    </main>
  )
}
