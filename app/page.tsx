import { Hero } from '@/components/hero'
import { AboutSection } from '@/components/about'
import { WhyChooseUs } from '@/components/why-choose-us'
import { Courses } from '@/components/courses'
import { TestimonialsSection } from '@/components/testimonials-section'

export default function Page() {
  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <Hero />
      <AboutSection />
      <WhyChooseUs />
      <Courses />
      <TestimonialsSection />
    </main>
  )
}
