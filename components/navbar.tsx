'use client'

import { useEffect, useRef, useState } from 'react'
import { BarChart3, ChevronDown, Code2, Database, LayoutGrid, Menu, Search, Smartphone, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Logo } from '@/components/logo'
import { cn } from '@/lib/utils'
import { Container } from '@/components/ui/container'
import { buttonVariants } from '@/components/ui/button'
import { MobileSidebar } from '@/components/mobile-sidebar'

const links = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Blog', href: '/blog' },
]

const courseLinks = [
  { label: 'Frontend Development', href: '/courses/frontend-development', icon: Code2 },
  { label: 'Backend Development', href: '/courses/backend-development', icon: Database },
  { label: 'Full Stack Development', href: '/courses/full-stack-development', icon: LayoutGrid },
  { label: 'App Development', href: '/courses/app-development', icon: Smartphone },
  { label: 'UI/UX Designing', href: '/courses/ui-ux-design', icon: Sparkles },
  { label: 'Digital Marketing', href: '/courses/seo-and-growth', icon: Search },
  { label: 'Data Science and AI', href: '/courses/data-science-and-ai', icon: BarChart3 },
]

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [coursesOpen, setCoursesOpen] = useState(false)
  const coursesRef = useRef<HTMLDivElement>(null)
  const coursesLinkRef = useRef<HTMLAnchorElement>(null)
  const courseMenuRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const cancelClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
  }

  const openCourses = () => {
    cancelClose()
    setCoursesOpen(true)
  }

  const scheduleClose = () => {
    cancelClose()
    closeTimerRef.current = setTimeout(() => setCoursesOpen(false), 180)
  }

  useEffect(() => {
    if (!coursesOpen) return
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent && event.key !== 'Escape') return
      if (event instanceof MouseEvent && coursesRef.current?.contains(event.target as Node)) return
      cancelClose()
      setCoursesOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', close)
      cancelClose()
    }
  }, [coursesOpen])

  return (
    <>
      <header className="sticky top-0 z-50 h-16 border-b border-black/10 bg-white/95 backdrop-blur-md sm:h-[72px] lg:h-[90px]">
        <Container className="flex h-full items-center justify-between">
          <Link
            href="/"
            aria-label="Codit home"
            className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]"
          >
            <Logo className="h-8 sm:h-9 lg:h-10" />
          </Link>

          <nav className="hidden items-center gap-10 lg:flex" aria-label="Primary navigation">
            {links.slice(0, 2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'rounded-sm font-heading text-base transition-colors hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]',
                  pathname === link.href ? 'font-semibold text-[#0b1120]' : 'font-normal text-[#0b1120]/65',
                )}
              >
                {link.label}
              </Link>
            ))}

            <div
              ref={coursesRef}
              className="relative flex items-center"
              onMouseEnter={openCourses}
              onMouseLeave={scheduleClose}
              onFocusCapture={openCourses}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) scheduleClose()
              }}
            >
              <Link
                ref={coursesLinkRef}
                href="/courses"
                aria-haspopup="menu"
                aria-expanded={coursesOpen}
                className={cn('flex min-h-11 items-center rounded-sm font-heading text-base transition-colors hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]', pathname.startsWith('/courses') ? 'font-semibold text-[#0b1120]' : 'text-[#0b1120]/65')}
              >
                Courses
              </Link>
              <button
                type="button"
                onClick={() => setCoursesOpen((value) => !value)}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown') {
                    event.preventDefault()
                    openCourses()
                    requestAnimationFrame(() => courseMenuRef.current?.querySelector<HTMLAnchorElement>('a[role="menuitem"]')?.focus())
                  }
                }}
                className="ml-0.5 inline-flex size-10 items-center justify-center rounded-sm text-[#0b1120]/65 hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]"
                aria-expanded={coursesOpen}
                aria-haspopup="menu"
                aria-label="Toggle course menu"
              >
                <ChevronDown className={cn('size-4 transition-transform duration-200', coursesOpen && 'rotate-180')} />
              </button>

              <div
                className={cn(
                  'absolute left-1/2 top-[calc(100%+18px)] w-[630px] -translate-x-1/2 rounded-[20px] border border-[#df7a0f] bg-white p-6 shadow-[0_20px_55px_rgba(11,17,32,.16)] transition duration-200',
                  coursesOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0',
                )}
                role="menu"
                aria-label="Courses"
                ref={courseMenuRef}
                onKeyDown={(event) => {
                  const items = Array.from(event.currentTarget.querySelectorAll<HTMLAnchorElement>('a[role="menuitem"]'))
                  const index = items.indexOf(document.activeElement as HTMLAnchorElement)
                  if (event.key === 'ArrowDown') { event.preventDefault(); items[(index + 1) % items.length]?.focus() }
                  if (event.key === 'ArrowUp') { event.preventDefault(); items[(index - 1 + items.length) % items.length]?.focus() }
                  if (event.key === 'Home') { event.preventDefault(); items[0]?.focus() }
                  if (event.key === 'End') { event.preventDefault(); items.at(-1)?.focus() }
                  if (event.key === 'Escape') { event.preventDefault(); setCoursesOpen(false); coursesLinkRef.current?.focus() }
                }}
              >
                <div className="grid grid-cols-3 gap-x-7 gap-y-5">
                  {courseLinks.map(({ label, href, icon: Icon }) => (
                    <Link
                      key={href}
                      href={href}
                      role="menuitem"
                      onClick={() => setCoursesOpen(false)}
                      className="group flex min-h-11 items-center gap-2 rounded-lg font-heading text-[13px] font-semibold text-[#0b1120] outline-none transition-colors hover:text-[#df7a0f] focus-visible:ring-2 focus-visible:ring-[#df7a0f]"
                    >
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#fff0df] text-[#ef7d1a] transition-colors group-hover:bg-[#ffe4c4]">
                        <Icon className="size-4" strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span>{label}</span>
                    </Link>
                  ))}
                  <Link
                    href="/courses"
                    role="menuitem"
                    onClick={() => setCoursesOpen(false)}
                    className="col-span-3 flex min-h-11 items-center justify-center gap-2 rounded-lg border-t border-black/8 pt-4 font-heading text-[13px] font-semibold text-[#df7a0f] outline-none hover:text-[#bd640b] focus-visible:ring-2 focus-visible:ring-[#df7a0f]"
                  >
                    View All Courses <ChevronDown className="size-4 -rotate-90" />
                  </Link>
                </div>
              </div>
            </div>

            {links.slice(2).map((link) => (
              <Link key={link.href} href={link.href} className={cn('rounded-sm font-heading text-base transition-colors hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]', pathname === link.href ? 'font-semibold text-[#0b1120]' : 'font-normal text-[#0b1120]/65')}>
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            className={buttonVariants({
              className: 'hidden! h-12 rounded-lg px-9 font-heading text-base font-semibold lg:inline-flex!',
            })}
          >
            Contact Us
          </Link>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex size-11 items-center justify-center rounded-lg text-[#0b1120] hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] lg:hidden"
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
        links={links.map((link) => ({ ...link, active: pathname === link.href }))}
        courses={courseLinks.map(({ label, href }) => ({ label, href }))}
        coursesActive={pathname.startsWith('/courses')}
      />
    </>
  )
}
