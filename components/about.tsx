'use client'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'

const AboutCube = dynamic(() => import('@/components/about-cube'), { ssr: false })

export function AboutSection() {
  return <section id="about" className="relative mt-8 overflow-hidden rounded-[28px] bg-[#09070c] sm:rounded-[34px] lg:rounded-[40px]">
    <Image src="/figma/about-background-figma.webp" alt="" fill sizes="100vw" className="object-cover object-center opacity-62" />
    <div className="absolute inset-0 bg-black/58" />

    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%]" style={{ background: 'radial-gradient(ellipse at 82% 112%, rgba(223,122,15,.48) 0%, rgba(151,51,20,.22) 32%, rgba(55,15,24,.08) 55%, transparent 74%)' }} />

    <Container className="relative z-10 grid items-center gap-10 py-14 sm:py-18 md:grid-cols-[.72fr_1fr] md:gap-14 lg:gap-24 lg:py-24">
      <div className="order-1 flex min-w-0 items-center justify-center md:order-0"><AboutCube /></div>
      <div className="order-2 mx-auto w-full max-w-150 text-left md:order-0 md:mx-0">

        <span className="inline-flex rounded-full border border-[#df7a0f]/85 bg-[#df7a0f]/12 px-5 py-2 font-sans text-[10px] font-bold uppercase leading-none tracking-[.24em] text-white/70 shadow-[0_0_22px_rgba(223,122,15,.1)]">ABOUT COD IT</span>

        <h2 className="mt-6 bg-[linear-gradient(92deg,#ffffff_0%,#ffffff_62%,#fff0e2_82%,#DF7A0F_100%)] bg-clip-text font-heading text-[clamp(2.25rem,4vw,3.35rem)] font-bold leading-[1.08] tracking-tight text-transparent lg:whitespace-nowrap">Learn. Build. Succeed<span style={{ color: '#df7a0f', WebkitTextFillColor: '#df7a0f' }}>.</span></h2>
        <p className="mt-6 max-w-135 font-sans text-sm italic leading-[1.55] text-white/65 sm:text-base">Learn through practical classes, real projects and mentor guidance that prepare you for web, app, design, SEO, data and AI career paths.</p>
        <Button href="/courses" variant="outline" className="mt-8 min-w-30 border-[#df7a0f] bg-[#170b0d]/45 px-6 text-[#f29432] shadow-[0_0_24px_rgba(223,122,15,.12)]">Learn More</Button>
      </div>
    </Container>
  </section>
}
