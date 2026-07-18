import { Globe, Mail, MapPin, Phone } from 'lucide-react'
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from '@/components/social-icons'

const details = [
  {
    icon: MapPin,
    label: 'Address',
    value: 'Shiven, 1st Floor, Near Lazeez Hotel, Fawara Chowk, Hisar',
    href: undefined,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '7500500858, 7500500847',
    href: 'tel:7500500858',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@codit.in',
    href: 'mailto:info@codit.in',
  },
  {
    icon: Globe,
    label: 'Website',
    value: 'www.codit.in',
    href: 'https://www.codit.in',
  },
]

const socials = [
  { icon: FacebookIcon, label: 'Facebook', href: '#' },
  { icon: InstagramIcon, label: 'Instagram', href: '#' },
  { icon: LinkedinIcon, label: 'LinkedIn', href: '#' },
  { icon: YoutubeIcon, label: 'YouTube', href: '#' },
]

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-navy py-20 text-navy-foreground lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-brand/10 blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-4xl font-extrabold sm:text-5xl">
              Contact <span className="text-brand">Us</span>
            </h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-brand" />

            <ul className="mt-10 space-y-6">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-navy-foreground/60">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-lg font-medium leading-snug transition-colors hover:text-brand"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-lg font-medium leading-snug">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:border-l lg:border-navy-foreground/15 lg:pl-14">
            <h3 className="font-heading text-2xl font-bold">Follow Us</h3>
            <div className="mt-3 h-1 w-12 rounded-full bg-brand" />

            <div className="mt-8 grid max-w-sm grid-cols-2 gap-5">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex items-center gap-3 rounded-2xl border-2 border-brand/40 px-5 py-4 transition-all hover:border-brand hover:bg-brand hover:text-brand-foreground"
                >
                  <Icon className="size-6 text-brand transition-colors group-hover:text-brand-foreground" />
                  <span className="text-sm font-semibold">{label}</span>
                </a>
              ))}
            </div>

            <div className="mt-10 rounded-2xl bg-navy-foreground/5 p-6">
              <p className="font-heading text-lg font-semibold">
                Build Skills. Build Your Future.
              </p>
              <p className="mt-2 text-sm text-navy-foreground/70">
                Ready to start your digital journey? Reach out and our team will
                help you pick the right course.
              </p>
              <a
                href="tel:7500500858"
                className="mt-5 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground transition-transform hover:scale-[1.03]"
              >
                Enroll Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
