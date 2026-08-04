import type { Metadata } from 'next'
import Image from 'next/image'
import { Award, BriefcaseBusiness, CodeXml, GraduationCap, MessagesSquare, PanelsTopLeft, Plus } from 'lucide-react'
import { Container } from '@/components/ui/container'
import SectionTag from '@/components/ui/section-tag'
import { InnerPageHero } from '@/components/inner-page-hero'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn how Codit combines practical classes, real projects and expert mentorship to build career-ready technology skills.',
  alternates: { canonical: '/about' },
}

const values = [
  { title: 'Industry-Oriented Curriculum', icon: GraduationCap },
  { title: '100% Practical & Project-Based Learning', icon: CodeXml },
  { title: 'Expert Mentorship', icon: MessagesSquare },
  { title: 'Career Guidance & Interview Preparation', icon: BriefcaseBusiness },
  { title: 'Live Projects & Portfolio Development', icon: PanelsTopLeft },
  { title: 'Certificate on Course Completion', icon: Award },
]

const faqs = [
  ['What courses does Codit offer?', 'We offer industry-focused courses in Frontend Development, Backend Development, Full Stack Development, App Development, UI/UX Design, Digital Marketing, and Data Science & AI.'],
  ['How long are the courses?', 'Course duration varies by program and learning format. Contact our admissions team for the current schedule.'],
  ['How do I enroll in a course?', 'Choose your course and request a call. Our team will guide you through the batch schedule and enrollment process.'],
  ['What technologies will I learn?', 'Each course focuses on the modern tools used in that field, supported by practical assignments and portfolio projects.'],
  ['Will I receive a certificate after completing the course?', 'Yes. Learners who successfully complete their course receive a Codit course completion certificate.'],
  ['Are the classes online or offline?', 'Available learning modes depend on the course and batch. Contact us to find the best current option for you.'],
]

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white text-[#0b1120]">
      <InnerPageHero badge="About Us" title={<>Learn Today.<br />Build Tomorrow.</>} description="At Codit, we believe that great careers are built through practical learning, expert mentorship, and real-world experience." ctaLabel="Request a call" accentMode="about" />

      <section className="relative rounded-[28px] bg-[#080609] py-16 text-white sm:rounded-[36px] lg:py-24 overflow-hidden">
        <Image src="/images/about-values-bg.png" alt="" fill className="object-cover opacity-35" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_90%,rgba(223,122,15,.24),transparent_35%)]" />
        <Container className="relative">
          <div className="text-center">
            <SectionTag title="Values" />
            <h2 className="mt-5 font-heading text-[clamp(2rem,4vw,3.25rem)] font-medium">What Makes Us Different?</h2>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ title, icon: Icon }, index) => (
              <div key={title} className={`min-h-40 border-white/10 p-7 lg:p-9 ${index < 3 ? 'lg:border-b' : ''} ${index % 3 !== 2 ? 'lg:border-r' : ''} ${index < 4 ? 'max-lg:border-b' : ''}`}>
                <span className="flex size-10 items-center justify-center rounded-lg bg-[#df7a0f]/12 text-[#df7a0f]"><Icon className="size-5" /></span>
                <h3 className="mt-5 max-w-60 font-heading text-base font-medium leading-6 text-white/90">{title}</h3>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28 lg:py-36">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionTag title="Our Mission" />
            <h2 className="mt-5 font-heading text-[clamp(2.15rem,4vw,3.5rem)] font-medium leading-[1.18] tracking-tight">Building Skills.<br />Creating Careers.</h2>
            <p className="mt-6 max-w-xl leading-7 text-[#0b1120]/60">We don’t just teach coding—we help students become industry-ready professionals. Every course focuses on practical implementation, problem-solving, teamwork, and building real-world projects that strengthen your portfolio and boost your confidence.</p>
          </div>
          <div className="relative mx-auto aspect-4/3 w-full max-w-xl overflow-hidden rounded-[28px] bg-[#f7f7f8] shadow-card">
            <Image src="/images/our-mission.png" alt="Codit learners collaborating on a practical technology project" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28 lg:pb-36">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative mx-auto aspect-4/3 w-full max-w-xl overflow-hidden rounded-[28px] bg-[#f7f7f8] shadow-card lg:order-1">
            <Image src="/images/our-vision.png" alt="Modern technology learning and development workspace" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="lg:order-2">
            <SectionTag title="Our Vision" />
            <h2 className="mt-5 font-heading text-[clamp(2.15rem,4vw,3.5rem)] font-medium leading-[1.18] tracking-tight">Shaping the Future<br />of Tech Education</h2>
            <p className="mt-6 max-w-xl leading-7 text-[#0b1120]/60">We envision a future where every aspiring developer and designer has access to practical, industry-driven education that transforms potential into professional success. By combining expert mentorship, hands-on learning, and real-world projects, we aim to build a community of skilled innovators ready to solve tomorrow’s challenges.</p>
          </div>
        </Container>
      </section>

      <section className="rounded-[28px] bg-[#f6f6f8] py-16 sm:rounded-[36px] sm:py-24">
        <Container>
          <div className="text-center">
            <SectionTag title="Questions" />
            <h2 className="mt-5 font-heading text-[clamp(2rem,4vw,3.25rem)] font-medium">Frequently Asked Questions</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#0b1120]/55">Learn through practical classes, real projects and mentor guidance that prepare you for web, app, design, SEO, data and AI career paths.</p>
          </div>
          <div className="mx-auto mt-12 max-w-4xl space-y-3">
            {faqs.map(([question, answer], index) => (
              <details key={question} open={index === 0} className="group rounded-xl border border-black/5 bg-white px-5 shadow-[0_8px_24px_rgba(11,17,32,.035)]">
                <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between gap-5 py-4 font-heading text-sm font-medium marker:hidden">
                  {question}<Plus className="size-4 shrink-0 text-[#df7a0f] transition-transform group-open:rotate-45" />
                </summary>
                <p className="border-t border-black/5 pb-5 pt-4 text-sm leading-6 text-[#0b1120]/60">{answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </main>
  )
}
