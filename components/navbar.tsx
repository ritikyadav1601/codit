'use client'

import { useState } from 'react'
import { Menu } from 'lucide-react'
import Link from 'next/link'
import { Logo } from '@/components/logo'
import { cn } from '@/lib/utils'
import { Container } from '@/components/ui/container'
import { buttonVariants } from '@/components/ui/button'
import { MobileSidebar } from '@/components/mobile-sidebar'

const links = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Why Us', href: '/#why' },
  { label: 'Courses', href: '/courses' },
  { label: 'Contact', href: '/contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 h-18 border-b border-black/10 bg-white/95 backdrop-blur-md lg:h-[90px]">
        <Container className="flex h-full items-center justify-between">
          <Link
            href="/#home"
            aria-label="Codit home"
            className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]"
          >
            <Logo className="h-10 lg:h-11" />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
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
          </nav>

          <Link
            href="/contact"
            className={buttonVariants({
              className: 'hidden px-7 font-heading font-semibold lg:inline-flex',
            })}
          >
            Contact Us
          </Link>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex size-10 items-center justify-center rounded-lg text-[#0b1120] hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu className="size-5" />
          </button>
        </Container>
      </header>

      <MobileSidebar
        open={open}
        onClose={() => setOpen(false)}
        links={links.map((link, index) => ({ ...link, active: index === 0 }))}
      />
    </>
  )
}
