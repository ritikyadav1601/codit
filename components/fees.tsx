import {
  BarChart3,
  Blocks,
  BrainCircuit,
  Database,
  Layout,
  Search,
  Smartphone,
} from 'lucide-react'

const fees = [
  { icon: Layout, name: 'Frontend Development', price: '₹70,000' },
  { icon: Database, name: 'Back End Development', price: '₹75,000' },
  { icon: Blocks, name: 'Full Stack Development', price: '₹90,000' },
  { icon: Smartphone, name: 'App Development', price: '₹80,000' },
  { icon: Layout, name: 'UI & UX Designing', price: '₹70,000' },
  { icon: Search, name: 'SEO & Growth', price: '₹70,000' },
  { icon: BrainCircuit, name: 'Machine Learning & AI', price: '₹1,00,000' },
]

export function Fees() {
  return (
    <section id="fees" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Fees Structure
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy text-balance sm:text-4xl">
            Affordable learning. Limitless opportunities.
          </h2>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="flex items-center justify-between bg-navy px-6 py-5 sm:px-8">
            <span className="font-heading text-base font-semibold text-navy-foreground sm:text-lg">
              Course
            </span>
            <span className="rounded-full bg-brand px-4 py-1 font-heading text-sm font-bold text-brand-foreground sm:text-base">
              Fee (INR)
            </span>
          </div>

          <ul>
            {fees.map(({ icon: Icon, name, price }, i) => (
              <li
                key={name}
                className={`flex items-center justify-between px-6 py-4 sm:px-8 ${
                  i !== fees.length - 1 ? 'border-b border-border' : ''
                }`}
              >
                <span className="flex items-center gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-navy/5 text-navy">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-medium text-navy">{name}</span>
                </span>
                <span className="font-heading text-lg font-bold text-navy">
                  {price}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex items-center gap-4 rounded-2xl bg-navy px-6 py-5 text-navy-foreground sm:px-8">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand text-brand-foreground">
            <BarChart3 className="size-6" />
          </span>
          <p className="text-base font-semibold sm:text-lg">
            Special discounts available{' '}
            <span className="font-normal text-navy-foreground/75">
              for group enrollments!
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}
