import Link from 'next/link'
import { Logo } from '@/components/logo'
import { FacebookIcon, InstagramIcon, LinkedinIcon } from '@/components/social-icons'
import { Container } from '@/components/ui/container'

const mainLinks = [{ label: 'Home', href: '/' }, { label: 'About Us', href: '/about' }, { label: 'Why Us', href: '/#why' }, { label: 'Blog', href: '/blog' }, { label: 'Contact', href: '/contact' }]
const courses = [['Frontend Development', 'frontend-development'], ['Backend Development', 'backend-development'], ['Full Stack Development', 'full-stack-development'], ['App Development', 'app-development'], ['UI/UX Designing', 'ui-ux-design'], ['Digital Marketing', 'seo-and-growth'], ['Data Science and AI', 'data-science-and-ai']]
const socials = [{ label: 'Instagram', href: 'https://www.instagram.com/codit.learn/', icon: InstagramIcon }, { label: 'Facebook', href: 'https://www.facebook.com/', icon: FacebookIcon }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/coditsoftwares/about/', icon: LinkedinIcon }]
const linkClass = 'rounded-sm text-sm leading-6 text-black/60 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand'

export function Footer() {
  return <footer className="rounded-t-[28px] bg-[#f6f5f8] text-black sm:rounded-t-[34px] lg:rounded-t-[40px]"><Container className="py-12 sm:py-16 lg:py-20">
    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_.65fr_1fr_.7fr] lg:gap-12">
      <div><Link href="/" aria-label="Codit home" className="inline-flex rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"><Logo className="h-12" /></Link><p className="mt-4 max-w-xs text-sm leading-6 text-black/60">Learn through practical classes, real projects and mentor guidance.</p></div>
      <div><h2 className="font-heading text-sm font-semibold text-black/70">Main</h2><ul className="mt-5 grid gap-2">{mainLinks.map((item) => <li key={item.href}><Link className={linkClass} href={item.href}>{item.label}</Link></li>)}</ul></div>
      <div><h2 className="font-heading text-sm font-semibold text-black/70">Our Courses</h2><ul className="mt-5 grid gap-2">{courses.map(([label, slug]) => <li key={slug}><Link className={linkClass} href={`/courses/${slug}`}>{label}</Link></li>)}</ul></div>
      <div><h2 className="font-heading text-sm font-semibold text-black/70">Find Us On</h2><div className="mt-5 flex gap-3">{socials.map(({ label, href, icon: Icon }) => <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className="inline-flex size-9 items-center justify-center rounded-full border border-brand/25 text-brand hover:bg-brand/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"><Icon className="size-4" /></a>)}</div></div>
    </div>
    <div className="mt-14 flex flex-col gap-3 border-t border-black/10 pt-6 text-sm text-black/50 sm:flex-row sm:items-center sm:justify-between"><p>© 2026 codit. All rights reserved.</p><p>Terms and Conditions | Privacy Policy</p></div>
  </Container></footer>
}
