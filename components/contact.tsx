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
import emailjs from '@emailjs/browser'
import Link from 'next/link'
import { type FormEvent, useEffect, useState } from 'react'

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

const emailJsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_vyqr1tm',
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_e1lckmo',
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'eatWkBxTXUzgLOs48',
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

const contactReasons = [
  'Free Career Guidance',
  'Flexible Batches',
  'Industry Mentors',
  'Quick Admission Support',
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
  const [values, setValues] = useState<FormValues>(initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    if (!initialCourseSlug) {
      return
    }

    const selectedCourse = courseSelectOptions.find(
      (course) => course.slug === initialCourseSlug,
    )

    if (!selectedCourse) {
      return
    }

    setValues((current) => ({
      ...current,
      course: selectedCourse.title,
    }))
    setErrors((current) => {
      const next = { ...current }
      delete next.course
      return next
    })
    setStatus('idle')
    setStatusMessage('')
  }, [initialCourseSlug])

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
      const { serviceId, templateId, publicKey } = emailJsConfig

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('EmailJS is not configured.')
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          full_name: values.fullName.trim(),
          email: values.email.trim(),
          reply_to: values.email.trim(),
          phone: values.phone.trim(),
          course: values.course,
          message: values.message.trim() || 'No message provided.',
        },
        { publicKey },
      )

      setStatus('success')
      console.log('Enquiry sent successfully:', values)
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
      'mt-2 w-full rounded-lg border bg-[#0B1120] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-[#df7a0f] focus:ring-3 focus:ring-[#df7a0f]/20',
      errors[field] ? 'border-red-400' : 'border-[#2A3242]',
    )
  }

  function errorId(field: keyof FormValues) {
    return errors[field] ? `${field}-error` : undefined
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-[#0B1120] py-12 text-white sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-300 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <aside className="rounded-2xl border border-[#2A3242] bg-[#111827] p-6 shadow-xl shadow-black/15 sm:p-7 lg:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#df7a0f]">
              Book Free Demo
            </p>
            <h2 className="mt-3 max-w-md font-heading text-4xl font-extrabold leading-tight text-white text-balance">
              Talk to Codit admissions
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-slate-300">
              Ready to start your digital journey? Share your details and our
              team will help you choose the right course, batch and next steps.
            </p>

            {/* <div className="my-7 h-px bg-[#2A3242]" /> */}

            {/* <div>
              <p className="font-heading text-lg font-bold text-white">
                Why Choose Codit?
              </p>
              <ul className="mt-4 grid gap-3">
                {contactReasons.map((reason) => (
                  <li
                    key={reason}
                    className="flex items-center gap-3 text-sm font-semibold text-slate-300"
                  >
                    <CheckCircle2 className="size-4 shrink-0 text-[#df7a0f]" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div> */}

            <div className="my-7 h-px bg-[#2A3242]" />

            <ul className="space-y-5">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#df7a0f]/12 text-[#df7a0f] ring-1 ring-[#df7a0f]/20">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
                      {label}
                    </p>
                    {href ? (
                      <Link
                        href={href}
                        className="mt-1 block text-base font-semibold leading-7 text-white transition-colors hover:text-[#df7a0f]"
                      >
                        {value}
                      </Link>
                    ) : (
                      <p className="mt-1 text-base font-semibold leading-7 text-white">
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
            className="rounded-2xl border border-[#2A3242] bg-[#111827] p-5 shadow-xl shadow-black/15 sm:p-6 lg:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="fullName"
                  className="text-sm font-bold text-white"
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
                <label htmlFor="email" className="text-sm font-bold text-white">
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
                <label htmlFor="phone" className="text-sm font-bold text-white">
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
                <label htmlFor="course" className="text-sm font-bold text-white">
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
                  <option value="" className="bg-[#111827]">
                    Select course
                  </option>
                  {courseSelectOptions.map((course) => (
                    <option
                      key={course.slug}
                      value={course.title}
                      className="bg-[#111827]"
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
                <label htmlFor="message" className="text-sm font-bold text-white">
                  Message <span className="font-medium text-slate-400">(optional)</span>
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
                    ? 'border-green-400/30 bg-green-400/10 text-green-200'
                    : status === 'error'
                      ? 'border-red-400/30 bg-red-400/10 text-red-200'
                      : 'border-[#df7a0f]/30 bg-[#df7a0f]/10 text-slate-100',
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
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#df7a0f] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#df7a0f] hover:shadow-lg hover:shadow-[#df7a0f]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'loading' && <Loader2 className="size-4 animate-spin" />}
              {status === 'loading' ? 'Sending...' : 'Book Free Demo'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
