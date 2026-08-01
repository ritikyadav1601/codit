import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { WhyChooseUs } from '@/components/why-choose-us'
import { Courses } from '@/components/courses'
import { HomeContactCta } from '@/components/home-contact-cta'
import { Testimonials } from '@/components/testimonials'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <About />
      <WhyChooseUs />
      <Courses />
      <Testimonials />
      <HomeContactCta />
    </main>
  )
}
