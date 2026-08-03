'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { Container } from '@/components/ui/container'

const AboutCube = dynamic(() => import('@/components/about-cube'), { ssr: false })

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useEffect(() => { if (!sectionRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; gsap.registerPlugin(ScrollTrigger); const context = gsap.context(() => { gsap.from('.about-copy > *', { opacity: 0, y: 24, duration: .8, stagger: .14, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 76%', once: true } }) }, sectionRef); return () => context.revert() }, [])
  return <section ref={sectionRef} id="about" className="relative mt-8 min-h-145 overflow-hidden rounded-[28px] bg-[#09070c] sm:rounded-[34px] lg:min-h-180 lg:rounded-[40px]">
    <Image src="/figma/about-background-figma.webp" alt="" fill sizes="100vw" className="object-cover object-center opacity-62" />
    <div className="absolute inset-0 bg-black/58" />
    <Container className="relative z-10 grid min-h-145 items-center gap-8 py-12 sm:py-14 md:grid-cols-[.78fr_1fr] md:gap-12 lg:min-h-180 lg:gap-24 lg:py-18">
      <div className="order-1 flex min-w-0 items-center justify-center md:order-none"><AboutCube /></div>
      <div className="about-copy order-2 mx-auto max-w-111 text-center md:order-none md:mx-0 md:text-left">
        <span className="inline-flex rounded-full border border-[#df7a0f] bg-[#df7a0f]/10 px-7 py-2 font-sans text-xs font-bold uppercase leading-4 tracking-[.18em] text-white/70">ABOUT COD IT</span>
        <h2 className="mt-5 font-heading text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.5] text-white">Learn. Build.<br />Succeed<span className="text-[#df7a0f]">.</span></h2>
        <p className="mt-4 font-heading text-sm leading-6 text-white/70 sm:text-base">Learn through practical classes, real projects and mentor guidance that prepare you for web, app, design, SEO, data and AI career paths.</p>
      </div>
    </Container>
  </section>
}
