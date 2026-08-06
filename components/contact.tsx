'use client'

import { type FormEvent, useMemo, useState } from 'react'
import {
  AlertCircle,
  BarChart3,
  Blocks,
  CheckCircle2,
  Code2,
  Database,
  LayoutTemplate,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Search,
  Smartphone,
} from 'lucide-react'

import { submitEnquiry } from '@/lib/enquiry'
import { cn } from '@/lib/utils'
import { Container } from '@/components/ui/container'

type ContactProps = { initialCourseSlug?: string; courseOptions: Array<{ slug: string; title: string }> }
type Status = 'idle' | 'loading' | 'success' | 'error'

const courseIcons = [LayoutTemplate, Database, Smartphone, BarChart3, Search, Blocks, Code2]

export function Contact({ initialCourseSlug, courseOptions }: ContactProps) {
  const initialCourse = useMemo(
    () => courseOptions.find((course) => course.slug === initialCourseSlug)?.title ?? courseOptions[0]?.title ?? '',
    [initialCourseSlug, courseOptions],
  )
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [course, setCourse] = useState(initialCourse)
  const [date, setDate] = useState('2026-08-10')
  const [time, setTime] = useState('15:00')
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!firstName.trim() || !email.includes('@') || phone.replace(/\D/g, '').length < 10 || !course) {
      setStatus('error')
      setMessage('Please enter your name, email, phone number, and select a course.')
      return
    }
    setStatus('loading')
    setMessage('Sending your enquiry...')
    try {
      await submitEnquiry({
        fullName: `${firstName} ${lastName}`.trim(),
        email,
        phone,
        course,
        message: `Preferred demo: ${date} at ${time}`,
      })
      setStatus('success')
      setMessage('Thanks! The Codit team will contact you shortly.')
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please call us directly.')
    }
  }

  const fieldClass = 'h-12 w-full rounded-lg border-0 bg-[#f7f7f7] px-4 text-base text-[#585858] outline-none ring-brand/20 transition focus:ring-3'

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:min-h-[875px] lg:py-[90px]">
      <div className="pointer-events-none absolute -right-28 -top-24 size-96 rounded-full bg-[#df7a0f]/10 blur-[95px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 size-80 rounded-full bg-[#df7a0f]/8 blur-[100px]" />
      <Container className="relative grid items-start gap-12 lg:grid-cols-[1.03fr_.97fr] lg:gap-20">
        <div className="pt-2 lg:pt-0">
          <div className="inline-flex rounded-full border border-brand bg-brand/10 px-7 py-2 text-xs font-bold uppercase tracking-[.18em] text-black/70">Contact Us</div>
          <h1 className="mt-6 max-w-[560px] font-heading text-[clamp(2.7rem,5.2vw,4rem)] font-extrabold leading-[1.5] tracking-[-.03em] text-[#0b1120]">
            Let&apos;s Talk About <span className="text-brand">Your Goals</span>
          </h1>
          <p className="mt-4 max-w-[540px] text-base leading-6 text-black/70">At Cod It, we believe that great careers are built through practical learning, expert mentorship, and real-world experience.</p>
          <div className="mt-10 grid gap-4 rounded-[20px] bg-[#f6f5f8] p-5 text-[#0b1120]">
            <a href="tel:+917500500847" className="flex items-center gap-2 hover:text-brand"><Phone className="size-5 shrink-0 fill-brand text-brand" />+91 75005-00847 | +91 75005-00858</a>
            <a href="mailto:info@codit.in" className="flex items-center gap-2 hover:text-brand"><Mail className="size-5 shrink-0 fill-brand text-brand" />info@codit.in</a>
            <p className="flex items-start gap-2"><MapPin className="mt-0.5 size-5 shrink-0 fill-brand text-brand" />Shiven 1st Floor, Near Lazeez Hotel, Fawara Chowk, Hisar</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="rounded-[20px] bg-white p-6 shadow-[0_0_100px_rgba(0,0,0,.12)] sm:p-7">
          <h2 className="font-heading text-2xl font-semibold leading-snug text-black">You Can reach us anytime</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label="First Name"><input value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Ajay" autoComplete="given-name" className={fieldClass} /></Field>
            <Field label="Last Name"><input value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Kumar" autoComplete="family-name" className={fieldClass} /></Field>
            <Field label="Email"><input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="codit@gmail.com" type="email" autoComplete="email" className={fieldClass} /></Field>
            <Field label="Phone No"><input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 00000-00000" type="tel" autoComplete="tel" className={fieldClass} /></Field>
          </div>
          <fieldset className="mt-4">
            <legend className="mb-2 text-sm uppercase text-black">Select Course</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {courseOptions.map((item, index) => {
                const Icon = courseIcons[index % courseIcons.length]
                const active = course === item.title
                return <button key={item.slug} type="button" onClick={() => setCourse(item.title)} className={cn('flex min-h-11 items-center gap-2 rounded-lg border px-3 text-left text-sm transition', active ? 'border-brand bg-brand font-medium text-white' : 'border-[#0b1120]/20 text-[#0b1120]/80 hover:border-brand')}><Icon className="size-5 shrink-0" strokeWidth={1.6} />{item.title}</button>
              })}
            </div>
          </fieldset>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Select Date"><input value={date} onChange={(e) => setDate(e.target.value)} type="date" className={fieldClass} /></Field>
            <Field label="Select Time"><input value={time} onChange={(e) => setTime(e.target.value)} type="time" className={fieldClass} /></Field>
          </div>
          {status !== 'idle' && <div role={status === 'error' ? 'alert' : 'status'} className={cn('mt-4 flex items-center gap-2 rounded-lg px-3 py-2 text-sm', status === 'success' ? 'bg-green-50 text-green-800' : status === 'error' ? 'bg-red-50 text-red-800' : 'bg-orange-50 text-[#0b1120]')}>{status === 'loading' ? <Loader2 className="size-4 animate-spin" /> : status === 'success' ? <CheckCircle2 className="size-4" /> : <AlertCircle className="size-4" />}{message}</div>}
          <button disabled={status === 'loading'} type="submit" className="mt-7 flex h-12 w-full items-center justify-center rounded-lg bg-brand font-heading text-sm font-semibold text-white shadow-[0_0_32px_rgba(223,122,15,.35)] transition hover:bg-[#c96c0b] disabled:opacity-60">{status === 'loading' ? 'Sending...' : 'Book a Demo'}</button>
        </form>
      </Container>
    </section>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="grid gap-1.5 text-sm uppercase text-black"><span>{label}</span>{children}</label>
}
