import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { TechnologyStrip } from '@/components/technology-strip'
import { About } from '@/components/about'
import { WhyChooseUs } from '@/components/why-choose-us'
import { Courses } from '@/components/courses'
import { HomeContactCta } from '@/components/home-contact-cta'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <TechnologyStrip />
      <About />
      <WhyChooseUs />
      <Courses />
      <HomeContactCta />
    </main>
  )
}
