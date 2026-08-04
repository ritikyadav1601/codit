'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronDown, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { cn } from '@/lib/utils'

type MobileSidebarProps = {
    open: boolean
    onClose: () => void
    links: Array<{ label: string; href: string; active?: boolean }>
    courses?: Array<{ label: string; href: string }>
    coursesActive?: boolean
}

export function MobileSidebar({ open, onClose, links, courses = [], coursesActive = false }: MobileSidebarProps) {
    const sidebarRef = useRef<HTMLDivElement>(null)
    const [coursesOpen, setCoursesOpen] = useState(false)

    useEffect(() => {
        if (!open) return

        const previouslyFocused = document.activeElement as HTMLElement | null
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose()
        }

        window.addEventListener('keydown', closeOnEscape)

        // Focus trap
        const focusableElements = sidebarRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled])',
        )
        const firstElement = focusableElements?.[0]
        const lastElement = focusableElements?.[focusableElements.length - 1]

        firstElement?.focus()

        const trapFocus = (event: KeyboardEvent) => {
            if (event.key !== 'Tab') return

            if (event.shiftKey) {
                if (document.activeElement === firstElement) {
                    event.preventDefault()
                    lastElement?.focus()
                }
            } else {
                if (document.activeElement === lastElement) {
                    event.preventDefault()
                    firstElement?.focus()
                }
            }
        }

        document.addEventListener('keydown', trapFocus)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', closeOnEscape)
            document.removeEventListener('keydown', trapFocus)
            previouslyFocused?.focus()
        }
    }, [open, onClose])

    return (
        <>
            {/* Backdrop */}
            <div
                className={cn(
                    'fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden',
                    open ? 'opacity-100' : 'pointer-events-none opacity-0',
                )}
                onClick={onClose}
                aria-hidden="true"
            />

            {/* Sidebar */}
            <aside
                ref={sidebarRef}
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation"
                aria-hidden={!open}
                className={cn(
                    'fixed left-0 top-0 z-50 flex h-full w-[min(84vw,320px)] flex-col bg-white shadow-2xl transition-transform duration-300 lg:hidden',
                    open ? 'translate-x-0' : '-translate-x-full',
                )}
            >
                <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
                    <Link href="/" onClick={onClose} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] rounded-sm">
                        <Logo />
                    </Link>
                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex size-10 items-center justify-center rounded-lg text-[#0b1120] hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]"
                        aria-label="Close menu"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                <nav className="flex flex-1 flex-col overflow-y-auto px-4 py-6">
                    <div className="flex flex-col gap-1">
                        {links.slice(0, -1).map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={onClose}
                                className={cn(
                                    'rounded-lg px-4 py-3 font-heading text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]',
                                    link.active
                                        ? 'bg-[#df7a0f]/10 font-semibold text-[#df7a0f]'
                                        : 'text-[#0b1120]/75 hover:bg-[#df7a0f]/5 hover:text-[#df7a0f]',
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className={cn('flex items-center rounded-lg hover:bg-[#df7a0f]/5 hover:text-[#df7a0f]', coursesActive ? 'bg-[#df7a0f]/10 font-semibold text-[#df7a0f]' : 'text-[#0b1120]/75')}>
                            <Link href="/courses" onClick={onClose} className="flex min-h-12 flex-1 items-center rounded-l-lg px-4 py-3 font-heading text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]">Courses</Link>
                            <button
                                type="button"
                                onClick={() => setCoursesOpen((value) => !value)}
                                className="inline-flex size-12 shrink-0 items-center justify-center rounded-r-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]"
                                aria-expanded={coursesOpen}
                                aria-controls="mobile-course-links"
                                aria-label="Toggle course links"
                            >
                                <ChevronDown className={cn('size-4 transition-transform duration-200', coursesOpen && 'rotate-180')} />
                            </button>
                        </div>
                        <div id="mobile-course-links" className={cn('grid overflow-hidden transition-[grid-template-rows] duration-200', coursesOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                            <div className="min-h-0">
                                <div className="ml-4 flex flex-col border-l border-[#df7a0f]/25 pl-2">
                                    {courses.map((course) => (
                                        <Link key={course.href} href={course.href} onClick={onClose} className="rounded-lg px-4 py-2.5 font-heading text-sm text-[#0b1120]/70 hover:bg-[#df7a0f]/5 hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]">
                                            {course.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                        {links.slice(-1).map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={onClose}
                                className="rounded-lg px-4 py-3 font-heading text-base text-[#0b1120]/75 transition-colors hover:bg-[#df7a0f]/5 hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <Link
                        href="/contact"
                        onClick={onClose}
                        className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#df7a0f] px-6 font-heading text-base font-semibold text-white shadow-[0_0_24px_rgba(223,122,15,0.3)] transition-all hover:bg-[#c96d0d] hover:shadow-[0_0_32px_rgba(223,122,15,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2"
                    >
                        Contact Us
                    </Link>
                </nav>
            </aside>
        </>
    )
}
