import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from './container'
import { buttonVariants } from './button'
import { cn } from '@/lib/utils'

type Props = { eyebrow?: string; title: string; description: string; primaryHref: string; primaryLabel: string; secondaryHref?: string; secondaryLabel?: string }

export function CTASection({ eyebrow = 'Ready to Start?', title, description, primaryHref, primaryLabel, secondaryHref, secondaryLabel }: Props) {
  return <section className="py-12 sm:py-16">
    <Container>
      <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#fef5ee] p-6 shadow-xl shadow-black/15 sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-10">
        <div className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-brand/10 blur-3xl" />

        <div className="relative max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
          <h2 className="mt-3 font-heading text-2xl font-bold leading-tight text-black sm:text-3xl">{title}</h2>
          <p className="mt-3 text-sm leading-6 text-black/65 sm:text-base">{description}</p></div>
        <div className="relative mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
          <Link href={primaryHref} className={buttonVariants({ size: 'lg', className: 'min-h-12 px-6 font-semibold text-black' })}>{primaryLabel}<ArrowRight className="size-4" /></Link>
          {secondaryHref && secondaryLabel && <Link href={secondaryHref} className={buttonVariants({ variant: 'outline', size: 'lg', className: 'min-h-12 border-black/15 bg-transparent px-6 font-semibold text-black hover:border-brand hover:bg-brand/10' })}>{secondaryLabel}</Link>}
        </div>
      </div>
    </Container>
  </section>
}
