import { Logo } from '@/components/logo'
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from '@/components/social-icons'
import { Mail, MapPin, Phone } from 'lucide-react'
import Link from 'next/link'

const SOCIAL_URL_PLACEHOLDERS = {
  instagram: 'https://example.com/codeit-instagram-placeholder',
  facebook: 'https://example.com/codeit-facebook-placeholder',
  linkedin: 'https://example.com/codeit-linkedin-placeholder',
  youtube: 'https://example.com/codeit-youtube-placeholder',
} as const

const quickLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Why Us', href: '/#why' },
  { label: 'Courses', href: '/courses' },
  { label: 'Contact', href: '/contact' },
]

const popularCourses = [
  { label: 'Frontend Development', href: '/courses/frontend-development' },
  { label: 'Full Stack Development', href: '/courses/full-stack-development' },
  { label: 'App Development', href: '/courses/app-development' },
  { label: 'UI/UX Design', href: '/courses/ui-ux-design' },
  { label: 'Data Science and AI', href: '/courses/data-science-and-ai' },
]

const socialLinks = [
  {
    label: 'Instagram',
    href: SOCIAL_URL_PLACEHOLDERS.instagram,
    icon: InstagramIcon,
  },
  {
    label: 'Facebook',
    href: SOCIAL_URL_PLACEHOLDERS.facebook,
    icon: FacebookIcon,
  },
  {
    label: 'LinkedIn',
    href: SOCIAL_URL_PLACEHOLDERS.linkedin,
    icon: LinkedinIcon,
  },
  {
    label: 'YouTube',
    href: SOCIAL_URL_PLACEHOLDERS.youtube,
    icon: YoutubeIcon,
  },
]

const contact = {
  address: 'Shiven, 1st Floor, Near Lazeez Hotel, Fawara Chowk, Hisar',
  phones: [
    { label: '7500500858', href: 'tel:7500500858' },
    { label: '7500500847', href: 'tel:7500500847' },
  ],
  email: { label: 'info@codit.in', href: 'mailto:info@codit.in' },
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link
        href={href}
        className="inline-flex rounded-sm text-sm font-medium leading-6 text-slate-400 transition-colors hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
      >
        {label}
      </Link>
    </li>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B1120] text-white">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_1.15fr] lg:gap-8">
          <div>
            <Link
              href="/#home"
              aria-label="CodeIt home"
              className="inline-flex rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
            >
              <Logo variant="light" />
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
              Practical IT training focused on modern skills, real projects and
              career growth.
            </p>

            <div className="mt-5 flex items-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex size-10 items-center justify-center rounded-md border border-white/10 text-[#df7a0f] transition-colors hover:border-[#df7a0f]/60 hover:bg-[#df7a0f]/10 hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-white">
              Quick Links
            </h2>
            <ul className="mt-4 grid gap-2">
              {quickLinks.map((link) => (
                <FooterLink key={link.href} {...link} />
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-white">
              Popular Courses
            </h2>
            <ul className="mt-4 grid gap-2">
              {popularCourses.map((course) => (
                <FooterLink key={course.href} {...course} />
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-white">
              Contact
            </h2>
            <ul className="mt-4 grid gap-4 text-sm leading-6 text-slate-400">
              <li className="flex gap-3">
                <MapPin className="mt-1 size-4 shrink-0 text-[#df7a0f]" aria-hidden="true" />
                <span>{contact.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 size-4 shrink-0 text-[#df7a0f]" aria-hidden="true" />
                <span className="flex flex-wrap gap-x-3 gap-y-1">
                  {contact.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="rounded-sm font-medium text-slate-300 transition-colors hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
                    >
                      {phone.label}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-1 size-4 shrink-0 text-[#df7a0f]" aria-hidden="true" />
                <a
                  href={contact.email.href}
                  className="rounded-sm font-medium text-slate-300 transition-colors hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
                >
                  {contact.email.label}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-9 border-t border-white/10 pt-5">
          <p className="text-sm text-slate-500">
            © 2026 CodeIt. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
