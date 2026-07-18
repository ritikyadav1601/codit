import { Logo } from '@/components/logo'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Why Us', href: '#why' },
  { label: 'Courses', href: '#courses' },
  { label: 'Fees', href: '#fees' },
  { label: 'Contact', href: '#contact' },
]

export function Footer() {
  return (
    <footer className="border-t border-navy-foreground/10 bg-navy text-navy-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-10 sm:px-6 md:flex-row md:justify-between lg:px-8">
        <Logo variant="light" withTagline />

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-navy-foreground/70 transition-colors hover:text-brand"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <p className="text-sm text-navy-foreground/60">
          © {new Date().getFullYear()} CodeIt. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
