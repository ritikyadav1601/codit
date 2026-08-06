'use client'

import { usePathname } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { SchedulePopup } from '@/components/schedule-popup'
import { HomeContactCta } from '@/components/home-contact-cta'

export function SiteShell({ children, courseNames }: { children: React.ReactNode; courseNames: string[] }) {
  const pathname = usePathname()
  if (pathname.startsWith('/studio') || pathname.startsWith('/admin')) return children

  return <><Navbar />{children}<HomeContactCta /><Footer /><SchedulePopup courseNames={courseNames} /></>
}
