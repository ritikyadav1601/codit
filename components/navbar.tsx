'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { Logo } from '@/components/logo'
import { cn } from '@/lib/utils'
import { Container } from '@/components/ui/container'
import { buttonVariants } from '@/components/ui/button'

const links = [
  { label: 'Home', href: '/#home' },
  { label: 'About Us', href: '/#about' },
  { label: 'Why Us', href: '/#why' },
  { label: 'Courses', href: '/courses' },
  { label: 'Contact', href: '/contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 h-18 border-b border-black/10 bg-white lg:h-22.5">
      <Container className="flex h-full items-center justify-between" role="navigation" aria-label="Primary navigation">
        <Link href="/#home" aria-label="Codit home" className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]">
          <Logo className="lg:h-15 lg:w-29 lg:text-[41px]" />
        </Link>

        <div className="hidden items-center gap-10 lg:flex">
          {links.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'rounded-sm font-heading text-base transition-colors hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]',
                index === 0 ? 'font-semibold text-[#0b1120]' : 'font-normal text-[#0b1120]/70',
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link href="/contact" className={buttonVariants({ className: 'hidden! px-7 font-heading font-semibold lg:inline-flex!' })}>
          Contact Us
        </Link>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex size-11 items-center justify-center rounded-lg text-[#0b1120] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </Container>

      <div className={cn('fixed inset-0 top-18 z-40 bg-[#0b1120]/25 transition-opacity lg:hidden', open ? 'opacity-100' : 'pointer-events-none opacity-0')} onClick={() => setOpen(false)} aria-hidden="true" />
      <nav id="mobile-navigation" aria-label="Mobile navigation" className={cn('absolute inset-x-0 top-full z-50 border-b border-black/10 bg-white px-5 py-5 shadow-xl transition-all lg:hidden', open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0')}>
        <div className="mx-auto flex max-w-lg flex-col gap-1">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="rounded-lg px-4 py-3 font-heading text-base text-[#0b1120]/75 hover:bg-[#df7a0f]/10 hover:text-[#df7a0f]">
              {link.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="mt-3 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#df7a0f] px-6 font-heading text-base font-semibold text-white">
            Contact Us
          </Link>
        </div>
      </nav>
    </header>
  )
}
