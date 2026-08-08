import Link from 'next/link'
import { Logo } from '@/components/logo'
import { FacebookIcon, InstagramIcon, LinkedinIcon } from '@/components/social-icons'
import { Container } from '@/components/ui/container'

const mainLinks = [{ label: 'Home', href: '/' }, { label: 'About Us', href: '/about' }, { label: 'Why Us', href: '/#why' }, { label: 'Blog', href: '/blog' }, { label: 'Contact', href: '/contact' }]
const courses = [['Frontend Development', 'frontend-development'], ['Backend Development', 'backend-development'], ['Full Stack Development', 'full-stack-development'], ['App Development', 'app-development'], ['UI/UX Designing', 'ui-ux-design'], ['Digital Marketing', 'seo-and-growth'], ['Data Science and AI', 'data-science-and-ai']]
const socials = [{ label: 'Instagram', href: 'https://www.instagram.com/codit.learn/', icon: InstagramIcon }, { label: 'Facebook', href: 'https://www.facebook.com/', icon: FacebookIcon }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/coditsoftwares/about/', icon: LinkedinIcon }]
const linkClass = 'inline-flex rounded-sm py-0.5 text-sm leading-5 text-black/60 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand'

function SocialLinks({ className = '' }: { className?: string }) {
  return <div className={className}><h2 className="font-heading text-sm font-semibold text-black/70">Find Us On</h2><div className="mt-3 flex gap-3">{socials.map(({ label, href, icon: Icon }) => <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className="inline-flex size-9 items-center justify-center rounded-full border border-brand/25 text-brand transition-colors hover:bg-brand/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"><Icon className="size-4" /></a>)}</div></div>
}

export function Footer() {
  return <footer className="rounded-t-[24px] bg-[#f6f5f8] text-black sm:rounded-t-[34px] lg:rounded-t-[40px]"><Container className="py-9 sm:py-16 lg:py-20">
    <div className="grid grid-cols-[.8fr_1.2fr] gap-x-6 gap-y-9 sm:grid-cols-[1.25fr_.6fr_1fr] sm:gap-x-10 sm:gap-y-0 lg:grid-cols-[1.35fr_.65fr_1fr_.7fr] lg:gap-12">
      <div className="col-span-2 sm:col-span-1"><Link href="/" aria-label="Codit home" className="inline-flex rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"><Logo className="h-10 sm:h-12" /></Link><p className="mt-3 max-w-sm text-sm leading-6 text-black/60 sm:mt-4 sm:max-w-xs">Learn through practical classes, real projects and mentor guidance.</p><SocialLinks className="mt-10 hidden sm:block lg:hidden" /></div>
      <div><h2 className="font-heading text-sm font-semibold text-black/70">Main</h2><ul className="mt-3 grid gap-1 sm:mt-5 sm:gap-2">{mainLinks.map((item) => <li key={item.href}><Link className={linkClass} href={item.href}>{item.label}</Link></li>)}</ul></div>
      <div><h2 className="font-heading text-sm font-semibold text-black/70">Our Courses</h2><ul className="mt-3 grid gap-1 sm:mt-5 sm:gap-2">{courses.map(([label, slug]) => <li key={slug}><Link className={linkClass} href={`/courses/${slug}`}>{label}</Link></li>)}</ul></div>
      <SocialLinks className="col-span-2 sm:hidden lg:col-span-1 lg:block" />
    </div>
    <div className="mt-9 flex flex-col gap-2 border-t border-black/10 pt-5 text-xs leading-5 text-black/50 sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-6 sm:text-sm"><p>© 2026 Codit. All rights reserved.</p><p>Terms and Conditions <span aria-hidden="true">·</span> Privacy Policy</p></div>
  </Container></footer>
}
