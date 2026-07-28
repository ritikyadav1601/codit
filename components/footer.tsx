import { Logo } from '@/components/logo'
import Link from 'next/link'

const links = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Why Us', href: '/#why' },
  { label: 'Courses', href: '/courses' },
  { label: 'Contact', href: '/contact' },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B1120] text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-6 px-4 py-9 sm:px-6 md:flex-row md:justify-between lg:px-8">
        <Logo variant="light" withTagline />

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-300 transition-colors hover:text-[#FDBA74]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="text-sm text-slate-400">
          Copyright {new Date().getFullYear()} CodeIt. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
