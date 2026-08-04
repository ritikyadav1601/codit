import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Course } from '@/lib/course-data'
import { TechnologyPill } from '@/components/ui/technology-pill'
import { buttonVariants } from '@/components/ui/button'

type CourseCardProps = { course: Course; priority?: boolean; variant?: 'compact' | 'featured' }

export function CourseCard({ course, priority = false, variant = 'featured' }: CourseCardProps) {
  if (variant === 'compact') {
    return <article id={course.slug} className="group flex min-w-0 flex-col overflow-hidden rounded-[17px] border border-black/10 bg-white shadow-[0_6px_20px_rgba(11,17,32,.025)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_16px_38px_rgba(11,17,32,.09)]">
      <div className="relative aspect-[1.48] overflow-hidden bg-[#fff5ef]">
        <Image src={course.image} alt={course.imageAlt} fill priority={priority} sizes="(max-width:639px) calc(100vw - 40px),(max-width:1023px) 46vw,290px" className="object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-[18px]">
        <h3 className="font-heading text-[17px] font-bold leading-[1.3]">{course.title}</h3>
        <p className="mt-2 text-[13px] leading-5 text-black/60">{course.shortDescription}</p>
        <div className="mt-3 flex flex-wrap gap-2">{course.technologies.slice(0, 4).map((technology) => <TechnologyPill key={technology} label={technology} className="border-0 bg-[#f7f7f7] px-2.5 py-1 text-[11px]" />)}</div>
        <Link href={`/courses/${course.slug}`} className={buttonVariants({ variant: 'text', className: 'mt-auto w-fit pt-5 text-[12px] focus-visible:ring-offset-2' })}>Learn More <ArrowRight className="size-3.5" /></Link>
      </div>
    </article>
  }

  return <article id={course.slug} className="group grid min-w-0 overflow-hidden rounded-[28px] border border-black/8 bg-white shadow-[0_12px_35px_rgba(11,17,32,0.06)] transition duration-250 hover:-translate-y-1 hover:border-brand/35 hover:shadow-[var(--shadow-card)] lg:grid-cols-[minmax(280px,0.9fr)_minmax(0,1.1fr)]">
    <div className="relative min-h-64 overflow-hidden bg-[#f6f5f8] sm:min-h-80 lg:min-h-97.5">
      <Image src={course.image} alt={course.imageAlt ?? `${course.title} course preview`} fill priority={priority} sizes="(max-width: 1024px) 100vw, 46vw" className="object-cover transition duration-500 group-hover:scale-[1.025]" />
      <div className="absolute inset-0 bg-linear-to-t from-white/20 to-transparent" />
    </div>
    <div className="flex min-w-0 flex-col justify-center p-6 sm:p-8 lg:p-10">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">Codit Course</p>
      <h3 className="mt-3 font-heading text-[clamp(1.6rem,3vw,2rem)] font-bold leading-tight text-navy">{course.title}</h3>
      <p className="mt-3 text-sm leading-6 text-black/65 sm:text-base">{course.shortDescription}</p>
      <div className="mt-5 flex flex-wrap gap-2">{course.technologies.slice(0, 5).map((item) => <TechnologyPill key={item} label={item} />)}</div>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href={`/courses/${course.slug}`} className={buttonVariants({ variant: 'text', size: 'lg' })}>Learn More <ArrowRight className="size-4" /></Link>
        <Link href={`/contact?course=${course.slug}`} className={buttonVariants({ size: 'lg' })}>Enquire Now</Link>
      </div>
    </div>
  </article>
}
