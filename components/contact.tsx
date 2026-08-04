'use client'

import {
  COURSE_ENQUIRY_EVENT,
  courseNames,
  courseSelectOptions,
} from '@/lib/course-data'
import { cn } from '@/lib/utils'
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import Link from 'next/link'
import { type FormEvent, useEffect, useState } from 'react'
import { Container } from '@/components/ui/container'
import { IconBox } from '@/components/ui/icon-box'
import { SectionHeader } from '@/components/ui/section-header'
import { submitEnquiry } from '@/lib/enquiry'

type FormValues = {
  fullName: string
  email: string
  phone: string
  course: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>
type FormStatus = 'idle' | 'loading' | 'success' | 'error'

const initialForm: FormValues = {
  fullName: '',
  email: '',
  phone: '',
  course: '',
  message: '',
}

const details = [
  {
    icon: MapPin,
    label: 'Visit Us',
    value: 'Shiven, 1st Floor, Near Lazeez Hotel, Fawara Chowk, Hisar',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '7500500858, 7500500847',
    href: 'tel:7500500858',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@codit.in',
    href: 'mailto:info@codit.in',
  },
]

type ContactProps = {
  initialCourseSlug?: string
}

function validateForm(values: FormValues) {
  const errors: FormErrors = {}
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const phoneDigits = values.phone.replace(/\D/g, '')

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.'
  }

  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Enter a valid phone number.'
  }

  if (!values.course) {
    errors.course = 'Select a course.'
  }

  return errors
}

export function Contact({ initialCourseSlug }: ContactProps) {
  const initialCourse = courseSelectOptions.find((course) => course.slug === initialCourseSlug)?.title ?? ''
  const [values, setValues] = useState<FormValues>(() => ({ ...initialForm, course: initialCourse }))
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    const handleCourseEnquiry = (event: Event) => {
      const courseTitle = (event as CustomEvent<string>).detail

      if (!courseTitle || !courseNames.includes(courseTitle)) {
        return
      }

      setValues((current) => ({
        ...current,
        course: courseTitle,
      }))
      setErrors((current) => {
        const next = { ...current }
        delete next.course
        return next
      })
      setStatus('idle')
      setStatusMessage('')
    }

    window.addEventListener(COURSE_ENQUIRY_EVENT, handleCourseEnquiry)

    return () => {
      window.removeEventListener(COURSE_ENQUIRY_EVENT, handleCourseEnquiry)
    }
  }, [])

  function updateField(field: keyof FormValues, value: string) {
    setValues((current) => ({
      ...current,
      [field]: value,
    }))
    setErrors((current) => {
      const next = { ...current }
      delete next[field]
      return next
    })
    setStatus('idle')
    setStatusMessage('')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors = validateForm(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      setStatusMessage('Please fix the highlighted fields and try again.')
      return
    }

    setStatus('loading')
    setStatusMessage('Sending your enquiry...')

    try {
      await submitEnquiry(values)

      setStatus('success')
      setStatusMessage(
        'Thanks! Your enquiry has been sent. The Codit team will contact you shortly.',
      )
      setValues(initialForm)
    } catch {
      setStatus('error')
      setStatusMessage(
        'Something went wrong while sending your enquiry. Please call us directly.',
      )
    }
  }

  function fieldClass(field: keyof FormValues) {
    return cn(
      'mt-2 min-h-12 w-full rounded-xl border bg-[#fafafa] px-4 py-3 text-sm text-navy outline-none transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-black/40 hover:border-black/20 focus:border-brand focus:bg-white focus:ring-3 focus:ring-brand/15',
      errors[field] ? 'border-red-500' : 'border-black/10',
    )
  }

  function errorId(field: keyof FormValues) {
    return errors[field] ? `${field}-error` : undefined
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 overflow-hidden bg-[#f7f7f8] py-14 sm:py-18 lg:py-24"
    >
      <Container>
        <SectionHeader
          eyebrow="Contact Us"
          title="Let’s start your learning journey"
          description="Tell us what you want to learn and our team will help you choose the right course, batch and next step."
          className="mb-10 sm:mb-12"
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-8">
          <aside className="rounded-3xl border border-black/8 bg-white p-6 shadow-[0_18px_55px_rgba(11,17,32,0.07)] sm:p-8 lg:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
              Book a Free Demo
            </p>
            <h2 className="mt-3 max-w-md font-heading text-3xl font-semibold leading-tight text-navy text-balance sm:text-4xl">
              Talk to Codit admissions
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-black/60">
              Ready to start your digital journey? Share your details and our
              team will help you choose the right course, batch and next steps.
            </p>

            <div className="my-7 h-px bg-black/8" />

            <ul className="space-y-5">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4">
                  <IconBox className="size-10">
                    <Icon className="size-5" />
                  </IconBox>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-black/45">
                      {label}
                    </p>
                    {href ? (
                      <Link
                        href={href}
                        className="mt-1 block text-base font-semibold leading-7 text-navy transition-colors hover:text-brand focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand"
                      >
                        {value}
                      </Link>
                    ) : (
                      <p className="mt-1 text-base font-semibold leading-7 text-navy">
                        {value}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </aside>

          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-3xl border border-black/8 bg-white p-5 shadow-[0_18px_55px_rgba(11,17,32,0.07)] sm:p-8 lg:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="fullName"
                  className="text-sm font-bold text-navy"
                >
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={values.fullName}
                  onChange={(event) => updateField('fullName', event.target.value)}
                  className={fieldClass('fullName')}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errorId('fullName')}
                  autoComplete="name"
                />
                {errors.fullName && (
                  <p id="fullName-error" className="mt-2 text-sm text-red-300">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="text-sm font-bold text-navy">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  className={fieldClass('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errorId('email')}
                  autoComplete="email"
                />
                {errors.email && (
                  <p id="email-error" className="mt-2 text-sm text-red-300">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="text-sm font-bold text-navy">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={values.phone}
                  onChange={(event) => updateField('phone', event.target.value)}
                  className={fieldClass('phone')}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errorId('phone')}
                  autoComplete="tel"
                />
                {errors.phone && (
                  <p id="phone-error" className="mt-2 text-sm text-red-300">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="course" className="text-sm font-bold text-navy">
                  Course of Interest
                </label>
                <select
                  id="course"
                  name="course"
                  value={values.course}
                  onChange={(event) => updateField('course', event.target.value)}
                  className={fieldClass('course')}
                  aria-invalid={Boolean(errors.course)}
                  aria-describedby={errorId('course')}
                >
                  <option value="" className="bg-white">
                    Select course
                  </option>
                  {courseSelectOptions.map((course) => (
                    <option
                      key={course.slug}
                      value={course.title}
                      className="bg-white"
                    >
                      {course.title}
                    </option>
                  ))}
                </select>
                {errors.course && (
                  <p id="course-error" className="mt-2 text-sm text-red-300">
                    {errors.course}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="text-sm font-bold text-navy">
                  Message <span className="font-medium text-black/45">(optional)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your goals or preferred course timing."
                  value={values.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  className={cn(fieldClass('message'), 'min-h-32 resize-y')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errorId('message')}
                />
                {errors.message && (
                  <p id="message-error" className="mt-2 text-sm text-red-300">
                    {errors.message}
                  </p>
                )}
              </div>
            </div>

            {status !== 'idle' && (
              <div
                role={status === 'error' ? 'alert' : 'status'}
                className={cn(
                  'mt-5 flex items-start gap-3 rounded-md border px-4 py-3 text-sm font-medium',
                  status === 'success'
                    ? 'border-green-600/20 bg-green-50 text-green-800'
                    : status === 'error'
                      ? 'border-red-600/20 bg-red-50 text-red-800'
                      : 'border-brand/25 bg-brand/8 text-navy',
                )}
              >
                {status === 'loading' ? (
                  <Loader2 className="mt-0.5 size-4 shrink-0 animate-spin" />
                ) : status === 'success' ? (
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                )}
                <span>{statusMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(223,122,15,0.34),0_0_22px_rgba(223,122,15,0.16)] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#c96c0b] hover:shadow-[0_14px_34px_rgba(223,122,15,0.42),0_0_28px_rgba(223,122,15,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-3 focus-visible:ring-offset-white disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:shadow-none"
            >
              {status === 'loading' && <Loader2 className="size-4 animate-spin" />}
              {status === 'loading' ? 'Sending...' : 'Book Free Demo'}
            </button>
          </form>
        </div>
      </Container>
    </section>
  )
}
