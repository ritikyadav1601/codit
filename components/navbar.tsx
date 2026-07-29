'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { cn } from '@/lib/utils'
import Link from 'next/link'

const links = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Why Us', href: '/#why' },
  { label: 'Courses', href: '/courses' },
  { label: 'Contact', href: '/contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) {
      return
    }

    const previousOverflow = document.body.style.overflow
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const solid = scrolled || open
  const mobileTabIndex = open ? undefined : -1

  return (
    <>
      <header
        className={cn(
          'sticky inset-x-0 top-0 z-50 border-b transition-all duration-300',
          solid
            ? 'border-white/10 bg-[#0B1120]/95 shadow-lg shadow-black/15 backdrop-blur-md'
            : 'border-transparent bg-transparent',
        )}
      >
        <nav className="mx-auto flex max-w-300 items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/#home"
            aria-label="Codit home"
            className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
          >
            <Logo variant="light" />
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative rounded-sm py-2 text-sm font-semibold text-slate-200 transition-colors hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
              >
                {link.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-0.5 scale-x-0 rounded-full bg-[#df7a0f] transition-transform duration-200 group-hover:scale-x-100" />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden min-h-10 items-center rounded-md bg-[#df7a0f] px-4 py-2 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120] sm:inline-flex"
            >
              Book Free Demo
            </Link>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex size-10 items-center justify-center rounded-md border border-white/15 text-white transition-colors hover:border-[#df7a0f] hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120] lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </header>

      <div
        className={cn(
          'fixed inset-0 z-[80] bg-[#020617]/70 transition-opacity duration-200 lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />

      <aside
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={cn(
          'fixed inset-y-0 left-0 z-[90] flex h-dvh w-[min(82vw,20rem)] flex-col overflow-y-auto border-r border-white/10 bg-[#08101f] px-4 py-4 shadow-2xl shadow-black/50 transition-transform duration-300 ease-out lg:hidden',
          open ? 'translate-x-0' : 'pointer-events-none -translate-x-full',
        )}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <Link
            href="/#home"
            aria-label="Codit home"
            onClick={() => setOpen(false)}
            tabIndex={mobileTabIndex}
            className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
          >
            <Logo variant="light" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen(false)}
            tabIndex={mobileTabIndex}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-white/15 text-white transition-colors hover:border-[#df7a0f] hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
            aria-label="Close menu"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="mt-5 flex flex-col gap-1" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              tabIndex={mobileTabIndex}
              className="rounded-md px-3 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/5 hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          onClick={() => setOpen(false)}
          tabIndex={mobileTabIndex}
          className="mt-5 inline-flex min-h-11 items-center justify-center rounded-md bg-[#df7a0f] px-4 py-2.5 text-center text-sm font-bold text-white transition-colors hover:bg-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120] sm:hidden"
        >
          Book Free Demo
        </Link>
      </aside>
    </>
  )
}
